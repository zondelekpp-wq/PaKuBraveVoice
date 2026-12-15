# MaZuZoBraveVoice – Say it out loud.

Practise speaking real phrases out loud (3 difficulty levels): 120 for English and Polish learners, 60 for every other language (EN, PL, DE, ES, FR, ZH, UK, LV), in any combination of menu language and practice language. Free, offline, no account. Part of the MaZuZo family.

- App: https://zondelekpp-wq.github.io/PaKuBraveVoice/
- Android alarm add-on (rings in the morning, turned off by speaking): https://github.com/zondelekpp-wq/PaKuBraveVoice/releases/latest

## Layout

- Root: the PWA (family.js = shared MaZuZo family list, same file as on the MaZuZoFamily hub; index.html, app.js, core.js, content.js, phrases2.js, phrases3.js, i18n.js, sw.js, manifest, icons, qr.png). Bump `VERSION` in sw.js on every update.
- `android-alarm/`: the native Android add-on. GitHub Actions builds it on every change and publishes `PaKuBraveVoice-Alarm.apk` as a release.

© Piotr Żondełek. All rights reserved – please don’t copy or modify.

- `planner-alarm/`: the Android add-on for MaZuZoPlanner (Anchor Planner), signed with the same MaZuZo key. Built by `build-planner-alarm.yml` and published to `planner-addon/` on this site.
