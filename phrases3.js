/* MaZuZoBraveVoice – trzecia paczka: 60 dodatkowych sytuacji (po 20 na poziom) TYLKO dla nauki
   angielskiego i polskiego. Opisy sytuacji są we wszystkich 8 językach menu.
   Ładowana po phrases2.js. */
(function (root) {
  'use strict';
  var K = (typeof module !== 'undefined' && module.exports) ? require('./phrases2.js') : root.BVContent;

  /* Y(id, poziom, sytuacje{8 języków}, {en: [...], pl: [...]}) – [zdanie, słowa] albo [zaczepka, zdanie, słowa] */
  function Y(id, level, sit, ph) {
    K.ORDER.push(id);
    K.LEVELS[id] = level;
    K.SITUATIONS[id] = sit;
    Object.keys(ph).forEach(function (l) {
      var a = ph[l];
      K.PHRASES[l][id] = a.length === 3 ? { p: a[0], t: a[1], k: a[2] } : { t: a[0], k: a[1] };
    });
  }

  // ======================= POZIOM 1 =======================

  Y('c35', 1, { en: 'A bakery in the morning.', pl: 'Piekarnia, rano.', de: 'Eine Bäckerei am Morgen.', es: 'Una panadería por la mañana.', fr: 'Une boulangerie le matin.', zh: '早上在面包店。', uk: 'Пекарня, ранок.', lv: 'Maiznīca no rīta.' },
    { en: ['Two bread rolls, please.', ['rolls|bread', 'two|2']],
      pl: ['Poproszę dwie bułki.', ['bułk*|bułek', 'dwie|2']] });

  Y('c36', 1, { en: 'You get off the bus and thank the driver.', pl: 'Wysiadasz z autobusu i dziękujesz kierowcy.', de: 'Du steigst aus dem Bus und bedankst dich beim Fahrer.', es: 'Te bajas del autobús y das las gracias al conductor.', fr: 'Tu descends du bus et tu remercies le chauffeur.', zh: '你下公交车时向司机道谢。', uk: 'Ти виходиш з автобуса й дякуєш водієві.', lv: 'Tu izkāp no autobusa un pateicies šoferim.' },
    { en: ['Thank you, have a nice day!', ['thank*', 'nice day|good day|great day']],
      pl: ['Dziękuję, miłego dnia!', ['dzięk*', 'miłego dnia|dobrego dnia']] });

  Y('c37', 1, { en: 'You’ve just moved in and meet a neighbour.', pl: 'Właśnie się wprowadzasz i spotykasz sąsiada.', de: 'Du bist gerade eingezogen und triffst einen Nachbarn.', es: 'Acabas de mudarte y conoces a un vecino.', fr: 'Tu viens d’emménager et tu croises un voisin.', zh: '你刚搬进来，遇到了邻居。', uk: 'Ти щойно заселяєшся й зустрічаєш сусіда.', lv: 'Tu tikko pārvācies un satiec kaimiņu.' },
    { en: ['Hi, I’ve just moved in next door.', ['moved in|just moved', 'next door|neighbour|neighbor']],
      pl: ['Dzień dobry, mieszkam obok.', ['dzień dobry|cześć', 'mieszkam|obok']] });

  Y('c38', 1, { en: 'At a restaurant, you’re thirsty.', pl: 'W restauracji chce ci się pić.', de: 'Im Restaurant hast du Durst.', es: 'En un restaurante tienes sed.', fr: 'Au restaurant, tu as soif.', zh: '在餐厅里你口渴了。', uk: 'У ресторані тобі хочеться пити.', lv: 'Restorānā tev slāpst.' },
    { en: ['Could I have some water, please?', ['water', 'please']],
      pl: ['Poproszę wodę.', ['wod*', 'poprosz*|prosz*']] });

  Y('c39', 1, { en: 'In a big shopping centre, you can’t find the way out.', pl: 'W dużym centrum handlowym nie możesz znaleźć wyjścia.', de: 'Im großen Einkaufszentrum findest du den Ausgang nicht.', es: 'En un gran centro comercial no encuentras la salida.', fr: 'Dans un grand centre commercial, tu ne trouves pas la sortie.', zh: '在大商场里，你找不到出口。', uk: 'У великому торговому центрі ти не можеш знайти вихід.', lv: 'Lielā tirdzniecības centrā tu nevari atrast izeju.' },
    { en: ['Excuse me, where is the exit?', ['where', 'exit|way out']],
      pl: ['Przepraszam, gdzie jest wyjście?', ['gdzie', 'wyjści*']] });

  Y('c40', 1, { en: 'At the pharmacy, with a small cut on your finger.', pl: 'W aptece, masz małe skaleczenie na palcu.', de: 'In der Apotheke, mit einer kleinen Schnittwunde am Finger.', es: 'En la farmacia, con un pequeño corte en el dedo.', fr: 'À la pharmacie, avec une petite coupure au doigt.', zh: '你手指划了个小口子，来到药店。', uk: 'В аптеці, у тебе невеликий поріз на пальці.', lv: 'Aptiekā, tev ir neliels iegriezums pirkstā.' },
    { en: ['Do you have any plasters?', ['plasters|plaster|band aids|bandages']],
      pl: ['Czy są plastry?', ['plastr*']] });

  Y('c41', 1, { en: 'It’s late and you’re leaving a party.', pl: 'Jest późno, wychodzisz z imprezy.', de: 'Es ist spät und du verlässt eine Party.', es: 'Es tarde y te vas de una fiesta.', fr: 'Il est tard et tu quittes une fête.', zh: '很晚了，你要离开聚会。', uk: 'Пізно, ти йдеш із вечірки.', lv: 'Ir vēls, un tu dodies prom no ballītes.' },
    { en: ['I’m heading home now. Good night!', ['home', 'good night|night|bye']],
      pl: ['Wracam już do domu. Dobranoc!', ['dom*', 'dobranoc|pa|cześć']] });

  Y('c42', 1, { en: 'Your phone is dead and you need to know the time.', pl: 'Rozładował ci się telefon, a chcesz znać godzinę.', de: 'Dein Handy ist leer und du brauchst die Uhrzeit.', es: 'Se te ha agotado el móvil y necesitas saber la hora.', fr: 'Ton téléphone est déchargé et tu as besoin de l’heure.', zh: '你的手机没电了，你想知道时间。', uk: 'У тебе розрядився телефон, а треба знати час.', lv: 'Tavs telefons ir izlādējies, un tev vajag zināt laiku.' },
    { en: ['Excuse me, what time is it?', ['what time|time']],
      pl: ['Przepraszam, która godzina?', ['która|ile', 'godzin*']] });

  Y('c43', 1, { en: 'First day of a new course. You introduce yourself.', pl: 'Pierwszy dzień kursu. Przedstawiasz się.', de: 'Erster Kurstag. Du stellst dich vor.', es: 'Primer día de un curso. Te presentas.', fr: 'Premier jour d’un cours. Tu te présentes.', zh: '新课程第一天，你做自我介绍。', uk: 'Перший день курсу. Ти представляєшся.', lv: 'Kursa pirmā diena. Tu iepazīstini ar sevi.' },
    { en: ['Hi, my name is Sam. Nice to meet you.', ['my name|i am', 'nice to meet|pleasure']],
      pl: ['Cześć, mam na imię Ola. Miło mi.', ['mam na imię|nazywam|jestem', 'miło']] });

  Y('c44', 1, { en: 'At the checkout, you only have a card.', pl: 'Przy kasie masz tylko kartę.', de: 'An der Kasse hast du nur eine Karte.', es: 'En la caja solo llevas tarjeta.', fr: 'À la caisse, tu n’as qu’une carte.', zh: '结账时你只带了卡。', uk: 'На касі в тебе лише картка.', lv: 'Pie kases tev ir tikai karte.' },
    { en: ['Can I pay by card?', ['pay', 'card']],
      pl: ['Czy mogę zapłacić kartą?', ['zapłaci*|płaci*', 'kart*']] });

  Y('c45', 1, { en: 'Waiting at a cold bus stop with a stranger.', pl: 'Czekasz na zimnym przystanku z obcą osobą.', de: 'Du wartest mit einer fremden Person an einer kalten Haltestelle.', es: 'Esperas en una parada fría con un desconocido.', fr: 'Tu attends à un arrêt de bus glacial avec un inconnu.', zh: '你和一个陌生人在寒冷的车站等车。', uk: 'Ти чекаєш на холодній зупинці з незнайомцем.', lv: 'Tu gaidi aukstā pieturā kopā ar svešinieku.' },
    { en: ['It’s really cold today, isn’t it?', ['cold', 'today']],
      pl: ['Ale dziś zimno, prawda?', ['zimn*', 'dziś|dzisiaj']] });

  Y('c46', 1, { en: 'Someone holds the door open for you.', pl: 'Ktoś przytrzymuje ci drzwi.', de: 'Jemand hält dir die Tür auf.', es: 'Alguien te sujeta la puerta.', fr: 'Quelqu’un te tient la porte.', zh: '有人为你扶着门。', uk: 'Хтось притримує для тебе двері.', lv: 'Kāds tev pietur durvis.' },
    { en: ['Thanks, that’s very kind of you.', ['thanks|thank you', 'kind|nice']],
      pl: ['Dziękuję, to bardzo miłe.', ['dzięk*', 'miłe|uprzejm*']] });

  Y('r27', 1, { en: 'A friend is cooking in the kitchen.', pl: 'Znajomy gotuje w kuchni.', de: 'Ein Freund kocht in der Küche.', es: 'Un amigo cocina en la cocina.', fr: 'Un ami prépare à manger dans la cuisine.', zh: '朋友在厨房做饭。', uk: 'Друг готує на кухні.', lv: 'Draugs gatavo ēst virtuvē.' },
    { en: ['Do you want something to eat?', 'Yes, I’d love some.', ['yes|no|love|please|thanks|later|maybe|not hungry|little']],
      pl: ['Chcesz coś zjeść?', 'Tak, chętnie.', ['tak|nie|chętnie|może|później|trochę|dzięk*']] });

  Y('r28', 1, { en: 'At the till, after paying.', pl: 'Przy kasie, już po zapłacie.', de: 'An der Kasse, nach dem Bezahlen.', es: 'En la caja, después de pagar.', fr: 'À la caisse, après avoir payé.', zh: '在收银台付完钱后。', uk: 'Біля каси після оплати.', lv: 'Pie kases pēc samaksas.' },
    { en: ['Do you need a receipt?', 'No, thanks.', ['no|yes|please|thanks|thank you']],
      pl: ['Paragon potrzebny?', 'Nie, dziękuję.', ['nie|tak|poprosz*|dzięk*']] });

  Y('r29', 1, { en: 'A friend calls you.', pl: 'Dzwoni do ciebie przyjaciel.', de: 'Ein Freund ruft dich an.', es: 'Te llama un amigo.', fr: 'Un ami t’appelle.', zh: '朋友给你打电话。', uk: 'Тобі телефонує друг.', lv: 'Tev zvana draugs.' },
    { en: ['Where are you now?', 'I’m at home.', ['home|work|school|bus|train|shop|on my way|at the|in the']],
      pl: ['Gdzie teraz jesteś?', 'Jestem w domu.', ['dom*|prac*|szkol*|autobus*|sklep*|drodze|jestem|jadę']] });

  Y('r30', 1, { en: 'Someone in a café holds up a bag.', pl: 'Ktoś w kawiarni podnosi torbę.', de: 'Jemand im Café hält eine Tasche hoch.', es: 'Alguien en la cafetería levanta un bolso.', fr: 'Quelqu’un au café montre un sac.', zh: '咖啡馆里有人举起一个包。', uk: 'Хтось у кав’ярні показує сумку.', lv: 'Kāds kafejnīcā pacel somu.' },
    { en: ['Excuse me, is this your bag?', 'Yes, it is. Thank you!', ['yes|no|mine|not mine|thank*']],
      pl: ['To twoja torba?', 'Tak, moja. Dziękuję!', ['tak|nie|moja|mój|nie moja|dzięk*']] });

  Y('r31', 1, { en: 'A friend’s little child is curious about you.', pl: 'Małe dziecko znajomych jest ciebie ciekawe.', de: 'Das kleine Kind von Freunden ist neugierig auf dich.', es: 'El niño pequeño de unos amigos siente curiosidad por ti.', fr: 'Le petit enfant d’amis est curieux de toi.', zh: '朋友的小孩对你很好奇。', uk: 'Маленька дитина друзів тобою цікавиться.', lv: 'Draugu mazais bērns par tevi interesējas.' },
    { en: ['What’s your favourite colour?', 'Blue. And yours?', ['blue|red|green|yellow|black|white|pink|purple|orange|grey|gray|brown']],
      pl: ['Jaki jest twój ulubiony kolor?', 'Niebieski. A twój?', ['niebiesk*|czerwon*|zielon*|żółt*|czarn*|biał*|różow*|fiolet*|pomarańcz*|szar*|brązow*']] });

  Y('r32', 1, { en: 'A waiter brings you water.', pl: 'Kelner przynosi wodę.', de: 'Die Bedienung bringt Wasser.', es: 'El camarero trae agua.', fr: 'Le serveur apporte de l’eau.', zh: '服务员来给你上水。', uk: 'Офіціант приносить воду.', lv: 'Viesmīlis atnes ūdeni.' },
    { en: ['Still or sparkling?', 'Still, please.', ['still|sparkling|tap|either|any']],
      pl: ['Gazowana czy niegazowana?', 'Niegazowana, poproszę.', ['niegazowan*|gazowan*|obojętnie|zwykł*']] });

  Y('r33', 1, { en: 'Getting to know someone at work.', pl: 'Poznajesz kogoś w pracy.', de: 'Du lernst jemanden bei der Arbeit kennen.', es: 'Conoces a alguien en el trabajo.', fr: 'Tu fais connaissance avec quelqu’un au travail.', zh: '你在工作中认识新同事。', uk: 'Ти знайомишся з кимось на роботі.', lv: 'Tu iepazīsties ar kādu darbā.' },
    { en: ['Do you like coffee?', 'Yes, I love it!', ['yes|no|love|like|prefer|tea|not really']],
      pl: ['Lubisz kawę?', 'Tak, uwielbiam!', ['tak|nie|uwielbiam|lubię|wolę|herbat*']] });

  Y('r34', 1, { en: 'At the bakery, after you order.', pl: 'W piekarni, po zamówieniu.', de: 'In der Bäckerei, nach deiner Bestellung.', es: 'En la panadería, después de pedir.', fr: 'À la boulangerie, après ta commande.', zh: '在面包店点完东西后。', uk: 'У пекарні, після замовлення.', lv: 'Maiznīcā pēc pasūtījuma.' },
    { en: ['Anything else?', 'No, that’s all, thanks.', ['no|that is all|that is it|yes|also|thanks|thank you']],
      pl: ['Coś jeszcze?', 'Nie, to wszystko, dziękuję.', ['nie|to wszystko|tak|jeszcze|dzięk*']] });

  // ======================= POZIOM 2 =======================

  Y('c47', 2, { en: 'Hotel room. The internet won’t connect.', pl: 'Pokój hotelowy. Internet nie chce się połączyć.', de: 'Hotelzimmer. Das Internet verbindet sich nicht.', es: 'Habitación de hotel. Internet no conecta.', fr: 'Chambre d’hôtel. Internet ne se connecte pas.', zh: '酒店房间里连不上网。', uk: 'Готельний номер. Інтернет не підключається.', lv: 'Viesnīcas istaba. Internets nesavienojas.' },
    { en: ['What’s the Wi-Fi password?', ['wi fi|wifi|internet', 'password']],
      pl: ['Jakie jest hasło do wifi?', ['hasło|hasła', 'wifi|wi fi|internet*']] });

  Y('c48', 2, { en: 'In a taxi on the way to the station.', pl: 'W taksówce w drodze na dworzec.', de: 'Im Taxi auf dem Weg zum Bahnhof.', es: 'En un taxi camino de la estación.', fr: 'Dans un taxi en route vers la gare.', zh: '在去火车站的出租车上。', uk: 'У таксі дорогою на вокзал.', lv: 'Taksometrā ceļā uz staciju.' },
    { en: ['How long will it take to get there?', ['how long', 'take|get there']],
      pl: ['Ile czasu zajmie dojazd?', ['ile czasu|jak długo', 'dojazd|jedzie*|zajmie']] });

  Y('c49', 2, { en: 'At the post office with a parcel.', pl: 'Na poczcie z paczką.', de: 'Auf der Post mit einem Paket.', es: 'En Correos con un paquete.', fr: 'À la poste avec un colis.', zh: '你拿着包裹在邮局。', uk: 'На пошті з посилкою.', lv: 'Pastā ar sūtījumu.' },
    { en: ['I’d like to send this parcel to Spain.', ['send', 'parcel|package', 'spain']],
      pl: ['Chcę wysłać tę paczkę do Hiszpanii.', ['wysła*|nada*', 'paczk*', 'hiszpani*']] });

  Y('c50', 2, { en: 'At the pharmacy with a runny nose.', pl: 'W aptece, cieknie ci z nosa.', de: 'In der Apotheke, mit laufender Nase.', es: 'En la farmacia, con mocos.', fr: 'À la pharmacie, avec le nez qui coule.', zh: '你流着鼻涕来到药店。', uk: 'В аптеці, у тебе нежить.', lv: 'Aptiekā, tev tek deguns.' },
    { en: ['Do you have something for a cold?', ['something', 'cold|flu']],
      pl: ['Czy jest coś na przeziębienie?', ['coś', 'przeziębien*|katar*|gryp*']] });

  Y('c51', 2, { en: 'You need a day off for a family event.', pl: 'Potrzebujesz dnia wolnego na rodzinną uroczystość.', de: 'Du brauchst einen freien Tag für ein Familienfest.', es: 'Necesitas un día libre para un evento familiar.', fr: 'Tu as besoin d’un jour de congé pour un événement familial.', zh: '你因为家里有事需要请一天假。', uk: 'Тобі потрібен вихідний на сімейну подію.', lv: 'Tev vajag brīvdienu ģimenes pasākumam.' },
    { en: ['Could I take Friday off?', ['friday|monday|day', 'off']],
      pl: ['Czy mogę wziąć wolne w piątek?', ['wolne|urlop*', 'piąt*|poniedział*|dzień']] });

  Y('c52', 2, { en: 'At the hairdresser’s.', pl: 'U fryzjera.', de: 'Beim Friseur.', es: 'En la peluquería.', fr: 'Chez le coiffeur.', zh: '在理发店。', uk: 'У перукарні.', lv: 'Pie friziera.' },
    { en: ['Just a little shorter, please.', ['shorter|short', 'little|bit']],
      pl: ['Tylko trochę krócej, proszę.', ['krócej|krótsz*', 'trochę|troszkę']] });

  Y('c53', 2, { en: 'You call a garage. Something’s wrong with the car.', pl: 'Dzwonisz do warsztatu. Coś nie tak z autem.', de: 'Du rufst eine Werkstatt an. Mit dem Auto stimmt etwas nicht.', es: 'Llamas a un taller. El coche tiene un problema.', fr: 'Tu appelles un garage. La voiture a un problème.', zh: '你给修车厂打电话，车出了问题。', uk: 'Ти телефонуєш у автосервіс. З машиною щось не так.', lv: 'Tu zvani uz autoservisu. Ar mašīnu kaut kas nav kārtībā.' },
    { en: ['My car won’t start.', ['car', 'start']],
      pl: ['Samochód nie chce zapalić.', ['samoch*|auto', 'zapal*|odpal*|rusz*']] });

  Y('c54', 2, { en: 'You call your landlord in winter.', pl: 'Zimą dzwonisz do właściciela mieszkania.', de: 'Im Winter rufst du deinen Vermieter an.', es: 'En invierno llamas al casero.', fr: 'En hiver, tu appelles ton propriétaire.', zh: '冬天你给房东打电话。', uk: 'Узимку ти телефонуєш власникові квартири.', lv: 'Ziemā tu zvani dzīvokļa saimniekam.' },
    { en: ['The heating in my flat isn’t working.', ['heating', 'flat|apartment', 'not working|broken|does not work']],
      pl: ['W mieszkaniu nie działa ogrzewanie.', ['ogrzewani*', 'mieszkani*', 'nie działa|zepsut*']] });

  Y('c55', 2, { en: 'A new colleague tells you an unusual name.', pl: 'Nowa osoba w pracy podaje nietypowe nazwisko.', de: 'Eine neue Kollegin nennt dir einen ungewöhnlichen Namen.', es: 'Una compañera nueva te dice un nombre poco común.', fr: 'Une nouvelle collègue te donne un nom peu courant.', zh: '新同事告诉你一个很少见的名字。', uk: 'Нова колега називає незвичне ім’я.', lv: 'Jauna kolēģe pasaka neparastu vārdu.' },
    { en: ['Sorry, how do you spell your name?', ['spell', 'name']],
      pl: ['Przepraszam, jak to się pisze?', ['jak', 'pisze|przeliterow*|literuje']] });

  Y('c56', 2, { en: 'You call a friend’s office, but she isn’t there.', pl: 'Dzwonisz do biura znajomej, ale jej nie ma.', de: 'Du rufst im Büro einer Freundin an, aber sie ist nicht da.', es: 'Llamas a la oficina de una amiga, pero no está.', fr: 'Tu appelles le bureau d’une amie, mais elle n’est pas là.', zh: '你打电话到朋友的办公室，但她不在。', uk: 'Ти телефонуєш в офіс подруги, але її немає.', lv: 'Tu zvani draudzenes birojam, bet viņas tur nav.' },
    { en: ['Could you ask her to call me back?', ['ask|tell', 'call me back|call back']],
      pl: ['Proszę przekazać, żeby oddzwoniła.', ['przekaz*|powiedz*', 'oddzwoni*']] });

  Y('c57', 2, { en: 'On the train, someone is in your reserved seat.', pl: 'W pociągu ktoś siedzi na twoim miejscu.', de: 'Im Zug sitzt jemand auf deinem reservierten Platz.', es: 'En el tren, alguien está en tu asiento reservado.', fr: 'Dans le train, quelqu’un est assis à ta place réservée.', zh: '火车上有人坐了你预订的座位。', uk: 'У поїзді хтось сидить на твоєму місці.', lv: 'Vilcienā kāds sēž tavā rezervētajā vietā.' },
    { en: ['Excuse me, I think this is my seat.', ['excuse me|sorry|think', 'my seat|seat']],
      pl: ['Przepraszam, to chyba moje miejsce.', ['przeprasz*|chyba', 'moje miejsce|miejsc*']] });

  Y('c58', 2, { en: 'In a supermarket, you can’t find the rice.', pl: 'W supermarkecie nie możesz znaleźć ryżu.', de: 'Im Supermarkt findest du den Reis nicht.', es: 'En el supermercado no encuentras el arroz.', fr: 'Au supermarché, tu ne trouves pas le riz.', zh: '在超市里你找不到大米。', uk: 'У супермаркеті ти не можеш знайти рис.', lv: 'Lielveikalā tu nevari atrast rīsus.' },
    { en: ['Excuse me, where can I find the rice?', ['where', 'find', 'rice']],
      pl: ['Przepraszam, gdzie znajdę ryż?', ['gdzie', 'znajdę|jest|znaleźć', 'ryż*']] });

  Y('r35', 2, { en: 'Breakfast at a friend’s house after a hot night.', pl: 'Śniadanie u znajomych po gorącej nocy.', de: 'Frühstück bei Freunden nach einer heißen Nacht.', es: 'Desayuno en casa de amigos tras una noche de calor.', fr: 'Petit-déjeuner chez des amis après une nuit chaude.', zh: '炎热的夜晚过后，在朋友家吃早饭。', uk: 'Сніданок у друзів після спекотної ночі.', lv: 'Brokastis pie draugiem pēc karstas nakts.' },
    { en: ['Did you sleep well?', 'Not really, it was too hot.', ['yes|no|not really|well|badly|great|fine|okay|terrible|hot|cold|noisy']],
      pl: ['Jak się spało?', 'Nie najlepiej, było za gorąco.', ['dobrze|źle|świetnie|nie najlepiej|średnio|gorąco|zimno|głośno|okej|super']] });

  Y('r36', 2, { en: 'The doctor asks about your symptoms.', pl: 'Lekarz pyta o objawy.', de: 'Die Ärztin fragt nach deinen Beschwerden.', es: 'La médica pregunta por tus síntomas.', fr: 'Le médecin te pose des questions sur tes symptômes.', zh: '医生问你的症状。', uk: 'Лікар питає про симптоми.', lv: 'Ārsts jautā par simptomiem.' },
    { en: ['How long have you had these symptoms?', 'For about three days.', ['days|day|week|weeks|since|yesterday|month|hours']],
      pl: ['Od kiedy są te objawy?', 'Od mniej więcej trzech dni.', ['dni|dzień|tydzie*|tygod*|wczoraj|miesi*|godzin*|od']] });

  Y('r37', 2, { en: 'A colleague looks stressed.', pl: 'Kolega z pracy ma urwanie głowy.', de: 'Ein Kollege wirkt gestresst.', es: 'Un compañero parece estresado.', fr: 'Un collègue a l’air stressé.', zh: '同事看起来压力很大。', uk: 'Колега виглядає напруженим.', lv: 'Kolēģis izskatās saspringts.' },
    { en: ['Can you help me with this report?', 'Sure, give me five minutes.', ['sure|yes|of course|no problem|sorry|later|busy|minutes|give me']],
      pl: ['Pomożesz mi z tym raportem?', 'Jasne, daj mi pięć minut.', ['jasne|tak|oczywiście|pewnie|przeprasz*|później|zajęt*|minut*|daj mi']] });

  Y('r38', 2, { en: 'Driving with a friend, the radio is on.', pl: 'Jedziesz autem ze znajomym, gra radio.', de: 'Du fährst mit einem Freund Auto, das Radio läuft.', es: 'Vas en coche con un amigo y suena la radio.', fr: 'En voiture avec un ami, la radio est allumée.', zh: '你和朋友开车，收音机开着。', uk: 'Ти їдеш з другом, грає радіо.', lv: 'Tu brauc ar draugu, skan radio.' },
    { en: ['What kind of music do you like?', 'Mostly rock, but I like jazz too.', ['rock|pop|jazz|classical|rap|hip hop|metal|electronic|folk|everything|all|music']],
      pl: ['Jakiej muzyki słuchasz?', 'Głównie rocka, ale lubię też jazz.', ['rock*|pop*|jazz*|klasyk*|klasyczn*|rap*|hip hop|metal*|elektronik*|folk*|wszystk*|różn*']] });

  Y('r39', 2, { en: 'Checking in at a small guesthouse.', pl: 'Meldujesz się w małym pensjonacie.', de: 'Du checkst in einer kleinen Pension ein.', es: 'Te registras en un pequeño hostal.', fr: 'Tu arrives dans une petite maison d’hôtes.', zh: '你在一家小旅馆办理入住。', uk: 'Ти заселяєшся в невеликий гостьовий будинок.', lv: 'Tu reģistrējies nelielā viesu namā.' },
    { en: ['What time would you like breakfast?', 'At eight, please.', ['eight|seven|nine|ten|8|7|9|10|o’clock|half|early|late|morning']],
      pl: ['O której podać śniadanie?', 'O ósmej, poproszę.', ['ósm*|siódm*|dziewiąt*|dziesiąt*|8|7|9|10|wcześnie|rano']] });

  Y('r40', 2, { en: 'You call a company and the receptionist answers.', pl: 'Dzwonisz do firmy, odbiera recepcja.', de: 'Du rufst bei einer Firma an, der Empfang meldet sich.', es: 'Llamas a una empresa y contesta la recepción.', fr: 'Tu appelles une entreprise, l’accueil répond.', zh: '你给一家公司打电话，前台接了。', uk: 'Ти телефонуєш у фірму, відповідає рецепція.', lv: 'Tu zvani uzņēmumam, atbild reģistratūra.' },
    { en: ['Who’s calling, please?', 'Hello, this is Sam. I’m calling about an invoice.', ['this is|it is|my name|i am|speaking|calling']],
      pl: ['Kto mówi?', 'Dzień dobry, tu Ola. Dzwonię w sprawie faktury.', ['tu|mówi|nazywam|jestem|mam na imię|dzwonię']] });

  Y('r41', 2, { en: 'Chatting with a new friend about home.', pl: 'Rozmawiasz z nowym znajomym o domu.', de: 'Du plauderst mit einer neuen Bekanntschaft über dein Zuhause.', es: 'Charlas con un nuevo amigo sobre tu casa.', fr: 'Tu discutes de chez toi avec un nouvel ami.', zh: '你和新朋友聊家里的事。', uk: 'Ти розмовляєш із новим знайомим про дім.', lv: 'Tu tērzē ar jaunu paziņu par mājām.' },
    { en: ['Have you got any pets?', 'Yes, I have a cat.', ['cat|dog|fish|rabbit|hamster|bird|parrot|no|yes|pets']],
      pl: ['Masz jakieś zwierzęta?', 'Tak, mam kota.', ['kot*|psa|pies|psy|ryb*|królik*|chomik*|ptak*|papug*|nie|tak']] });

  Y('r42', 2, { en: 'In a clothes shop, near the fitting rooms.', pl: 'W sklepie z ubraniami, przy przymierzalni.', de: 'Im Kleidergeschäft, bei den Umkleiden.', es: 'En una tienda de ropa, junto a los probadores.', fr: 'Dans un magasin de vêtements, près des cabines d’essayage.', zh: '在服装店的试衣间旁。', uk: 'У магазині одягу, біля примірочних.', lv: 'Apģērbu veikalā, pie pielaikošanas kabīnēm.' },
    { en: ['What size are you?', 'Medium, I think.', ['small|medium|large|extra|size|not sure|xl']],
      pl: ['Jaki rozmiar?', 'Chyba M.', ['m|s|l|xl|mał*|średni*|duż*|rozmiar*|nie wiem|chyba']] });

  // ======================= POZIOM 3 =======================

  Y('c59', 3, { en: 'A meeting. You have doubts about a colleague’s plan.', pl: 'Zebranie. Masz wątpliwości co do planu kolegi.', de: 'Eine Besprechung. Du zweifelst am Plan eines Kollegen.', es: 'Una reunión. Dudas del plan de un compañero.', fr: 'Une réunion. Tu doutes du plan d’un collègue.', zh: '开会时，你对同事的计划有疑虑。', uk: 'Нарада. Ти маєш сумніви щодо плану колеги.', lv: 'Sapulce. Tu šaubies par kolēģa plānu.' },
    { en: ['I see what you mean, but I’m not sure that will work.', ['see what you mean|understand', 'not sure|doubt', 'work']],
      pl: ['Rozumiem, ale mam wątpliwości, czy to się sprawdzi.', ['rozumiem', 'wątpliwoś*', 'sprawdzi|uda|zadziała']] });

  Y('c60', 3, { en: 'After your presentation, you speak to your manager.', pl: 'Po prezentacji rozmawiasz z szefową.', de: 'Nach deiner Präsentation sprichst du mit deiner Chefin.', es: 'Después de tu presentación hablas con tu jefa.', fr: 'Après ta présentation, tu parles à ta cheffe.', zh: '演讲结束后，你和经理谈话。', uk: 'Після презентації ти говориш із керівницею.', lv: 'Pēc prezentācijas tu runā ar vadītāju.' },
    { en: ['Could you give me some feedback on my presentation?', ['feedback|opinion', 'presentation']],
      pl: ['Czy możesz dać mi informację zwrotną na temat prezentacji?', ['informacj* zwrotn*|opini*|uwagi', 'prezentacj*']] });

  Y('c61', 3, { en: 'Hotel reception at midnight. Loud music next door.', pl: 'Recepcja hotelu o północy. Za ścianą głośna muzyka.', de: 'Hotelrezeption um Mitternacht. Nebenan laute Musik.', es: 'Recepción del hotel a medianoche. Música alta al lado.', fr: 'Réception de l’hôtel à minuit. Musique forte à côté.', zh: '午夜的酒店前台。隔壁音乐很吵。', uk: 'Рецепція готелю опівночі. За стіною гучна музика.', lv: 'Viesnīcas reģistratūra pusnaktī. Blakus skaļa mūzika.' },
    { en: ['I’m sorry to complain, but the room next door is very noisy.', ['complain', 'next door|neighbo*', 'noisy|loud|noise']],
      pl: ['Przepraszam, że się skarżę, ale w pokoju obok jest bardzo głośno.', ['skarż*|narzek*', 'obok', 'głośno|hałas*']] });

  Y('c62', 3, { en: 'At a flea market, you like an old lamp.', pl: 'Na pchlim targu podoba ci się stara lampa.', de: 'Auf dem Flohmarkt gefällt dir eine alte Lampe.', es: 'En un mercadillo te gusta una lámpara antigua.', fr: 'Au marché aux puces, une vieille lampe te plaît.', zh: '在跳蚤市场，你看中了一盏旧灯。', uk: 'На блошиному ринку тобі сподобалася стара лампа.', lv: 'Blusu tirgū tev iepatīkas veca lampa.' },
    { en: ['Is there any chance of a discount?', ['discount|cheaper|better price', 'chance|possible|any']],
      pl: ['Czy jest szansa na jakąś zniżkę?', ['zniżk*|rabat*|taniej|upust*', 'szans*|możliw*']] });

  Y('c63', 3, { en: 'You arrive late to an important meeting.', pl: 'Spóźniasz się na ważne spotkanie.', de: 'Du kommst zu spät zu einem wichtigen Termin.', es: 'Llegas tarde a una reunión importante.', fr: 'Tu arrives en retard à une réunion importante.', zh: '你参加重要会议迟到了。', uk: 'Ти запізнюєшся на важливу зустріч.', lv: 'Tu nokavē svarīgu sanāksmi.' },
    { en: ['Sorry, my train was delayed by half an hour.', ['train|bus|flight', 'delayed|late', 'half an hour|thirty minutes|hour']],
      pl: ['Przepraszam, mój pociąg miał pół godziny opóźnienia.', ['pociąg*|autobus*|samolot*', 'opóźni*', 'pół godziny|godzin*|minut*']] });

  Y('c64', 3, { en: 'Job interview: “What is your biggest weakness?”', pl: 'Rozmowa o pracę: „Jaka jest twoja największa słabość?”', de: 'Vorstellungsgespräch: „Was ist Ihre größte Schwäche?“', es: 'Entrevista: «¿Cuál es tu mayor debilidad?»', fr: 'Entretien : « Quel est votre plus grand défaut ? »', zh: '面试：“你最大的缺点是什么？”', uk: 'Співбесіда: «Яка ваша найбільша слабкість?»', lv: 'Darba intervija: “Kāda ir jūsu lielākā vājība?”' },
    { en: ['Sometimes I take on too much, but I’m learning to say no.', ['too much|too many', 'learning', 'say no']],
      pl: ['Czasem biorę na siebie za dużo, ale uczę się odmawiać.', ['za dużo|zbyt dużo', 'uczę się', 'odmawia*|mówić nie']] });

  Y('c65', 3, { en: 'The doctor asks you to describe the pain.', pl: 'Lekarz prosi o opisanie bólu.', de: 'Die Ärztin bittet dich, den Schmerz zu beschreiben.', es: 'La médica te pide que describas el dolor.', fr: 'Le médecin te demande de décrire la douleur.', zh: '医生让你描述一下疼痛。', uk: 'Лікар просить описати біль.', lv: 'Ārsts lūdz aprakstīt sāpes.' },
    { en: ['It’s a sharp pain that gets worse at night.', ['sharp|strong|bad', 'pain', 'worse', 'night']],
      pl: ['To ostry ból, który nasila się w nocy.', ['ostry|silny', 'ból', 'nasila|gorszy|pogarsza', 'noc*']] });

  Y('c66', 3, { en: 'You had an argument with a friend yesterday.', pl: 'Wczoraj doszło do kłótni z przyjacielem.', de: 'Du hattest gestern Streit mit einem Freund.', es: 'Ayer discutiste con un amigo.', fr: 'Hier, il y a eu une dispute avec un ami.', zh: '你昨天和朋友吵了一架。', uk: 'Учора була сварка з другом.', lv: 'Vakar tev bija strīds ar draugu.' },
    { en: ['I’m really sorry about yesterday. I didn’t mean to upset you.', ['sorry', 'yesterday', 'did not mean|upset']],
      pl: ['Bardzo przepraszam za wczoraj. To nie było w porządku.', ['przeprasz*', 'wczoraj', 'nie było w porządku|nie w porządku|przykro']] });

  Y('c67', 3, { en: 'A local gives you complicated directions.', pl: 'Ktoś tłumaczy ci skomplikowaną drogę.', de: 'Jemand beschreibt dir einen komplizierten Weg.', es: 'Alguien te explica un camino complicado.', fr: 'Quelqu’un t’explique un chemin compliqué.', zh: '当地人给你指了一条复杂的路。', uk: 'Місцевий пояснює складний маршрут.', lv: 'Vietējais tev izskaidro sarežģītu ceļu.' },
    { en: ['Could you show me on the map how to get there?', ['show', 'map', 'get there|how to']],
      pl: ['Możesz mi pokazać na mapie, jak tam dojść?', ['pokaza*|pokaż', 'map*', 'doj*|dotrz*|trafi*']] });

  Y('c68', 3, { en: 'You phone an office to book an appointment.', pl: 'Dzwonisz do urzędu, żeby umówić wizytę.', de: 'Du rufst bei einem Amt an, um einen Termin zu machen.', es: 'Llamas a una oficina para pedir cita.', fr: 'Tu appelles une administration pour prendre rendez-vous.', zh: '你给办事处打电话预约。', uk: 'Ти телефонуєш в установу, щоб записатися.', lv: 'Tu zvani uz iestādi, lai pierakstītos.' },
    { en: ['What documents do I need to bring?', ['documents|papers', 'need', 'bring']],
      pl: ['Jakie dokumenty muszę przynieść?', ['dokument*', 'muszę|potrzeb*', 'przynie*|zabra*|mieć']] });

  Y('c69', 3, { en: 'Your birthday dinner. Everyone is looking at you.', pl: 'Twoja urodzinowa kolacja. Wszyscy na ciebie patrzą.', de: 'Dein Geburtstagsessen. Alle schauen dich an.', es: 'Tu cena de cumpleaños. Todos te miran.', fr: 'Ton dîner d’anniversaire. Tout le monde te regarde.', zh: '你的生日晚宴，大家都看着你。', uk: 'Твоя вечеря на день народження. Усі дивляться на тебе.', lv: 'Tavas dzimšanas dienas vakariņas. Visi skatās uz tevi.' },
    { en: ['I’d like to say a few words to thank everyone for coming.', ['few words|say', 'thank', 'everyone|all of you', 'coming']],
      pl: ['Chcę powiedzieć kilka słów i podziękować wszystkim za przybycie.', ['kilka słów|powiedzie*', 'podzięk*|dzięk*', 'wszystk*', 'przybyci*|obecnoś*|przyjście']] });

  Y('c70', 3, { en: 'You call an online shop about a missing order.', pl: 'Dzwonisz do sklepu internetowego w sprawie zaginionego zamówienia.', de: 'Du rufst einen Onlineshop wegen einer fehlenden Bestellung an.', es: 'Llamas a una tienda online por un pedido que no llega.', fr: 'Tu appelles une boutique en ligne pour une commande qui n’arrive pas.', zh: '你给网店打电话询问没收到的订单。', uk: 'Ти телефонуєш в інтернет-магазин щодо замовлення, яке не прийшло.', lv: 'Tu zvani interneta veikalam par nesaņemtu pasūtījumu.' },
    { en: ['I ordered it two weeks ago and it still hasn’t arrived.', ['ordered|order', 'weeks ago|ago', 'still', 'arrived|come']],
      pl: ['Zamówienie było złożone dwa tygodnie temu i nadal nie dotarło.', ['zamówi*', 'tygodni*|temu', 'nadal|wciąż|ciągle', 'dotarł*|przyszł*|doszł*']] });

  Y('r43', 3, { en: 'Job interview, final questions.', pl: 'Rozmowa o pracę, ostatnie pytania.', de: 'Vorstellungsgespräch, letzte Fragen.', es: 'Entrevista de trabajo, últimas preguntas.', fr: 'Entretien d’embauche, dernières questions.', zh: '面试的最后几个问题。', uk: 'Співбесіда, останні питання.', lv: 'Darba intervija, pēdējie jautājumi.' },
    { en: ['Where do you see yourself in five years?', 'I’d like to lead a small team.', ['like|want|hope|see myself|plan|years|team|lead|manager|own']],
      pl: ['Gdzie widzisz siebie za pięć lat?', 'Chcę prowadzić mały zespół.', ['chcę|mam nadzieję|planuj*|widzę|zespół|zespołem|kierow*|prowadzić|własn*|lat']] });

  Y('r44', 3, { en: 'You walk into the office later than usual.', pl: 'Wchodzisz do biura później niż zwykle.', de: 'Du kommst später als sonst ins Büro.', es: 'Llegas a la oficina más tarde de lo normal.', fr: 'Tu arrives au bureau plus tard que d’habitude.', zh: '你比平时晚到办公室。', uk: 'Ти приходиш в офіс пізніше, ніж зазвичай.', lv: 'Tu ierodies birojā vēlāk nekā parasti.' },
    { en: ['Why were you late this morning?', 'There was a huge traffic jam.', ['traffic|jam|bus|train|overslept|alarm|sorry|because|late|delay*']],
      pl: ['Co się stało dziś rano?', 'Był ogromny korek.', ['kor*|autobus*|pociąg*|zaspa*|budzik*|przeprasz*|bo|opóźni*|wypad*']] });

  Y('r45', 3, { en: 'Friends are dreaming out loud over dinner.', pl: 'Przy kolacji znajomi głośno marzą.', de: 'Beim Abendessen träumen Freunde laut.', es: 'En la cena, tus amigos sueñan en voz alta.', fr: 'Au dîner, des amis rêvent à voix haute.', zh: '晚饭时朋友们在畅想未来。', uk: 'За вечерею друзі мріють уголос.', lv: 'Vakariņās draugi skaļi sapņo.' },
    { en: ['What would you do if you won the lottery?', 'I’d travel around the world.', ['would|travel|buy|house|give|help|save|quit|world|family']],
      pl: ['Na co wydać wygraną w lotto?', 'Na podróż dookoła świata.', ['podróż*|dom*|mieszkani*|rodzin*|pomóc|pomoc|oszczędz*|świat*|kupi*|rozdać|odda*']] });

  Y('r46', 3, { en: 'A new doctor is filling in your medical card.', pl: 'Nowy lekarz wypełnia twoją kartę.', de: 'Ein neuer Arzt füllt deine Karte aus.', es: 'Un médico nuevo rellena tu ficha.', fr: 'Un nouveau médecin remplit ta fiche.', zh: '新医生在填写你的病历。', uk: 'Новий лікар заповнює твою картку.', lv: 'Jauns ārsts aizpilda tavu karti.' },
    { en: ['Are you taking any medication?', 'Only vitamins, nothing else.', ['no|yes|only|vitamins|nothing|pills|tablets|taking|none']],
      pl: ['Czy przyjmujesz jakieś leki?', 'Tylko witaminy, nic więcej.', ['nie|tak|tylko|witamin*|nic|tabletk*|lek*|biorę|przyjmuj*']] });

  Y('r47', 3, { en: 'Your manager has an urgent task.', pl: 'Szefowa ma pilne zadanie.', de: 'Deine Chefin hat eine dringende Aufgabe.', es: 'Tu jefa tiene una tarea urgente.', fr: 'Ta cheffe a une tâche urgente.', zh: '经理有一项紧急任务。', uk: 'Керівниця має термінове завдання.', lv: 'Vadītājai ir steidzams uzdevums.' },
    { en: ['Can you finish this by tomorrow?', 'I’ll do my best, but it might take longer.', ['yes|no|try|best|tomorrow|might|longer|more time|of course|sure|can|cannot']],
      pl: ['Dasz radę skończyć to do jutra?', 'Postaram się, ale może zająć dłużej.', ['tak|nie|postaram*|spróbuj*|jutr*|dłużej|więcej czasu|jasne|dam radę']] });

  Y('r48', 3, { en: 'You tell your landlord you’re moving out.', pl: 'Mówisz właścicielowi, że się wyprowadzasz.', de: 'Du sagst deinem Vermieter, dass du ausziehst.', es: 'Le dices al casero que te mudas.', fr: 'Tu dis à ton propriétaire que tu déménages.', zh: '你告诉房东你要搬走了。', uk: 'Ти кажеш власникові квартири, що з’їжджаєш.', lv: 'Tu saki saimniekam, ka izvācies.' },
    { en: ['Why do you want to end the contract?', 'I’m moving to another city for work.', ['moving|move|job|work|another|city|cheaper|bigger|because|family|found']],
      pl: ['Dlaczego chcesz wypowiedzieć umowę?', 'Przeprowadzam się do innego miasta.', ['przeprowadz*|prac*|inn*|miast*|większ*|tańsz*|bo|ponieważ|rodzin*']] });

  Y('r49', 3, { en: 'Back at work after a holiday.', pl: 'Powrót do pracy po urlopie.', de: 'Zurück bei der Arbeit nach dem Urlaub.', es: 'De vuelta al trabajo tras las vacaciones.', fr: 'De retour au travail après les vacances.', zh: '休假回来上班。', uk: 'Повернення на роботу після відпустки.', lv: 'Atpakaļ darbā pēc atvaļinājuma.' },
    { en: ['How was your holiday?', 'Amazing! The weather was perfect.', ['amazing|great|good|nice|lovely|bad|terrible|okay|fine|weather|relaxing|too short']],
      pl: ['Jak minęły wakacje?', 'Cudownie! Pogoda była idealna.', ['cudown*|świetn*|super|dobrz*|fajn*|źle|okropn*|pogod*|za krótk*|udan*']] });

  Y('r50', 3, { en: 'You call customer service.', pl: 'Dzwonisz na infolinię.', de: 'Du rufst den Kundenservice an.', es: 'Llamas al servicio de atención al cliente.', fr: 'Tu appelles le service client.', zh: '你给客服打电话。', uk: 'Ти телефонуєш у службу підтримки.', lv: 'Tu zvani klientu apkalpošanai.' },
    { en: ['How can I help you today?', 'I’d like to cancel my subscription.', ['cancel|change|return|refund|problem|order|subscription|account|question|complain*|help']],
      pl: ['W czym mogę dziś pomóc?', 'Chcę anulować subskrypcję.', ['anulow*|zmieni*|zwrot*|zwróci*|problem*|zamówien*|subskrypcj*|konto|pytani*|reklamac*']] });

  /** Zwroty dostępne dla danego języka nauki (część sytuacji jest tylko po angielsku i polsku). */
  K.available = function (lang) {
    return K.ORDER.filter(function (id) { return !!K.PHRASES[lang][id]; });
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = K;
})(this);
