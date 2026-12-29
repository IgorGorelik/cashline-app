/* FestiveKit for the web, version 0.1.129. Built by web/build.py from web/src/festive.js; do not edit this copy.
   const f = Festive.start({ language: 'ru', hero, garland: true, caps: '.spine' }); — see web/README.md. */
globalThis.Festive = (() => {
'use strict';
const D = {"own":["ru","en","he"],"eve":["16:00","18:00"],"regions":{"RUSET":["RU","BY","KZ","KG","UZ","TJ","TM","AM","AZ","GE","MD","RS","ME"],"IL":["IL"],"ISLAMIC":["KZ","UZ","TJ","KG","AZ","TM","TR","AE","BH","DJ","DZ","EG","IQ","JO","KM","KW","LB","LY","MA","MR","OM","PS","QA","SA","SD","SO","SY","TN","YE"],"PATRICK":["IE","GB","US","CA","AU"],"ARAB":["AE","BH","DJ","DZ","EG","IQ","JO","KM","KW","LB","LY","MA","MR","OM","PS","QA","SA","SD","SO","SY","TN","YE"]},"zones":{"IL":"Jerusalem Tel_Aviv Israel","UA":"Kyiv Kiev Uzhgorod Zaporozhye","RU":"Moscow Kaliningrad Samara Saratov Volgograd Astrakhan Ulyanovsk Kirov Simferopol Yekaterinburg Omsk Novosibirsk Barnaul Tomsk Novokuznetsk Krasnoyarsk Irkutsk Chita Yakutsk Khandyga Vladivostok Ust-Nera Magadan Sakhalin Srednekolymsk Kamchatka Anadyr","BY":"Minsk","KZ":"Almaty Qyzylorda Qostanay Aqtobe Aqtau Atyrau Oral","KG":"Bishkek","UZ":"Tashkent Samarkand","TJ":"Dushanbe","TM":"Ashgabat","AM":"Yerevan","AZ":"Baku","GE":"Tbilisi","MD":"Chisinau Tiraspol","RS":"Belgrade","ME":"Podgorica","TR":"Istanbul","AE":"Dubai","BH":"Bahrain","DJ":"Djibouti","DZ":"Algiers","EG":"Cairo","IQ":"Baghdad","JO":"Amman","KM":"Comoro","KW":"Kuwait","LB":"Beirut","LY":"Tripoli","MA":"Casablanca","MR":"Nouakchott","OM":"Muscat","PS":"Gaza Hebron","QA":"Qatar","SA":"Riyadh","SD":"Khartoum","SO":"Mogadishu","SY":"Damascus","TN":"Tunis","YE":"Aden","IE":"Dublin","GB":"London Belfast","AU":"Sydney Melbourne Brisbane Perth Adelaide Hobart Darwin Canberra Lindeman Broken_Hill","US":"New_York Chicago Denver Los_Angeles Phoenix Detroit Anchorage Honolulu Boise","CA":"Toronto Vancouver Edmonton Winnipeg Halifax Regina St_Johns Montreal"},"zoned":["IL","UA","RU","BY","KZ","KG","UZ","TJ","TM","AM","AZ","GE","MD","RS","ME","TR","AE","BH","DJ","DZ","EG","IQ","JO","KM","KW","LB","LY","MA","MR","OM","PS","QA","SA","SD","SO","SY","TN","YE"],"silence":[{"id":"yom-hashoah","rule":{"calendar":"hebrew","month":"nisan","day":27,"shift":"israel-shoah"},"audiences":["*-IL"],"from":[-1,"eve"],"to":[0,"20:00"]},{"id":"yom-hazikaron","rule":{"calendar":"hebrew","month":"iyar","day":4,"shift":"israel-zikaron"},"audiences":["*-IL"],"from":[-1,"eve"],"to":[0,"20:00"]},{"id":"tisha-bav","rule":{"calendar":"hebrew","month":"av","day":9,"shift":"shabbat-to-sunday"},"audiences":["*-IL"],"from":[-1,"eve"],"to":[0,"20:00"]},{"id":"yom-kippur","rule":{"calendar":"hebrew","month":"tishrei","day":10},"audiences":["*-IL"],"from":[-1,"eve"],"to":[0,"20:00"]}],"quiet":[{"id":"tzom-gedaliah","rule":{"calendar":"hebrew","month":"tishrei","day":3,"shift":"shabbat-to-sunday"},"audiences":["*-IL"],"from":[0,"00:00"],"to":[0,"24:00"]},{"id":"asara-betevet","rule":{"calendar":"hebrew","month":"tevet","day":10},"audiences":["*-IL"],"from":[0,"00:00"],"to":[0,"24:00"]},{"id":"taanit-esther","rule":{"calendar":"hebrew","month":"adar","day":13,"shift":"shabbat-to-thursday"},"audiences":["*-IL"],"from":[0,"00:00"],"to":[0,"eve"]},{"id":"shiva-asar-betammuz","rule":{"calendar":"hebrew","month":"tammuz","day":17,"shift":"shabbat-to-sunday"},"audiences":["*-IL"],"from":[0,"00:00"],"to":[0,"24:00"]},{"id":"three-weeks","rule":{"calendar":"hebrew","month":"tammuz","day":17},"audiences":["*-IL"],"from":[0,"00:00"],"to":[22,"eve"]}],"events":[{"id":"hanukkah","package":"hanukkah","priority":90,"rule":{"calendar":"hebrew","month":"kislev","day":25},"audiences":["he-IL","en-IL","ru-IL"],"phases":[{"name":"evening","from":[-1,"eve"],"to":[-1,"24:00"],"level":2,"night":1},{"name":"evening","from":[0,"eve"],"to":[0,"24:00"],"level":2,"night":2},{"name":"evening","from":[1,"eve"],"to":[1,"24:00"],"level":2,"night":3},{"name":"evening","from":[2,"eve"],"to":[2,"24:00"],"level":2,"night":4},{"name":"evening","from":[3,"eve"],"to":[3,"24:00"],"level":2,"night":5},{"name":"evening","from":[4,"eve"],"to":[4,"24:00"],"level":2,"night":6},{"name":"evening","from":[5,"eve"],"to":[5,"24:00"],"level":2,"night":7},{"name":"evening","from":[6,"eve"],"to":[6,"24:00"],"level":2,"night":8},{"name":"day","from":[0,"00:00"],"to":[0,"eve"],"level":1,"night":1},{"name":"day","from":[1,"00:00"],"to":[1,"eve"],"level":1,"night":2},{"name":"day","from":[2,"00:00"],"to":[2,"eve"],"level":1,"night":3},{"name":"day","from":[3,"00:00"],"to":[3,"eve"],"level":1,"night":4},{"name":"day","from":[4,"00:00"],"to":[4,"eve"],"level":1,"night":5},{"name":"day","from":[5,"00:00"],"to":[5,"eve"],"level":1,"night":6},{"name":"day","from":[6,"00:00"],"to":[6,"eve"],"level":1,"night":7},{"name":"day","from":[7,"00:00"],"to":[7,"24:00"],"level":1,"night":8},{"name":"after","from":[8,"00:00"],"to":[8,"24:00"],"level":1}]},{"id":"christmas-orthodox","package":"christmasOrthodox","priority":80,"rule":{"calendar":"gregorian","month":1,"day":7},"audiences":["*-RUSET","ru-IL"],"phases":[{"name":"eve","from":[-1,"00:00"],"to":[-1,"24:00"],"level":1},{"name":"day","from":[0,"00:00"],"to":[1,"24:00"],"level":2}]},{"id":"christmas","package":"christmas","priority":80,"rule":{"calendar":"gregorian","month":12,"day":25},"audiences":["*-WEST","en-IL","ru-IL"],"except":["TR","ARAB"],"phases":[{"name":"eve","from":[-1,"00:00"],"to":[-1,"24:00"],"level":2},{"name":"day","from":[0,"00:00"],"to":[1,"24:00"],"level":2}]},{"id":"old-new-year","package":"oldNewYear","priority":70,"rule":{"calendar":"gregorian","month":1,"day":14},"audiences":["*-RUSET","ru-IL"],"level":1,"phases":[{"name":"day","from":[-1,"00:00"],"to":[0,"24:00"],"level":2}]},{"id":"new-year-ruset","package":"newYear","priority":60,"rule":{"calendar":"gregorian","month":12,"day":31},"audiences":["*-RUSET","ru-IL"],"phases":[{"name":"anticipation","from":[-16,"00:00"],"to":[-7,"24:00"],"level":1},{"name":"countdown","from":[-6,"00:00"],"to":[-1,"24:00"],"level":1},{"name":"day","from":[0,"00:00"],"to":[2,"24:00"],"level":2,"priority":95},{"name":"after","from":[3,"00:00"],"to":[8,"24:00"],"level":1,"label":"holidays"}]},{"id":"new-year-west","package":"newYear","priority":60,"rule":{"calendar":"gregorian","month":12,"day":31},"audiences":["*-WEST","en-IL"],"phases":[{"name":"anticipation","from":[-16,"00:00"],"to":[-5,"24:00"],"level":1},{"name":"countdown","from":[-4,"00:00"],"to":[-1,"24:00"],"level":1,"label":"holidays"},{"name":"day","from":[0,"00:00"],"to":[2,"24:00"],"level":2,"priority":95},{"name":"after","from":[3,"00:00"],"to":[8,"24:00"],"level":1,"label":"holidays"}]},{"id":"new-year-he","package":"newYear","priority":60,"rule":{"calendar":"gregorian","month":12,"day":31},"audiences":["he-IL"],"phases":[{"name":"day","from":[0,"00:00"],"to":[1,"24:00"],"level":2}]},{"id":"tu-bishvat","package":"tuBishvat","priority":50,"rule":{"calendar":"hebrew","month":"shevat","day":15},"audiences":["he-IL","en-IL","ru-IL"],"level":1,"phases":[{"name":"day","from":[-1,"eve"],"to":[0,"24:00"],"level":2}]},{"id":"valentine","package":"valentine","priority":40,"rule":{"calendar":"gregorian","month":2,"day":14},"audiences":["*-RUSET","*-WEST","en-IL","ru-IL"],"except":["ARAB"],"phases":[{"name":"anticipation","from":[-4,"00:00"],"to":[-1,"24:00"],"level":1},{"name":"day","from":[0,"00:00"],"to":[0,"24:00"],"level":2}]},{"id":"eid-al-fitr","package":"eid","priority":45,"rule":{"calendar":"islamic-umalqura","month":10,"day":1},"audiences":["*-ISLAMIC"],"level":1,"levelIn":{"TR":3,"ARAB":3},"phases":[{"name":"slack","from":[-1,"00:00"],"to":[-1,"24:00"],"level":1},{"name":"day","from":[0,"00:00"],"to":[2,"24:00"],"level":2}]},{"id":"womens-day","package":"march8","priority":40,"rule":{"calendar":"gregorian","month":3,"day":8},"audiences":["*-RUSET","ru-IL"],"address":"female","phases":[{"name":"anticipation","from":[-2,"00:00"],"to":[-1,"24:00"],"level":1},{"name":"day","from":[0,"00:00"],"to":[0,"24:00"],"level":2}]},{"id":"st-patrick","package":"stPatrick","priority":40,"rule":{"calendar":"gregorian","month":3,"day":17},"audiences":["*-PATRICK","en-IL"],"phases":[{"name":"day","from":[0,"00:00"],"to":[0,"24:00"],"level":2}]},{"id":"purim","package":"purim","priority":60,"rule":{"calendar":"hebrew","month":"adar","day":14},"audiences":["he-IL","en-IL","ru-IL"],"phases":[{"name":"day","from":[-1,"eve"],"to":[0,"24:00"],"level":2},{"name":"after","from":[1,"00:00"],"to":[1,"24:00"],"level":1,"label":"shushanPurim"}]},{"id":"easter-western","package":"easterWestern","priority":50,"rule":{"calendar":"computus","church":"western"},"audiences":["*-WEST","en-IL","ru-IL"],"except":["TR","ARAB","UA"],"phases":[{"name":"day","from":[0,"00:00"],"to":[0,"24:00"],"level":2},{"name":"after","from":[1,"00:00"],"to":[1,"24:00"],"level":1}]},{"id":"pesach","package":"pesach","priority":65,"rule":{"calendar":"hebrew","month":"nisan","day":15},"audiences":["he-IL","en-IL","ru-IL"],"phases":[{"name":"seder","from":[-1,"eve"],"to":[0,"24:00"],"level":2},{"name":"cholHamoed","from":[1,"00:00"],"to":[5,"eve"],"level":1},{"name":"lastDay","from":[5,"eve"],"to":[6,"24:00"],"level":2}]},{"id":"easter-orthodox","package":"easterOrthodox","priority":50,"rule":{"calendar":"computus","church":"orthodox"},"audiences":["*-RUSET","*-UA","ru-IL"],"phases":[{"name":"palmSunday","from":[-7,"00:00"],"to":[-7,"24:00"],"level":1},{"name":"eve","from":[-1,"21:00"],"to":[-1,"24:00"],"level":2},{"name":"day","from":[0,"00:00"],"to":[0,"24:00"],"level":2},{"name":"after","from":[1,"00:00"],"to":[1,"24:00"],"level":1}]},{"id":"independence-day","package":"independenceDay","priority":60,"rule":{"calendar":"hebrew","month":"iyar","day":5,"shift":"israel-atzmaut"},"audiences":["he-IL","en-IL","ru-IL"],"phases":[{"name":"day","from":[-1,"20:00"],"to":[0,"24:00"],"level":2}]},{"id":"rosh-hashana","package":"roshHashana","priority":60,"rule":{"calendar":"hebrew","month":"tishrei","day":1},"audiences":["he-IL","en-IL","ru-IL"],"phases":[{"name":"day","from":[-1,"eve"],"to":[1,"24:00"],"level":2},{"name":"tenDays","from":[2,"00:00"],"to":[8,"eve"],"level":1}]},{"id":"sukkot","package":"sukkot","priority":60,"rule":{"calendar":"hebrew","month":"tishrei","day":15},"audiences":["he-IL","en-IL","ru-IL"],"phases":[{"name":"day","from":[-1,"eve"],"to":[6,"eve"],"level":2},{"name":"simchatTorah","from":[6,"eve"],"to":[7,"24:00"],"level":2,"label":"lastDay"}]},{"id":"halloween","package":"halloween","priority":40,"rule":{"calendar":"gregorian","month":10,"day":31},"audiences":["*-WEST","en-IL","ru-IL"],"except":["TR","ARAB"],"phases":[{"name":"anticipation","from":[-6,"00:00"],"to":[-1,"24:00"],"level":1},{"name":"day","from":[0,"00:00"],"to":[0,"24:00"],"level":2}]},{"id":"eid-al-adha","package":"eid","priority":45,"rule":{"calendar":"islamic-umalqura","month":12,"day":10},"audiences":["*-ISLAMIC"],"level":1,"levelIn":{"TR":3,"ARAB":3},"strings":"Adha","phases":[{"name":"slack","from":[-1,"00:00"],"to":[-1,"24:00"],"level":1},{"name":"day","from":[0,"00:00"],"to":[3,"24:00"],"level":2}]}],"packages":{"newYear":{"count":22,"title":{"ru":"С Новым годом!","en":"Happy New Year!","he":"שנה אזרחית טובה!","uk":"З Новим роком!","de":"Frohes neues Jahr!","es":"¡Feliz Año Nuevo!","fr":"Bonne année !","pt":"Feliz Ano Novo!","tr":"Mutlu yıllar!","ar":"سنة جديدة سعيدة!"}},"christmas":{"count":16,"title":{"ru":"С Рождеством!","en":"Merry Christmas!","uk":"З Різдвом!","de":"Frohe Weihnachten!","es":"¡Feliz Navidad!","fr":"Joyeux Noël !","pt":"Feliz Natal!","tr":"Mutlu Noeller!","ar":"عيد ميلاد مجيد!"}},"christmasOrthodox":{"count":18,"title":{"ru":"С Рождеством Христовым!","en":"Merry Christmas!","uk":"З Різдвом Христовим!","de":"Frohe Weihnachten!","es":"¡Feliz Navidad!","fr":"Joyeux Noël !","pt":"Feliz Natal!","tr":"Mutlu Noeller!","ar":"عيد ميلاد مجيد!"}},"oldNewYear":{"count":16,"title":{"ru":"Со Старым Новым годом!","en":"Happy Old New Year!","uk":"Зі Старим Новим роком!","de":"Frohes Altes Neujahr!","es":"¡Feliz Año Nuevo Viejo!","fr":"Bon Ancien Nouvel An !","pt":"Feliz Ano Novo Velho!","tr":"Eski Yeni Yılınız kutlu olsun!","ar":"رأس سنة قديم سعيد!"}},"hanukkah":{"count":10,"title":{"ru":"Светлой Хануки!","en":"Happy Hanukkah!","he":"חנוכה שמח!","uk":"Світлої Хануки!","de":"Frohes Chanukka!","es":"¡Feliz Janucá!","fr":"Joyeux Hanoucca !","pt":"Feliz Chanucá!","tr":"Hanuka Bayramınız kutlu olsun!","ar":"حانوكا سعيد!"}},"tuBishvat":{"count":8,"title":{"ru":"С праздником деревьев!","en":"Happy Tu BiShvat!","he":"ט״ו בשבט שמח!","uk":"Зі святом дерев!","de":"Frohes Tu biSchwat!","es":"¡Feliz Tu Bishvat!","fr":"Joyeux Tou Bichvat !","pt":"Feliz Tu Bishvat!","tr":"Tu Bişvat kutlu olsun!","ar":"عيد أشجار سعيد!"}},"valentine":{"count":10,"title":{"ru":"С Днём влюблённых!","en":"Happy Valentine’s Day!","uk":"З Днем закоханих!","de":"Alles Liebe zum Valentinstag!","es":"¡Feliz San Valentín!","fr":"Joyeuse Saint-Valentin !","pt":"Feliz Dia de São Valentim!","tr":"Sevgililer Gününüz kutlu olsun!","ar":"عيد حب سعيد!"}},"march8":{"count":10,"title":{"ru":"С 8 Марта!","en":"Happy International Women’s Day!","uk":"З 8 Березня!","de":"Alles Gute zum Frauentag!","es":"¡Feliz Día de la Mujer!","fr":"Bonne Journée des femmes !","pt":"Feliz Dia da Mulher!","tr":"Kadınlar Gününüz kutlu olsun!","ar":"يوم مرأة سعيد!"}},"stPatrick":{"count":10,"title":{"ru":"С Днём святого Патрика!","en":"Happy St. Patrick’s Day!","uk":"З Днем святого Патрика!","de":"Alles Gute zum St. Patrick’s Day!","es":"¡Feliz Día de San Patricio!","fr":"Joyeuse Saint-Patrick !","pt":"Feliz Dia de São Patrício!","tr":"Aziz Patrick Gününüz kutlu olsun!","ar":"عيد القديس باتريك سعيد!"}},"purim":{"count":18,"title":{"ru":"Весёлого Пурима!","en":"Happy Purim!","he":"פורים שמח!","uk":"Веселого Пуриму!","de":"Frohes Purim!","es":"¡Feliz Purim!","fr":"Joyeux Pourim !","pt":"Feliz Purim!","tr":"Purim Bayramınız kutlu olsun!","ar":"بوريم سعيد!"}},"easterWestern":{"count":10,"title":{"ru":"Счастливой Пасхи!","en":"Happy Easter!","uk":"Щасливого Великодня!","de":"Frohe Ostern!","es":"¡Feliz Pascua!","fr":"Joyeuses Pâques !","pt":"Feliz Páscoa!","tr":"Paskalyanız kutlu olsun!","ar":"فصح مجيد!"}},"pesach":{"count":10,"title":{"ru":"Счастливого Песаха!","en":"Happy Passover!","he":"פסח שמח!","uk":"Щасливого Песаху!","de":"Frohes Pessach!","es":"¡Feliz Pésaj!","fr":"Joyeux Pessa’h !","pt":"Feliz Pessach!","tr":"Pesah Bayramınız kutlu olsun!","ar":"عيد فصح سعيد!"}},"easterOrthodox":{"count":8,"title":{"ru":"Христос воскресе!","en":"Happy Easter!","uk":"Христос воскрес!","de":"Frohe Ostern!","es":"¡Feliz Pascua!","fr":"Joyeuses Pâques !","pt":"Feliz Páscoa!","tr":"Paskalyanız kutlu olsun!","ar":"المسيح قام!"}},"independenceDay":{"count":18,"title":{"ru":"С Днём независимости!","en":"Happy Independence Day!","he":"חג עצמאות שמח!","uk":"З Днем незалежності!","de":"Frohen Unabhängigkeitstag!","es":"¡Feliz Día de la Independencia!","fr":"Bonne fête de l’Indépendance !","pt":"Feliz Dia da Independência!","tr":"Bağımsızlık Gününüz kutlu olsun!","ar":"عيد استقلال سعيد!"}},"roshHashana":{"count":10,"title":{"ru":"Сладкого нового года!","en":"Shana Tova!","he":"שנה טובה ומתוקה!","uk":"Солодкого нового року!","de":"Schana Towa!","es":"¡Shaná Tová!","fr":"Chana Tova !","pt":"Shaná Tová!","tr":"Şana Tova!","ar":"سنة عبرية سعيدة!"}},"sukkot":{"count":5,"title":{"ru":"С праздником Суккот!","en":"Chag Sukkot Sameach!","he":"חג סוכות שמח!","uk":"Зі святом Сукот!","de":"Chag Sukkot Sameach!","es":"¡Feliz Sucot!","fr":"Joyeux Souccot !","pt":"Feliz Sucot!","tr":"Sukot Bayramınız kutlu olsun!","ar":"سوكوت سعيد!"}},"halloween":{"count":3,"title":{"ru":"С Хэллоуином!","en":"Happy Halloween!","he":"האלווין שמח!","uk":"З Геловіном!","de":"Fröhliches Halloween!","es":"¡Feliz Halloween!","fr":"Joyeux Halloween !","pt":"Feliz Halloween!","tr":"Mutlu Cadılar Bayramı!","ar":"هالوين سعيد!"}},"eid":{"count":0,"title":{"ru":"С праздником Ураза-байрам!","en":"Eid Mubarak!","uk":"Зі святом Ураза-байрам!","de":"Frohes Zuckerfest!","es":"¡Feliz Eid al-Fitr!","fr":"Bonne fête de l’Aïd el-Fitr !","pt":"Feliz Eid al-Fitr!","tr":"Ramazan Bayramınız mübarek olsun!","ar":"عيد فطر مبارك!"},"titleAdha":{"ru":"С праздником Курбан-байрам!","uk":"Зі святом Курбан-байрам!","de":"Frohes Opferfest!","es":"¡Feliz Eid al-Adha!","fr":"Bonne fête de l’Aïd el-Adha !","pt":"Feliz Eid al-Adha!","tr":"Kurban Bayramınız mübarek olsun!","ar":"عيد أضحى مبارك!"}}},"garlands":{"newYear":[0,1,2,3],"oldNewYear":[0,1,2,1],"christmas":[0,1,2,1,3,1],"christmasOrthodox":[0,1],"hanukkah":[0,1,2,1],"tuBishvat":[0,1],"valentine":[0,1,0,2],"march8":[0,1],"stPatrick":[0,1],"purim":[0,1,0,2,0,3],"easterWestern":[0,1,0,2],"pesach":[0,1],"easterOrthodox":[0,1],"independenceDay":[0,1,0,2],"roshHashana":[0,1],"sukkot":[0,1,2],"halloween":[0,1],"eid":[0,1,2,3]},"holidays":{"ru":"Праздники","en":"Holidays","he":"חגים","uk":"Свята","de":"Feiertage","es":"Fiestas","fr":"Fêtes","pt":"Festas","tr":"Özel günler","ar":"الأعياد"},"falling":{"snow":{"ru":"Снег","en":"Snow","he":"שלג","uk":"Сніг","de":"Schnee","es":"Nieve","fr":"Neige","pt":"Neve","tr":"Kar","ar":"ثلج"},"lights":{"ru":"Огоньки","en":"Lights","he":"אורות","uk":"Вогники","de":"Lichter","es":"Lucecitas","fr":"Lueurs","pt":"Luzinhas","tr":"Işıklar","ar":"أضواء"},"petals":{"ru":"Лепестки","en":"Petals","he":"עלי כותרת","uk":"Пелюстки","de":"Blütenblätter","es":"Pétalos","fr":"Pétales","pt":"Pétalas","tr":"Taç yapraklar","ar":"بتلات"},"hearts":{"ru":"Сердечки","en":"Hearts","he":"לבבות","uk":"Сердечка","de":"Herzen","es":"Corazones","fr":"Cœurs","pt":"Corações","tr":"Kalpler","ar":"قلوب"},"mimosa":{"ru":"Мимоза","en":"Mimosa","he":"מימוזה","uk":"Мімоза","de":"Mimosen","es":"Mimosas","fr":"Mimosa","pt":"Mimosas","tr":"Mimoza","ar":"ميموزا"},"clover":{"ru":"Клевер","en":"Shamrocks","he":"תלתנים","uk":"Конюшина","de":"Kleeblätter","es":"Tréboles","fr":"Trèfles","pt":"Trevos","tr":"Yoncalar","ar":"نفل"},"confetti":{"ru":"Конфетти","en":"Confetti","he":"קונפטי","uk":"Конфеті","de":"Konfetti","es":"Confeti","fr":"Confettis","pt":"Confete","tr":"Konfeti","ar":"قصاصات ملونة"},"sparks":{"ru":"Искры","en":"Sparkles","he":"ניצוצות","uk":"Іскри","de":"Funken","es":"Chispas","fr":"Étincelles","pt":"Faíscas","tr":"Kıvılcımlar","ar":"شرارات"},"seeds":{"ru":"Зёрна граната","en":"Pomegranate seeds","he":"גרגירי רימון","uk":"Зерна граната","de":"Granatapfelkerne","es":"Granos de granada","fr":"Grains de grenade","pt":"Sementes de romã","tr":"Nar taneleri","ar":"حبات رمان"},"bats":{"ru":"Летучие мыши","en":"Bats","he":"עטלפים","uk":"Кажани","de":"Fledermäuse","es":"Murciélagos","fr":"Chauves-souris","pt":"Morcegos","tr":"Yarasalar","ar":"خفافيش"}}};
const HERE = globalThis.document?.currentScript?.src.replace(/[^/]*$/, '') ?? '';
const DAY = 864e5;
const wall = d => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), d.getHours(), d.getMinutes(), d.getSeconds());
const MONTHS = { Tishri: 'tishrei', Heshvan: 'cheshvan', Kislev: 'kislev', Tevet: 'tevet', Shevat: 'shevat', Adar: 'adar', 'Adar II': 'adar', Nisan: 'nisan', Iyar: 'iyar', Sivan: 'sivan', Tamuz: 'tammuz', Av: 'av', Elul: 'elul' };
const formats = {};
const other = (kind, t) => {
const f = formats[kind] ??= new Intl.DateTimeFormat('en-u-ca-' + kind, { timeZone: 'UTC', day: 'numeric', month: kind === 'hebrew' ? 'long' : 'numeric' });
if (f.resolvedOptions().calendar !== kind) return [];
const p = Object.fromEntries(f.formatToParts(t).map(x => [x.type, x.value]));
return [kind === 'hebrew' ? MONTHS[p.month] : +p.month, +p.day];
};
const shift = (t, kind) => {
const w = (new Date(t).getUTCDay() + 6) % 7;
const by = { 'israel-shoah': { 4: -1, 6: 1 }, 'israel-zikaron': { 3: -1, 4: -2, 6: 1 }, 'shabbat-to-sunday': { 5: 1 }, 'shabbat-to-thursday': { 5: -2 } }[kind];
return t + (by?.[w] ?? 0) * DAY;
};
const easter = (y, orthodox) => {
const q = Math.floor;
if (orthodox) {
const d = (19 * (y % 19) + 15) % 30, e = (2 * (y % 4) + 4 * (y % 7) - d + 34) % 7, s = d + e + 114;
return Date.UTC(y, q(s / 31) - 1, s % 31 + 1) + (q(y / 100) - q(y / 400) - 2) * DAY;
}
const a = y % 19, b = q(y / 100), c = y % 100, h = (19 * a + b - q(b / 4) - q((b - q((b + 8) / 25) + 1) / 3) + 15) % 30;
const l = (32 + 2 * (b % 4) + 2 * q(c / 4) - h - c % 4) % 7, s = h + l - 7 * q((a + 11 * h + 22 * l) / 451) + 114;
return Date.UTC(y, q(s / 31) - 1, s % 31 + 1);
};
const anchors = (r, when) => {
const today = Math.floor(when / DAY) * DAY, y = new Date(when).getUTCFullYear(), years = [y - 1, y, y + 1];
if (r.calendar === 'gregorian') return years.map(v => Date.UTC(v, r.month - 1, r.day));
if (r.calendar === 'computus') return years.map(v => easter(v, r.church === 'orthodox'));
const own = r.shift === 'israel-atzmaut', kind = r.calendar, day = own ? 4 : r.day, out = [];
for (let i = -32; i <= 32; i++) {
const t = today + i * DAY, [m, d] = other(kind, t);
if (m === r.month && d === day) out.push(own ? shift(t, 'israel-zikaron') + DAY : shift(t, r.shift));
}
return out;
};
const at = (a, [day, time], dst) => {
if (['eve', 'sunset', 'candleLighting', 'firstStar'].includes(time)) time = D.eve[+dst];
if (time === 'sederEnd') return a + (day + 1) * DAY + 36e5;
const [h, m] = time.split(':');
return a + day * DAY + h * 36e5 + m * 6e4;
};
const within = (region, token) => token === '*' || (token === 'WEST' ? !D.regions.RUSET.includes(region) && region !== 'IL' : D.regions[token]?.includes(region) ?? region === token);
const fits = (list, lang, region) => list.some(a => { const [l, r] = a.split('-'); return (l === '*' || l === lang) && within(region, r); });
const text = (table, lang) => table[lang] ?? table[lang.split('-')[0]];
const resolve = ({ when, lang, region, dst = false, address, userLevel }) => {
const on = w => fits(w.audiences, lang, region) && anchors(w.rule, when).some(a => at(a, w.from, dst) <= when && when < at(a, w.to, dst));
const silence = D.silence.filter(on).at(-1)?.id ?? null, events = [];
if (silence) return { silence, quiet: null, events };
const quiet = D.quiet.filter(on).at(-1)?.id ?? null;
for (const e of D.events) {
if (!fits(e.audiences, lang, region) || e.except?.some(r => within(region, r)) || (e.address && e.address !== address)) continue;
const titles = D.packages[e.package].title;
if (!(D.own.includes(lang) ? titles[lang] : text(titles, lang) ?? titles.en)) continue;
const by = Object.entries(e.levelIn ?? {}).filter(([r]) => within(region, r)).map(x => x[1]);
const cap = Math.min(userLevel ?? (by.length ? Math.max(...by) : e.level ?? 3), quiet ? 1 : 3);
for (const a of anchors(e.rule, when)) for (const p of e.phases) {
if (at(a, p.from, dst) > when || when >= at(a, p.to, dst)) continue;
const level = Math.min(p.level, cap);
if (level > 0) events.push({ id: e.id, package: e.package, phase: p.name, level, night: p.night, label: p.label, priority: p.priority ?? e.priority, suffix: e.strings ?? '' });
}
}
events.sort((a, b) => b.level - a.level || b.priority - a.priority || (a.id < b.id ? -1 : 1));
return { silence, quiet, events };
};
const country = lang => {
let zone = '', said = '';
try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? ''; said = new Intl.Locale(navigator.language).region ?? ''; } catch { /* an old browser */ }
for (const [c, zones] of Object.entries(D.zones)) if (zones.split(' ').some(z => zone === z || zone.endsWith('/' + z))) return c === 'PS' && lang !== 'ar' ? 'IL' : c;
return (!zone || zone === 'UTC' || !Object.values(D.zoned).includes(said)) && said ? said : 'XX';
};
const summer = d => { const o = m => new Date(d.getFullYear(), m, 1).getTimezoneOffset(); return d.getTimezoneOffset() < Math.max(o(0), o(6)); };
const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0];
const mix = (c, k) => { const n = parseInt(c.slice(1), 16), t = k > 0 ? 255 : 0, a = Math.abs(k); return 'rgb(' + [n >> 16, n >> 8 & 255, n & 255].map(v => Math.round(v + (t - v) * a)) + ')'; };
const SNOW = { kind: 'snow', word: 'snow' };
const THEMES = {
newYear: SNOW, christmas: SNOW, christmasOrthodox: SNOW, oldNewYear: SNOW,
hanukkah: { kind: 'light', word: 'lights', art: ['tap_lights0', 'tap_lights1'], opens: 'medic_dreidel', up: 1 },
tuBishvat: { kind: 'petal', word: 'petals', art: ['tap_petal_pink', 'tap_petal_blush'], opens: 'medic_blossom' },
valentine: { kind: 'heart', word: 'hearts', art: ['medic_heart_red'], opens: 'medic_heart_red', up: 1 },
march8: { kind: 'mimosa', word: 'mimosa', art: ['tap_fluff'], opens: 'mimosa' },
stPatrick: { kind: 'clover', word: 'clover', art: ['medic_shamrock'], more: ['medic_coin'] },
purim: { kind: 'confetti', word: 'confetti', colors: ['#ffb703', '#06c08f', '#ef476f', '#8a3fd0'], opens: 'medic_mask' },
easterWestern: { kind: 'petal', word: 'petals', art: ['tap_petal_violet', 'tap_petal_green', 'tap_petal_yellow'], opens: 'medic_egg_blue' },
pesach: { kind: 'leaf', word: 'petals', art: ['tap_leaf_gold', 'tap_leaf_green'], opens: 'medic_goblet' },
easterOrthodox: { kind: 'spark', word: 'sparks', art: ['tap_sparks0', 'tap_sparks1'], opens: 'medic_egg_red' },
independenceDay: { kind: 'confetti', word: 'confetti', colors: ['#1f56d0', '#9bc4ff', '#f4f8ff'], opens: 'medic_magen' },
roshHashana: { kind: 'seed', word: 'seeds', art: ['tap_seed'], opens: 'pomegranate' },
sukkot: { kind: 'leaf', word: 'petals', art: ['tap_leaf_sage', 'tap_leaf_olive'], opens: 'etrog' },
halloween: { kind: 'bat', word: 'bats', opens: 'medic_jack' },
eid: { kind: 'star', art: ['tap_star'], opens: 'medic_crescent', still: 1 },
noWinter: { kind: 'confetti', word: 'confetti', colors: ['#e0b23c', '#d9dee6', '#2f6fb2', '#c2303a'] },
};
const ANSWERS = {
snow: ['powder', 'snowball', 'swirl', 'roof'], confetti: ['popper', 'ribbons', 'salute', 'open'], clover: ['scatter', 'coins', 'swirl'], spark: ['sparkler', 'ring', 'open'],
bat: ['flock', 'open', 'swirl'], star: ['open', 'ring', 'shooting'], light: ['scatter', 'ring', 'open'], heart: ['fountain', 'open', 'swirl'], seed: ['open', 'scatter', 'fountain'],
petal: ['open', 'gust', 'swirl'], leaf: ['open', 'gust', 'swirl'], mimosa: ['open', 'gust', 'swirl'],
};
const TWO = /^tap_(flake|crumb|puff|splat|lights|sparks)/;
const KEY = 'festive';
const kept = v => { try { if (v === undefined) return localStorage.getItem(KEY); localStorage.setItem(KEY, v); } catch { return null; } };
const NOTHING = { holiday: null, event: null, level: 0, name: '', label: '', greeting: '', on: false, set() {}, toggle() {}, tap() {}, stop() {} };
let above = null;
function start({ language, hero, garland = true, caps, words = 'h1, h2, p', region, date, holiday, dark, page, over = true, base = HERE + 'img/' } = {}, layer) {
const lang = language || document.documentElement.lang || 'en', now = date ?? new Date();
let found = null;
if (holiday) {
const e = D.events.find(e => e.id === holiday || e.package === holiday);
if (e) found = { id: e.id, package: e.package, level: 2, suffix: e.strings ?? '' };
} else found = resolve({ when: wall(now), lang, region: region ?? country(lang), dst: summer(now) }).events[0];
if (!(hero || page) || !found) return NOTHING;
const bare = !hero;
hero ??= document.createElement('div');
const pkg = found.package, theme = THEMES[found.id === 'new-year-he' ? 'noWinter' : pkg], { kind } = theme, titles = D.packages[pkg];
const night = dark ?? (() => {
const c = getComputedStyle(hero).backgroundColor.match(/^rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?/);
return c && +(c[4] ?? 1) > .5 ? c[1] * .3 + c[2] * .59 + c[3] * .11 < 128 : matchMedia('(prefers-color-scheme: dark)').matches;
})();
const calmer = matchMedia('(prefers-reduced-motion: reduce)');
const pictures = {};
const art = n => {
if (pictures[n]) return pictures[n];
const i = pictures[n] = new Image();
i.decoding = 'async'; i.onload = () => { if (calmer.matches) still(); };
i.src = base + n + (TWO.test(n) || n.startsWith('garland') ? (night ? '_dark' : '') : '') + '.webp';
return i;
};
let on = kept() !== '0', alive = false, seen = true, raf = 0, last = 0, t = 0, W = 0, H = 0, back, front, capped = [], undo = [];
const sheet = (z, host = hero) => {
const c = document.createElement('canvas');
c.setAttribute('aria-hidden', 'true');
c.style.cssText = `position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:${z}`;
host.append(c);
return c.getContext('2d');
};
const dress = (e, o) => { for (const [k, v] of Object.entries(o)) { const was = e.style[k]; e.style[k] = v; undo.push(() => { e.style[k] = was; }); } };
let bits = [], splats = [], later = [], drifting = [], storm = 0, row = 0, lastTap = -9, before = '', drift = 0;
const small = (o = {}) => {
const p = { look: '', x: 0, y: 0, vx: 0, vy: 0, g: 140, drag: 1.6, a: rnd(0, TAU), va: rnd(-3, 3), s: 14, life: rnd(1.8, 2.8), age: 0, ph: rnd(0, TAU), sway: 26, art: theme.art && pick(theme.art) };
const far = Math.random() < .55;
Object.assign(p, {
snow: () => ({ art: far ? 'tap_crumb' : 'tap_flake' + (Math.random() * 3 | 0), s: far ? rnd(3, 9) : rnd(11, 21), g: 75, sway: 22 }),
light: () => ({ s: rnd(16, 34), g: -55, flick: 1 }), spark: () => ({ s: rnd(9, 24), g: 120, flick: 1, drag: 2.2, sway: 5 }),
petal: () => ({ s: rnd(12, 20), flip: 1, g: 70 }), leaf: () => ({ s: rnd(14, 23), flip: 1, g: 75 }),
heart: () => ({ s: rnd(12, 24), g: -60, a: rnd(-.35, .35), va: rnd(-.4, .4) }), clover: () => ({ s: rnd(14, 25), g: 85 }),
confetti: () => ({ look: 'confetti', c: pick(theme.colors), s: rnd(9, 15), g: 170, va: rnd(-5, 5), drag: 2.1 }),
seed: () => ({ s: rnd(9, 16), g: 330, drag: .8, sway: 0 }), mimosa: () => ({ s: rnd(8, 15), g: 80 }),
bat: () => ({ look: 'bat', s: rnd(20, 36), g: -35, drag: .7, a: 0, va: 0, life: rnd(2, 3) }), star: () => ({ s: rnd(11, 22), g: 60 }),
}[kind](), o);
return p;
};
const add = o => { if (bits.length < 420) bits.push(small(o)); };
const after = (d, f) => later.push([t + d, f]);
const many = (n, p) => Math.round(n * (1 + .32 * (p - 1))), fast = (v, p) => v * (1 + .09 * (p - 1));
const burst = (x, y, n, v, o, from = 0, to = TAU) => {
for (let i = 0; i < n; i++) {
const a = from + (to - from) * (i + Math.random()) / n, q = v * (.35 + .75 * Math.sqrt(Math.random()));
add({ x: x + Math.cos(a) * 6, y: y + Math.sin(a) * 6, vx: Math.cos(a) * q, vy: Math.sin(a) * q, ...(typeof o === 'function' ? o() : o) });
}
};
const puff = (x, y, o) => bits.push({ look: 'puff', art: 'tap_puff', x: x + rnd(-14, 14), y: y + rnd(-14, 14), vx: rnd(-40, 40), vy: rnd(-45, 15), g: 0, drag: 1.5, s: rnd(50, 95), a: 0, va: 0, life: rnd(.7, 1.2), age: 0, ...o });
const ring = (x, y, p, n = 14) => {
const c = many(n, p), v = fast(230, p);
for (let i = 0; i < c; i++) add({ x, y, vx: Math.cos(i * TAU / c) * v, vy: Math.sin(i * TAU / c) * v, g: theme.up ? -20 : 25, drag: 2.4, life: 2 });
};
const play = {
powder(x, y, p) { for (let i = 0; i < 4; i++) puff(x, y); burst(x, y, many(26, p), fast(230, p)); },
snowball(x, y, p) {
for (let i = 0; i < Math.min(4, 1 + (p >> 1)); i++) after(i * .11, () => {
const tx = x + (i ? rnd(-60, 60) : 0), ty = y + (i ? rnd(-60, 60) : 0), sx = tx < W / 2 ? Math.min(W + 50, tx + 420) : Math.max(-50, tx - 420), sy = Math.min(H + 30, ty + 420);
bits.push({ look: 'thrown', art: 'tap_snowball', x: sx, y: sy, sx, sy, tx, ty, s: 80, age: 0, life: .36, a: 0 });
});
},
swirl(x, y, p) { const c = many(18, p); for (let i = 0; i < c; i++) add({ x, y, orb: { x, y, a: i * TAU * 2 / c, r: 4, v: rnd(26, 58) * (1 + .06 * p), w: rnd(4.5, 6.5) }, life: rnd(2, 2.8) }); },
roof(x, y, p) {
for (let i = 0; i < many(26, p); i++) after(Math.random() * .25, () => add({ x: x + rnd(-48, 48), y: -8, vy: rnd(150, 330), g: 480, drag: .6, s: rnd(5, 16), art: 'tap_crumb', sway: 3, life: Math.max(1.9, H / 420) }));
after(.18, () => { for (let i = 0; i < 5; i++) puff(x + rnd(-30, 30), 20, { vy: rnd(120, 230), drag: .5 }); });
},
popper(x, y, p) { burst(x, y, many(34, p), fast(520, p), {}, -Math.PI * .72, -Math.PI * .28); },
ribbons(x, y, p) {
for (let i = 0; i < Math.min(9, 3 + p); i++) {
const a = rnd(-2.6, -.5), q = rnd(230, 430);
bits.push({ look: 'ribbon', c: theme.colors[i % theme.colors.length], x, y, vx: Math.cos(a) * q, vy: Math.sin(a) * q, g: 190, drag: 1.5, a: 0, va: 0, s: 1, sway: 26, life: 2.7, age: 0, ph: rnd(0, TAU), tr: [] });
}
burst(x, y, 8, 180);
},
salute(x, y, p) { for (let i = 0; i < Math.min(5, 1 + (p >> 1)); i++) after(i * .22, () => ring(x + (i ? rnd(-90, 90) : 0), y + (i ? rnd(-110, 50) : 0), 1, 22)); },
open(x, y, p) {
bits.push({ look: 'big', art: theme.opens, x, y, vx: 0, vy: 0, g: 0, drag: 0, a: 0, va: 0, s: 66 + 5 * p, life: .72, age: 0 });
after(.5, () => kind === 'bat' ? play.flock(x, y, p) : burst(x, y, many(22, p), fast(280, p)));
},
scatter(x, y, p) { kind === 'light' ? burst(x, y, many(16, p), fast(170, p), {}, -2.7, -.4) : burst(x, y, many(kind === 'seed' ? 20 : 18, p), fast(kind === 'seed' ? 280 : 250, p)); },
fountain(x, y, p) { kind === 'heart' ? burst(x, y, many(16, p), fast(300, p), {}, -2.4, -.7) : burst(x, y, many(18, p), fast(420, p), {}, -2, -1.1); },
coins(x, y, p) {
for (let i = 0; i < many(9, p); i++) { const a = rnd(-2.4, -.75), q = rnd(200, 430); bits.push({ look: 'coin', art: 'medic_coin', x, y, vx: Math.cos(a) * q, vy: Math.sin(a) * q, g: 760, drag: .2, a: 0, va: 0, s: rnd(20, 28), life: 2.4, age: 0, ph: rnd(0, TAU), bounce: 2 }); }
},
sparkler(x, y, p) { for (let i = 0; i < many(46, p); i++) after(i * .018, () => burst(x, y, 1, 330, { life: rnd(.4, 1), s: rnd(6, 16) })); },
ring(x, y, p) { ring(x, y, p, kind === 'spark' ? 20 : 14); },
flock(x, y, p) { for (let i = 0; i < many(8, p); i++) { const a = rnd(0, TAU); add({ x, y, vx: Math.cos(a) * rnd(120, 280), vy: Math.sin(a) * 170 - 70, drag: .25 }); } },
shooting(x, y, p) { for (let i = 0; i < many(16, p); i++) after(Math.random() * .6, () => add({ x: x + rnd(-260, 340), y: -10, vx: -rnd(60, 150), vy: rnd(230, 400), g: 20, drag: .1, trail: 1, life: 2.4 })); },
gust(x, y, p) {
const d = x < W / 2 ? 1 : -1;
for (let i = 0; i < many(20, p); i++) after(Math.random() * .45, () => add({ x: x - d * rnd(0, 70), y: y + rnd(-55, 55), vx: d * rnd(170, 390), vy: rnd(-70, 20), g: 35, drag: .7, life: 2.4 }));
},
};
const tap = (x, y, how) => {
if (!alive || calmer.matches) return;
row = t - lastTap < 1.4 ? row + 1 : 1; lastTap = t;
const all = ANSWERS[kind].filter(a => a !== 'open' || theme.opens);
if (!how) do how = pick(all); while (how === before && all.length > 1);
before = how;
bits.push({ look: 'touch', x, y, age: 0, life: .35, s: 46 });
play[how](x, y, Math.min(8, row));
for (const q of drifting) { const dx = q.p.x - x, dy = q.p.y - y, d = Math.hypot(dx, dy) || 1; if (d < 170) { q.wx += dx / d * (190 - d) * 2.6; q.wy += dy / d * (190 - d) * 2.6; } }
if (row >= 8 && !storm) storm = t;
};
const step = dt => {
later = later.filter(l => l[0] > t || (l[1](), false));
if (storm) {
const e = t - storm;
if (e > 10) { storm = 0; row = 0; } else {
const power = Math.min(1, e / 1.2) * Math.min(1, (10 - e) / 2.2), up = theme.up;
let q = ({ bat: 15, snow: 42, spark: 55, light: 32, heart: 30 }[kind] ?? 52) * Math.min(2.5, Math.max(1, W / 360)) * power * dt;
for (; q > 0; q--) if (Math.random() < q) {
const l = Math.random() < .5;
add(kind === 'bat' ? { x: l ? -30 : W + 30, y: rnd(40, H * .8), vx: (l ? 1 : -1) * rnd(130, 290), vy: rnd(-40, 40), g: 0, drag: 0, life: Math.max(3.4, W / 130), far: 1 }
: { x: rnd(-30, W + 30), y: up ? H + 15 : -15, vx: rnd(-30, 30), vy: (up ? -1 : 1) * rnd(120, 240), g: 0, drag: 0, life: Math.max(up ? 4.6 : 7, H / 130), far: 1 });
}
drift = Math.min(1, drift + dt * power / 6);
}
} else drift = Math.max(0, drift - dt / 6);
for (const p of bits) {
p.age += dt;
if (p.look === 'thrown') {
const e = p.age / p.life;
if (e >= 1) { p.dead = 1; continue; }
p.x = p.sx + (p.tx - p.sx) * e; p.y = p.sy + (p.ty - p.sy) * e - 120 * Math.sin(e * Math.PI); p.s = 92 - 54 * e; p.a = e * 5;
continue;
}
if (p.orb) {
const o = p.orb;
o.a += o.w * dt; o.r += o.v * dt * 1.6; o.w *= 1 - .45 * dt;
p.x = o.x + Math.cos(o.a) * o.r; p.y = o.y + Math.sin(o.a) * o.r * .8 + (theme.up ? -1 : 1) * p.age * p.age * 14; p.a += p.va * dt;
continue;
}
if (p.look === 'touch') continue;
const d = Math.exp(-p.drag * dt);
p.vx *= d; p.vy = p.vy * d + p.g * dt;
p.x += (p.vx + (p.sway ? Math.sin(t * 2.4 + p.ph) * p.sway : 0)) * dt; p.y += p.vy * dt; p.a += p.va * dt;
if (p.bounce && p.y > H - 16 && p.vy > 0) { p.y = H - 16; p.vy *= -.45; p.bounce--; }
if (p.tr) { p.tr.push([p.x, p.y]); if (p.tr.length > 26) p.tr.shift(); }
}
for (const p of bits.filter(p => p.dead)) {
splats.push({ x: p.tx, y: p.ty, age: 0, s: rnd(70, 100), a: rnd(0, TAU) });
puff(p.tx, p.ty); puff(p.tx, p.ty);
burst(p.tx, p.ty, 16, 250, () => ({ art: 'tap_crumb', s: rnd(4, 11), g: 380, drag: 1 }));
}
bits = bits.filter(p => !p.dead && p.age < p.life && p.y < H + 60 && (p.y > -90 || p.look === 'thrown'));
for (const d of splats) d.age += dt;
splats = splats.filter(d => d.age < 3.4);
if (!storm && row && t - lastTap > 1.4) row = 0;
};
const image = (g, n, x, y, s, a = 0, sx = 1, sy = 1) => {
const i = art(n), w = i.naturalWidth, h = i.naturalHeight;
if (!w) return;
const k = s / Math.max(w, h);
g.save(); g.translate(x, y); g.rotate(a); g.scale(sx * k, sy * k); g.drawImage(i, -w / 2, -h / 2); g.restore();
};
const WING = [[.012, -.055, .028, -.108], [.05, -.075, .048, -.03], [.06, -.01, .085, -.02], [.15, -.05, .235, -.15], [.4, -.15, .5, .04], [.42, -.02, .355, .105], [.29, .02, .205, .118], [.14, .035, .058, .075], [.04, .12, 0, .15]];
const bat = (g, p) => {
const w = p.s, f = Math.sin(t * 15 + p.ph) * .5, q = g.createLinearGradient(0, -w * .3, 0, w * .3), to = (s, x, y) => [s * x * w, (y - f * .32 * (x * 2) ** 1.4) * w];
g.save(); g.translate(p.x, p.y); g.rotate(Math.max(-.4, Math.min(.4, p.vx / 600)));
q.addColorStop(0, night ? '#a48bcb' : '#5d4774'); q.addColorStop(1, night ? '#4d3a6b' : '#1d1328');
g.fillStyle = q; g.beginPath(); g.moveTo(0, -w * .05);
for (const a of WING) g.quadraticCurveTo(...to(1, a[0], a[1]), ...to(1, a[2], a[3]));
for (let k = 8; k >= 0; k--) g.quadraticCurveTo(...to(-1, WING[k][0], WING[k][1]), ...(k ? to(-1, WING[k - 1][2], WING[k - 1][3]) : [0, -w * .05]));
g.fill(); g.restore();
};
const one = (g, p) => {
const alpha = Math.max(0, Math.min(1, (p.life - p.age) / Math.min(.7, p.life * .5))) * (p.al ?? 1);
g.globalAlpha = alpha;
switch (p.look) {
case 'touch': g.globalAlpha = .3 * (1 - p.age / p.life); g.fillStyle = night ? '#fff' : '#223344'; g.beginPath(); g.arc(p.x, p.y, p.s * .5 * (.5 + p.age / p.life), 0, TAU); g.fill(); break;
case 'big': {
const e = p.age / .34, q = e < 1 ? 1 - (1 - e) ** 3 * (1 - 2.2 * e) : 1 + Math.max(0, p.age - .46) * 1.6, top = p.art === 'medic_dreidel';
g.globalAlpha = p.age > .5 ? Math.max(0, 1 - (p.age - .5) / .2) : 1;
image(g, p.art, p.x, p.y, p.s * Math.max(.05, q), top ? Math.sin(t * 26) * .08 : Math.sin(t * 22) * .05, top ? Math.cos(t * 20) * .35 + .65 : 1);
break;
}
case 'bat': bat(g, p); break;
case 'ribbon':
g.lineCap = 'round';
for (let i = 1; i < p.tr.length; i++) {
const s = Math.sin(i * .75 + p.ph), was = Math.sin((i - 1) * .75 + p.ph);
g.strokeStyle = mix(p.c, s * .38); g.lineWidth = 3.6 * Math.abs(s) + 3;
g.beginPath(); g.moveTo(p.tr[i - 1][0] + was * 8, p.tr[i - 1][1]); g.lineTo(p.tr[i][0] + s * 8, p.tr[i][1]); g.stroke();
}
break;
case 'confetti': {
const f = p.flat ? 1 : Math.cos(t * 7 + p.ph);
g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.scale(f, p.flat ?? 1);
g.fillStyle = mix(p.c, f * .3 * !p.flat); g.fillRect(-p.s * .28, -p.s * .5, p.s * .56, p.s);
g.fillStyle = '#ffffff40'; g.fillRect(-p.s * .28, -p.s * .5, p.s * .2, p.s); g.restore();
break;
}
case 'thrown': g.globalAlpha = 1; image(g, p.art, p.x, p.y, p.s, p.a); break;
case 'puff': g.globalAlpha = alpha * .75; image(g, p.art, p.x, p.y, p.s * (1 + p.age * 1.4)); break;
case 'coin': image(g, p.art, p.x, p.y, p.s, 0, Math.cos(t * 9 + p.ph)); break;
default:
if (p.trail) { g.strokeStyle = '#e8b84a88'; g.lineWidth = 2.5; g.lineCap = 'round'; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - p.vx * .13, p.y - p.vy * .13); g.stroke(); }
if (p.flick) g.globalAlpha *= .72 + .28 * Math.sin(t * 9 + p.ph);
image(g, p.art, p.x, p.y, p.s, p.a, 1, p.flat ?? (p.flip ? .3 + .7 * Math.abs(Math.cos(t * 2.6 + p.ph)) : 1));
}
};
let lines = [];
const measure = () => {
const o = hero.getBoundingClientRect();
lines = [...hero.querySelectorAll(words)].map(e => e.getBoundingClientRect()).filter(r => r.width).map(r => [r.left - o.left, r.top - o.top, r.right - o.left, r.bottom - o.top]);
};
const behind = p => {
const was = p.al ?? 1;
let d = 24;
for (const [l, a, r, b] of lines) d = Math.min(d, Math.hypot(Math.max(l - p.x, 0, p.x - r), Math.max(a - p.y, 0, p.y - b)));
p.al = was * (.3 + .7 * d / 24); one(back, p); p.al = was;
};
const wire = g => {
const k = W < 700 ? .72 : 1, full = W / k, n = Math.max(2, Math.round(full / 46)), w = full / n,
order = D.garlands[pkg], strip = art('garland_' + pkg), frames = Math.max(...order) + 1, bright = found.level > 1;
g.save(); g.scale(k, k); g.globalAlpha = 1; g.lineCap = 'round';
for (const [color, width, dash] of [[night ? '#526b57' : '#29422e', 1.8, []], [night ? '#ffffff40' : '#ffffff59', 1.8, [1.5, 2.5]]]) {
g.strokeStyle = color; g.lineWidth = width; g.setLineDash(dash); g.beginPath(); g.moveTo(0, 1);
for (let i = 0; i < n; i++) g.quadraticCurveTo((i + .5) * w, 27, (i + 1) * w, 1);
g.stroke();
}
g.setLineDash([]);
if (!strip.naturalWidth) return g.restore();
const f = strip.naturalWidth / frames, s = f / 3;
for (let i = 0; i < n; i++) {
g.save(); g.translate((i + .5) * w, 14);
if (!calmer.matches && bright) g.rotate(Math.sin(t * 1.3 + i) * .05);
g.globalAlpha = calmer.matches || !bright ? .9 : .74 + .26 * (.5 + .5 * Math.sin(t * 2.2 - i * .9));
g.drawImage(strip, order[i % order.length] * f, 0, f, strip.naturalHeight, -s / 2, -8, s, strip.naturalHeight / 3);
g.restore();
}
g.restore();
};
const snow = (g, w, edge) => {
const top = rnd(.35, .65), high = rnd(7.5, 10), f1 = rnd(1, 2.4), f2 = rnd(4, 7), a = rnd(0, 6), b = rnd(0, 6), line = [], n = Math.max(24, w / 2 | 0);
for (let i = 0; i <= n; i++) {
const e = i / n, u = e < top ? e / top : (1 - e) / (1 - top);
line.push([e * w, edge + 1 - high * Math.sin(u * Math.PI / 2) ** .55 * (.86 + .16 * Math.sin(e * TAU * f1 + a) + .1 * Math.sin(e * TAU * f2 + b))]);
}
const q = g.createLinearGradient(0, edge - 10, 0, edge + 7);
q.addColorStop(0, '#fff'); q.addColorStop(.55, '#eaf2fb'); q.addColorStop(1, night ? '#9dbbdd' : '#7ea9d1');
g.shadowColor = '#0a1a3055'; g.shadowBlur = 3; g.shadowOffsetY = 1.5; g.fillStyle = q;
g.beginPath(); g.moveTo(0, edge + 2);
for (const p of line) g.lineTo(...p);
g.lineTo(w, edge + 2);
const drips = Math.max(1, Math.round(w / 34));
for (let k = drips - 1; k >= 0; k--) {
const x = w * (k + rnd(.3, .7)) / drips, r = rnd(2.4, 4.4), h = rnd(2.5, 6);
g.lineTo(x + r, edge + 2.6); g.bezierCurveTo(x + r * .4, edge + 3, x + r * .55, edge + 3 + h, x, edge + 3 + h); g.bezierCurveTo(x - r * .55, edge + 3 + h, x - r * .4, edge + 3, x - r, edge + 2.6);
}
g.fill();
g.shadowColor = 'transparent'; g.strokeStyle = '#ffffffcc'; g.lineWidth = 1; g.beginPath();
for (const [x, y] of line.slice(2, -2)) g.lineTo(x, y + .8);
g.stroke();
};
const cap = () => {
for (const c of capped) c.remove();
capped = [];
if (!caps || ['light', 'spark', 'bat', 'star'].includes(kind)) return;
for (const e of typeof caps === 'string' ? hero.querySelectorAll(caps) : caps) {
const w = e.offsetWidth, edge = 14, c = document.createElement('canvas'), k = Math.min(3, Math.max(2, devicePixelRatio || 1)), g = c.getContext('2d');
if (!w) continue;
c.width = (w + 4) * k; c.height = 26 * k; c.setAttribute('aria-hidden', 'true');
c.style.cssText = `position:absolute;left:-2px;top:${-edge}px;width:${w + 4}px;height:26px;pointer-events:none;transform-origin:50% ${edge + 2}px`;
g.scale(k, k);
if (kind === 'snow') snow(g, w + 4, edge);
else {
const heap = Array.from({ length: Math.round(w / 9) }, () => { const x = rnd(8, w - 4); return small({ x, y: edge + 1 - rnd(0, 5) * Math.sin(x / w * Math.PI), flat: .55, age: 0, life: 9, s: rnd(8, 13), a: rnd(-.5, .5) }); });
const lay = () => { g.clearRect(0, 0, w + 4, 26); for (const p of heap) one(g, p); };
lay();
for (const n of new Set(heap.map(p => p.art).filter(Boolean))) art(n).decode().then(lay, () => {});
}
if (getComputedStyle(e).position === 'static') dress(e, { position: 'relative' });
e.append(c); capped.push(c);
}
};
const scatter = () => {
const most = theme.still || !theme.word ? 0 : Math.min(kind === 'bat' ? 7 : 64, Math.round(D.packages[pkg].count * Math.max(1, W / 520)));
drifting = Array.from({ length: most }, () => {
const p = small(), big = W > 900 ? 1.25 : 1, v = kind === 'bat' ? rnd(28, 46) : H / rnd(10, 16);
return { p: Object.assign(p, { life: 9, s: p.s * big, al: kind === 'snow' ? rnd(.45, .85) : .75, vx: 60 }), x: Math.random(), y: Math.random(), v, ph: rnd(0, TAU), wx: 0, wy: 0, ox: 0, oy: 0, a: p.a };
});
};
const paint = dt => {
back.clearRect(0, 0, W, H); front.clearRect(0, 0, W, H);
for (const q of drifting) {
const { p } = q, far = H + 40, d = Math.exp(-2 * dt);
q.ox += q.wx * dt; q.oy += q.wy * dt; q.wx *= d; q.wy *= d;
const s = q.y * far + t * q.v, w = W + 60, turn = (v, m) => (v % m + m) % m;
if (kind === 'bat') { p.x = turn(q.x * w + s + q.ox, w) - 30; p.y = 60 + q.y * H * .55 + Math.sin(t * 1.3 + q.ph) * 10 + q.oy; }
else { p.x = turn(q.x * w + Math.sin(t * 1.6 + q.ph) * 12 + q.ox, w) - 30; p.y = theme.up ? H + 20 - turn(s - q.oy, far) : turn(s + q.oy, far) - 20; }
p.a = kind === 'heart' ? q.a : q.a + t * .3 * Math.sign(p.va);
behind(p);
}
if (garland) wire(back);
for (const p of bits) if (p.far) behind(p);
for (const d of splats) { front.globalAlpha = Math.min(1, (3.4 - d.age) / 1.2); image(front, 'tap_splat', d.x, d.y + Math.max(0, d.age - .5) * 13, d.s * Math.min(1, .55 + d.age * 7), d.a); }
for (const p of bits) if (!p.far) one(front, p);
};
const still = () => { if (alive && W) paint(0); };
const frame = ms => {
raf = requestAnimationFrame(frame);
if (ms - last < 15) return;
if (layer?.covered() && !bits.length && !splats.length && !later.length && !storm) { last = ms; return; }
const dt = Math.min(.05, (ms - last) / 1000); last = ms; t += dt;
const was = drift;
step(dt); paint(dt);
if (drift !== was && kind === 'snow') for (const c of capped) c.style.transform = drift ? `scaleY(${1 + .9 * drift})` : '';
};
const run = () => {
cancelAnimationFrame(raf); raf = 0;
if (!alive || !W) return;
if (calmer.matches) { bits = []; splats = []; later = []; storm = 0; drift = 0; return still(); }
if (seen && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); }
};
const fit = () => {
const w = hero.clientWidth, h = hero.clientHeight, k = Math.min(2, devicePixelRatio || 1);
if (!w || (w === W && h === H)) return;
const wider = w !== W;
W = w; H = h;
for (const g of [back, front]) { g.canvas.width = W * k; g.canvas.height = H * k; g.setTransform(k, 0, 0, k, 0, 0); g.imageSmoothingQuality = 'high'; }
measure();
if (wider) { scatter(); cap(); }
run();
};
let from = null;
const down = e => { from = e.isPrimary && !e.button ? { x: e.clientX, y: e.clientY, t: e.timeStamp } : null; };
const up = e => {
if (!from || Math.hypot(e.clientX - from.x, e.clientY - from.y) > 10 || e.timeStamp - from.t > 500) return;
const r = hero.getBoundingClientRect();
tap(e.clientX - r.left, e.clientY - r.top);
};
const sizes = new ResizeObserver(fit), sight = new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); });
const show = () => {
if (alive) return;
alive = true;
if (getComputedStyle(hero).position === 'static') dress(hero, { position: 'relative' });
dress(hero, { isolation: 'isolate', touchAction: 'manipulation' });
back = sheet(-1); front = sheet(over ? 3 : -1, layer?.pane); W = H = 0;
if (!layer) { hero.addEventListener('pointerdown', down, { passive: true }); hero.addEventListener('pointerup', up, { passive: true }); }
document.addEventListener('visibilitychange', run); calmer.addEventListener('change', run);
sizes.observe(hero); sight.observe(hero); fit();
document.fonts?.ready.then(() => { if (alive) { measure(); if (calmer.matches) still(); } });
if (!calmer.matches) (globalThis.requestIdleCallback ?? setTimeout)(() => {
if (alive) for (const n of [...(theme.art ?? []), ...(theme.more ?? []), theme.opens, ...(kind === 'snow' ? ['tap_puff', 'tap_snowball', 'tap_splat'] : [])]) if (n) art(n);
});
};
const hide = () => {
if (!alive) return;
alive = false; cancelAnimationFrame(raf);
sizes.disconnect(); sight.disconnect();
hero.removeEventListener('pointerdown', down); hero.removeEventListener('pointerup', up);
document.removeEventListener('visibilitychange', run); calmer.removeEventListener('change', run);
for (const c of [back.canvas, front.canvas, ...capped]) c.remove();
for (const f of undo.reverse()) f();
capped = []; undo = []; bits = []; splats = []; later = []; drifting = []; storm = 0; row = 0; drift = 0;
};
let rest = null;
const spread = () => {
const pane = z => {
const e = document.createElement('div');
e.setAttribute('aria-hidden', 'true');
e.style.cssText = `position:fixed;inset:0 0 auto;height:100vh;height:100lvh;pointer-events:none;z-index:${z}`;
return e;
};
const fall = pane(0), top = over ? pane(5) : fall, dusk = matchMedia('(prefers-color-scheme: dark)'), was = undo;
let inner, from = null, cut = null;
const covered = () => {
const b = Math.max(0, Math.round(hero.getBoundingClientRect().bottom));
if (b !== cut) fall.style.clipPath = (cut = b) ? `inset(${b}px 0 0)` : '';
return b >= innerHeight;
};
const ground = () => {
for (const e of [document.body, document.documentElement]) {
const c = getComputedStyle(e).backgroundColor.match(/^rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?/);
if (c && +(c[4] ?? 1) > .5) return c[1] * .3 + c[2] * .59 + c[3] * .11 < 128;
}
return dusk.matches;
};
const lay = () => { inner?.stop(); inner = start({ language: lang, hero: fall, garland: false, holiday: found.id, dark: ground(), over, base }, { pane: top, covered }); };
const calm = () => { fall.style.display = top.style.display = calmer.matches ? 'none' : ''; };
const hush = () => { fall.style.display = top.style.display = 'none'; };
const pressed = e => { from = e.isPrimary && !e.button && !hero.contains(e.target) && !e.target.closest?.('header') ? { x: e.clientX, y: e.clientY, t: e.timeStamp } : null; };
const left = e => {
if (from && Math.hypot(e.clientX - from.x, e.clientY - from.y) <= 10 && e.timeStamp - from.t <= 500) inner.tap(e.clientX, e.clientY);
from = null;
};
const ties = [[dusk, 'change', lay], [calmer, 'change', calm], [window, 'beforeprint', hush], [window, 'afterprint', calm], [document, 'pointerdown', pressed], [document, 'pointerup', left]];
undo = [];
if (!above) {
above = new CSSStyleSheet(); above.replaceSync(':where([data-festive-above]){position:relative;z-index:1}');
document.adoptedStyleSheets = [...document.adoptedStyleSheets, above];
}
for (const e of typeof page === 'string' ? document.querySelectorAll(page) : page) if (!hero.contains(e)) {
e.toggleAttribute('data-festive-above', true); undo.push(() => e.removeAttribute('data-festive-above'));
}
dress(document.body, { touchAction: 'manipulation' });
const mine = undo; undo = was;
document.body.prepend(...new Set([fall, top])); calm(); lay();
for (const [e, n, f] of ties) e.addEventListener(n, f, { passive: true });
return {
set: v => inner.set(v),
stop() { inner.stop(); for (const [e, n, f] of ties) e.removeEventListener(n, f); for (const f of mine.reverse()) f(); fall.remove(); top.remove(); },
tap: (...a) => inner.tap(...a),
};
};
if (on) show();
if (page) rest = spread();
return {
holiday: pkg, event: found.id, level: found.level,
name: theme.word ? text(D.falling[theme.word], lang) ?? D.falling[theme.word].en : text(D.holidays, lang) ?? D.holidays.en,
label: text(D.holidays, lang) ?? D.holidays.en,
greeting: (found.suffix && text(titles['title' + found.suffix] ?? {}, lang)) || (text(titles.title, lang) ?? titles.title.en),
get on() { return on; },
set(v) { on = !!v; kept(on ? '1' : '0'); on ? show() : hide(); rest?.set(on); },
toggle() { this.set(!on); return on; },
tap: bare ? (...a) => rest?.tap(...a) : tap,
stop() { hide(); rest?.stop(); rest = null; },
};
}
return { version: '0.1.129', start, resolve, country, answers: ANSWERS };
})();
