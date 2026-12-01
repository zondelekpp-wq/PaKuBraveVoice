package com.paku.bravevoice.alarm

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.Context
import android.content.Intent
import android.content.pm.ServiceInfo
import android.media.AudioAttributes
import android.media.MediaPlayer
import android.media.RingtoneManager
import android.os.Build
import android.os.Handler
import android.os.IBinder
import android.os.Looper
import android.os.PowerManager
import android.os.VibrationEffect
import android.os.Vibrator
import androidx.core.app.NotificationCompat
import androidx.core.app.ServiceCompat
import androidx.core.content.ContextCompat

/**
 * Dzwonienie. Na czas mówienia w PWA dzwonek cichnie (ACTION_MUTE), ale wraca sam,
 * jeśli z aplikacji nie przyjdzie „dismiss” – „wyciszę i śpię dalej” nie działa.
 */
class AlarmService : Service() {

    companion object {
        const val ACTION_START = "com.paku.bravevoice.alarm.START"
        const val ACTION_MUTE = "com.paku.bravevoice.alarm.MUTE"
        const val ACTION_STOP = "com.paku.bravevoice.alarm.STOP"
        const val EXTRA_MUTE_MS = "mute_ms"

        private const val CHANNEL_ID = "pbv_ringing"
        private const val NOTIF_ID = 2001
        private const val MAX_RING_MS = 30L * 60 * 1000
        private const val RAMP_MS = 30_000L

        @Volatile
        var isRinging = false
            private set

        fun send(ctx: Context, action: String, muteMs: Long = 0L) {
            val i = Intent(ctx, AlarmService::class.java).setAction(action).putExtra(EXTRA_MUTE_MS, muteMs)
            if (action == ACTION_START) ContextCompat.startForegroundService(ctx, i)
            else if (isRinging || AlarmStore.isRinging(ctx)) ctx.startService(i)
        }
    }

    private val handler = Handler(Looper.getMainLooper())
    private var player: MediaPlayer? = null
    private var vibrator: Vibrator? = null
    private var wakeLock: PowerManager.WakeLock? = null
    private var muted = false
    private var rampStart = 0L

    private val unmuteRunnable = Runnable { unmute() }
    private val giveUpRunnable = Runnable { stopAll() }
    private val rampRunnable = object : Runnable {
        override fun run() {
            val p = player ?: return
            val f = ((System.currentTimeMillis() - rampStart).toFloat() / RAMP_MS).coerceIn(0f, 1f)
            val v = 0.15f + 0.85f * f
            try { p.setVolume(v, v) } catch (_: IllegalStateException) {}
            if (f < 1f) handler.postDelayed(this, 1000)
        }
    }

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        when (intent?.action) {
            ACTION_START -> start()
            ACTION_MUTE -> mute(intent.getLongExtra(EXTRA_MUTE_MS, 120_000L))
            ACTION_STOP -> stopAll()
            null -> if (AlarmStore.isRinging(this)) start() else stopSelf()
        }
        return START_STICKY
    }

    private fun start() {
        ServiceCompat.startForeground(
            this, NOTIF_ID, notification(),
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK else 0
        )
        if (isRinging && player != null) return
        isRinging = true
        AlarmStore.setRinging(this, true)
        val pm = getSystemService(Context.POWER_SERVICE) as PowerManager
        wakeLock = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "PaKuBraveVoice:ring").apply {
            setReferenceCounted(false)
            acquire(MAX_RING_MS + 60_000L)
        }
        tone()
        vibrate()
        handler.removeCallbacks(giveUpRunnable)
        handler.postDelayed(giveUpRunnable, MAX_RING_MS)
    }

    private fun notification(): Notification {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val nm = getSystemService(NotificationManager::class.java)
            if (nm.getNotificationChannel(CHANNEL_ID) == null) {
                val ch = NotificationChannel(CHANNEL_ID, Texts.get("app"), NotificationManager.IMPORTANCE_HIGH)
                ch.setSound(null, null)
                ch.enableVibration(false)
                ch.lockscreenVisibility = Notification.VISIBILITY_PUBLIC
                nm.createNotificationChannel(ch)
            }
        }
        val open = Intent(this, RingActivity::class.java)
            .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP)
        val pi = PendingIntent.getActivity(this, 2002, open, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
        return NotificationCompat.Builder(this, CHANNEL_ID)
            .setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
            .setContentTitle(Texts.get("notifTitle"))
            .setContentText(Texts.get("notifText"))
            .setPriority(NotificationCompat.PRIORITY_MAX)
            .setCategory(NotificationCompat.CATEGORY_ALARM)
            .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
            .setOngoing(true)
            .setContentIntent(pi)
            .setFullScreenIntent(pi, true)
            .build()
    }

    private fun tone() {
        releasePlayer()
        val uri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_ALARM)
            ?: RingtoneManager.getDefaultUri(RingtoneManager.TYPE_RINGTONE)
        try {
            player = MediaPlayer().apply {
                setAudioAttributes(
                    AudioAttributes.Builder()
                        .setUsage(AudioAttributes.USAGE_ALARM)
                        .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                        .build()
                )
                setDataSource(applicationContext, uri)
                isLooping = true
                prepare()
                setVolume(0.15f, 0.15f)
                start()
            }
            rampStart = System.currentTimeMillis()
            handler.post(rampRunnable)
        } catch (e: Exception) {
            releasePlayer() // bez dźwięku zostają wibracje i powiadomienie
        }
    }

    @Suppress("DEPRECATION")
    private fun vibrate() {
        val v = getSystemService(Context.VIBRATOR_SERVICE) as? Vibrator ?: return
        if (!v.hasVibrator()) return
        vibrator = v
        v.vibrate(VibrationEffect.createWaveform(longArrayOf(0, 700, 900), 0))
    }

    private fun mute(ms: Long) {
        if (!isRinging) return
        muted = true
        try { player?.pause() } catch (_: IllegalStateException) {}
        vibrator?.cancel()
        handler.removeCallbacks(unmuteRunnable)
        handler.postDelayed(unmuteRunnable, ms.coerceIn(10_000L, 300_000L))
    }

    private fun unmute() {
        if (!isRinging || !muted) return
        muted = false
        try { player?.start() } catch (_: IllegalStateException) { tone() }
        vibrate()
    }

    private fun releasePlayer() {
        handler.removeCallbacks(rampRunnable)
        try { player?.stop() } catch (_: IllegalStateException) {}
        player?.release()
        player = null
    }

    private fun stopAll() {
        isRinging = false
        muted = false
        AlarmStore.setRinging(this, false)
        handler.removeCallbacksAndMessages(null)
        releasePlayer()
        vibrator?.cancel()
        if (wakeLock?.isHeld == true) wakeLock?.release()
        ServiceCompat.stopForeground(this, ServiceCompat.STOP_FOREGROUND_REMOVE)
        stopSelf()
    }

    override fun onDestroy() {
        handler.removeCallbacksAndMessages(null)
        releasePlayer()
        vibrator?.cancel()
        if (wakeLock?.isHeld == true) wakeLock?.release()
        super.onDestroy()
    }
}
