package com.paku.bravevoice.alarm

import android.Manifest
import android.app.Activity
import android.app.KeyguardManager
import android.app.NotificationManager
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.provider.Settings
import android.view.Gravity
import android.view.MotionEvent
import android.os.Handler
import android.os.Looper
import android.view.View
import android.view.WindowManager
import android.widget.Button
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import android.widget.Toast
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

private const val INK = 0xFF2A1F3D.toInt()
private const val MUTED = 0xFF5E5470.toInt()
private const val ACCENT = 0xFF5B3FC4.toInt()
private const val BG = 0xFFF4F0FB.toInt()

private fun Context.dp(v: Int): Int = (v * resources.displayMetrics.density).toInt()

private fun Context.text(s: String, size: Float, color: Int = INK, bold: Boolean = false) = TextView(this).apply {
    text = s
    textSize = size
    setTextColor(color)
    if (bold) setTypeface(typeface, Typeface.BOLD)
    setPadding(0, dp(6), 0, dp(6))
}

private fun Context.button(s: String, primary: Boolean, onClick: () -> Unit) = Button(this).apply {
    text = s
    isAllCaps = false
    textSize = 17f
    setTextColor(if (primary) Color.WHITE else INK)
    background = GradientDrawable().apply {
        cornerRadius = dp(18).toFloat()
        setColor(if (primary) ACCENT else Color.WHITE)
    }
    minHeight = dp(56)
    setOnClickListener { onClick() }
    layoutParams = LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT)
        .apply { topMargin = dp(12) }
}

private fun formatNext(at: Long): String =
    SimpleDateFormat("EEE HH:mm", Locale.getDefault()).format(Date(at))

/**
 * Przycisk wyłączenia bez mówienia. Prawdziwy budzik: trzeba przytrzymać 2 s
 * (świadoma decyzja, a nie odruch przez sen). Budzik próbny: wystarczy dotknąć.
 */
private fun Context.stopButton(onStop: () -> Unit): Button {
    val test = AlarmStore.isTest(this)
    val label = Texts.get(if (test) "stopTest" else "holdOff")
    val b = button(label, false) { if (test) onStop() }
    if (!test) {
        val h = Handler(Looper.getMainLooper())
        val fire = Runnable { onStop() }
        b.setOnTouchListener { v, e ->
            when (e.action) {
                MotionEvent.ACTION_DOWN -> { (v as Button).text = Texts.get("keepHolding"); h.postDelayed(fire, 2000) }
                MotionEvent.ACTION_UP, MotionEvent.ACTION_CANCEL -> { (v as Button).text = label; h.removeCallbacks(fire) }
            }
            true
        }
    }
    return b
}

private fun Context.stopRinging() {
    AlarmService.send(this, AlarmService.ACTION_STOP)
    AlarmService.stopVibration(this)
    Toast.makeText(this, Texts.get("off"), Toast.LENGTH_SHORT).show()
}

/** Ekran nad blokadą, gdy dzwoni budzik: jeden duży przycisk „mów”. */
class RingActivity : Activity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O_MR1) {
            setShowWhenLocked(true)
            setTurnScreenOn(true)
        } else {
            @Suppress("DEPRECATION")
            window.addFlags(WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED or WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON)
        }
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)

        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER
            setBackgroundColor(BG)
            setPadding(dp(28), dp(40), dp(28), dp(40))
        }
        root.addView(text(Texts.get("goodMorning"), 34f, bold = true).apply { gravity = Gravity.CENTER })
        root.addView(text(Texts.get("notifText"), 18f, MUTED).apply { gravity = Gravity.CENTER })
        root.addView(button(Texts.get("speak"), true) { unlockThenOpen() })
        root.addView(View(this).apply { minimumHeight = dp(36) })
        root.addView(stopButton { stopRinging(); finish() })
        setContentView(root)
        // Od razu prowadzimy do mówienia: odblokowanie (jeśli trzeba) i otwarcie aplikacji.
        if (savedInstanceState == null) handlerAuto.postDelayed({ if (!isFinishing) unlockThenOpen() }, 1200)
    }

    private val handlerAuto = Handler(Looper.getMainLooper())

    override fun onDestroy() {
        handlerAuto.removeCallbacksAndMessages(null)
        super.onDestroy()
    }

    override fun onResume() {
        super.onResume()
        if (!AlarmService.isRinging && !AlarmStore.isRinging(this)) finish()
    }

    private fun unlockThenOpen() {
        val km = getSystemService(KeyguardManager::class.java)
        if (km != null && km.isKeyguardLocked) {
            km.requestDismissKeyguard(this, object : KeyguardManager.KeyguardDismissCallback() {
                override fun onDismissSucceeded() { openApp() }
            })
        } else {
            openApp()
        }
    }

    private fun openApp() {
        // Cisza na czas mówienia. Jeśli z aplikacji nie wróci „dismiss”, dzwonek wróci sam.
        AlarmService.send(this, AlarmService.ACTION_MUTE, 180_000L)
        val n = AlarmStore.load(this).phrases
        val view = Intent(Intent.ACTION_VIEW, Uri.parse(APP_URL + "?alarm=1&n=" + n))
            .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        try {
            startActivity(view)
        } catch (e: Exception) {
            Toast.makeText(this, APP_URL, Toast.LENGTH_LONG).show()
        }
        finish()
    }
}

/**
 * Odbiera linki z PWA:
 *   pakubravevoice://set?on=1&h=7&m=0&d=31&n=2   – ustaw budzik
 *   pakubravevoice://set?on=0                     – wyłącz budzik
 *   pakubravevoice://dismiss                      – zwrot powiedziany, wyłącz dzwonienie
 */
class LinkActivity : Activity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val uri = intent?.data
        when (uri?.host) {
            "set" -> {
                val old = AlarmStore.load(this)
                val on = uri.getQueryParameter("on") == "1"
                val cfg = AlarmStore.Config(
                    enabled = on,
                    hour = uri.getQueryParameter("h")?.toIntOrNull() ?: old.hour,
                    minute = uri.getQueryParameter("m")?.toIntOrNull() ?: old.minute,
                    days = uri.getQueryParameter("d")?.toIntOrNull() ?: old.days,
                    phrases = uri.getQueryParameter("n")?.toIntOrNull() ?: old.phrases,
                )
                AlarmStore.save(this, cfg)
                val at = AlarmScheduler.scheduleNext(this)
                val msg = if (on && at != null) String.format(Texts.get("saved"), formatNext(at)) else Texts.get("off")
                Toast.makeText(this, msg, Toast.LENGTH_LONG).show()
                // Pokaż ekran z uprawnieniami, jeśli czegoś brakuje.
                startActivity(Intent(this, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
            }
            "dismiss" -> {
                AlarmService.send(this, AlarmService.ACTION_STOP)
                Toast.makeText(this, Texts.get("dismissed"), Toast.LENGTH_LONG).show()
            }
        }
        finish()
    }
}

/** Ekran dodatku: najbliższy budzik, test i brakujące uprawnienia. */
class MainActivity : Activity() {
    private lateinit var box: LinearLayout

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        box = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(24), dp(32), dp(24), dp(32))
        }
        setContentView(ScrollView(this).apply {
            setBackgroundColor(BG)
            addView(box)
        })
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
    }

    override fun onResume() {
        super.onResume()
        build()
        val auto = intent?.getBooleanExtra(Updater.EXTRA_AUTO, false) == true
        Updater.check(this, force = auto) { v ->
            if (isFinishing) return@check
            build()
            // Nowa wersja: pobieramy sama, raz na wersję (albo zawsze po dotknięciu powiadomienia).
            val prefs = getSharedPreferences("pakubravevoice_update", MODE_PRIVATE)
            if (v != null && Updater.canInstall(this) && (auto || prefs.getLong("autoStarted", 0L) != v)) {
                prefs.edit().putLong("autoStarted", v).apply()
                intent?.removeExtra(Updater.EXTRA_AUTO)
                startUpdate()
            }
        }
    }

    private fun startUpdate() {
        Updater.install(this) { if (!isFinishing) build() }
        build()
    }

    private fun build() {
        box.removeAllViews()
        box.addView(text(Texts.get("app"), 26f, bold = true))
        val newer = Updater.available(this)
        if (newer != null) {
            box.addView(text(Texts.get("updateAvailable"), 17f, ACCENT, bold = true))
            when {
                Updater.busy -> box.addView(text(Texts.get("updating"), 15f, MUTED))
                !Updater.canInstall(this) -> {
                    box.addView(text(Texts.get("allowInstallInfo"), 14f, MUTED))
                    box.addView(button(Texts.get("allowInstall"), true) {
                        openSettings(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES)
                    })
                }
                else -> box.addView(button(Texts.get("updateNow"), true) { startUpdate() })
            }
        }
        if (AlarmService.isRinging || AlarmStore.isRinging(this)) {
            box.addView(text(Texts.get("ringingNow"), 18f, ACCENT, bold = true))
            box.addView(button(Texts.get("speak"), true) {
                startActivity(Intent(this, RingActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
            })
            box.addView(stopButton { stopRinging(); build() })
        }
        val at = AlarmScheduler.nextTrigger(AlarmStore.load(this))
        box.addView(text(if (at != null) String.format(Texts.get("next"), formatNext(at)) else Texts.get("none"), 18f, ACCENT, bold = true))
        box.addView(text(Texts.get("info"), 15f, MUTED))

        if (Build.VERSION.SDK_INT >= 33 &&
            checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED
        ) {
            box.addView(button(Texts.get("allowNotif"), true) {
                requestPermissions(arrayOf(Manifest.permission.POST_NOTIFICATIONS), 1)
            })
        }
        if (!AlarmScheduler.canScheduleExact(this) && Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            box.addView(button(Texts.get("allowExact"), true) {
                openSettings(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM)
            })
        }
        if (Build.VERSION.SDK_INT >= 34 && !getSystemService(NotificationManager::class.java).canUseFullScreenIntent()) {
            box.addView(button(Texts.get("allowFull"), true) {
                openSettings(Settings.ACTION_MANAGE_APP_USE_FULL_SCREEN_INTENT)
            })
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q && !Settings.canDrawOverlays(this)) {
            box.addView(text(Texts.get("overlayInfo"), 14f, MUTED))
            box.addView(button(Texts.get("allowOverlay"), true) {
                openSettings(Settings.ACTION_MANAGE_OVERLAY_PERMISSION)
            })
        }
        box.addView(button(Texts.get("open"), false) {
            startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(APP_URL)))
        })
        box.addView(button(Texts.get("test"), false) {
            if (AlarmScheduler.scheduleTest(this, 30)) {
                Toast.makeText(this, Texts.get("testSet"), Toast.LENGTH_LONG).show()
            }
        })
        box.addView(View(this).apply { minimumHeight = dp(24) })
    }

    private fun openSettings(action: String) {
        try {
            startActivity(Intent(action, Uri.parse("package:$packageName")))
        } catch (e: Exception) {
            startActivity(Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:$packageName")))
        }
    }

    override fun onRequestPermissionsResult(requestCode: Int, permissions: Array<out String>, grantResults: IntArray) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults)
        build()
    }
}
