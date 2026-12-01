package com.paku.bravevoice.alarm

import java.util.Locale

/** Teksty dodatku w 8 językach rodziny PaKu; domyślnie angielski. */
object Texts {
    private val en = mapOf(
        "app" to "PaKuBraveVoice Alarm",
        "goodMorning" to "Good morning!",
        "speak" to "Speak to turn it off",
        "cantSpeak" to "Hold here if you really can’t speak right now",
        "notifTitle" to "Good morning! Time to say something",
        "notifText" to "Say a phrase out loud to turn off the alarm",
        "next" to "Next alarm: %s",
        "none" to "No alarm set. Set it in PaKuBraveVoice → Settings → Morning alarm.",
        "open" to "Open PaKuBraveVoice",
        "test" to "Test alarm in 30 seconds",
        "testSet" to "Test alarm in 30 s – lock your phone and wait",
        "allowNotif" to "Allow notifications",
        "allowFull" to "Allow full-screen alarm",
        "allowExact" to "Allow exact alarms",
        "saved" to "Alarm saved: %s",
        "off" to "Alarm switched off",
        "dismissed" to "Alarm turned off. Have a lovely day!",
        "info" to "This add-on only rings the alarm. You speak in the PaKuBraveVoice app – it opens by itself when the alarm rings.",
        "stopTest" to "Stop test alarm",
        "holdOff" to "Hold 2 s to turn off without speaking",
        "keepHolding" to "Keep holding…",
        "ringingNow" to "The alarm is ringing now",
        "allowOverlay" to "Allow opening over other apps",
        "overlayInfo" to "So the app can open by itself when the alarm rings, allow “Display over other apps”."
    )
    private val pl = mapOf(
        "app" to "PaKuBraveVoice Budzik", "goodMorning" to "Dzień dobry!", "speak" to "Powiedz coś, żeby wyłączyć",
        "cantSpeak" to "Przytrzymaj tutaj, jeśli naprawdę nie możesz teraz mówić",
        "notifTitle" to "Dzień dobry! Czas coś powiedzieć", "notifText" to "Powiedz zwrot na głos, żeby wyłączyć budzik",
        "next" to "Następny budzik: %s", "none" to "Brak budzika. Ustaw go w PaKuBraveVoice → Ustawienia → Poranny budzik.",
        "open" to "Otwórz PaKuBraveVoice", "test" to "Próbny budzik za 30 sekund",
        "testSet" to "Próbny budzik za 30 s – zablokuj telefon i poczekaj", "allowNotif" to "Zezwól na powiadomienia",
        "allowFull" to "Zezwól na budzik na pełnym ekranie", "allowExact" to "Zezwól na dokładne alarmy",
        "saved" to "Budzik zapisany: %s", "off" to "Budzik wyłączony", "dismissed" to "Budzik wyłączony. Miłego dnia!",
        "info" to "Ten dodatek tylko dzwoni. Mówisz w aplikacji PaKuBraveVoice – otworzy się sama, gdy zadzwoni budzik.",
        "stopTest" to "Zatrzymaj próbny budzik",
        "holdOff" to "Przytrzymaj 2 s, żeby wyłączyć bez mówienia",
        "keepHolding" to "Trzymaj dalej…",
        "ringingNow" to "Budzik teraz dzwoni",
        "allowOverlay" to "Zezwól na wyświetlanie nad innymi aplikacjami",
        "overlayInfo" to "Żeby aplikacja otwierała się sama, gdy dzwoni budzik, zezwól na „Wyświetlanie nad innymi aplikacjami”."
    )
    private val de = mapOf(
        "app" to "PaKuBraveVoice Wecker", "goodMorning" to "Guten Morgen!", "speak" to "Sprich, um ihn auszuschalten",
        "cantSpeak" to "Hier gedrückt halten, wenn du gerade wirklich nicht sprechen kannst",
        "notifTitle" to "Guten Morgen! Zeit, etwas zu sagen", "notifText" to "Sag einen Satz laut, um den Wecker auszuschalten",
        "next" to "Nächster Wecker: %s", "none" to "Kein Wecker gestellt. Stell ihn in PaKuBraveVoice → Einstellungen → Morgenwecker.",
        "open" to "PaKuBraveVoice öffnen", "test" to "Testwecker in 30 Sekunden",
        "testSet" to "Testwecker in 30 s – sperr dein Handy und warte", "allowNotif" to "Benachrichtigungen erlauben",
        "allowFull" to "Vollbild-Wecker erlauben", "allowExact" to "Genaue Wecker erlauben",
        "saved" to "Wecker gespeichert: %s", "off" to "Wecker ausgeschaltet", "dismissed" to "Wecker aus. Einen schönen Tag!",
        "info" to "Dieses Add-on klingelt nur. Gesprochen wird in der App PaKuBraveVoice – sie öffnet sich von selbst, wenn der Wecker klingelt.",
        "stopTest" to "Testwecker stoppen",
        "holdOff" to "2 s halten, um ohne Sprechen auszuschalten",
        "keepHolding" to "Weiter halten…",
        "ringingNow" to "Der Wecker klingelt gerade",
        "allowOverlay" to "Über anderen Apps anzeigen erlauben",
        "overlayInfo" to "Damit sich die App beim Klingeln selbst öffnet, erlaube „Über anderen Apps einblenden“."
    )
    private val es = mapOf(
        "app" to "PaKuBraveVoice Despertador", "goodMorning" to "¡Buenos días!", "speak" to "Habla para apagarlo",
        "cantSpeak" to "Mantén pulsado aquí si de verdad no puedes hablar ahora",
        "notifTitle" to "¡Buenos días! Hora de decir algo", "notifText" to "Di una frase en voz alta para apagar el despertador",
        "next" to "Próximo despertador: %s", "none" to "No hay despertador. Ponlo en PaKuBraveVoice → Ajustes → Despertador.",
        "open" to "Abrir PaKuBraveVoice", "test" to "Despertador de prueba en 30 segundos",
        "testSet" to "Prueba en 30 s: bloquea el móvil y espera", "allowNotif" to "Permitir notificaciones",
        "allowFull" to "Permitir despertador a pantalla completa", "allowExact" to "Permitir alarmas exactas",
        "saved" to "Despertador guardado: %s", "off" to "Despertador apagado", "dismissed" to "Despertador apagado. ¡Que tengas un buen día!",
        "info" to "Este complemento solo hace sonar el despertador. Hablas en la app PaKuBraveVoice, que se abre sola cuando suena.",
        "stopTest" to "Detener la prueba",
        "holdOff" to "Mantén 2 s para apagar sin hablar",
        "keepHolding" to "Sigue manteniendo…",
        "ringingNow" to "El despertador está sonando",
        "allowOverlay" to "Permitir mostrar sobre otras apps",
        "overlayInfo" to "Para que la app se abra sola cuando suene el despertador, permite «Mostrar sobre otras apps»."
    )
    private val fr = mapOf(
        "app" to "PaKuBraveVoice Réveil", "goodMorning" to "Bonjour !", "speak" to "Parle pour l’éteindre",
        "cantSpeak" to "Reste appuyé ici si tu ne peux vraiment pas parler maintenant",
        "notifTitle" to "Bonjour ! C’est l’heure de dire quelque chose", "notifText" to "Dis une phrase à voix haute pour éteindre le réveil",
        "next" to "Prochain réveil : %s", "none" to "Aucun réveil. Règle-le dans PaKuBraveVoice → Réglages → Réveil du matin.",
        "open" to "Ouvrir PaKuBraveVoice", "test" to "Réveil test dans 30 secondes",
        "testSet" to "Réveil test dans 30 s – verrouille ton téléphone et attends", "allowNotif" to "Autoriser les notifications",
        "allowFull" to "Autoriser le réveil plein écran", "allowExact" to "Autoriser les alarmes exactes",
        "saved" to "Réveil enregistré : %s", "off" to "Réveil éteint", "dismissed" to "Réveil éteint. Belle journée !",
        "info" to "Ce module fait seulement sonner le réveil. Tu parles dans l’app PaKuBraveVoice – elle s’ouvre toute seule quand le réveil sonne.",
        "stopTest" to "Arrêter le réveil test",
        "holdOff" to "Maintiens 2 s pour éteindre sans parler",
        "keepHolding" to "Continue de maintenir…",
        "ringingNow" to "Le réveil sonne maintenant",
        "allowOverlay" to "Autoriser l’affichage par-dessus les autres apps",
        "overlayInfo" to "Pour que l’app s’ouvre toute seule quand le réveil sonne, autorise « Afficher par-dessus les autres applis »."
    )
    private val zh = mapOf(
        "app" to "PaKuBraveVoice 闹钟", "goodMorning" to "早上好！", "speak" to "开口说话来关闭",
        "cantSpeak" to "如果现在真的不能说话，请按住这里",
        "notifTitle" to "早上好！该说点什么了", "notifText" to "大声说出一句话来关闭闹钟",
        "next" to "下一个闹钟：%s", "none" to "还没有设置闹钟。请在 PaKuBraveVoice → 设置 → 晨间闹钟 中设置。",
        "open" to "打开 PaKuBraveVoice", "test" to "30 秒后测试闹钟",
        "testSet" to "30 秒后测试闹钟——锁屏并等待", "allowNotif" to "允许通知",
        "allowFull" to "允许全屏闹钟", "allowExact" to "允许精确闹钟",
        "saved" to "闹钟已保存：%s", "off" to "闹钟已关闭", "dismissed" to "闹钟已关闭。祝你今天愉快！",
        "info" to "这个插件只负责响铃。你在 PaKuBraveVoice 应用里说话——闹钟响时它会自动打开。",
        "stopTest" to "停止测试闹钟",
        "holdOff" to "按住 2 秒即可不说话关闭",
        "keepHolding" to "继续按住…",
        "ringingNow" to "闹钟正在响",
        "allowOverlay" to "允许显示在其他应用上层",
        "overlayInfo" to "为了在闹钟响起时自动打开应用，请允许“显示在其他应用上层”。"
    )
    private val uk = mapOf(
        "app" to "PaKuBraveVoice Будильник", "goodMorning" to "Доброго ранку!", "speak" to "Заговори, щоб вимкнути",
        "cantSpeak" to "Затисни тут, якщо зараз справді не можеш говорити",
        "notifTitle" to "Доброго ранку! Час щось сказати", "notifText" to "Скажи фразу вголос, щоб вимкнути будильник",
        "next" to "Наступний будильник: %s", "none" to "Будильник не встановлено. Встанови його в PaKuBraveVoice → Налаштування → Ранковий будильник.",
        "open" to "Відкрити PaKuBraveVoice", "test" to "Пробний будильник через 30 секунд",
        "testSet" to "Пробний будильник через 30 с – заблокуй телефон і зачекай", "allowNotif" to "Дозволити сповіщення",
        "allowFull" to "Дозволити повноекранний будильник", "allowExact" to "Дозволити точні будильники",
        "saved" to "Будильник збережено: %s", "off" to "Будильник вимкнено", "dismissed" to "Будильник вимкнено. Гарного дня!",
        "info" to "Цей додаток лише дзвонить. Говориш ти в застосунку PaKuBraveVoice – він відкриється сам, коли задзвонить будильник.",
        "stopTest" to "Зупинити пробний будильник",
        "holdOff" to "Утримуй 2 с, щоб вимкнути без мовлення",
        "keepHolding" to "Утримуй далі…",
        "ringingNow" to "Будильник зараз дзвонить",
        "allowOverlay" to "Дозволити показ поверх інших застосунків",
        "overlayInfo" to "Щоб застосунок відкривався сам, коли дзвонить будильник, дозволь «Показ поверх інших застосунків»."
    )
    private val lv = mapOf(
        "app" to "PaKuBraveVoice Modinātājs", "goodMorning" to "Labrīt!", "speak" to "Runā, lai izslēgtu",
        "cantSpeak" to "Turi nospiestu šeit, ja tiešām tagad nevari runāt",
        "notifTitle" to "Labrīt! Laiks kaut ko pateikt", "notifText" to "Saki frāzi skaļi, lai izslēgtu modinātāju",
        "next" to "Nākamais modinātājs: %s", "none" to "Modinātājs nav iestatīts. Iestati to PaKuBraveVoice → Iestatījumi → Rīta modinātājs.",
        "open" to "Atvērt PaKuBraveVoice", "test" to "Testa modinātājs pēc 30 sekundēm",
        "testSet" to "Testa modinātājs pēc 30 s – bloķē tālruni un gaidi", "allowNotif" to "Atļaut paziņojumus",
        "allowFull" to "Atļaut pilnekrāna modinātāju", "allowExact" to "Atļaut precīzus modinātājus",
        "saved" to "Modinātājs saglabāts: %s", "off" to "Modinātājs izslēgts", "dismissed" to "Modinātājs izslēgts. Jauku dienu!",
        "info" to "Šis papildinājums tikai zvana. Tu runā lietotnē PaKuBraveVoice – tā atveras pati, kad zvana modinātājs.",
        "stopTest" to "Apturēt testa modinātāju",
        "holdOff" to "Turi 2 s, lai izslēgtu bez runāšanas",
        "keepHolding" to "Turpini turēt…",
        "ringingNow" to "Modinātājs tagad zvana",
        "allowOverlay" to "Atļaut rādīt virs citām lietotnēm",
        "overlayInfo" to "Lai lietotne atvērtos pati, kad zvana modinātājs, atļauj “Rādīt virs citām lietotnēm”."
    )

    private fun pack(): Map<String, String> = when (Locale.getDefault().language) {
        "pl" -> pl
        "de" -> de
        "es" -> es
        "fr" -> fr
        "zh" -> zh
        "uk" -> uk
        "lv" -> lv
        else -> en
    }

    fun get(key: String): String = pack()[key] ?: en[key] ?: key
}
