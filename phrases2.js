/* MaZuZoBraveVoice – druga paczka: 40 sytuacji (praca, zakupy, podróże, lekarz, telefon, small talk)
   oraz poziomy trudności 1–3 dla wszystkich 60. Ładowana po content.js. */
(function (root) {
  'use strict';
  var K = (typeof module !== 'undefined' && module.exports) ? require('./content.js') : root.BVContent;

  var LEVELS = {
    c01: 1, c02: 1, c03: 1, c04: 1, c05: 1, c06: 1, c07: 1, c08: 1, c09: 1, c10: 2, c11: 2, c12: 1,
    r01: 1, r02: 1, r03: 1, r04: 1, r05: 2, r06: 1, r07: 1, r08: 1
  };

  /* X(id, poziom, sytuacje{8 języków}, zwroty{język: [zdanie, słowa] albo [zaczepka, zdanie, słowa]}) */
  function X(id, level, sit, ph) {
    K.ORDER.push(id);
    LEVELS[id] = level;
    K.SITUATIONS[id] = sit;
    Object.keys(ph).forEach(function (l) {
      var a = ph[l];
      K.PHRASES[l][id] = a.length === 3 ? { p: a[0], t: a[1], k: a[2] } : { t: a[0], k: a[1] };
    });
  }

  // ---------------- posłuchaj i powtórz ----------------

  X('c13', 1,
    { en: 'In a café, you need the toilet.', pl: 'Jesteś w kawiarni i szukasz toalety.', de: 'Du bist im Café und suchst die Toilette.', es: 'Estás en una cafetería y buscas el baño.', fr: 'Tu es dans un café et tu cherches les toilettes.', zh: '你在咖啡馆里找洗手间。', uk: 'Ти в кав’ярні й шукаєш туалет.', lv: 'Tu esi kafejnīcā un meklē tualeti.' },
    { en: ['Excuse me, where is the toilet?', ['where', 'toilet|bathroom|restroom|loo']],
      pl: ['Przepraszam, gdzie jest toaleta?', ['gdzie', 'toalet*|łazienk*|wc']],
      de: ['Entschuldigung, wo ist die Toilette?', ['wo', 'toilette|wc|klo']],
      es: ['Perdone, ¿dónde está el baño?', ['dónde', 'baño|servicio*|aseo*']],
      fr: ['Excusez-moi, où sont les toilettes ?', ['où', 'toilettes']],
      zh: ['请问，洗手间在哪儿？', ['洗手间|厕所|卫生间', '哪儿|哪里|在哪']],
      uk: ['Вибачте, де туалет?', ['де', 'туалет*|вбиральн*']],
      lv: ['Atvainojiet, kur ir tualete?', ['kur', 'tualet*']] });

  X('c14', 1,
    { en: 'At a market, you like a scarf.', pl: 'Na targu podoba ci się szalik.', de: 'Auf dem Markt gefällt dir ein Schal.', es: 'En un mercado te gusta una bufanda.', fr: 'Au marché, une écharpe te plaît.', zh: '在市场上，你看中了一条围巾。', uk: 'На ринку тобі сподобався шарф.', lv: 'Tirgū tev iepatīkas šalle.' },
    { en: ['How much is this?', ['how much', 'this|it']],
      pl: ['Ile to kosztuje?', ['ile', 'koszt*']],
      de: ['Wie viel kostet das?', ['wie viel|was kostet', 'kostet']],
      es: ['¿Cuánto cuesta esto?', ['cuánto', 'cuesta|vale']],
      fr: ['Combien ça coûte ?', ['combien']],
      zh: ['这个多少钱？', ['多少钱|几块|怎么卖']],
      uk: ['Скільки це коштує?', ['скільки', 'кошту*']],
      lv: ['Cik tas maksā?', ['cik', 'maksā|maksa']] });

  X('c15', 2,
    { en: 'At the station ticket desk.', pl: 'Kasa biletowa na dworcu.', de: 'Am Fahrkartenschalter im Bahnhof.', es: 'En la taquilla de la estación.', fr: 'Au guichet de la gare.', zh: '在火车站售票处。', uk: 'Біля квиткової каси на вокзалі.', lv: 'Pie biļešu kases stacijā.' },
    { en: ['A return ticket to the city centre, please.', ['return', 'ticket', 'centre|center|city']],
      pl: ['Poproszę bilet w obie strony do centrum.', ['bilet*', 'obie strony|powrot*', 'centrum']],
      de: ['Eine Rückfahrkarte ins Zentrum, bitte.', ['rückfahrkarte|hin und zurück', 'zentrum|stadtmitte|innenstadt']],
      es: ['Un billete de ida y vuelta al centro, por favor.', ['billete', 'ida y vuelta', 'centro']],
      fr: ['Un aller-retour pour le centre-ville, s’il vous plaît.', ['aller retour', 'centre']],
      zh: ['请给我一张去市中心的往返票。', ['往返|来回', '市中心|市区']],
      uk: ['Квиток туди й назад до центру, будь ласка.', ['квит*', 'туди й назад|туди і назад|в обидва боки', 'центр*']],
      lv: ['Lūdzu, biļeti turp un atpakaļ uz centru.', ['biļet*', 'turp un atpakaļ', 'centr*']] });

  X('c16', 2,
    { en: 'At a bus stop, you’re not sure which bus to take.', pl: 'Na przystanku nie wiesz, który autobus wybrać.', de: 'An der Haltestelle weißt du nicht, welchen Bus du nehmen sollst.', es: 'En la parada no sabes qué autobús coger.', fr: 'À l’arrêt, tu ne sais pas quel bus prendre.', zh: '在公交站，你不确定该坐哪路车。', uk: 'На зупинці ти не знаєш, який автобус потрібен.', lv: 'Pieturā tu nezini, kurš autobuss tev vajadzīgs.' },
    { en: ['Does this bus go to the airport?', ['bus', 'airport']],
      pl: ['Czy ten autobus jedzie na lotnisko?', ['autobus', 'lotnisk*']],
      de: ['Fährt dieser Bus zum Flughafen?', ['bus', 'flughafen']],
      es: ['¿Este autobús va al aeropuerto?', ['autobús|bus', 'aeropuerto']],
      fr: ['Ce bus va à l’aéroport ?', ['bus', 'aéroport']],
      zh: ['这辆车去机场吗？', ['机场']],
      uk: ['Цей автобус їде в аеропорт?', ['автобус*', 'аеропорт*']],
      lv: ['Vai šis autobuss brauc uz lidostu?', ['autobus*', 'lidost*']] });

  X('c17', 2,
    { en: 'At the doctor’s. You explain what’s wrong.', pl: 'U lekarza. Mówisz, co ci dolega.', de: 'Beim Arzt. Du erklärst, was dir fehlt.', es: 'En el médico. Explicas qué te pasa.', fr: 'Chez le médecin. Tu expliques ce qui ne va pas.', zh: '在医生那里，你说明自己哪里不舒服。', uk: 'У лікаря. Ти пояснюєш, що тебе турбує.', lv: 'Pie ārsta. Tu izstāsti, kas tev kaiš.' },
    { en: ['I’ve had a headache since yesterday.', ['headache', 'yesterday']],
      pl: ['Od wczoraj boli mnie głowa.', ['wczoraj', 'głow*']],
      de: ['Ich habe seit gestern Kopfschmerzen.', ['kopfschmerz*|kopfweh', 'gestern']],
      es: ['Me duele la cabeza desde ayer.', ['cabeza', 'ayer']],
      fr: ['J’ai mal à la tête depuis hier.', ['mal à la tête|migraine', 'hier']],
      zh: ['我从昨天开始头疼。', ['头疼|头痛', '昨天']],
      uk: ['У мене з учора болить голова.', ['голов*', 'учора|вчора']],
      lv: ['Man kopš vakardienas sāp galva.', ['galv*', 'vakar*']] });

  X('c18', 2,
    { en: 'You call a clinic to see a doctor.', pl: 'Dzwonisz do przychodni, żeby umówić wizytę.', de: 'Du rufst in der Praxis an, um einen Termin zu bekommen.', es: 'Llamas a un centro médico para pedir cita.', fr: 'Tu appelles un cabinet médical pour avoir un rendez-vous.', zh: '你给诊所打电话想看医生。', uk: 'Ти телефонуєш у клініку, щоб записатися до лікаря.', lv: 'Tu zvani uz klīniku, lai pierakstītos pie ārsta.' },
    { en: ['I’d like to make an appointment, please.', ['appointment', 'like|want|need']],
      pl: ['Czy mogę umówić się na wizytę?', ['umówi*|zapisa*', 'wizyt*']],
      de: ['Ich möchte gern einen Termin machen.', ['termin', 'möchte|brauche|hätte gern']],
      es: ['Quería pedir cita, por favor.', ['cita', 'pedir|quería|quiero|necesito']],
      fr: ['Je voudrais prendre rendez-vous, s’il vous plaît.', ['rendez vous', 'prendre|voudrais|veux']],
      zh: ['我想预约看医生。', ['预约|挂号']],
      uk: ['Можна записатися на прийом?', ['запис*', 'прийом*']],
      lv: ['Vai varu pierakstīties pie ārsta?', ['pierakst*', 'ārst*']] });

  X('c19', 2,
    { en: 'Your phone rings, but you can’t talk right now.', pl: 'Dzwoni telefon, ale nie możesz teraz rozmawiać.', de: 'Das Telefon klingelt, aber du kannst gerade nicht sprechen.', es: 'Suena el teléfono, pero ahora no puedes hablar.', fr: 'Ton téléphone sonne, mais tu ne peux pas parler maintenant.', zh: '电话响了，但你现在不方便说话。', uk: 'Дзвонить телефон, але ти зараз не можеш говорити.', lv: 'Zvana telefons, bet tu tagad nevari runāt.' },
    { en: ['Sorry, can I call you back later?', ['call you back|call back', 'later']],
      pl: ['Przepraszam, mogę oddzwonić później?', ['oddzwoni*', 'później|potem']],
      de: ['Entschuldigung, kann ich dich später zurückrufen?', ['zurückruf*', 'später']],
      es: ['Perdona, ¿te llamo más tarde?', ['llamo|llamar*', 'más tarde|luego']],
      fr: ['Désolé, je peux te rappeler plus tard ?', ['rappeler|rappelle', 'plus tard']],
      zh: ['不好意思，我晚点给你回电话。', ['回电话|打给你|回你', '晚点|一会儿|稍后']],
      uk: ['Вибач, можу передзвонити пізніше?', ['передзвон*', 'пізніше']],
      lv: ['Piedod, vai varu atzvanīt vēlāk?', ['atzvan*', 'vēlāk']] });

  X('c20', 2,
    { en: 'A stranger answers the phone, not your friend.', pl: 'Odbiera obca osoba, a nie twój znajomy.', de: 'Eine fremde Person geht ans Telefon, nicht dein Freund.', es: 'Contesta un desconocido, no tu amigo.', fr: 'Un inconnu répond, pas ton ami.', zh: '接电话的是陌生人，不是你朋友。', uk: 'Відповідає незнайома людина, а не твій друг.', lv: 'Atbild svešinieks, nevis tavs draugs.' },
    { en: ['Sorry, I think I have the wrong number.', ['wrong', 'number']],
      pl: ['Przepraszam, to chyba pomyłka.', ['pomyłk*|pomyli*|zły numer']],
      de: ['Entschuldigung, ich habe mich wohl verwählt.', ['verwählt|falsche nummer']],
      es: ['Perdone, creo que me he equivocado de número.', ['equivocad*|número equivocado', 'número']],
      fr: ['Pardon, je crois que c’est un faux numéro.', ['faux numéro|mauvais numéro|trompé*']],
      zh: ['不好意思，我打错了。', ['打错']],
      uk: ['Вибачте, здається, це не той номер.', ['не той номер|помил*']],
      lv: ['Atvainojiet, laikam nepareizs numurs.', ['nepareiz*', 'numur*']] });

  X('c21', 2,
    { en: 'A colleague explains something long in the corridor.', pl: 'Kolega z pracy długo coś tłumaczy na korytarzu.', de: 'Jemand aus dem Team erklärt dir im Flur etwas Langes.', es: 'Un compañero te explica algo largo en el pasillo.', fr: 'Un collègue t’explique un long sujet dans le couloir.', zh: '同事在走廊里跟你讲了一大堆事情。', uk: 'Колега довго щось пояснює в коридорі.', lv: 'Kolēģis gaitenī ilgi kaut ko skaidro.' },
    { en: ['Could you send me that by email?', ['send', 'email|e mail|mail']],
      pl: ['Możesz mi to wysłać mailem?', ['wysła*|wyśl*', 'mail*|e mail*']],
      de: ['Kannst du mir das per E-Mail schicken?', ['schick*|send*', 'mail|e mail']],
      es: ['¿Me lo puedes mandar por correo?', ['mandar|enviar|manda*|envía*', 'correo|email|e mail|mail']],
      fr: ['Tu peux me l’envoyer par e-mail ?', ['envoyer|envoie', 'mail|e mail|courriel']],
      zh: ['你能用邮件发给我吗？', ['邮件|邮箱|email', '发']],
      uk: ['Можеш надіслати мені це поштою?', ['надісла*|надішли|відправ*|скинь', 'пошт*|мейл*|імейл*']],
      lv: ['Vai vari man to atsūtīt e-pastā?', ['atsūt*|nosūt*', 'e past*|epast*|past*']] });

  X('c22', 1,
    { en: 'You’re running a bit late for a meeting.', pl: 'Trochę spóźniasz się na spotkanie.', de: 'Du bist etwas spät dran für ein Treffen.', es: 'Llegas un poco tarde a una reunión.', fr: 'Tu es un peu en retard pour une réunion.', zh: '你开会要稍微迟到一会儿。', uk: 'Ти трохи запізнюєшся на зустріч.', lv: 'Tu nedaudz kavē sanāksmi.' },
    { en: ['I’ll be there in five minutes.', ['five|5|ten|10|few', 'minutes']],
      pl: ['Będę za pięć minut.', ['będę|jestem', 'pięć|5|dziesięć|10|kilka', 'minut*']],
      de: ['Ich bin in fünf Minuten da.', ['fünf|5|zehn|10|paar', 'minuten']],
      es: ['Llego en cinco minutos.', ['cinco|5|diez|10|unos', 'minutos']],
      fr: ['J’arrive dans cinq minutes.', ['cinq|5|dix|10|quelques', 'minutes']],
      zh: ['我五分钟后到。', ['五分钟|5分钟|十分钟|10分钟|几分钟', '到']],
      uk: ['Буду за п’ять хвилин.', ['п’ять|5|десять|10|кілька', 'хвилин*']],
      lv: ['Būšu pēc piecām minūtēm.', ['piec*|5|desmit|10|dažām', 'minūt*']] });

  X('c23', 3,
    { en: 'A meeting. You want to share your idea.', pl: 'Zebranie. Chcesz dodać swój pomysł.', de: 'Eine Besprechung. Du willst deine Idee einbringen.', es: 'Una reunión. Quieres aportar tu idea.', fr: 'Une réunion. Tu veux donner ton idée.', zh: '开会时，你想补充自己的想法。', uk: 'Нарада. Ти хочеш додати свою ідею.', lv: 'Sapulce. Tu gribi pateikt savu ideju.' },
    { en: ['Can I add something to that?', ['add', 'something']],
      pl: ['Czy mogę coś dodać?', ['dodać|dodam|dopowiedzieć', 'coś']],
      de: ['Darf ich dazu etwas ergänzen?', ['ergänz*|hinzufüg*', 'etwas|was']],
      es: ['¿Puedo añadir algo?', ['añadir|agregar|comentar', 'algo']],
      fr: ['Je peux ajouter quelque chose ?', ['ajouter', 'quelque chose']],
      zh: ['我可以补充一点吗？', ['补充|加一点|说一句']],
      uk: ['Можна я дещо додам?', ['дода*', 'дещо|щось']],
      lv: ['Vai drīkstu kaut ko piebilst?', ['piebilst|piebildīšu|pievienot', 'kaut ko']] });

  X('c24', 3,
    { en: 'You can’t make a meeting planned for Wednesday.', pl: 'Nie dasz rady przyjść na spotkanie w środę.', de: 'Du kannst am Mittwoch nicht zum Termin.', es: 'No puedes ir a la reunión del miércoles.', fr: 'Tu ne peux pas venir à la réunion de mercredi.', zh: '你周三的会议去不了。', uk: 'Ти не можеш прийти на зустріч у середу.', lv: 'Tu nevari ierasties uz trešdienas sanāksmi.' },
    { en: ['Could we move the meeting to Thursday?', ['move|change|reschedule|postpone', 'meeting', 'thursday|friday|another day']],
      pl: ['Czy możemy przełożyć spotkanie na czwartek?', ['przełoż*|przenie*', 'spotkani*', 'czwart*|piąt*|inny dzień']],
      de: ['Können wir den Termin auf Donnerstag verschieben?', ['verschieb*|verleg*', 'termin|treffen|besprechung', 'donnerstag|freitag']],
      es: ['¿Podemos cambiar la reunión al jueves?', ['cambiar|mover|pasar|aplazar', 'reunión', 'jueves|viernes']],
      fr: ['On peut déplacer la réunion à jeudi ?', ['déplacer|décaler|reporter', 'réunion', 'jeudi|vendredi']],
      zh: ['我们能把会议改到周四吗？', ['改到|换到|推迟|挪到', '会', '周四|星期四|周五|星期五']],
      uk: ['Можемо перенести зустріч на четвер?', ['перенес*', 'зустріч*', 'четвер|п’ятниц*']],
      lv: ['Vai varam pārcelt sanāksmi uz ceturtdienu?', ['pārcel*', 'sanāksm*|tikšan*', 'ceturtdien*|piektdien*']] });

  X('c25', 2,
    { en: 'In a clothes shop, the jacket is too small.', pl: 'W sklepie z ubraniami kurtka jest za mała.', de: 'Im Kleidergeschäft ist die Jacke zu klein.', es: 'En una tienda de ropa, la chaqueta te queda pequeña.', fr: 'Dans un magasin de vêtements, la veste est trop petite.', zh: '在服装店，夹克太小了。', uk: 'У магазині одягу куртка замала.', lv: 'Apģērbu veikalā jaka ir par mazu.' },
    { en: ['Do you have this in a bigger size?', ['bigger|larger', 'size']],
      pl: ['Czy jest większy rozmiar?', ['większ*', 'rozmiar*']],
      de: ['Haben Sie das eine Nummer größer?', ['größer', 'nummer|größe']],
      es: ['¿La tiene en una talla más grande?', ['talla', 'más grande|mayor']],
      fr: ['Vous l’avez dans une taille au-dessus ?', ['taille', 'au dessus|plus grand*']],
      zh: ['有大一号的吗？', ['大一号|大一点|大号']],
      uk: ['Є більший розмір?', ['більш*', 'розмір*']],
      lv: ['Vai jums ir lielāks izmērs?', ['lielāk*', 'izmēr*']] });

  X('c26', 2,
    { en: 'You order food and need to mention an allergy.', pl: 'Zamawiasz jedzenie i musisz powiedzieć o alergii.', de: 'Du bestellst Essen und musst eine Allergie erwähnen.', es: 'Pides comida y tienes que mencionar una alergia.', fr: 'Tu commandes à manger et tu dois signaler une allergie.', zh: '你点菜时需要说明过敏情况。', uk: 'Ти замовляєш їжу й маєш сказати про алергію.', lv: 'Tu pasūti ēdienu, un jāpastāsta par alerģiju.' },
    { en: ['I’m allergic to nuts.', ['allergic|allergy', 'nuts|peanuts']],
      pl: ['Mam alergię na orzechy.', ['alergi*|uczulon*', 'orzech*']],
      de: ['Ich bin allergisch gegen Nüsse.', ['allergi*', 'nüsse|nuss|erdnüsse']],
      es: ['Tengo alergia a los frutos secos.', ['alergia|alérgic*', 'frutos secos|nueces|cacahuetes']],
      fr: ['Je suis allergique aux noix.', ['allergi*', 'noix|fruits à coque|cacahuètes']],
      zh: ['我对坚果过敏。', ['过敏', '坚果|花生']],
      uk: ['У мене алергія на горіхи.', ['алергі*', 'горіх*']],
      lv: ['Man ir alerģija pret riekstiem.', ['alerģ*', 'riekst*']] });

  X('c27', 1,
    { en: 'You walk into a busy restaurant.', pl: 'Wchodzisz do pełnej restauracji.', de: 'Du kommst in ein volles Restaurant.', es: 'Entras en un restaurante lleno.', fr: 'Tu entres dans un restaurant plein.', zh: '你走进一家很热闹的餐厅。', uk: 'Ти заходиш до переповненого ресторану.', lv: 'Tu ieej pilnā restorānā.' },
    { en: ['A table for two, please.', ['table', 'two|2']],
      pl: ['Stolik dla dwóch osób, proszę.', ['stolik*', 'dwóch|dwie|2']],
      de: ['Einen Tisch für zwei, bitte.', ['tisch', 'zwei|2']],
      es: ['Una mesa para dos, por favor.', ['mesa', 'dos|2']],
      fr: ['Une table pour deux, s’il vous plaît.', ['table', 'deux|2']],
      zh: ['两位，谢谢。', ['两位|两个人|2位|二位']],
      uk: ['Столик на двох, будь ласка.', ['столик*', 'двох|2']],
      lv: ['Galdiņu diviem, lūdzu.', ['gald*', 'diviem|2']] });

  X('c28', 2,
    { en: 'You meet someone at a party and want to keep chatting.', pl: 'Poznajesz kogoś na imprezie i chcesz dalej rozmawiać.', de: 'Du lernst auf einer Party jemanden kennen und willst weiterreden.', es: 'Conoces a alguien en una fiesta y quieres seguir hablando.', fr: 'Tu rencontres quelqu’un à une fête et tu veux continuer à discuter.', zh: '你在聚会上认识了一个人，想继续聊。', uk: 'Ти знайомишся з кимось на вечірці й хочеш продовжити розмову.', lv: 'Tu ballītē iepazīsties ar kādu un gribi turpināt sarunu.' },
    { en: ['So, what do you do for a living?', ['what do you do', 'living|work|job']],
      pl: ['A czym się zajmujesz?', ['czym', 'zajmuj*|pracuj*']],
      de: ['Und was machst du beruflich?', ['was machst du', 'beruflich|arbeit*']],
      es: ['¿Y a qué te dedicas?', ['dedicas|trabajas']],
      fr: ['Et tu fais quoi dans la vie ?', ['fais quoi|que fais tu', 'dans la vie|comme travail|métier']],
      zh: ['你是做什么工作的？', ['做什么', '工作']],
      uk: ['А чим ти займаєшся?', ['чим', 'займаєш*|працюєш']],
      lv: ['Ar ko tu nodarbojies?', ['ar ko', 'nodarboj*|strādā']] });

  X('c29', 3,
    { en: 'Friends ask what you think about a trip idea.', pl: 'Znajomi pytają, co myślisz o pomyśle na wyjazd.', de: 'Freunde fragen, was du von einer Reiseidee hältst.', es: 'Tus amigos te preguntan qué opinas de un plan de viaje.', fr: 'Des amis te demandent ce que tu penses d’un projet de voyage.', zh: '朋友问你觉得这个旅行计划怎么样。', uk: 'Друзі питають, що ти думаєш про ідею поїздки.', lv: 'Draugi jautā, ko tu domā par ceļojuma ideju.' },
    { en: ['In my opinion, it’s a great idea.', ['opinion|i think', 'great|good', 'idea']],
      pl: ['Moim zdaniem to świetny pomysł.', ['moim zdaniem|myślę', 'świetn*|dobr*|super', 'pomysł*']],
      de: ['Meiner Meinung nach ist das eine tolle Idee.', ['meinung|finde|denke', 'toll*|gut*|super', 'idee']],
      es: ['En mi opinión, es una idea genial.', ['opinión|creo|pienso', 'genial|buena|estupenda', 'idea']],
      fr: ['À mon avis, c’est une super idée.', ['à mon avis|je pense|je trouve', 'super|bonne|excellente', 'idée']],
      zh: ['我觉得这是个好主意。', ['我觉得|我认为', '好主意|好想法|不错']],
      uk: ['На мою думку, це чудова ідея.', ['на мою думку|я думаю|вважаю', 'чудов*|гарн*|добр*', 'ідея|ідею']],
      lv: ['Manuprāt, tā ir lieliska ideja.', ['manuprāt|man šķiet|es domāju', 'lielisk*|lab*', 'ideja|ideju']] });

  X('c30', 3,
    { en: 'A colleague invites you to a party, but you’re busy.', pl: 'Ktoś z pracy zaprasza cię na imprezę, ale masz inne plany.', de: 'Jemand aus dem Team lädt dich zu einer Party ein, aber du hast keine Zeit.', es: 'Un compañero te invita a una fiesta, pero no tienes tiempo.', fr: 'Un collègue t’invite à une fête, mais tu n’es pas libre.', zh: '同事邀请你参加聚会，但你没空。', uk: 'Колега запрошує тебе на вечірку, але ти не маєш часу.', lv: 'Kolēģis tevi aicina uz ballīti, bet tev nav laika.' },
    { en: ['Thanks for the invitation, but I can’t make it.', ['thanks|thank you', 'invitation|inviting', 'cannot|unfortunately']],
      pl: ['Dzięki za zaproszenie, ale nie dam rady.', ['dzięk*', 'zaprosz*', 'nie dam rady|nie mogę|niestety']],
      de: ['Danke für die Einladung, aber ich kann leider nicht.', ['danke', 'einladung', 'kann leider nicht|kann nicht|leider']],
      es: ['Gracias por la invitación, pero no puedo ir.', ['gracias', 'invitación', 'no puedo|lo siento']],
      fr: ['Merci pour l’invitation, mais je ne peux pas venir.', ['merci', 'invitation', 'peux pas|pourrai pas|malheureusement']],
      zh: ['谢谢你的邀请，但我去不了。', ['谢谢', '邀请', '去不了|不能去|没空']],
      uk: ['Дякую за запрошення, але я не зможу.', ['дяку*', 'запрошен*', 'не зможу|не можу|на жаль']],
      lv: ['Paldies par ielūgumu, bet es nevarēšu.', ['paldies', 'ielūgum*', 'nevarēšu|nevaru|diemžēl']] });

  X('c31', 1,
    { en: 'Your suitcase is stuck on the stairs.', pl: 'Twoja walizka utknęła na schodach.', de: 'Dein Koffer steckt auf der Treppe fest.', es: 'Tu maleta se ha quedado atascada en la escalera.', fr: 'Ta valise est coincée dans l’escalier.', zh: '你的行李箱卡在楼梯上了。', uk: 'Твоя валіза застрягла на сходах.', lv: 'Tavs koferis iestrēdzis uz kāpnēm.' },
    { en: ['Excuse me, could you help me, please?', ['help', 'please|excuse me']],
      pl: ['Przepraszam, czy możesz mi pomóc?', ['pomóc|pomoż*', 'przeprasz*|proszę']],
      de: ['Entschuldigung, können Sie mir bitte helfen?', ['helfen', 'bitte|entschuldig*']],
      es: ['Perdone, ¿me puede ayudar?', ['ayudar|ayuda*', 'perdon*|por favor|disculp*']],
      fr: ['Excusez-moi, vous pouvez m’aider ?', ['aider', 'excus*|pardon|s il vous plaît']],
      zh: ['不好意思，能帮我一下吗？', ['帮']],
      uk: ['Вибачте, можете мені допомогти?', ['допомог*', 'вибач*|будь ласка|перепрош*']],
      lv: ['Atvainojiet, vai varat man palīdzēt?', ['palīdz*', 'atvainoj*|lūdzu']] });

  X('c32', 3,
    { en: 'The restaurant bill is higher than it should be.', pl: 'Rachunek w restauracji jest wyższy, niż powinien.', de: 'Die Rechnung im Restaurant ist höher, als sie sein sollte.', es: 'La cuenta del restaurante es más alta de lo que debería.', fr: 'L’addition au restaurant est plus élevée qu’elle ne devrait.', zh: '餐厅的账单比应付的多。', uk: 'Рахунок у ресторані більший, ніж має бути.', lv: 'Rēķins restorānā ir lielāks, nekā vajadzētu.' },
    { en: ['Excuse me, I think there’s a mistake on the bill.', ['mistake|error|wrong', 'bill|check']],
      pl: ['Przepraszam, chyba jest błąd w rachunku.', ['błąd|pomyłk*', 'rachun*']],
      de: ['Entschuldigung, ich glaube, in der Rechnung ist ein Fehler.', ['fehler|falsch', 'rechnung']],
      es: ['Perdone, creo que hay un error en la cuenta.', ['error|equivoca*', 'cuenta']],
      fr: ['Excusez-moi, je crois qu’il y a une erreur dans l’addition.', ['erreur', 'addition']],
      zh: ['不好意思，账单好像算错了。', ['算错|错了|有误|不对', '账单']],
      uk: ['Вибачте, здається, у рахунку помилка.', ['помилк*', 'рахун*']],
      lv: ['Atvainojiet, šķiet, rēķinā ir kļūda.', ['kļūd*', 'rēķin*']] });

  X('c33', 1,
    { en: 'A local tells you the museum is “straight ahead”.', pl: 'Ktoś mówi ci, że muzeum jest „prosto”.', de: 'Jemand sagt dir, das Museum sei „geradeaus“.', es: 'Alguien te dice que el museo está «todo recto».', fr: 'Quelqu’un te dit que le musée est « tout droit ».', zh: '当地人告诉你博物馆就在前面。', uk: 'Місцевий каже, що музей «прямо».', lv: 'Vietējais saka, ka muzejs ir “taisni uz priekšu”.' },
    { en: ['Is it far from here?', ['far']],
      pl: ['Czy to daleko stąd?', ['daleko']],
      de: ['Ist das weit von hier?', ['weit']],
      es: ['¿Está lejos de aquí?', ['lejos']],
      fr: ['C’est loin d’ici ?', ['loin']],
      zh: ['离这儿远吗？', ['远']],
      uk: ['Це далеко звідси?', ['далеко']],
      lv: ['Vai tas ir tālu no šejienes?', ['tālu']] });

  X('c34', 3,
    { en: 'Hotel reception. Your room is far too hot.', pl: 'Recepcja hotelu. W pokoju jest bardzo gorąco.', de: 'Hotelrezeption. In deinem Zimmer ist es viel zu warm.', es: 'Recepción del hotel. En tu habitación hace muchísimo calor.', fr: 'Réception de l’hôtel. Il fait beaucoup trop chaud dans ta chambre.', zh: '酒店前台。你的房间太热了。', uk: 'Рецепція готелю. У твоєму номері дуже спекотно.', lv: 'Viesnīcas reģistratūra. Tavā istabā ir pārāk karsts.' },
    { en: ['The air conditioning in my room isn’t working.', ['air conditioning|aircon|air con', 'room', 'not working|does not work|broken']],
      pl: ['Klimatyzacja w moim pokoju nie działa.', ['klimatyzac*', 'pokoj*|pokój', 'nie działa|zepsut*']],
      de: ['Die Klimaanlage in meinem Zimmer funktioniert nicht.', ['klimaanlage', 'zimmer', 'funktioniert nicht|geht nicht|kaputt']],
      es: ['El aire acondicionado de mi habitación no funciona.', ['aire', 'habitación', 'no funciona|roto|estropeado']],
      fr: ['La climatisation de ma chambre ne marche pas.', ['climatisation|clim', 'chambre', 'marche pas|fonctionne pas|en panne']],
      zh: ['我房间的空调坏了。', ['空调', '房间', '坏了|不工作|不能用|不制冷']],
      uk: ['У моєму номері не працює кондиціонер.', ['кондиціонер*', 'номер*|кімнат*', 'не працює|зламав*']],
      lv: ['Manā istabā nedarbojas kondicionieris.', ['kondicionier*', 'istab*', 'nedarbojas|nestrādā|salūzis']] });

  // ---------------- odpowiedz po swojemu ----------------

  X('r09', 1,
    { en: 'A shop assistant walks up to you.', pl: 'Podchodzi do ciebie sprzedawca.', de: 'Ein Verkäufer kommt auf dich zu.', es: 'Un dependiente se te acerca.', fr: 'Un vendeur s’approche de toi.', zh: '店员向你走过来。', uk: 'До тебе підходить продавець.', lv: 'Pie tevis pienāk pārdevējs.' },
    { en: ['Can I help you?', 'Yes, I’m looking for a jacket.', ['looking|need|want|just|no|yes|thanks']],
      pl: ['W czym mogę pomóc?', 'Szukam kurtki.', ['szukam|potrzebuj*|chcę|tylko|nie|dzięk*|tak']],
      de: ['Kann ich Ihnen helfen?', 'Ja, ich suche eine Jacke.', ['suche|brauche|möchte|nur|nein|ja|danke']],
      es: ['¿Le puedo ayudar?', 'Sí, busco una chaqueta.', ['busco|necesito|quiero|solo|no|sí|gracias']],
      fr: ['Je peux vous aider ?', 'Oui, je cherche une veste.', ['cherche|voudrais|veux|juste|non|oui|merci']],
      zh: ['需要帮忙吗？', '我想找一件夹克。', ['找|想要|要|看看|不用|谢谢']],
      uk: ['Чим можу допомогти?', 'Я шукаю куртку.', ['шукаю|потрібн*|хочу|просто|ні|дяку*|так']],
      lv: ['Vai varu palīdzēt?', 'Jā, es meklēju jaku.', ['meklēju|vajag|gribu|tikai|nē|jā|paldies']] });

  X('r10', 1,
    { en: 'You’re visiting a friend’s home.', pl: 'Jesteś w gościach u znajomych.', de: 'Du bist bei Freunden zu Besuch.', es: 'Estás de visita en casa de unos amigos.', fr: 'Tu es en visite chez des amis.', zh: '你去朋友家做客。', uk: 'Ти в гостях у друзів.', lv: 'Tu esi ciemos pie draugiem.' },
    { en: ['Would you like something to drink?', 'Yes, some water, please.', ['water|tea|coffee|juice|yes|no|please|thanks|thank you']],
      pl: ['Napijesz się czegoś?', 'Tak, poproszę wodę.', ['wod*|herbat*|kaw*|sok*|tak|nie|poprosz*|dzięk*']],
      de: ['Möchtest du etwas trinken?', 'Ja, ein Wasser, bitte.', ['wasser|tee|kaffee|saft|ja|nein|bitte|danke']],
      es: ['¿Quieres tomar algo?', 'Sí, un poco de agua, por favor.', ['agua|té|café|zumo|sí|no|por favor|gracias']],
      fr: ['Tu veux boire quelque chose ?', 'Oui, un verre d’eau, s’il te plaît.', ['eau|thé|café|jus|oui|non|merci|s il te plaît']],
      zh: ['你想喝点什么？', '给我一杯水吧，谢谢。', ['水|茶|咖啡|果汁|不用|谢谢|好']],
      uk: ['Хочеш щось випити?', 'Так, води, будь ласка.', ['вод*|чаю|чай|кав*|сік|так|ні|будь ласка|дяку*']],
      lv: ['Vai gribi kaut ko iedzert?', 'Jā, ūdeni, lūdzu.', ['ūden*|tēj*|kafij*|sul*|jā|nē|lūdzu|paldies']] });

  X('r11', 2,
    { en: 'Hotel check-in.', pl: 'Zameldowanie w hotelu.', de: 'Check-in im Hotel.', es: 'Registro en el hotel.', fr: 'Arrivée à l’hôtel.', zh: '酒店入住登记。', uk: 'Заселення в готель.', lv: 'Reģistrēšanās viesnīcā.' },
    { en: ['How long are you staying?', 'For one week.', ['week|weeks|day|days|night|nights|month|weekend']],
      pl: ['Na jak długo zostaje pan lub pani?', 'Na tydzień.', ['tydzie*|tygod*|dzie*|dni|noc*|miesi*|weekend']],
      de: ['Wie lange bleiben Sie?', 'Eine Woche.', ['woche*|tag*|nacht|nächte|monat*|wochenende']],
      es: ['¿Cuánto tiempo se queda?', 'Una semana.', ['semana*|día*|noche*|mes*|fin de semana']],
      fr: ['Vous restez combien de temps ?', 'Une semaine.', ['semaine*|jour*|nuit*|mois|week end']],
      zh: ['您要住几天？', '住一个星期。', ['星期|周|天|晚|月']],
      uk: ['Надовго ви до нас?', 'На тиждень.', ['тижд*|тижн*|день|дні|днів|ніч*|ночі|місяц*']],
      lv: ['Cik ilgi jūs paliksiet?', 'Vienu nedēļu.', ['nedēļ*|dien*|nakt*|mēnes*']] });

  X('r12', 2,
    { en: 'Small talk at a wedding.', pl: 'Rozmowa na weselu.', de: 'Smalltalk auf einer Hochzeit.', es: 'Charla en una boda.', fr: 'Petite conversation à un mariage.', zh: '在婚礼上闲聊。', uk: 'Розмова на весіллі.', lv: 'Saruna kāzās.' },
    { en: ['So, what do you do?', 'I work in an office.', ['work|student|study|studying|job|i am|retired']],
      pl: ['A czym się zajmujesz?', 'Pracuję w biurze.', ['pracuj*|studiuj*|jestem|uczę|emeryt*']],
      de: ['Und was machst du so?', 'Ich arbeite in einem Büro.', ['arbeite|studiere|bin|lerne|rente']],
      es: ['¿Y a qué te dedicas?', 'Trabajo en una oficina.', ['trabajo|estudio|soy|jubilad*']],
      fr: ['Et tu fais quoi dans la vie ?', 'Je travaille dans un bureau.', ['travaille|étudie|suis|retraité*']],
      zh: ['你是做什么的？', '我在办公室工作。', ['工作|上班|学生|上学|退休|我是']],
      uk: ['А чим ти займаєшся?', 'Я працюю в офісі.', ['працюю|навчаюся|вчуся|студент*|пенсі*|я']],
      lv: ['Ar ko tu nodarbojies?', 'Es strādāju birojā.', ['strādāju|studēju|mācos|esmu|pensij*']] });

  X('r13', 2,
    { en: 'The doctor examines you.', pl: 'Lekarz cię bada.', de: 'Die Ärztin untersucht dich.', es: 'La médica te examina.', fr: 'Le médecin t’examine.', zh: '医生在给你检查。', uk: 'Лікар тебе оглядає.', lv: 'Ārsts tevi izmeklē.' },
    { en: ['Where does it hurt?', 'My back hurts.', ['back|head|stomach|throat|leg|arm|tooth|chest|knee|ear|here|hurts']],
      pl: ['Gdzie boli?', 'Bolą mnie plecy.', ['plec*|głow*|brzuch*|gardł*|nog*|ręk*|ząb|zęb*|kolan*|ucho|tutaj|tu|boli|bolą']],
      de: ['Wo tut es weh?', 'Mein Rücken tut weh.', ['rücken|kopf|bauch|hals|bein|arm|zahn|knie|ohr|hier|tut weh']],
      es: ['¿Dónde le duele?', 'Me duele la espalda.', ['espalda|cabeza|estómago|garganta|pierna|brazo|muela|rodilla|oído|aquí|duele']],
      fr: ['Où avez-vous mal ?', 'J’ai mal au dos.', ['dos|tête|ventre|gorge|jambe|bras|dent|genou|oreille|ici|mal']],
      zh: ['哪里疼？', '我背疼。', ['背|头|肚子|胃|嗓子|喉咙|腿|胳膊|牙|膝盖|耳朵|这里|这儿|疼|痛']],
      uk: ['Де болить?', 'У мене болить спина.', ['спин*|голов*|живіт|живот*|горл*|ног*|рук*|зуб*|колін*|вух*|тут|болить']],
      lv: ['Kur sāp?', 'Man sāp mugura.', ['mugur*|galv*|vēder*|kakl*|kāj*|rok*|zob*|ceļ*|aus*|šeit|sāp']] });

  X('r14', 2,
    { en: 'A waiter comes to your table.', pl: 'Kelner podchodzi do stolika.', de: 'Die Bedienung kommt an deinen Tisch.', es: 'El camarero se acerca a tu mesa.', fr: 'Le serveur vient à ta table.', zh: '服务员来到你的桌前。', uk: 'Офіціант підходить до твого столика.', lv: 'Viesmīlis pienāk pie tava galdiņa.' },
    { en: ['Are you ready to order?', 'Yes, I’ll have the soup, please.', ['have|like|get|take|not yet|minute|moment|ready']],
      pl: ['Mogę przyjąć zamówienie?', 'Tak, poproszę zupę.', ['poprosz*|wezm*|chcę|jeszcze nie|chwil*|moment*|tak']],
      de: ['Haben Sie schon gewählt?', 'Ja, ich nehme die Suppe.', ['nehme|hätte gern|möchte|noch nicht|moment|ja']],
      es: ['¿Ya saben qué van a pedir?', 'Sí, para mí la sopa, por favor.', ['para mí|quiero|quería|tomo|todavía no|momento|sí']],
      fr: ['Vous avez choisi ?', 'Oui, je vais prendre la soupe.', ['prendre|prends|voudrais|pas encore|moment|oui']],
      zh: ['您要点什么？', '我要一碗汤。', ['我要|来|给我|还没|等一下|稍等']],
      uk: ['Ви вже обрали?', 'Так, мені суп, будь ласка.', ['мені|візьму|хочу|ще ні|хвилин*|так']],
      lv: ['Vai esat izvēlējušies?', 'Jā, man zupu, lūdzu.', ['man|ņemšu|gribu|vēl nē|mirkl*|jā']] });

  X('r15', 2,
    { en: 'In the middle of dinner, the waiter checks on you.', pl: 'W trakcie kolacji kelner pyta, czy wszystko w porządku.', de: 'Mitten im Essen fragt die Bedienung nach.', es: 'A mitad de la cena, el camarero pregunta.', fr: 'Au milieu du repas, le serveur vient demander.', zh: '吃到一半，服务员来问情况。', uk: 'Посеред вечері офіціант цікавиться, чи все гаразд.', lv: 'Vakariņu laikā viesmīlis apjautājas.' },
    { en: ['Is everything okay with your meal?', 'Yes, it’s delicious, thank you.', ['yes|delicious|good|great|lovely|fine|tasty|thank|thanks|perfect|not really']],
      pl: ['Czy wszystko smakuje?', 'Tak, pyszne, dziękuję.', ['tak|pyszn*|smaczn*|dobr*|świetn*|dzięk*|super']],
      de: ['Schmeckt es Ihnen?', 'Ja, sehr lecker, danke.', ['ja|lecker|gut|super|köstlich|danke|prima']],
      es: ['¿Está todo bien?', 'Sí, está buenísimo, gracias.', ['sí|buenísimo|bueno|rico|delicioso|genial|gracias|perfecto']],
      fr: ['Tout se passe bien ?', 'Oui, c’est délicieux, merci.', ['oui|délicieux|bon|très bien|parfait|merci|super']],
      zh: ['菜还满意吗？', '很好吃，谢谢。', ['好吃|不错|很好|满意|谢谢|好']],
      uk: ['Вам усе подобається?', 'Так, дуже смачно, дякую.', ['так|смачн*|чудов*|добр*|дяку*|все гаразд']],
      lv: ['Vai viss garšo?', 'Jā, ļoti garšīgi, paldies.', ['jā|garšīg*|garšo|lab*|lielisk*|paldies']] });

  X('r16', 2,
    { en: 'A friendly tourist chats with you in the old town.', pl: 'Sympatyczny turysta zagaduje cię na starówce.', de: 'Ein freundlicher Tourist plaudert mit dir in der Altstadt.', es: 'Un turista simpático charla contigo en el casco antiguo.', fr: 'Un touriste sympa discute avec toi dans la vieille ville.', zh: '一位友好的游客在老城区和你聊天。', uk: 'Привітний турист заговорює з тобою в старому місті.', lv: 'Draudzīgs tūrists vecpilsētā sāk ar tevi sarunu.' },
    { en: ['Have you been here before?', 'No, it’s my first time.', ['no|yes|first time|before|never|once|twice|many times']],
      pl: ['Czy to twój pierwszy raz tutaj?', 'Tak, pierwszy raz.', ['tak|nie|pierwsz*|już|nigdy|kilka razy|drugi']],
      de: ['Warst du schon mal hier?', 'Nein, ich bin zum ersten Mal hier.', ['nein|ja|ersten mal|erste mal|schon|nie|oft|einmal']],
      es: ['¿Habías estado aquí antes?', 'No, es mi primera vez.', ['no|sí|primera vez|antes|nunca|varias veces|una vez']],
      fr: ['C’est ta première fois ici ?', 'Oui, c’est la première fois.', ['oui|non|première fois|déjà|jamais|plusieurs fois']],
      zh: ['你以前来过这里吗？', '没有，这是第一次。', ['没有|来过|第一次|没来过|好几次|一次']],
      uk: ['Ти тут уперше?', 'Так, уперше.', ['так|ні|уперше|вперше|вже|кілька разів|ніколи']],
      lv: ['Vai tu šeit esi pirmo reizi?', 'Jā, pirmo reizi.', ['jā|nē|pirmo reizi|jau|vairākas reizes|nekad']] });

  X('r17', 3,
    { en: 'Monday morning. A colleague makes small talk.', pl: 'Poniedziałek rano. Ktoś z pracy zagaduje.', de: 'Montagmorgen. Jemand aus dem Team macht Smalltalk.', es: 'Lunes por la mañana. Un compañero te da conversación.', fr: 'Lundi matin. Un collègue fait la conversation.', zh: '周一早上，同事和你闲聊。', uk: 'Понеділок, ранок. Колега заводить розмову.', lv: 'Pirmdienas rīts. Kolēģis sāk sarunu.' },
    { en: ['What did you do at the weekend?', 'I visited my family.', ['visited|went|was|stayed|watched|met|saw|nothing|relaxed|rested|played|cooked|read|slept']],
      pl: ['Jak minął weekend?', 'Super! Spotkanie z rodziną i dużo odpoczynku.', ['dobrze|super|spokojn*|świetn*|rodzin*|odpocz*|nic|fajn*|nudn*|spotkan*']],
      de: ['Was hast du am Wochenende gemacht?', 'Ich habe meine Familie besucht.', ['besucht|war|waren|gemacht|gesehen|getroffen|nichts|ausgeruht|gefahren|gegangen|geschlafen|gespielt']],
      es: ['¿Qué hiciste el fin de semana?', 'Visité a mi familia.', ['visité|fui|estuve|vi|quedé|nada|descansé|jugué|cociné|leí|dormí']],
      fr: ['Tu as fait quoi ce week-end ?', 'J’ai rendu visite à ma famille.', ['rendu visite|suis allé*|ai vu|ai fait|rien|reposé*|resté*|joué|dormi|regardé|famille']],
      zh: ['你周末做了什么？', '我去看了我的家人。', ['去|看了|见了|在家|休息|没做什么|什么都没|玩|睡']],
      uk: ['Як минули вихідні?', 'Чудово, був час для родини.', ['чудово|добре|нормально|родин*|відпоч*|нічого|спокійно|весело']],
      lv: ['Ko tu darīji nedēļas nogalē?', 'Es apciemoju ģimeni.', ['apciemoju|biju|braucu|gāju|redzēju|satiku|neko|atpūtos|skatījos|gulēju|spēlēju']] });

  X('r18', 3,
    { en: 'Job interview, second question.', pl: 'Rozmowa o pracę, drugie pytanie.', de: 'Vorstellungsgespräch, zweite Frage.', es: 'Entrevista de trabajo, segunda pregunta.', fr: 'Entretien d’embauche, deuxième question.', zh: '面试的第二个问题。', uk: 'Співбесіда, друге питання.', lv: 'Darba intervija, otrais jautājums.' },
    { en: ['Can you tell me about your experience?', 'I have three years of experience in sales.', ['year|years|experience|worked|work|i have|i am|i was']],
      pl: ['Proszę opowiedzieć o swoim doświadczeniu.', 'Mam trzy lata doświadczenia w sprzedaży.', ['lat*|rok*|doświadcz*|pracuj*|pracował*|mam']],
      de: ['Erzählen Sie etwas über Ihre Erfahrung.', 'Ich habe drei Jahre Erfahrung im Verkauf.', ['jahr*|erfahrung|gearbeitet|arbeite|habe']],
      es: ['Hábleme de su experiencia.', 'Tengo tres años de experiencia en ventas.', ['año*|experiencia|trabajé|trabajo|tengo']],
      fr: ['Parlez-moi de votre expérience.', 'J’ai trois ans d’expérience dans la vente.', ['ans|années|expérience|travaillé|travaille']],
      zh: ['请介绍一下你的工作经验。', '我有三年销售经验。', ['年|经验|做过|工作']],
      uk: ['Розкажіть про свій досвід.', 'Маю три роки досвіду в продажах.', ['рок*|років|досвід*|працю*|працював*|маю']],
      lv: ['Pastāstiet par savu pieredzi.', 'Man ir trīs gadu pieredze pārdošanā.', ['gad*|pieredz*|strādāj*']] });

  X('r19', 2,
    { en: 'You arrive at a restaurant you booked.', pl: 'Przychodzisz do restauracji, w której masz rezerwację.', de: 'Du kommst in ein Restaurant, in dem du reserviert hast.', es: 'Llegas a un restaurante donde has reservado.', fr: 'Tu arrives dans un restaurant où tu as réservé.', zh: '你来到预订好的餐厅。', uk: 'Ти приходиш у ресторан, де в тебе є бронювання.', lv: 'Tu ierodies restorānā, kur tev ir rezervācija.' },
    { en: ['Do you have a reservation?', 'Yes, under the name Nowak.', ['yes|no|name|under|booked|reservation']],
      pl: ['Czy jest rezerwacja?', 'Tak, na nazwisko Nowak.', ['tak|nie|nazwisk*|rezerwac*']],
      de: ['Haben Sie reserviert?', 'Ja, auf den Namen Nowak.', ['ja|nein|namen|name|reserviert']],
      es: ['¿Tiene reserva?', 'Sí, a nombre de Nowak.', ['sí|no|nombre|reserva*']],
      fr: ['Vous avez réservé ?', 'Oui, au nom de Nowak.', ['oui|non|nom|réservé*|réservation']],
      zh: ['您有预订吗？', '有，名字是诺瓦克。', ['有|没有|名字|姓|预订|订了']],
      uk: ['У вас є бронювання?', 'Так, на прізвище Новак.', ['так|ні|прізвищ*|ім’я|бронюв*']],
      lv: ['Vai jums ir rezervācija?', 'Jā, uz Novaka vārda.', ['jā|nē|vārd*|uzvārd*|rezervāc*']] });

  X('r20', 2,
    { en: 'A long queue at the post office.', pl: 'Długa kolejka na poczcie.', de: 'Eine lange Schlange auf der Post.', es: 'Una cola larga en Correos.', fr: 'Une longue file d’attente à la poste.', zh: '邮局里排着长队。', uk: 'Довга черга на пошті.', lv: 'Gara rinda pastā.' },
    { en: ['Sorry, are you in the queue?', 'Yes, I’m next.', ['yes|no|next|queue|line|waiting|after you|go ahead']],
      pl: ['Przepraszam, czy to kolejka?', 'Tak, teraz moja kolej.', ['tak|nie|kolej*|czekam|proszę|następn*']],
      de: ['Entschuldigung, stehen Sie an?', 'Ja, ich bin als Nächstes dran.', ['ja|nein|dran|nächste*|warte|bitte']],
      es: ['Perdone, ¿está en la cola?', 'Sí, voy yo ahora.', ['sí|no|cola|voy|espero|esperando|pase']],
      fr: ['Pardon, vous faites la queue ?', 'Oui, c’est mon tour après.', ['oui|non|queue|tour|attends|allez y|passez']],
      zh: ['请问，你在排队吗？', '是的，下一个就是我。', ['是|在排|对|下一个|不是|没有|你先']],
      uk: ['Вибачте, ви в черзі?', 'Так, зараз моя черга.', ['так|ні|черг*|чекаю|проходьте']],
      lv: ['Atvainojiet, vai jūs stāvat rindā?', 'Jā, tagad ir mana kārta.', ['jā|nē|rind*|kārt*|gaidu|lūdzu']] });

  X('r21', 3,
    { en: 'Job interview. The hardest question.', pl: 'Rozmowa o pracę. Najtrudniejsze pytanie.', de: 'Vorstellungsgespräch. Die schwierigste Frage.', es: 'Entrevista de trabajo. La pregunta más difícil.', fr: 'Entretien d’embauche. La question la plus difficile.', zh: '面试中最难的问题。', uk: 'Співбесіда. Найскладніше питання.', lv: 'Darba intervija. Grūtākais jautājums.' },
    { en: ['Why do you want this job?', 'Because I love working with people.', ['because|like|love|want|interest*|enjoy|passion*|good at']],
      pl: ['Dlaczego ta praca?', 'Bo lubię pracować z ludźmi.', ['bo|ponieważ|lubię|chcę|interesuj*|kocham|pasj*']],
      de: ['Warum möchten Sie diesen Job?', 'Weil ich gern mit Menschen arbeite.', ['weil|gern*|interessier*|möchte|liebe|spaß']],
      es: ['¿Por qué quiere este trabajo?', 'Porque me encanta trabajar con personas.', ['porque|me gusta|me encanta|quiero|interes*|pasión']],
      fr: ['Pourquoi voulez-vous ce poste ?', 'Parce que j’aime travailler avec les gens.', ['parce que|car|aime|adore|veux|intéress*|passion*']],
      zh: ['你为什么想要这份工作？', '因为我喜欢和人打交道。', ['因为|喜欢|想|感兴趣|热爱']],
      uk: ['Чому ви хочете цю роботу?', 'Бо я люблю працювати з людьми.', ['бо|тому що|оскільки|люблю|подобається|хочу|цікав*']],
      lv: ['Kāpēc jūs vēlaties šo darbu?', 'Jo man patīk strādāt ar cilvēkiem.', ['jo|tāpēc|patīk|gribu|vēlos|interes*|mīlu']] });

  X('r22', 2,
    { en: 'A friend wants to meet up this week.', pl: 'Znajomy chce się spotkać w tym tygodniu.', de: 'Ein Freund will dich diese Woche treffen.', es: 'Un amigo quiere quedar esta semana.', fr: 'Un ami veut te voir cette semaine.', zh: '朋友想这周和你见面。', uk: 'Друг хоче зустрітися цього тижня.', lv: 'Draugs grib satikties šonedēļ.' },
    { en: ['When are you free?', 'I’m free on Saturday.', ['monday|tuesday|wednesday|thursday|friday|saturday|sunday|tomorrow|weekend|evening|morning|afternoon|tonight|any time|free']],
      pl: ['Kiedy masz czas?', 'Mam czas w sobotę.', ['poniedział*|wtor*|środ*|czwart*|piąt*|sobot*|niedziel*|jutro|weekend*|wieczor*|rano|zawsze|czas']],
      de: ['Wann hast du Zeit?', 'Ich habe am Samstag Zeit.', ['montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|morgen|wochenende|abend|zeit|immer']],
      es: ['¿Cuándo tienes tiempo?', 'Tengo tiempo el sábado.', ['lunes|martes|miércoles|jueves|viernes|sábado|domingo|mañana|fin de semana|tarde|noche|tiempo|libre']],
      fr: ['Tu es libre quand ?', 'Je suis libre samedi.', ['lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|demain|week end|soir|matin|libre']],
      zh: ['你什么时候有空？', '我周六有空。', ['周|星期|明天|今晚|晚上|上午|下午|有空|都行']],
      uk: ['Коли тобі зручно?', 'Мені зручно в суботу.', ['понеділ*|вівтор*|серед*|четвер|п’ятниц*|субот*|неділ*|завтра|вихідн*|увечері|вранці|зручно|будь коли']],
      lv: ['Kad tev ir laiks?', 'Man ir laiks sestdien.', ['pirmdien*|otrdien*|trešdien*|ceturtdien*|piektdien*|sestdien*|svētdien*|rīt|nedēļas nogal*|vakar*|laiks']] });

  X('r23', 1,
    { en: 'A stranger starts talking to you in this language.', pl: 'Obca osoba zaczyna mówić do ciebie w tym języku.', de: 'Eine fremde Person spricht dich in dieser Sprache an.', es: 'Un desconocido te habla en este idioma.', fr: 'Un inconnu te parle dans cette langue.', zh: '一个陌生人用这种语言和你说话。', uk: 'Незнайомець заговорює до тебе цією мовою.', lv: 'Svešinieks uzrunā tevi šajā valodā.' },
    { en: ['Do you speak English?', 'Yes, a little.', ['yes|little|bit|no|some|of course|sure|fluent*']],
      pl: ['Mówisz po polsku?', 'Tak, trochę.', ['tak|trochę|troszkę|nie|oczywiście|słabo|dobrze']],
      de: ['Sprichst du Deutsch?', 'Ja, ein bisschen.', ['ja|bisschen|wenig|nein|natürlich|etwas']],
      es: ['¿Hablas español?', 'Sí, un poco.', ['sí|poco|no|claro|algo']],
      fr: ['Tu parles français ?', 'Oui, un peu.', ['oui|peu|non|bien sûr']],
      zh: ['你会说中文吗？', '会一点。', ['会|一点|不会|一些']],
      uk: ['Ти розмовляєш українською?', 'Так, трохи.', ['так|трохи|ні|звісно|звичайно|трішки']],
      lv: ['Vai tu runā latviski?', 'Jā, mazliet.', ['jā|mazliet|nedaudz|nē|protams']] });

  X('r24', 2,
    { en: 'In a full café, someone points at the chair next to you.', pl: 'W pełnej kawiarni ktoś wskazuje krzesło obok ciebie.', de: 'Im vollen Café zeigt jemand auf den Stuhl neben dir.', es: 'En una cafetería llena, alguien señala la silla junto a ti.', fr: 'Dans un café plein, quelqu’un montre la chaise à côté de toi.', zh: '咖啡馆坐满了，有人指着你旁边的椅子。', uk: 'У переповненій кав’ярні хтось показує на стілець поруч із тобою.', lv: 'Pilnā kafejnīcā kāds norāda uz krēslu tev blakus.' },
    { en: ['Is it okay if I sit here?', 'Of course, go ahead.', ['of course|sure|yes|go ahead|please|sorry|taken|no problem']],
      pl: ['Mogę się dosiąść?', 'Jasne, proszę bardzo.', ['jasne|oczywiście|tak|proszę|przepraszam|zajęte|śmiało']],
      de: ['Darf ich mich hier hinsetzen?', 'Klar, gerne.', ['klar|natürlich|ja|gern*|bitte|leider|besetzt']],
      es: ['¿Puedo sentarme aquí?', 'Claro, adelante.', ['claro|sí|adelante|por supuesto|perdona|ocupad*']],
      fr: ['Je peux m’asseoir ici ?', 'Bien sûr, allez-y.', ['bien sûr|oui|allez y|vas y|je vous en prie|désolé*|pris|prise']],
      zh: ['我可以坐这儿吗？', '当然可以，请坐。', ['当然|可以|请坐|请|不好意思|有人']],
      uk: ['Можна я тут сяду?', 'Звісно, сідайте.', ['звісно|звичайно|так|сідайте|будь ласка|вибачте|зайнято']],
      lv: ['Vai drīkstu šeit apsēsties?', 'Protams, lūdzu.', ['protams|jā|lūdzu|atvainojiet|aizņemts|drīkst']] });

  X('r25', 3,
    { en: 'Your manager asks your opinion in a meeting.', pl: 'Szefowa pyta na zebraniu o twoje zdanie.', de: 'Deine Chefin fragt dich in der Besprechung nach deiner Meinung.', es: 'Tu jefa te pide tu opinión en una reunión.', fr: 'Ta cheffe te demande ton avis en réunion.', zh: '经理在会上问你的看法。', uk: 'Керівниця на нараді питає твою думку.', lv: 'Vadītāja sapulcē jautā tavu viedokli.' },
    { en: ['What do you think about the new plan?', 'I think it’s a good idea, but we need more time.', ['think|good|idea|not sure|like|great|agree|disagree|but|need']],
      pl: ['Co sądzisz o nowym planie?', 'Myślę, że to dobry pomysł, ale potrzebujemy więcej czasu.', ['myślę|sądzę|uważam|dobr*|pomysł*|nie wiem|ale|zgadzam*']],
      de: ['Was halten Sie vom neuen Plan?', 'Ich finde die Idee gut, aber wir brauchen mehr Zeit.', ['finde|denke|glaube|gut|idee|aber|weiß nicht|einverstanden']],
      es: ['¿Qué opina del nuevo plan?', 'Creo que es una buena idea, pero necesitamos más tiempo.', ['creo|pienso|buena|idea|pero|no sé|de acuerdo']],
      fr: ['Que pensez-vous du nouveau plan ?', 'Je pense que c’est une bonne idée, mais il nous faut plus de temps.', ['pense|crois|trouve|bonne|idée|mais|sais pas|d accord']],
      zh: ['你觉得新计划怎么样？', '我觉得是个好主意，但我们需要更多时间。', ['我觉得|我认为|好主意|不错|但是|不确定|同意']],
      uk: ['Що ви думаєте про новий план?', 'Думаю, це гарна ідея, але нам потрібно більше часу.', ['думаю|вважаю|гарн*|добр*|ідея|але|не знаю|згод*']],
      lv: ['Ko jūs domājat par jauno plānu?', 'Manuprāt, tā ir laba ideja, bet vajag vairāk laika.', ['manuprāt|domāju|lab*|ideja|bet|nezinu|piekrītu']] });

  X('r26', 2,
    { en: 'After class, a classmate stops you.', pl: 'Po zajęciach zaczepia cię ktoś z grupy.', de: 'Nach dem Kurs spricht dich jemand aus der Gruppe an.', es: 'Después de clase, un compañero te para.', fr: 'Après le cours, quelqu’un de ton groupe t’arrête.', zh: '下课后，一个同学叫住你。', uk: 'Після заняття тебе зупиняє хтось із групи.', lv: 'Pēc nodarbības tevi uzrunā kāds no grupas.' },
    { en: ['Shall we grab a coffee?', 'Good idea, let’s go!', ['yes|sure|good idea|let us go|sorry|cannot|maybe|later|of course|why not|great']],
      pl: ['Idziemy na kawę?', 'Dobry pomysł, chodźmy!', ['tak|jasne|dobry pomysł|chodźmy|chętnie|przepraszam|nie mogę|może|później|czemu nie']],
      de: ['Wollen wir einen Kaffee trinken?', 'Gute Idee, los geht’s!', ['ja|klar|gute idee|gern*|los|leider|vielleicht|später|warum nicht']],
      es: ['¿Vamos a tomar un café?', '¡Buena idea, vamos!', ['sí|claro|buena idea|vamos|lo siento|no puedo|quizá*|luego|por qué no']],
      fr: ['On va boire un café ?', 'Bonne idée, allons-y !', ['oui|bien sûr|bonne idée|allons y|volontiers|désolé*|peux pas|peut être|plus tard|pourquoi pas']],
      zh: ['我们去喝杯咖啡吧？', '好主意，走吧！', ['好|走吧|可以|行|不好意思|下次|改天']],
      uk: ['Ходімо на каву?', 'Гарна ідея, ходімо!', ['так|звісно|гарна ідея|ходімо|із задоволенням|вибач|не можу|може|пізніше|чому б ні']],
      lv: ['Ejam iedzert kafiju?', 'Laba doma, ejam!', ['jā|protams|laba doma|ejam|labprāt|piedod|nevaru|varbūt|vēlāk|kāpēc ne']] });

  K.LEVELS = LEVELS;
  K.levelOf = function (id) { return LEVELS[id] || 1; };
  if (typeof module !== 'undefined' && module.exports) module.exports = K;
})(this);
