/* Book 2 «Wonen, afval, lichaam, gezondheid, diensten» (pp. 6–46) → A1.2 chapter «🏠 Wonen en diensten».
 * Loaded with `defer` (not on the first screen); app.js start() calls LerenBookWords.apply() before the topics and the learning
 * path are drawn. Card IDs are fixed (bw_…); a line «@id» reuses an existing card (one card, progress kept, two references).
 * Line: id|nl|uk|en|fr|ar|icon|ex_nl|ex_uk|tags. Tags: BE (Belgian word), NL (Netherlands word), =id (its BE/NL pair),
 * b1 (also in book 1, which will refer to this card), pl:… (plural for dict/src/20-boekje-2.tsv when the dictionary lacks it; «_» = space, «-» = none).
 * Sensitive words: only «het wapen» (owner, 7 Dec 2026). The 2021 blue-bag rule (Fost Plus) replaces the booklet's p. 19 list. */
globalThis.LerenBookWords = (() => {
 const chapter = ['wonendiensten', '🏠 Wonen en diensten'];
 const label = [
  ['Житло і послуги', 'Кімнати й меблі, прибирання, сміття та сортування, тіло, лікар і лікарня, поліція, громада, вокзал, стадіон і театр.'],
  ['Home and services', 'Rooms and furniture, cleaning, waste and sorting, the body, doctor and hospital, police, town hall, station, stadium and theatre.'],
  ['Logement et services', 'Pièces et meubles, ménage, déchets et tri, le corps, médecin et hôpital, police, maison communale, gare, stade et théâtre.'],
  ['السكن والخدمات', 'الغرف والأثاث، التنظيف، النفايات والفرز، الجسم، الطبيب والمستشفى، الشرطة، البلدية، المحطة، الملعب والمسرح.']
 ];
 const themes = [
['bwwonen1', ['Житло 1 · кімнати', 'Home 1 · rooms', 'Logement 1 · pièces', 'السكن 1 · الغرف'], `
bw_balkon|het balkon|балкон|balcony|le balcon|الشرفة|🌇|We drinken koffie op het balkon.|Ми п’ємо каву на балконі.|
bw_terras|het terras|тераса|terrace|la terrasse|التراس|⛱️|In de zomer eten we op het terras.|Улітку ми їмо на терасі.|
bw_gang|de gang|коридор|hallway|le couloir|الممر|🚪|Mijn jas hangt in de gang.|Моя куртка висить у коридорі.|
bw_garage|de garage|гараж|garage|le garage|المرآب|🚗|De auto staat in de garage.|Машина стоїть у гаражі.|
bw_kelder|de kelder|підвал|cellar|la cave|القبو|🕳️|De fietsen staan in de kelder.|Велосипеди стоять у підвалі.|
@hom_1
bw_gootsteen|de gootsteen|кухонна мийка|kitchen sink|l’évier|حوض المطبخ|🚰|De vuile borden staan in de gootsteen.|Брудні тарілки стоять у мийці.|
bw_wc|de wc|туалет|toilet|les WC|المرحاض|🚽|De wc is naast de badkamer.|Туалет біля ванної кімнати.|
@hom_5
bw_zolder|de zolder|горище|attic|le grenier|العلية|📦|Oude spullen liggen op de zolder.|Старі речі лежать на горищі.|
bw_plafond|het plafond|стеля|ceiling|le plafond|السقف|💡|Er hangt een lamp aan het plafond.|Зі стелі звисає лампа.|
@hom_3
bw_bad|het bad|ванна|bath|la baignoire|حوض الاستحمام|🛁|De kinderen zitten in bad.|Діти сидять у ванні.|
bw_douche|de douche|душ|shower|la douche|الدش|🚿|Ik neem elke ochtend een douche.|Я щоранку приймаю душ.|
bw_handdoek|de handdoek|рушник|towel|la serviette|المنشفة|🧺|Hier is een schone handdoek.|Ось чистий рушник.|
bw_spiegel|de spiegel|дзеркало|mirror|le miroir|المرآة|🪞|De spiegel hangt boven de wastafel.|Дзеркало висить над умивальником.|
bw_wastafel|de wastafel|умивальник|washbasin|le lavabo|المغسلة|🚰|Ik was mijn handen aan de wastafel.|Я мию руки над умивальником.|=bw_lavabo pl:wastafels
bw_lavabo|de lavabo|умивальник (BE)|washbasin (BE)|le lavabo (BE)|المغسلة (بلجيكا)|🚰|De lavabo is verstopt.|Умивальник засмітився.|BE =bw_wastafel
@hom_4
bw_living|de living|вітальня (BE)|living room (BE)|le salon (BE)|غرفة الجلوس (بلجيكا)|🛋️|We kijken tv in de living.|Ми дивимося телевізор у вітальні.|BE =hom_4
bw_zitkamer|de zitkamer|вітальня|sitting room|le salon|غرفة الجلوس|🛋️|De zitkamer is groot en licht.|Вітальня велика і світла.|pl:zitkamers
bw_huiskamer|de huiskamer|вітальня|living room|la salle de séjour|غرفة المعيشة|🛋️|De familie zit samen in de huiskamer.|Родина сидить разом у вітальні.|pl:huiskamers
`],
['bwwonen2', ['Житло 2 · меблі й техніка', 'Home 2 · furniture and appliances', 'Logement 2 · meubles et appareils', 'السكن 2 · الأثاث والأجهزة'], `
bw_radio|de radio|радіо|radio|la radio|الراديو|📻|In de keuken staat de radio aan.|На кухні ввімкнене радіо.|
@hom_9
bw_openhaard|de open haard|камін|fireplace|la cheminée|المدفأة|🔥|In de winter brandt de open haard.|Узимку горить камін.|pl:open_haarden
bw_sofa|de sofa|диван|sofa|le canapé|الأريكة|🛋️|De kat slaapt op de sofa.|Кіт спить на дивані.|
@cit_10
bw_televisietoestel|het televisietoestel|телевізор|television set|le téléviseur|جهاز التلفاز|📺|Het televisietoestel is kapot.|Телевізор зламався.|pl:televisietoestellen
bw_tv|de tv|телевізор|TV|la télé|التلفاز|📺|Zet de tv wat stiller, alsjeblieft.|Зроби телевізор тихіше, будь ласка.|
@course_pt_ex8_12
bw_bureau|het bureau|письмовий стіл|desk|le bureau|المكتب|💻|Mijn computer staat op het bureau.|Мій комп’ютер стоїть на письмовому столі.|
bw_lade|de lade|шухляда|drawer|le tiroir|الجارور|🗄️|De sleutels liggen in de lade.|Ключі лежать у шухляді.|
bw_boekenkast|de boekenkast|книжкова шафа|bookcase|la bibliothèque (meuble)|خزانة الكتب|📚|De boekenkast staat vol boeken.|Книжкова шафа повна книжок.|
bw_bureaustoel|de bureaustoel|офісне крісло|office chair|la chaise de bureau|كرسي المكتب|🪑|Mijn bureaustoel draait.|Моє офісне крісло крутиться.|pl:bureaustoelen
bw_papiermand|de papiermand|кошик для паперу|wastepaper basket|la corbeille à papier|سلة المهملات|🧺|Gooi het papier in de papiermand.|Викинь папір у кошик.|pl:papiermanden
bw_trap|de trap|сходи|stairs|l’escalier|السُّلَّم|🪜|De slaapkamers zijn boven, neem de trap.|Спальні нагорі, піднімися сходами.|
@b_lift
bw_bel|de bel|дзвінок|doorbell|la sonnette|جرس الباب|🔔|Ik hoor de bel. Wie is daar?|Я чую дзвінок. Хто там?|
bw_muur|de muur|стіна|wall|le mur|الجدار|🧱|Er hangt een foto aan de muur.|На стіні висить фото.|
bw_stopcontact|het stopcontact|розетка|socket|la prise|المقبس الكهربائي|🔌|Steek de stekker in het stopcontact.|Встав вилку в розетку.|
bw_radiator|de radiator|радіатор, батарея|radiator|le radiateur|المشعاع (الدفاية)|🌡️|De radiator is koud.|Батарея холодна.|
@course_woning_3
@b_contract
@course_woning_1
`],
['bwwonen3', ['Житло 3 · будинок і сусіди', 'Home 3 · house and neighbours', 'Logement 3 · maison et voisins', 'السكن 3 · البيت والجيران'], `
bw_dak|het dak|дах|roof|le toit|السطح|🏠|Er ligt sneeuw op het dak.|На даху лежить сніг.|
bw_dakpan|de dakpan|черепиця|roof tile|la tuile|قرميدة السقف|🏠|Door de storm is er een dakpan kapot.|Через бурю розбилася черепиця.|pl:dakpannen
bw_dakgoot|de dakgoot|ринва|gutter|la gouttière|مزراب السطح|🌧️|De dakgoot zit vol bladeren.|Ринва повна листя.|pl:dakgoten
bw_schoorsteen|de schoorsteen|димар|chimney|la cheminée (sur le toit)|المدخنة|🏭|Er komt rook uit de schoorsteen.|З димаря йде дим.|pl:schoorstenen
bw_oprit|de oprit|під’їзна доріжка|driveway|l’allée (de garage)|ممر السيارة|🚗|Mijn auto staat op de oprit.|Моя машина стоїть на під’їзній доріжці.|pl:opritten
bw_huisnummer|het huisnummer|номер будинку|house number|le numéro de maison|رقم البيت|🔢|Wat is uw huisnummer?|Який номер вашого будинку?|
bw_bouwen|bouwen|будувати|to build|construire|يبني|👷|Mijn buren bouwen een nieuw huis.|Мої сусіди будують новий будинок.|
@hom_14
@hom_15
bw_buurjongen|de buurjongen|сусідський хлопець|neighbour boy|le petit voisin|ابن الجيران|👦|De buurjongen speelt voetbal op straat.|Сусідський хлопець грає у футбол на вулиці.|pl:buurjongens
bw_buurmeisje|het buurmeisje|сусідська дівчинка|neighbour girl|la petite voisine|بنت الجيران|👧|Het buurmeisje past op onze kat.|Сусідська дівчинка доглядає нашого кота.|pl:buurmeisjes
bw_stad|de stad|місто|city|la ville|المدينة|🏙️|Ik woon in de stad.|Я живу в місті.|
bw_platteland|het platteland|сільська місцевість|countryside|la campagne|الريف|🌄|Op het platteland is het rustig.|У сільській місцевості спокійно.|
@cit_8
bw_dorp|het dorp|село|village|le village|القرية|🏘️|Mijn oma woont in een klein dorp.|Моя бабуся живе в маленькому селі.|
@art_huis
bw_woning|de woning|житло|dwelling|le logement|المسكن|🏡|We zoeken een woning met drie slaapkamers.|Ми шукаємо житло з трьома спальнями.|=bw_woonst
bw_woonhuis|het woonhuis|житловий будинок|residence|la maison d’habitation|بيت سكني|🏡|Dat woonhuis is honderd jaar oud.|Тому житловому будинку сто років.|pl:woonhuizen
bw_woonst|de woonst|житло (BE)|home (BE)|le logement (BE)|المسكن (بلجيكا)|🏡|Hij zoekt een goedkope woonst.|Він шукає дешеве житло.|BE =bw_woning pl:woonsten
bw_villa|de villa|вілла|villa|la villa|الفيلا|🏡|De villa heeft een grote tuin.|Вілла має великий сад.|pl:villa's
@hom_13
bw_flat|de flat|квартира, багатоповерхівка|flat|l’immeuble, l’appartement|العمارة، الشقة|🏢|Wij wonen op de vijfde verdieping van een flat.|Ми живемо на п’ятому поверсі багатоповерхівки.|
bw_rijtjeshuis|het rijtjeshuis|таунхаус|terraced house|la maison mitoyenne|بيت متلاصق|🏘️|In onze straat staan veel rijtjeshuizen.|На нашій вулиці багато таунхаусів.|=bw_rijhuis pl:rijtjeshuizen
bw_rijhuis|het rijhuis|таунхаус (BE)|terraced house (BE)|la maison mitoyenne (BE)|بيت متلاصق (بلجيكا)|🏘️|We kopen een rijhuis met een kleine tuin.|Ми купуємо таунхаус із маленьким садом.|BE =bw_rijtjeshuis pl:rijhuizen
`],
['bwpoetsen', ['Прибирання', 'Cleaning', 'Le ménage', 'التنظيف'], `
bw_afstoffen|afstoffen|витирати пил|to dust|épousseter|يمسح الغبار|🧽|Ik stof de kast af.|Я витираю пил із шафи.|
@b_afwassen
bw_vaatdoen|de vaat doen|мити посуд|to do the dishes|faire la vaisselle|يغسل الصحون|🍽️|Na het eten doe ik de vaat.|Після їжі я мию посуд.|pl:-
bw_dweilen|dweilen|мити підлогу|to mop|laver le sol|يمسح الأرضية|🧽|Op zaterdag dweil ik de keuken.|У суботу я мию підлогу на кухні.|
@gr_stofzuigen
bw_stofzuiger|de stofzuiger|пилосос|vacuum cleaner|l’aspirateur|المكنسة الكهربائية|🧹|De stofzuiger staat in de kast.|Пилосос стоїть у шафі.|
bw_vegen|vegen|підмітати|to sweep|balayer|يكنس|🧹|Ik veeg het terras.|Я підмітаю терасу.|=bw_borstelen
bw_borstelen|borstelen|підмітати (BE)|to sweep (BE)|balayer (BE)|يكنس (بلجيكا)|🧹|Kun jij de keuken borstelen?|Можеш підмести кухню?|BE =bw_vegen
bw_bezem|de bezem|віник, мітла|broom|le balai|المكنسة|🧹|Waar staat de bezem?|Де стоїть мітла?|
bw_emmer|de emmer|відро|bucket|le seau|الدلو|🪣|Vul de emmer met warm water.|Наповни відро теплою водою.|
`],
['bwafval1', ['Сміття 1 · вивіз', 'Waste 1 · collection', 'Déchets 1 · collecte', 'النفايات 1 · الجمع'], `
bw_afval|het afval|сміття, відходи|waste|les déchets|النفايات|🗑️|Wij sorteren ons afval.|Ми сортуємо наші відходи.|
bw_vuilnis|het vuilnis|сміття|rubbish|les ordures|القمامة|🗑️|Het vuilnis wordt op dinsdag opgehaald.|Сміття вивозять у вівторок.|
bw_vuilnisbak|de vuilnisbak|сміттєвий бак|dustbin|la poubelle|صندوق القمامة|🗑️|De vuilnisbak staat in de keuken.|Сміттєвий бак стоїть на кухні.|
bw_vuilniszak|de vuilniszak|сміттєвий мішок|bin bag|le sac poubelle|كيس القمامة|🛍️|De vuilniszak is vol.|Сміттєвий мішок повний.|b1
bw_rommel|de rommel|безлад|mess|le désordre|الفوضى|📦|Ruim je rommel op!|Прибери свій безлад!|pl:-
bw_rotzooi|de rotzooi|безлад (розм.)|mess (coll.)|le bazar (fam.)|الفوضى (عامية)|📦|Wat een rotzooi in je kamer!|Який безлад у твоїй кімнаті!|pl:-
bw_troep|de troep|безлад|mess|le fouillis|الفوضى|📦|Er ligt veel troep op de vloer.|На підлозі багато всякого мотлоху.|pl:-
bw_buitenzetten|buitenzetten|виставляти надвір|to put out|sortir (les poubelles)|يُخرج (القمامة) إلى الخارج|🗑️|Ik zet de vuilniszak vanavond buiten.|Я виставлю сміттєвий мішок сьогодні ввечері.|pl:-
bw_afvalkalender|de afvalkalender|календар вивозу сміття|waste collection calendar|le calendrier des collectes|تقويم جمع النفايات|📅|Op de afvalkalender staat wanneer de pmd komt.|У календарі вивозу написано, коли забирають ПМД.|
bw_sortering|de sortering|сортування|sorting|le tri|الفرز|♻️|Goede sortering is belangrijk.|Правильне сортування важливе.|pl:sorteringen
bw_sorteren|sorteren|сортувати|to sort|trier|يفرز|♻️|In België moet je je afval sorteren.|У Бельгії треба сортувати сміття.|
bw_inzamelcontainer|de inzamelcontainer|контейнер для збору|collection container|le conteneur de collecte|حاوية الجمع|🗑️|Oude kleren gaan in de inzamelcontainer.|Старий одяг кладуть у контейнер для збору.|pl:inzamelcontainers
bw_ophaling|de ophaling|вивіз сміття (BE)|collection (BE)|la collecte (BE)|جمع النفايات (بلجيكا)|🚚|De ophaling van het papier is op vrijdag.|Папір вивозять у п’ятницю.|BE pl:ophalingen
bw_ophalen|ophalen|забирати, вивозити|to collect|ramasser|يجمع، يأخذ|🚚|Ze halen het gft om de twee weken op.|Органічні відходи вивозять раз на два тижні.|
bw_vuilniswagen|de vuilniswagen|сміттєвоз|bin lorry|le camion poubelle|شاحنة القمامة|🚚|De vuilniswagen komt heel vroeg.|Сміттєвоз приїжджає дуже рано.|pl:vuilniswagens
bw_sluikstorten|sluikstorten|незаконно викидати сміття (BE)|fly-tipping (BE)|déposer des déchets illégalement (BE)|رمي النفايات بشكل غير قانوني (بلجيكا)|🚯|Sluikstorten is verboden: je krijgt een boete.|Незаконно викидати сміття заборонено: отримаєш штраф.|BE pl:-
bw_recycleren|recycleren|переробляти (BE)|to recycle (BE)|recycler (BE)|يعيد التدوير (بلجيكا)|♻️|Van oud papier kun je nieuw papier recycleren.|Зі старого паперу можна зробити новий.|BE
bw_composteren|composteren|компостувати|to compost|composter|يحوّل إلى سماد|🌱|We composteren de schillen in de tuin.|Ми компостуємо лушпиння в саду.|pl:-
bw_stinken|stinken|смердіти|to stink|puer|تفوح منه رائحة كريهة|🤢|De vuilnisbak stinkt. Breng hem naar buiten.|Сміттєвий бак смердить. Винеси його надвір.|pl:-
bw_maaien|maaien|косити|to mow|tondre|يجزّ العشب|🌿|Op zaterdag maai ik het gras.|У суботу я кошу траву.|
`],
['bwafval2', ['Сміття 2 · контейнери', 'Waste 2 · containers', 'Déchets 2 · conteneurs', 'النفايات 2 · الحاويات'], `
bw_verontreiniging|de verontreiniging|забруднення|pollution|la pollution|التلوث|🏭|Verontreiniging van het water is gevaarlijk.|Забруднення води небезпечне.|pl:verontreinigingen
bw_vervuiling|de vervuiling|забруднення|pollution|la pollution|التلوث|🏭|Er is veel vervuiling in de grote stad.|У великому місті багато забруднення.|pl:-
bw_weggooien|weggooien|викидати|to throw away|jeter|يرمي|🗑️|Gooi dat niet weg, je kunt het nog gebruiken.|Не викидай це, ти ще можеш цим користуватися.|
bw_gebarsten|gebarsten|тріснутий|cracked|fêlé|مشقوق|🫙|Dit glas is gebarsten.|Ця склянка тріснута.|pl:-
bw_gebroken|gebroken|розбитий, зламаний|broken|cassé|مكسور|💔|Het bord is gebroken.|Тарілка розбита.|
bw_porselein|het porselein|порцеляна|porcelain|la porcelaine|الخزف الصيني|🍵|Gebroken porselein hoort niet in de glasbak.|Розбита порцеляна не йде в контейнер для скла.|pl:-
bw_autoband|de autoband|автомобільна шина|car tyre|le pneu|إطار السيارة|🛞|Oude autobanden breng je naar de garage.|Старі шини віднось у гараж (автосервіс).|pl:autobanden
bw_zwerfvuil|het zwerfvuil|сміття на вулиці|litter|les déchets sauvages|القمامة المرمية في الشارع|🚯|Langs de weg ligt veel zwerfvuil.|Уздовж дороги лежить багато сміття.|pl:-
bw_gevaarlijk|gevaarlijk|небезпечний|dangerous|dangereux|خطير|⚠️|Dit product is gevaarlijk voor kinderen.|Цей засіб небезпечний для дітей.|
bw_leeg|leeg|порожній|empty|vide|فارغ|🫙|De fles is leeg.|Пляшка порожня.|
bw_vol|vol|повний|full|plein|ممتلئ|🗑️|De vuilnisbak is vol.|Сміттєвий бак повний.|
bw_containerpark|het containerpark|пункт прийому відходів (BE)|recycling park (BE)|le parc à conteneurs (BE)|مركز إعادة التدوير (بلجيكا)|♻️|Het containerpark is op zaterdag open.|Пункт прийому відходів відкритий у суботу.|BE
bw_container|de container|контейнер|container|le conteneur|الحاوية|🚛|De container staat voor ons huis.|Контейнер стоїть перед нашим будинком.|pl:containers
bw_afvalcontainer|de afvalcontainer|контейнер для сміття|waste container|le conteneur à déchets|حاوية النفايات|🚛|De bouwvakkers huren een afvalcontainer.|Будівельники орендують контейнер для сміття.|pl:afvalcontainers
bw_aanhangwagen|de aanhangwagen|причіп|trailer|la remorque|المقطورة|🚙|Met de aanhangwagen rijden we naar het containerpark.|З причепом ми їдемо до пункту прийому відходів.|pl:aanhangwagens
bw_textielcontainer|de textielcontainer|контейнер для одягу|textile container|le conteneur à textile|حاوية الملابس|👕|Schone, oude kleren gaan in de textielcontainer.|Чистий старий одяг кладуть у контейнер для текстилю.|pl:textielcontainers
bw_textiel|het textiel|текстиль|textiles|le textile|المنسوجات|👕|Oud textiel kun je in de winkel binnenbrengen.|Старий текстиль можна здати в магазин.|pl:-
bw_speelgoed|het speelgoed|іграшки|toys|les jouets|الألعاب|🧸|Het oude speelgoed geven we aan de kringwinkel.|Старі іграшки ми віддаємо в секонд-хенд.|
`],
['bwsort1', ['Сортування 1 · ПМД і папір', 'Sorting 1 · PMD and paper', 'Tri 1 · PMC et papier', 'الفرز 1 · PMD والورق'], `
bw_pmd|het pmd|ПМД: пластик, метал, пакети з-під напоїв (BE)|PMD: plastic, metal, drinks cartons (BE)|les PMC (BE)|نفايات PMD: البلاستيك والمعدن وعلب المشروبات (بلجيكا)|♻️|Het pmd gaat in de blauwe zak.|ПМД кладуть у синій мішок.|BE
bw_blauwezak|de blauwe zak|синій мішок (для ПМД)|blue bag|le sac bleu|الكيس الأزرق|🛍️|Sinds 2021 mag er meer plastic in de blauwe zak.|З 2021 року в синій мішок можна класти більше пластику.|BE pl:blauwe_zakken
bw_plastic|het plastic|пластик|plastic|le plastique|البلاستيك|🥤|Deze fles is van plastic.|Ця пляшка з пластику.|
bw_flacon|de flacon|флакон|bottle (cosmetics)|le flacon|القارورة|🧴|De lege flacon van de shampoo gaat bij het pmd.|Порожній флакон з-під шампуню йде в ПМД.|pl:flacons
bw_plasticfles|de plastic fles|пластикова пляшка|plastic bottle|la bouteille en plastique|القارورة البلاستيكية|🥤|Een lege plastic fles hoort in de blauwe zak.|Порожня пластикова пляшка йде в синій мішок.|pl:plastic_flessen
bw_onderhoudsproduct|het onderhoudsproduct|засіб для догляду|cleaning product|le produit d’entretien|منتج التنظيف|🧴|De lege fles van het onderhoudsproduct gaat bij het pmd.|Порожня пляшка від засобу для прибирання йде в ПМД.|pl:onderhoudsproducten
bw_douchegel|de douchegel|гель для душу|shower gel|le gel douche|جل الاستحمام|🧴|Mijn douchegel is op.|Мій гель для душу закінчився.|
bw_shampoo|de shampoo|шампунь|shampoo|le shampooing|الشامبو|🧴|Deze shampoo ruikt lekker.|Цей шампунь гарно пахне.|b1
bw_aluminium|het aluminium|алюміній|aluminium|l’aluminium|الألومنيوم|🥫|Aluminium schaaltjes horen bij het pmd.|Алюмінієві лоточки йдуть у ПМД.|pl:-
bw_blikje|het blikje|бляшанка|can|la canette|علبة المشروب المعدنية|🥫|Een leeg blikje cola gaat in de blauwe zak.|Порожня бляшанка з-під коли йде в синій мішок.|pl:blikjes
bw_conservenblik|het conservenblik|консервна бляшанка|tin|la boîte de conserve|علبة المعلبات|🥫|Het lege conservenblik hoort bij het pmd.|Порожня консервна бляшанка йде в ПМД.|pl:conservenblikken
bw_deksel|het deksel|кришка|lid|le couvercle|الغطاء|🫙|Doe het deksel op de pot.|Закрий банку кришкою.|pl:deksels
bw_schroefdop|de schroefdop|кришка-закрутка|screw cap|le bouchon à vis|الغطاء اللولبي|🥤|Draai de schroefdop goed vast.|Добре закрути кришку.|pl:schroefdoppen
bw_spuitbus|de spuitbus|аерозольний балончик|spray can|la bombe aérosol|علبة الرذاذ|🧴|Een lege spuitbus van deodorant mag bij het pmd.|Порожній балончик від дезодоранту можна в ПМД.|pl:spuitbussen
bw_drankkarton|het drankkarton|пакет з-під напою|drinks carton|la brique (de boisson)|علبة المشروب الكرتونية|🧃|Het lege drankkarton gaat in de blauwe zak.|Порожній пакет з-під напою йде в синій мішок.|=bw_brik pl:drankkartons
bw_brik|de brik|пакет з-під напою (BE)|carton (BE)|la brique (BE)|علبة الكرتون (بلجيكا)|🧃|Ik koop een brik melk.|Я купую пакет молока.|BE =bw_drankkarton pl:brikken
bw_botervloot|de botervloot|пластикова коробочка з-під масла|butter tub|la barquette de beurre|علبة الزبدة|🧈|Een lege plastic botervloot mag nu in de blauwe zak.|Порожню пластикову коробочку з-під масла тепер можна в синій мішок.|pl:botervloten
bw_yoghurtpotje|het yoghurtpotje|баночка з-під йогурту|yoghurt pot|le pot de yaourt|علبة الزبادي|🥛|Het lege yoghurtpotje gaat in de blauwe zak.|Порожня баночка з-під йогурту йде в синій мішок.|pl:yoghurtpotjes
bw_folie|de folie|плівка|foil|le film plastique|الغلاف البلاستيكي|🛍️|Plastic folie mag sinds 2021 bij het pmd.|Пластикову плівку з 2021 року можна класти в ПМД.|pl:folies
bw_plasticzak|de plastic zak|поліетиленовий пакет|plastic bag|le sac en plastique|الكيس البلاستيكي|🛍️|Een plastic zak hoort in de blauwe zak.|Поліетиленовий пакет кладуть у синій мішок.|
bw_computerpapier|het computerpapier|папір для принтера|printer paper|le papier d’imprimante|ورق الطابعة|📄|Oud computerpapier gaat bij papier en karton.|Старий папір для принтера йде до паперу й картону.|pl:-
bw_karton|het karton|картон|cardboard|le carton|الكرتون|📦|Papier en karton worden apart opgehaald.|Папір і картон вивозять окремо.|pl:kartons
bw_kartonnendoos|de kartonnen doos|картонна коробка|cardboard box|la boîte en carton|العلبة الكرتونية|📦|Maak de kartonnen doos plat.|Склади картонну коробку.|pl:kartonnen_dozen
bw_telefoongids|de telefoongids|телефонний довідник|phone book|l’annuaire|دليل الهاتف|📚|Een oude telefoongids gaat bij het papier.|Старий телефонний довідник іде до паперу.|pl:telefoongidsen
`],
['bwsort2', ['Сортування 2 · органіка і скло', 'Sorting 2 · organic waste and glass', 'Tri 2 · déchets organiques et verre', 'الفرز 2 · النفايات العضوية والزجاج'], `
bw_gft|het gft|органічні відходи (ГФТ)|organic waste|les déchets organiques|النفايات العضوية|🍂|Schillen en etensresten zijn gft.|Лушпиння і рештки їжі — це органічні відходи.|
bw_gftbak|de gft-bak|бак для органіки|organic waste bin|la poubelle à déchets organiques|حاوية النفايات العضوية|🍂|De gft-bak staat in de tuin.|Бак для органіки стоїть у саду.|pl:gft-bakken
bw_gftzak|de gft-zak|мішок для органіки|organic waste bag|le sac à déchets organiques|كيس النفايات العضوية|🍂|Gebruik een gft-zak die afbreekbaar is.|Використовуй мішок для органіки, що розкладається.|pl:gft-zakken
bw_aardappelschil|de aardappelschil|картопляне лушпиння|potato peel|l’épluchure de pomme de terre|قشر البطاطس|🥔|De aardappelschillen gaan bij het gft.|Картопляне лушпиння йде в органічні відходи.|pl:aardappelschillen
bw_blad|het blad|листок|leaf|la feuille|ورقة الشجر|🍂|In de herfst vallen de bladeren.|Восени опадає листя.|
bw_hondenpoep|de hondenpoep|собачі екскременти|dog poo|la crotte de chien|فضلات الكلاب|🐕|Ruim de hondenpoep altijd op.|Завжди прибирай за собакою.|pl:-
bw_bloem|de bloem|квітка|flower|la fleur|الزهرة|🌸|De bloemen zijn verwelkt.|Квіти зів’яли.|b1
bw_eierschaal|de eierschaal|яєчна шкаралупа|eggshell|la coquille d’œuf|قشر البيض|🥚|De eierschalen mogen bij het gft.|Яєчну шкаралупу можна в органічні відходи.|pl:eierschalen
bw_keukenrolpapier|het keukenrolpapier|паперовий рушник|kitchen paper|l’essuie-tout|المناديل الورقية للمطبخ|🧻|Ik veeg de tafel af met keukenrolpapier.|Я витираю стіл паперовим рушником.|pl:-
bw_koffiefilter|de koffiefilter|фільтр для кави|coffee filter|le filtre à café|فلتر القهوة|☕|De koffiefilter met koffiedik mag bij het gft.|Фільтр із кавовою гущею можна в органічні відходи.|pl:koffiefilters
bw_onkruid|het onkruid|бур’ян|weeds|les mauvaises herbes|الأعشاب الضارة|🌿|Ik trek het onkruid uit de tuin.|Я виривую бур’ян у саду.|pl:-
bw_theezakje|het theezakje|чайний пакетик|teabag|le sachet de thé|كيس الشاي|🍵|Het gebruikte theezakje gaat bij het gft.|Використаний чайний пакетик іде в органічні відходи.|
bw_twijg|de twijg|гілочка|twig|la brindille|الغصين|🌿|Kleine twijgen kun je composteren.|Маленькі гілочки можна компостувати.|pl:twijgen
bw_wortelstronk|de wortelstronk|пеньок з корінням|root stump|la souche|جذع الشجرة بجذوره|🌳|In de tuin ligt een oude wortelstronk.|У саду лежить старий пеньок із корінням.|pl:wortelstronken
bw_gemaaidgras|het gemaaid gras|скошена трава|cut grass|l’herbe tondue|العشب المجزوز|🌿|Het gemaaid gras gaat in de gft-bak.|Скошена трава йде в бак для органіки.|pl:-
bw_glasbak|de glasbak|контейнер для скла|bottle bank|la bulle à verre|حاوية الزجاج|🍾|Lege flessen breng ik naar de glasbak.|Порожні пляшки я відношу до контейнера для скла.|
bw_glascontainer|de glascontainer|контейнер для скла|glass container|le conteneur à verre|حاوية الزجاج|🍾|De glascontainer staat naast de supermarkt.|Контейнер для скла стоїть біля супермаркету.|pl:glascontainers
bw_bokaal|de bokaal|скляна банка (BE)|glass jar (BE)|le bocal (BE)|البرطمان الزجاجي (بلجيكا)|🫙|Een lege bokaal confituur gaat in de glasbak.|Порожня банка з-під варення йде в контейнер для скла.|BE pl:bokalen
bw_fles|de fles|пляшка|bottle|la bouteille|الزجاجة|🍾|Een fles water, alstublieft.|Пляшку води, будь ласка.|b1
bw_bruinglas|het bruin glas|коричневе скло|brown glass|le verre brun|الزجاج البني|🍾|Bruin glas gaat bij het gekleurde glas.|Коричневе скло йде до кольорового скла.|pl:-
bw_groenglas|het groen glas|зелене скло|green glass|le verre vert|الزجاج الأخضر|🍾|Een fles van groen glas is gekleurd glas.|Пляшка із зеленого скла — це кольорове скло.|pl:-
bw_kleurloosglas|het kleurloos glas|безбарвне скло|clear glass|le verre incolore|الزجاج الشفاف|🫙|Kleurloos glas gaat bij het witte glas.|Безбарвне скло йде до білого скла.|pl:-
bw_leeggoed|het leeggoed|порожня тара (BE)|empties (BE)|les vidanges (BE)|العبوات الفارغة المرتجعة (بلجيكا)|🍺|Ik breng het leeggoed terug naar de winkel.|Я повертаю порожню тару в магазин.|BE pl:-
`],
['bwsort3', ['Сортування 3 · залишкові й небезпечні відходи', 'Sorting 3 · residual and hazardous waste', 'Tri 3 · déchets résiduels et dangereux', 'الفرز 3 · النفايات المتبقية والخطرة'], `
bw_huisvuil|het huisvuil|побутове сміття|household waste|les ordures ménagères|القمامة المنزلية|🗑️|Wat niet gesorteerd kan worden, is huisvuil.|Те, що не можна відсортувати, — побутове сміття.|pl:-
bw_huisafval|het huisafval|побутове сміття|household waste|les déchets ménagers|النفايات المنزلية|🗑️|Een gezin maakt elke week veel huisafval.|Сім’я щотижня створює багато побутового сміття.|pl:-
bw_huisvuilzak|de huisvuilzak|мішок для побутового сміття|household waste bag|le sac poubelle|كيس القمامة المنزلية|🛍️|De huisvuilzak koop je in de supermarkt.|Мішок для побутового сміття купують у супермаркеті.|pl:huisvuilzakken
bw_restafvalzak|de restafvalzak|мішок для залишкових відходів|residual waste bag|le sac pour déchets résiduels|كيس النفايات المتبقية|🛍️|Luiers gaan in de restafvalzak.|Підгузки кладуть у мішок для залишкових відходів.|pl:restafvalzakken
bw_luier|de luier|підгузок|nappy|la couche|الحفاض|👶|De baby heeft een schone luier nodig.|Малюкові потрібен чистий підгузок.|
bw_mosselschelp|de mosselschelp|мушля мідії|mussel shell|la coquille de moule|صدفة بلح البحر|🦪|Na het eten liggen er veel mosselschelpen op tafel.|Після їжі на столі лежить багато мушель.|pl:mosselschelpen
bw_kga|het kga|дрібні небезпечні відходи|small hazardous waste|les petits déchets dangereux|النفايات الخطرة الصغيرة|☣️|Verf en batterijen zijn kga.|Фарба і батарейки — це небезпечні відходи.|pl:-
bw_milieubox|de milieubox|бокс для небезпечних відходів (BE)|hazardous waste box (BE)|la boîte à déchets dangereux (BE)|صندوق النفايات الخطرة (بلجيكا)|☣️|Kleine stukken kga bewaar ik in de milieubox.|Дрібні небезпечні відходи я зберігаю в спеціальному боксі.|BE pl:milieuboxen
bw_batterij|de batterij|батарейка|battery|la pile|البطارية|🔋|Lege batterijen breng je terug naar de winkel.|Порожні батарейки повертають у магазин.|
bw_benzine|de benzine|бензин|petrol|l’essence|البنزين|⛽|Restjes benzine horen bij het kga.|Рештки бензину — це небезпечні відходи.|b1
bw_bestrijdingsmiddel|het bestrijdingsmiddel|засіб від шкідників|pesticide|le pesticide|المبيد الحشري|☣️|Een bestrijdingsmiddel is giftig.|Засіб від шкідників отруйний.|pl:bestrijdingsmiddelen
bw_cosmetica|de cosmetica|косметика|cosmetics|les cosmétiques|مستحضرات التجميل|💄|Restjes cosmetica zoals nagellak zijn kga.|Рештки косметики, як-от лак для нігтів, — небезпечні відходи.|pl:-
bw_frituurvet|het frituurvet|олія для фритюру|frying fat|la graisse de friture|زيت القلي|🍟|Breng oud frituurvet naar het containerpark.|Стару олію для фритюру віднось у пункт прийому відходів.|pl:-
bw_giftigafval|het giftig afval|отруйні відходи|toxic waste|les déchets toxiques|النفايات السامة|☠️|Giftig afval mag nooit in de gootsteen.|Отруйні відходи ніколи не можна виливати в мийку.|pl:-
@hom_11
bw_tllamp|de tl-lamp|люмінесцентна лампа|fluorescent tube|le tube fluorescent|مصباح الفلورسنت|💡|De tl-lamp in de garage is kapot.|Люмінесцентна лампа в гаражі зламалася.|pl:tl-lampen
bw_spaarlamp|de spaarlamp|енергоощадна лампа|energy-saving bulb|l’ampoule économique|المصباح الموفر للطاقة|💡|Een kapotte spaarlamp breng je naar het containerpark.|Зламану енергоощадну лампу віднось у пункт прийому відходів.|pl:spaarlampen
`],
['bwsort4', ['Сортування 4 · електроприлади', 'Sorting 4 · electrical appliances', 'Tri 4 · appareils électriques', 'الفرز 4 · الأجهزة الكهربائية'], `
bw_elektrischeapparaten|de elektrische apparaten|електроприлади|electrical appliances|les appareils électriques|الأجهزة الكهربائية|🔌|Oude elektrische apparaten kun je terugbrengen naar de winkel.|Старі електроприлади можна повернути в магазин.|pl:-
bw_cdspeler|de cd-speler|CD-програвач|CD player|le lecteur CD|مشغل الأقراص المدمجة|💿|Mijn oude cd-speler werkt niet meer.|Мій старий CD-програвач більше не працює.|pl:cd-spelers
bw_frituurketel|de frituurketel|фритюрниця (BE)|deep fryer (BE)|la friteuse (BE)|المقلاة الكهربائية العميقة (بلجيكا)|🍟|We bakken frietjes in de frituurketel.|Ми смажимо картоплю фрі у фритюрниці.|BE pl:frituurketels
bw_koffiezet|de koffiezet|кавоварка (BE)|coffee maker (BE)|la cafetière (BE)|آلة القهوة (بلجيكا)|☕|Zet jij de koffiezet aan?|Увімкнеш кавоварку?|BE =bw_koffiezetapparaat pl:koffiezetten
bw_koffiezetapparaat|het koffiezetapparaat|кавоварка|coffee maker|la cafetière électrique|آلة صنع القهوة|☕|Het koffiezetapparaat is kapot.|Кавоварка зламалася.|=bw_koffiezet
bw_mixer|de mixer|міксер|mixer|le mixeur|الخلاط|🥤|Ik maak soep met de mixer.|Я роблю суп за допомогою міксера.|pl:mixers
bw_scheerapparaat|het scheerapparaat|електробритва|shaver|le rasoir électrique|ماكينة الحلاقة|🪒|Mijn vader scheert zich met een scheerapparaat.|Мій тато голиться електробритвою.|pl:scheerapparaten
bw_strijkijzer|het strijkijzer|праска|iron|le fer à repasser|المكواة|👔|Pas op, het strijkijzer is heet!|Обережно, праска гаряча!|
bw_telefoon|de telefoon|телефон|telephone|le téléphone|الهاتف|📞|De telefoon gaat. Neem jij op?|Дзвонить телефон. Візьмеш слухавку?|
bw_broodrooster|de broodrooster|тостер|toaster|le grille-pain|محمصة الخبز|🍞|Ik doe twee boterhammen in de broodrooster.|Я кладу дві скибки хліба в тостер.|
`],
['bwlichaam1', ['Тіло 1 · голова', 'Body 1 · head', 'Le corps 1 · la tête', 'الجسم 1 · الرأس'], `
@bod_13
@bod_1
bw_hals|de hals|шия|neck|le cou|العنق|🧣|Ik draag een sjaal rond mijn hals.|Я ношу шарф на шиї.|
@bod_20
bw_hersens|de hersens|мозок|brain|le cerveau|الدماغ|🧠|Je hersens hebben slaap nodig.|Твоєму мозку потрібен сон.|=bw_hersenen pl:-
bw_hersenen|de hersenen|мозок|brain|le cerveau|الدماغ|🧠|De hersenen zitten in het hoofd.|Мозок міститься в голові.|=bw_hersens b1 pl:-
bw_schedel|de schedel|череп|skull|le crâne|الجمجمة|💀|De schedel beschermt de hersenen.|Череп захищає мозок.|pl:schedels
bw_voorhoofd|het voorhoofd|чоло|forehead|le front|الجبهة|🤒|Je voorhoofd is warm. Heb je koorts?|У тебе гаряче чоло. У тебе температура?|
@bod_2
bw_kaak|de kaak|щелепа|jaw|la mâchoire|الفك|🦷|Ik heb pijn in mijn kaak.|У мене болить щелепа.|pl:kaken
bw_kin|de kin|підборіддя|chin|le menton|الذقن|🙂|Hij heeft een baard op zijn kin.|У нього борода на підборідді.|
@bod_6
bw_lippen|de lippen|губи|lips|les lèvres|الشفتان|👄|Mijn lippen zijn droog.|У мене сухі губи.|
@bod_7
@course_ex10_21
@bod_5
@bod_3
@bod_4
bw_wang|de wang|щока|cheek|la joue|الخد|😊|Ze geeft de baby een kus op zijn wang.|Вона цілує малюка в щоку.|
bw_wenkbrauw|de wenkbrauw|брова|eyebrow|le sourcil|الحاجب|🤨|Hij trekt zijn wenkbrauwen op.|Він піднімає брови.|pl:wenkbrauwen
bw_haar|het haar|волосся|hair|les cheveux|الشعر|💇|Ze heeft lang, zwart haar.|У неї довге чорне волосся.|
`],
['bwlichaam2', ['Тіло 2 · тулуб і руки', 'Body 2 · trunk and arms', 'Le corps 2 · le tronc et les bras', 'الجسم 2 · الجذع والذراعان'], `
bw_borst|de borst|груди|chest, breast|la poitrine|الصدر|🫁|Ik heb pijn in mijn borst.|У мене болить у грудях.|
bw_borstkas|de borstkas|грудна клітка|chest|la cage thoracique|القفص الصدري|🫁|De dokter luistert naar je borstkas.|Лікар слухає твою грудну клітку.|pl:borstkassen
@bod_12
bw_long|de long|легеня|lung|le poumon|الرئة|🫁|Roken is slecht voor je longen.|Куріння шкодить твоїм легеням.|
bw_rib|de rib|ребро|rib|la côte|الضلع|🩻|Na de val heeft hij een gebroken rib.|Після падіння в нього зламане ребро.|pl:ribben
@bod_9
bw_elleboog|de elleboog|лікоть|elbow|le coude|المرفق|💪|Ik heb mijn elleboog gestoten.|Я вдарився ліктем.|
@bod_8
bw_vingernagel|de vingernagel|ніготь на руці|fingernail|l’ongle (de la main)|ظفر اليد|💅|Knip je vingernagels kort.|Підстрижи коротко нігті на руках.|pl:vingernagels
bw_oksel|de oksel|пахва|armpit|l’aisselle|الإبط|🧴|De dokter meet de koorts onder de oksel.|Лікар міряє температуру під пахвою.|pl:oksels
bw_pols|de pols|зап’ястя|wrist|le poignet|المعصم|⌚|Ik draag een horloge om mijn pols.|Я ношу годинник на зап’ясті.|
@bod_14
@bod_18
bw_duim|de duim|великий палець|thumb|le pouce|الإبهام|👍|Hij steekt zijn duim op: alles is goed.|Він піднімає великий палець: усе добре.|
bw_pink|de pink|мізинець|little finger|l’auriculaire|الخنصر|🤙|De pink is de kleinste vinger.|Мізинець — найменший палець.|pl:pinken
bw_middelvinger|de middelvinger|середній палець|middle finger|le majeur|الإصبع الوسطى|🖐️|De middelvinger is de langste vinger.|Середній палець — найдовший.|pl:middelvingers
bw_ringvinger|de ringvinger|безіменний палець|ring finger|l’annulaire|البنصر|💍|Ze draagt een ring aan haar ringvinger.|Вона носить каблучку на безіменному пальці.|pl:ringvingers
bw_wijsvinger|de wijsvinger|вказівний палець|index finger|l’index|السبابة|☝️|Hij wijst met zijn wijsvinger naar de kaart.|Він показує вказівним пальцем на карту.|pl:wijsvingers
@bod_15
bw_navel|de navel|пупок|navel|le nombril|السرّة|🫃|De navel zit in het midden van de buik.|Пупок посередині живота.|pl:navels
@bod_16
`],
['bwlichaam3', ['Тіло 3 · ноги й усередині', 'Body 3 · legs and inside', 'Le corps 3 · les jambes et l’intérieur', 'الجسم 3 · الساقان وداخل الجسم'], `
@bod_10
bw_bovenbeen|het bovenbeen|стегно|thigh|la cuisse|الفخذ|🦵|Hij heeft een blauwe plek op zijn bovenbeen.|У нього синець на стегні.|pl:bovenbenen
bw_enkel|de enkel|щиколотка|ankle|la cheville|الكاحل|🦶|Ik heb mijn enkel verstuikt.|Я підвернув щиколотку.|
bw_heup|de heup|стегно, кульшовий суглоб|hip|la hanche|الورك|🦴|Oma heeft een nieuwe heup.|Бабуся має новий кульшовий суглоб.|
@bod_17
bw_kuit|de kuit|литка|calf|le mollet|ربلة الساق|🦵|Na het lopen heb ik kramp in mijn kuit.|Після бігу в мене судома в литці.|pl:kuiten
bw_onderbeen|het onderbeen|гомілка|lower leg|le bas de la jambe|أسفل الساق|🦵|Zijn onderbeen zit in het gips.|Його гомілка в гіпсі.|pl:onderbenen
@bod_11
@bod_19
bw_teennagel|de teennagel|ніготь на нозі|toenail|l’ongle du pied|ظفر القدم|🦶|Mijn teennagel is te lang.|Мій ніготь на нозі задовгий.|pl:teennagels
bw_zool|de zool|підошва (стопи)|sole (of the foot)|la plante du pied|باطن القدم|🦶|Ik heb een blaar onder mijn zool.|У мене пухир на підошві стопи.|b1 pl:zolen
bw_hiel|de hiel|п’ята|heel|le talon|الكعب|🦶|Mijn nieuwe schoenen doen pijn aan mijn hiel.|Нові черевики натирають мені п’яту.|pl:hielen
bw_darm|de darm|кишка|intestine|l’intestin|الأمعاء|🩺|De darmen zitten in de buik.|Кишки розміщені в животі.|pl:darmen
bw_maag|de maag|шлунок|stomach|l’estomac|المعدة|🫃|Ik heb pijn in mijn maag.|У мене болить шлунок.|b1
bw_bot|het bot|кістка|bone|l’os|العظم|🦴|Op de röntgenfoto zie je de botten.|На рентгенівському знімку видно кістки.|
bw_moedervlek|de moedervlek|родимка|mole|le grain de beauté|الشامة|🔍|De dokter controleert de moedervlek.|Лікар перевіряє родимку.|pl:moedervlekken
bw_bloed|het bloed|кров|blood|le sang|الدم|🩸|De verpleegster neemt bloed af.|Медсестра бере кров.|
bw_spier|de spier|м’яз|muscle|le muscle|العضلة|💪|Na het sporten doen mijn spieren pijn.|Після спорту в мене болять м’язи.|
bw_adem|de adem|дихання|breath|le souffle|النَّفَس|🌬️|Houd je adem even in.|Затримай на хвилинку дихання.|
bw_ader|de ader|вена|vein|la veine|الوريد|🩸|De verpleegster zoekt een ader in je arm.|Медсестра шукає вену на твоїй руці.|pl:aderen
bw_speeksel|het speeksel|слина|saliva|la salive|اللعاب|💧|Speeksel helpt bij het eten.|Слина допомагає під час їжі.|pl:-
bw_spuug|het spuug|слина, плювок|spit|le crachat|البصاق|💧|Er ligt spuug op de stoep. Bah!|На тротуарі плювок. Фу!|pl:-
`],
['bwdokter1', ['Лікар 1 · як ти почуваєшся?', 'Doctor 1 · how do you feel?', 'Médecin 1 · comment te sens-tu ?', 'الطبيب 1 · كيف تشعر؟'], `
@doc_6
bw_spreekkamer|de spreekkamer|кабінет лікаря|consulting room|le cabinet de consultation|غرفة الكشف|🩺|De dokter roept u naar de spreekkamer.|Лікар кличе вас до кабінету.|pl:spreekkamers
@course_a2specialist_8
@gem_10
bw_doktersbriefje|het doktersbriefje|довідка від лікаря|doctor’s note|le certificat médical|شهادة طبية|📄|Ik breng een doktersbriefje naar mijn werk.|Я приношу на роботу довідку від лікаря.|
bw_bleek|bleek|блідий|pale|pâle|شاحب|😶|Je ziet bleek. Ben je ziek?|Ти блідий. Ти хворий?|
bw_blind|blind|сліпий|blind|aveugle|أعمى|🦯|De blinde man heeft een hond.|Сліпий чоловік має собаку-поводиря.|
bw_depressief|depressief|депресивний, у депресії|depressed|déprimé|مكتئب|😔|Hij voelt zich depressief en praat met de dokter.|Він у депресії й говорить із лікарем.|
bw_dik|dik|товстий|fat|gros|سمين|🍔|Onze kat is te dik.|Наш кіт занадто товстий.|
bw_dood|dood|мертвий|dead|mort|ميت|🥀|De plant is dood.|Рослина засохла (мертва).|
bw_doof|doof|глухий|deaf|sourd|أصم|🧏|Mijn opa is een beetje doof.|Мій дідусь трохи глухий.|
bw_duizelig|duizelig|запаморочений|dizzy|pris de vertige|دائخ|😵|Ik ben duizelig.|У мене паморочиться голова.|
bw_gespannen|gespannen|напружений|tense|tendu|متوتر|😬|Voor het examen ben ik gespannen.|Перед іспитом я напружений.|
bw_pijnlijk|pijnlijk|болісний|painful|douloureux|مؤلم|🤕|Mijn knie is pijnlijk.|Моє коліно болить.|
@doc_17
bw_vermoeid|vermoeid|втомлений|tired|fatigué|متعب|😴|Ik ben altijd vermoeid.|Я завжди втомлений.|
@w_4
bw_zwanger|zwanger|вагітна|pregnant|enceinte|حامل|🤰|Mijn vrouw is zwanger.|Моя дружина вагітна.|
bw_inverwachting|in verwachting zijn|чекати дитину|to be expecting|attendre un enfant|تنتظر مولودًا|🤰|Ze is in verwachting van haar tweede kind.|Вона чекає на другу дитину.|pl:-
bw_stethoscoop|de stethoscoop|стетоскоп|stethoscope|le stéthoscope|السماعة الطبية|🩺|De dokter luistert met de stethoscoop naar je hart.|Лікар слухає твоє серце стетоскопом.|pl:stethoscopen
bw_weegschaal|de weegschaal|ваги|scales|la balance|الميزان|⚖️|Ga even op de weegschaal staan.|Стань, будь ласка, на ваги.|pl:weegschalen
`],
['bwdokter2', ['Лікар 2 · що ти робиш?', 'Doctor 2 · what do you do?', 'Médecin 2 · que fais-tu ?', 'الطبيب 2 · ماذا تفعل؟'], `
@vx_5
@course_ex10_5
bw_genezen|genezen|одужувати, лікувати|to heal|guérir|يشفى، يعالج|🩹|De wond geneest goed.|Рана добре загоюється.|
bw_braken|braken|блювати|to vomit|vomir|يتقيأ|🤮|Het kind heeft de hele nacht gebraakt.|Дитина блювала всю ніч.|pl:-
bw_overgeven|overgeven|блювати|to throw up|vomir|يتقيأ|🤮|Ik moet overgeven.|Мене нудить, зараз виблюю.|pl:-
bw_flauwvallen|flauwvallen|непритомніти|to faint|s’évanouir|يُغمى عليه|😵|Ze is flauwgevallen in de winkel.|Вона знепритомніла в магазині.|pl:-
bw_huilen|huilen|плакати|to cry|pleurer|يبكي|😢|De baby huilt.|Малюк плаче.|
@course_ex10_9
@course_ex10_10
bw_plassen|plassen|мочитися|to pee|faire pipi|يتبوّل|🚽|Moet je plassen? Het toilet is daar.|Хочеш у туалет? Він там.|pl:-
bw_masseren|masseren|масажувати|to massage|masser|يدلّك|💆|De kinesist masseert mijn rug.|Фізіотерапевт масажує мені спину.|pl:-
@course_ex10_6
bw_opendoen|opendoen|відкривати|to open|ouvrir|يفتح|🚪|Kun je de deur opendoen?|Можеш відчинити двері?|
@vx_6
bw_slikken|slikken|ковтати|to swallow|avaler|يبلع|💊|Slik de pil met wat water.|Проковтни таблетку з водою.|pl:-
bw_snuiten|snuiten|сякатися|to blow one’s nose|se moucher|يمخط|🤧|Snuit je neus maar.|Висякайся.|pl:-
bw_spugen|spugen|плювати|to spit|cracher|يبصق|💧|Spuug maar in de lavabo.|Сплюнь в умивальник.|pl:-
bw_vallen|vallen|падати|to fall|tomber|يسقط|🤕|Ik ben van de trap gevallen.|Я впав зі сходів.|
bw_vaccineren|vaccineren|вакцинувати|to vaccinate|vacciner|يطعّم|💉|De baby wordt gevaccineerd.|Малюка вакцинують.|pl:-
bw_inenten|inenten|щепити|to vaccinate|vacciner|يلقّح|💉|Mijn kinderen zijn ingeënt.|Мої діти щеплені.|pl:-
bw_voorschrijven|voorschrijven|виписувати (ліки)|to prescribe|prescrire|يصف (دواء)|📝|De dokter schrijft een medicijn voor.|Лікар виписує ліки.|pl:-
`],
['bwdokter3', ['Лікар 3 · скарги', 'Doctor 3 · complaints', 'Médecin 3 · les plaintes', 'الطبيب 3 · الشكاوى'], `
bw_blaar|de blaar|пухир, мозоль|blister|l’ampoule (à la peau)|البثرة (الفقاعة الجلدية)|🦶|Van mijn nieuwe schoenen krijg ik blaren.|Від нових черевиків у мене пухирі.|pl:blaren
bw_hik|de hik|гикавка|hiccups|le hoquet|الفُواق (الحازوقة)|😮|Ik heb de hik.|У мене гикавка.|pl:-
bw_koortsblaar|de koortsblaar|герпес на губі|cold sore|le bouton de fièvre|قرحة البرد|👄|Ik heb een koortsblaar op mijn lip.|У мене герпес на губі.|pl:koortsblaren
bw_obenen|de o-benen|О-подібні ноги|bow legs|les jambes arquées|الساقان المقوّستان|🦵|Het kind heeft o-benen.|У дитини О-подібні ноги.|pl:-
bw_xbenen|de x-benen|Х-подібні ноги|knock knees|les genoux cagneux|الركبتان المتلامستان|🦵|Hij heeft x-benen.|У нього Х-подібні ноги.|pl:-
bw_spatader|de spatader|варикозна вена|varicose vein|la varice|الدوالي|🦵|Mijn moeder heeft spataders.|У моєї мами варикозні вени.|pl:spataderen
bw_wond|de wond|рана|wound|la blessure, la plaie|الجرح|🩹|De wond bloedt.|Рана кровоточить.|=bw_wonde b1 pl:wonden
bw_wonde|de wonde|рана (BE)|wound (BE)|la plaie (BE)|الجرح (بلجيكا)|🩹|Ontsmet de wonde eerst.|Спочатку продезинфікуй рану.|BE =bw_wond
bw_bloeddruk|de bloeddruk|тиск (кров’яний)|blood pressure|la tension artérielle|ضغط الدم|🩺|De dokter meet mijn bloeddruk.|Лікар міряє мені тиск.|
bw_maagzweer|de maagzweer|виразка шлунка|stomach ulcer|l’ulcère à l’estomac|قرحة المعدة|🫃|Hij heeft een maagzweer.|У нього виразка шлунка.|pl:maagzweren
bw_mazelen|de mazelen|кір|measles|la rougeole|الحصبة|🤒|Mazelen zijn erg besmettelijk.|Кір дуже заразний.|pl:-
bw_verschot|het verschot|прострел у спині (BE)|lumbago (BE)|le lumbago (BE)|ألم أسفل الظهر الحاد (بلجيكا)|🤕|Ik heb een verschot in mijn rug.|У мене прострел у спині.|BE =bw_spit pl:-
bw_spit|het spit|прострел у спині|lumbago|le lumbago|ألم أسفل الظهر الحاد|🤕|Door het spit kan ik niet bukken.|Через прострел я не можу нахилитися.|=bw_verschot pl:-
bw_kramp|de kramp|судома|cramp|la crampe|التشنج العضلي|🦵|Ik heb kramp in mijn been.|У мене судома в нозі.|pl:krampen
bw_blauweplek|de blauwe plek|синець|bruise|le bleu|الكدمة|🤕|Na de val heb ik een blauwe plek.|Після падіння в мене синець.|pl:blauwe_plekken
bw_breuk|de breuk|перелом|fracture|la fracture|الكسر|🦴|Op de foto ziet de dokter een breuk.|На знімку лікар бачить перелом.|pl:breuken
bw_buil|de buil|гуля|bump|la bosse|الورم (من ضربة)|🤕|Ik heb een buil op mijn hoofd.|У мене гуля на голові.|pl:builen
bw_bult|de bult|гуля|lump|la bosse|النتوء|🤕|Wat is die bult op je arm?|Що це за гуля на твоїй руці?|pl:bulten
bw_snee|de snee|поріз|cut|la coupure|الجرح القطعي|🩹|Ik heb een snee in mijn vinger.|У мене поріз на пальці.|pl:sneeën
bw_jeuk|de jeuk|свербіж|itch|la démangeaison|الحكة|🦟|Ik heb jeuk op mijn arm.|У мене свербить рука.|pl:-
bw_schaafwonde|de schaafwonde|садно|graze|l’égratignure|الخدش|🩹|Het kind is gevallen en heeft een schaafwonde.|Дитина впала й має садно.|pl:schaafwonden
`],
['bwtandarts', ['Стоматолог', 'The dentist', 'Le dentiste', 'طبيب الأسنان'], `
bw_beugel|de beugel|брекети|braces|l’appareil dentaire|تقويم الأسنان|😁|Mijn dochter draagt een beugel.|Моя донька носить брекети.|pl:beugels
bw_gebit|het gebit|зуби, щелепа|teeth|la dentition|طقم الأسنان|🦷|Je hebt een mooi gebit.|У тебе гарні зуби.|pl:gebitten
bw_snoep|het snoep|цукерки|sweets|les bonbons|الحلوى|🍬|Te veel snoep is slecht voor je tanden.|Забагато цукерок шкодить зубам.|b1
bw_tandvlees|het tandvlees|ясна|gums|les gencives|اللثة|🦷|Mijn tandvlees bloedt.|У мене кровоточать ясна.|pl:-
@b_tanden
bw_trekken|trekken|виривати (зуб)|to pull out|arracher|يخلع (سنًّا)|🦷|De tandarts moet de tand trekken.|Стоматологові треба вирвати зуб.|
bw_vullen|vullen|пломбувати|to fill|plomber|يحشو (سنًّا)|🦷|De tandarts vult het gaatje.|Стоматолог пломбує дірку в зубі.|
`],
['bwzh1', ['Лікарня 1 · персонал і процедури', 'Hospital 1 · staff and treatment', 'Hôpital 1 · personnel et soins', 'المستشفى 1 · الطاقم والعلاج'], `
@doc_11
bw_hospitaal|het hospitaal|лікарня (BE)|hospital (BE)|l’hôpital (BE)|المستشفى (بلجيكا)|🏥|Mijn buurman ligt in het hospitaal.|Мій сусід лежить у лікарні.|BE =doc_11 pl:hospitalen
bw_gewonde|de gewonde|поранений|injured person|le blessé|الجريح|🤕|De ambulance brengt de gewonde naar het ziekenhuis.|Швидка везе пораненого до лікарні.|pl:gewonden
bw_kraamverzorgster|de kraamverzorgster|доглядальниця породіль|maternity nurse|l’aide maternelle|ممرضة رعاية الأم والمولود|👩‍⚕️|De kraamverzorgster helpt de jonge moeder.|Доглядальниця допомагає молодій мамі.|pl:kraamverzorgsters
bw_patient|de patiënt|пацієнт|patient|le patient|المريض|🛏️|De patiënt wacht op de dokter.|Пацієнт чекає на лікаря.|pl:patiënten
bw_zieke|de zieke|хворий|sick person|le malade|الشخص المريض|🤒|De zieke moet in bed blijven.|Хворий мусить лишатися в ліжку.|pl:zieken
bw_secretaresse|de secretaresse|секретарка|secretary|la secrétaire|السكرتيرة|👩‍💼|De secretaresse maakt een afspraak voor u.|Секретарка записує вас на прийом.|
bw_bloedgeven|bloed geven|здавати кров|to give blood|donner son sang|يتبرع بالدم|🩸|Ik geef twee keer per jaar bloed.|Я здаю кров двічі на рік.|pl:-
bw_verpleegster|de verpleegster|медсестра|nurse (f)|l’infirmière|الممرضة|👩‍⚕️|De verpleegster geeft mij een spuitje.|Медсестра робить мені укол.|
bw_verpleger|de verpleger|медбрат|nurse (m)|l’infirmier|الممرض|👨‍⚕️|De verpleger brengt het eten.|Медбрат приносить їжу.|
bw_ondertekenen|ondertekenen|підписувати|to sign|signer|يوقّع|✍️|Wilt u hier ondertekenen?|Підпишіть тут, будь ласка.|
@gem_4
bw_gips|het gips|гіпс|plaster cast|le plâtre|الجبس|🦴|Mijn arm zit in het gips.|Моя рука в гіпсі.|
bw_gipsverband|het gipsverband|гіпсова пов’язка|plaster cast|le bandage plâtré|الجبيرة|🦴|Het gipsverband moet zes weken blijven.|Гіпсова пов’язка має бути шість тижнів.|pl:gipsverbanden
bw_hechten|hechten|накладати шви|to stitch|suturer|يخيط الجرح|🩹|De dokter hecht de wond.|Лікар накладає шви на рану.|pl:-
bw_naaien|naaien|зашивати|to sew|coudre|يخيط|🪡|De dokter naait de wonde met drie steken.|Лікар зашиває рану трьома швами.|pl:-
bw_injectie|de injectie|ін’єкція|injection|l’injection|الحقنة|💉|U krijgt een injectie in uw arm.|Вам зроблять ін’єкцію в руку.|pl:injecties
bw_prik|de prik|укол|jab|la piqûre|الوخزة|💉|Het is maar een kleine prik.|Це лише маленький укол.|
bw_spuitje|het spuitje|укол|shot|la piqûre|الحقنة|💉|Het kind krijgt een spuitje.|Дитині роблять укол.|pl:spuitjes
bw_opereren|opereren|оперувати|to operate|opérer|يُجري عملية جراحية|🏥|De dokter opereert morgen mijn knie.|Лікар завтра оперує моє коліно.|pl:-
bw_operatie|de operatie|операція|operation|l’opération|العملية الجراحية|🏥|De operatie duurt twee uur.|Операція триває дві години.|
bw_ingreep|de ingreep|втручання|procedure|l’intervention|التدخل الطبي|🏥|Het is een kleine ingreep.|Це невелике втручання.|pl:ingrepen
bw_roken|roken|курити|to smoke|fumer|يدخّن|🚬|Roken is slecht voor je gezondheid.|Куріння шкодить здоров’ю.|
bw_rokenverboden|roken verboden|палити заборонено|no smoking|interdit de fumer|ممنوع التدخين|🚭|In het ziekenhuis is roken verboden.|У лікарні палити заборонено.|pl:-
`],
['bwzh2', ['Лікарня 2 · невідкладна допомога і пологи', 'Hospital 2 · emergencies and birth', 'Hôpital 2 · urgences et naissance', 'المستشفى 2 · الطوارئ والولادة'], `
bw_stikken|stikken|задихатися|to choke|s’étouffer|يختنق|😵|Eet langzaam, anders stik je.|Їж повільно, а то вдавишся.|pl:-
bw_kruk|de kruk|милиця|crutch|la béquille|العكاز|🦯|Hij loopt met krukken.|Він ходить на милицях.|
bw_ongeluk|het ongeluk|нещасний випадок, аварія|accident|l’accident|الحادث|🚑|Er is een ongeluk gebeurd op de autosnelweg.|На автостраді сталася аварія.|
@course_a2nieuwsw_3
bw_bloeden|bloeden|кровоточити|to bleed|saigner|ينزف|🩸|Mijn neus bloedt.|У мене кров із носа.|
@course_a2specialist_5
bw_naald|de naald|голка|needle|l’aiguille|الإبرة|💉|De verpleegster gebruikt een nieuwe naald.|Медсестра використовує нову голку.|pl:naalden
bw_baxter|de baxter|крапельниця (BE)|drip (BE)|la perfusion (BE)|المحلول الوريدي (بلجيكا)|💧|De patiënt ligt aan de baxter.|Пацієнт під крапельницею.|BE =bw_infuus pl:baxters
bw_infuus|het infuus|крапельниця|drip|la perfusion|المحلول الوريدي|💧|Hij krijgt medicijnen via een infuus.|Він отримує ліки через крапельницю.|=bw_baxter pl:infusen
bw_rolstoel|de rolstoel|інвалідний візок|wheelchair|le fauteuil roulant|الكرسي المتحرك|♿|Mijn oma zit in een rolstoel.|Моя бабуся на інвалідному візку.|
bw_litteken|het litteken|шрам|scar|la cicatrice|الندبة|🩹|Na de operatie heb ik een litteken.|Після операції в мене шрам.|pl:littekens
bw_hartinfarct|het hartinfarct|інфаркт|heart attack|l’infarctus|الجلطة القلبية|❤️|Mijn oom heeft een hartinfarct gehad.|Мій дядько переніс інфаркт.|pl:hartinfarcten
bw_hartaanval|de hartaanval|серцевий напад|heart attack|la crise cardiaque|النوبة القلبية|❤️|Bel 112 bij een hartaanval.|При серцевому нападі телефонуй 112.|pl:hartaanvallen
bw_ambulance|de ambulance|швидка|ambulance|l’ambulance|سيارة الإسعاف|🚑|De ambulance komt snel.|Швидка приїжджає швидко.|
bw_ziekenauto|de ziekenauto|швидка|ambulance|l’ambulance|سيارة الإسعاف|🚑|De ziekenauto rijdt met zwaailicht.|Швидка їде з мигалкою.|=bw_ziekenwagen pl:ziekenauto’s
bw_ziekenwagen|de ziekenwagen|швидка (BE)|ambulance (BE)|l’ambulance (BE)|سيارة الإسعاف (بلجيكا)|🚑|Bel 112 voor een ziekenwagen.|Телефонуй 112, щоб викликати швидку.|BE =bw_ziekenauto
bw_brancard|de brancard|ноші|stretcher|le brancard|النقالة|🚑|Ze dragen de gewonde op een brancard.|Пораненого несуть на ношах.|pl:brancards
bw_ehbo|de EHBO|перша допомога|first aid|les premiers secours|الإسعافات الأولية|⛑️|Ik volg een cursus EHBO.|Я проходжу курс першої допомоги.|
bw_couveuse|de couveuse|кувез|incubator|la couveuse|الحاضنة|👶|De kleine baby ligt in de couveuse.|Маленьке немовля лежить у кувезі.|pl:couveuses
bw_borstvoeding|de borstvoeding|грудне вигодовування|breastfeeding|l’allaitement|الرضاعة الطبيعية|🤱|Ze geeft haar baby borstvoeding.|Вона годує малюка грудьми.|pl:-
bw_echografie|de echografie|УЗД|ultrasound|l’échographie|التصوير بالموجات فوق الصوتية|🩻|Op de echografie zie je de baby.|На УЗД видно дитину.|pl:echografieën
bw_bevallen|bevallen|народжувати|to give birth|accoucher|تلد|👶|Ze is gisteren bevallen van een zoon.|Учора вона народила сина.|
bw_bevalling|de bevalling|пологи|delivery|l’accouchement|الولادة|👶|De bevalling ging goed.|Пологи пройшли добре.|
`],
['bwfonds', ['Лікарняна каса', 'The health insurance fund', 'La mutuelle', 'صندوق التأمين الصحي'], `
@course_a2fonds_1
@course_apotheek_4
bw_kleefstrookje|het kleefstrookje|наліпка лікарняної каси (BE)|insurance sticker (BE)|la vignette de mutuelle (BE)|ملصق التأمين الصحي (بلجيكا)|🏷️|Kleef een kleefstrookje op het formulier.|Наклей на бланк наліпку лікарняної каси.|BE pl:kleefstrookjes
bw_siskaart|de SIS-kaart|SIS-картка (до 2014; тепер ID-картка)|SIS card (until 2014; now the eID)|la carte SIS (jusqu’en 2014 ; maintenant l’eID)|بطاقة SIS (حتى 2014؛ الآن بطاقة الهوية)|🪪|Vroeger had je een SIS-kaart; nu gebruik je je identiteitskaart.|Раніше була SIS-картка; тепер використовують ID-картку.|BE pl:SIS-kaarten
`],
['bwpolitie1', ['Поліція 1 · що сталося?', 'Police 1 · what happened?', 'Police 1 · que s’est-il passé ?', 'الشرطة 1 · ماذا حدث؟'], `
bw_alarm|het alarm|сигналізація, тривога|alarm|l’alarme|جهاز الإنذار|🚨|Het alarm gaat af.|Спрацювала сигналізація.|
bw_gevaar|het gevaar|небезпека|danger|le danger|الخطر|⚠️|Pas op, gevaar!|Обережно, небезпека!|
bw_aangifte|een aangifteformulier invullen|заповнити заяву (в поліцію)|to fill in a report form|remplir une déclaration (à la police)|يملأ استمارة بلاغ|📝|Op het politiekantoor vul ik een aangifteformulier in.|У відділку поліції я заповнюю заяву.|pl:-
bw_aanrijden|aanrijden|збити (автомобілем)|to run into|renverser|يصدم (بسيارة)|🚗|Een auto heeft een fietser aangereden.|Автомобіль збив велосипедиста.|pl:-
bw_arresteren|arresteren|заарештувати|to arrest|arrêter|يعتقل|👮|De politie arresteert de dief.|Поліція заарештовує злодія.|pl:-
bw_aanhouden|aanhouden|затримати|to detain|interpeller|يوقف، يحتجز|👮|De agent houdt de bestuurder aan.|Поліцейський затримує водія.|pl:-
bw_bedreigen|bedreigen|погрожувати|to threaten|menacer|يهدد|😠|Hij heeft zijn buurman bedreigd.|Він погрожував своєму сусідові.|pl:-
bw_berispen|berispen|робити догану|to reprimand|réprimander|يوبّخ|👮|De agent berispt de jongen.|Поліцейський робить хлопцеві догану.|pl:-
bw_beschadigen|beschadigen|пошкодити|to damage|endommager|يُتلف|🚗|Iemand heeft mijn auto beschadigd.|Хтось пошкодив мою машину.|pl:-
bw_flitsen|flitsen|фіксувати камерою швидкості|to catch speeding (camera)|flasher|يلتقط بكاميرا السرعة|📸|Ik ben geflitst: ik reed te snel.|Мене зафіксувала камера: я їхав надто швидко.|pl:-
bw_fouilleren|fouilleren|обшукувати|to frisk|fouiller|يفتّش|👮|De agent fouilleert de man.|Поліцейський обшукує чоловіка.|pl:-
bw_inbreken|inbreken|вламуватися|to break in|cambrioler|يقتحم (بيتًا)|🔓|Er is ingebroken in ons huis.|У наш будинок вломилися.|
bw_takelen|takelen|евакуювати (авто)|to tow|remorquer|يسحب (سيارة)|🚚|Je auto staat fout: hij wordt getakeld.|Твоя машина стоїть неправильно: її евакуюють.|pl:-
bw_vechten|vechten|битися|to fight|se battre|يتشاجر|🤼|Twee mannen vechten op straat.|Двоє чоловіків б’ються на вулиці.|pl:-
bw_verboden|verboden|заборонено|forbidden|interdit|ممنوع|⛔|Parkeren verboden.|Паркування заборонено.|
bw_pertetotale|perte totale|повне знищення авто (BE)|total loss (BE)|perte totale (BE)|خسارة كلية للسيارة (بلجيكا)|🚗|Na het ongeval is de auto perte totale.|Після аварії машина не підлягає ремонту.|BE =bw_totalloss pl:-
bw_totalloss|total loss|повне знищення авто|total loss|perte totale|خسارة كلية للسيارة|🚗|De verzekering zegt: de auto is total loss.|Страхова каже: машина не підлягає ремонту.|=bw_pertetotale pl:-
`],
['bwpolitie2', ['Поліція 2 · люди й речі', 'Police 2 · people and things', 'Police 2 · personnes et objets', 'الشرطة 2 · الأشخاص والأشياء'], `
bw_politie|de politie|поліція|police|la police|الشرطة|👮|Bel de politie: 101.|Телефонуй у поліцію: 101.|
bw_agent|de agent|поліцейський|police officer|l’agent|الشرطي|👮|De agent schrijft een bon.|Поліцейський виписує штраф.|pl:agenten
@job_7
bw_politieman|de politieman|поліцейський|policeman|le policier|رجل الشرطة|👮|De politieman regelt het verkeer.|Поліцейський регулює рух.|pl:politiemannen
bw_politievrouw|de politievrouw|поліцейська|policewoman|la policière|الشرطية|👮‍♀️|De politievrouw helpt het kind.|Поліцейська допомагає дитині.|pl:politievrouwen
bw_politiewagen|de politiewagen|поліцейська машина|police car|la voiture de police|سيارة الشرطة|🚓|Er staat een politiewagen voor de deur.|Перед дверима стоїть поліцейська машина.|pl:politiewagens
bw_handboeien|de handboeien|кайданки|handcuffs|les menottes|الأصفاد|⛓️|De dief krijgt handboeien om.|Злодієві надягають кайданки.|pl:-
bw_sirene|de sirene|сирена|siren|la sirène|صفارة الإنذار|🚨|Ik hoor een sirene.|Я чую сирену.|pl:sirenes
bw_zwaailicht|het zwaailicht|мигалка|flashing light|le gyrophare|الضوء الدوّار|🚨|De politie rijdt met zwaailicht.|Поліція їде з мигалкою.|pl:zwaailichten
bw_stempel|de stempel|печатка|stamp|le cachet|الختم|📄|Op het document staat een stempel.|На документі стоїть печатка.|pl:stempels
bw_matrak|de matrak|кийок (BE)|baton (BE)|la matraque (BE)|الهراوة (بلجيكا)|👮|De agent draagt een matrak.|Поліцейський має кийок.|BE =bw_gummistok pl:matrakken
bw_knuppel|de knuppel|кийок|club|le gourdin|العصا الغليظة|🏏|Hij slaat met een knuppel.|Він б’є кийком.|pl:knuppels
bw_gummistok|de gummistok|гумовий кийок|rubber baton|la matraque en caoutchouc|الهراوة المطاطية|👮|De politie heeft een gummistok.|У поліції є гумовий кийок.|=bw_matrak pl:gummistokken
bw_dief|de dief|злодій|thief|le voleur|اللص|🦹|De dief heeft mijn fiets gestolen.|Злодій украв мій велосипед.|pl:dieven
bw_boef|de boef|бандит|crook|le bandit|المجرم|🦹|De politie zoekt de boef.|Поліція шукає бандита.|pl:boeven
bw_schurk|de schurk|негідник|villain|le scélérat|الوغد|🦹|In de film is hij de schurk.|У фільмі він негідник.|pl:schurken
bw_zijaanzicht|het zijaanzicht|вигляд збоку, профіль|side view|la vue de profil|المنظر الجانبي|👤|De politie maakt een foto in zijaanzicht.|Поліція робить фото збоку.|=bw_profiel pl:zijaanzichten
bw_profiel|het profiel|профіль|profile|le profil|الجانب (البروفايل)|👤|Kijk naar links: zo zien we je profiel.|Подивися ліворуч: так ми бачимо твій профіль.|=bw_zijaanzicht pl:profielen
bw_vooraanzicht|het vooraanzicht|вигляд спереду|front view|la vue de face|المنظر الأمامي|🧑|Eerst een foto in vooraanzicht.|Спочатку фото анфас.|pl:vooraanzichten
bw_inschrijvingskaart|de inschrijvingskaart van het voertuig|техпаспорт авто|vehicle registration card|le certificat d’immatriculation|بطاقة تسجيل المركبة|🪪|Mag ik de inschrijvingskaart van het voertuig zien?|Можна побачити техпаспорт авто?|pl:-
`],
['bwpolitie3', ['Поліція 3 · штрафи й аварії', 'Police 3 · fines and accidents', 'Police 3 · amendes et accidents', 'الشرطة 3 · المخالفات والحوادث'], `
bw_zakkenroller|de zakkenroller|кишеньковий злодій|pickpocket|le pickpocket|النشّال|👛|Pas op voor zakkenrollers in de trein.|Стережися кишенькових злодіїв у потязі.|pl:zakkenrollers
bw_wegversperring|de wegversperring|блокпост, загородження|roadblock|le barrage routier|حاجز الطريق|🚧|De politie zet een wegversperring.|Поліція ставить загородження.|pl:wegversperringen
bw_advocaat|de advocaat|адвокат|lawyer|l’avocat|المحامي|⚖️|Ik wil eerst met mijn advocaat praten.|Я хочу спершу поговорити зі своїм адвокатом.|
bw_wapen|het wapen|зброя|weapon|l’arme|السلاح|⚠️|De politie vindt een wapen in de auto.|Поліція знаходить зброю в машині.|pl:wapens
bw_mes|het mes|ніж|knife|le couteau|السكين|🔪|Snijd het brood met een mes.|Наріж хліб ножем.|b1
bw_boete|de boete|штраф|fine|l’amende|الغرامة|💶|Ik moet een boete van 50 euro betalen.|Мені треба заплатити штраф 50 євро.|=bw_bekeuring
bw_bekeuring|de bekeuring|штраф (NL)|ticket (NL)|la contravention (NL)|المخالفة (هولندا)|🧾|Hij krijgt een bekeuring voor fout parkeren.|Він отримує штраф за неправильне паркування.|NL =bw_boete pl:bekeuringen
bw_bon|de bon|штраф (квитанція)|ticket (fine)|la contravention|قسيمة المخالفة|🧾|Er hangt een bon op mijn auto.|На моїй машині квитанція штрафу.|=bw_boete pl:bonnen
bw_cel|de cel|камера|cell|la cellule|الزنزانة|🔒|De dief zit in de cel.|Злодій сидить у камері.|pl:cellen
bw_alcoholtest|de alcoholtest|тест на алкоголь|breathalyser test|l’alcootest|اختبار الكحول|🍺|De agent vraagt: blaast u even voor de alcoholtest?|Поліцейський каже: подмухайте, будь ласка, для тесту на алкоголь.|pl:alcoholtests
bw_takelwagen|de takelwagen|евакуатор|tow truck|la dépanneuse|شاحنة السحب|🚚|De takelwagen neemt de auto mee.|Евакуатор забирає машину.|pl:takelwagens
bw_kettingbotsing|de kettingbotsing|масова аварія|pile-up|le carambolage|حادث تصادم متسلسل|🚗|In de mist was er een kettingbotsing.|У тумані сталася масова аварія.|pl:kettingbotsingen
bw_wielklem|de wielklem|блокатор колеса|wheel clamp|le sabot (de roue)|قفل العجلة|🚗|Er zit een wielklem op mijn auto.|На моїй машині блокатор колеса.|=bw_parkeerklem pl:wielklemmen
bw_parkeerklem|de parkeerklem|блокатор колеса|wheel clamp|le sabot (de roue)|قفل العجلة|🚗|Wie fout parkeert, kan een parkeerklem krijgen.|Хто неправильно паркується, може отримати блокатор колеса.|=bw_wielklem pl:parkeerklemmen
`],
['bwgemeente1', ['Будинок громади 1 · де що?', 'Town hall 1 · where is what?', 'Maison communale 1 · où est quoi ?', 'البلدية 1 · أين يوجد ماذا؟'], `
@b_ingang
@b_uitgang
bw_receptie|de receptie|рецепція|reception|la réception|الاستقبال|🛎️|Vraag het aan de receptie.|Запитай на рецепції.|
bw_balie|de balie|стійка, віконце|counter|le comptoir|المنضدة (الشباك)|🛎️|Wacht aan de balie, alstublieft.|Зачекайте біля стійки, будь ласка.|
@gem_11
bw_folder|de folder|буклет|leaflet|le dépliant|المطوية|📄|Neem een folder mee.|Візьміть буклет.|
bw_gemeentehuis|het gemeentehuis|будинок громади (мерія)|town hall|la maison communale|البلدية|🏛️|Het gemeentehuis is op maandag open tot 19 uur.|Будинок громади в понеділок відкритий до 19:00.|
@course_a2loket_7
bw_burgemeester|de burgemeester|бургомістр|mayor|le bourgmestre|العمدة|🎩|De burgemeester opent het nieuwe park.|Бургомістр відкриває новий парк.|
bw_gemeenteraad|de gemeenteraad|рада громади|municipal council|le conseil communal|المجلس البلدي|🏛️|De gemeenteraad vergadert elke maand.|Рада громади збирається щомісяця.|pl:gemeenteraden
bw_eid|de elektronische identiteitskaart|електронна ID-картка|electronic ID card|la carte d’identité électronique|بطاقة الهوية الإلكترونية|🪪|De elektronische identiteitskaart heeft een chip.|Електронна ID-картка має чип.|pl:-
@gem_7
bw_pas|de pas|посвідчення, картка|pass, card|la carte, le laissez-passer|البطاقة، التصريح|💳|Laat uw pas even zien.|Покажіть, будь ласка, вашу картку.|pl:passen
`],
['bwgemeente2', ['Будинок громади 2 · документи й події', 'Town hall 2 · documents and life events', 'Maison communale 2 · documents et événements', 'البلدية 2 · الوثائق والأحداث'], `
bw_rijbewijs|het rijbewijs|посвідчення водія|driving licence|le permis de conduire|رخصة القيادة|🪪|Mijn rijbewijs is niet meer geldig.|Моє посвідчення водія більше не дійсне.|
bw_naam|de naam|ім’я|name|le nom|الاسم|📝|Wat is uw naam?|Як вас звати?|
bw_formulierinvullen|het formulier invullen|заповнювати бланк|to fill in the form|remplir le formulaire|يملأ الاستمارة|✍️|Eerst moet u het formulier invullen.|Спершу треба заповнити бланк.|pl:-
@course_a2loket_8
bw_visum|het visum|віза|visa|le visa|التأشيرة|🛂|Heeft u een visum nodig?|Вам потрібна віза?|
bw_brandblusapparaat|het brandblusapparaat|вогнегасник|fire extinguisher|l’extincteur|طفاية الحريق|🧯|Het brandblusapparaat hangt naast de deur.|Вогнегасник висить біля дверей.|pl:brandblusapparaten
@course_ex9_30
bw_echtgenoot|de echtgenoot|чоловік (у шлюбі)|husband|l’époux|الزوج|🤵|Mijn echtgenoot werkt in Gent.|Мій чоловік працює в Генті.|
bw_echtgenote|de echtgenote|дружина|wife|l’épouse|الزوجة|👰|Hij komt met zijn echtgenote.|Він приходить зі своєю дружиною.|
bw_scheiding|de scheiding|розлучення|divorce|le divorce|الطلاق|💔|Na de scheiding woont ze alleen.|Після розлучення вона живе сама.|
bw_overlijden|het overlijden|смерть|death|le décès|الوفاة|🥀|Het overlijden moet u aangeven op het gemeentehuis.|Про смерть треба повідомити в будинку громади.|pl:-
bw_begrafenis|de begrafenis|похорон|funeral|l’enterrement|الجنازة|🥀|De begrafenis is op vrijdag.|Похорон у п’ятницю.|pl:begrafenissen
bw_begraafplaats|de begraafplaats|кладовище|cemetery|le cimetière|المقبرة|🪦|Mijn opa ligt op de begraafplaats van het dorp.|Мій дідусь похований на сільському кладовищі.|pl:begraafplaatsen
`],
['bwbib', ['Бібліотека', 'The library', 'La bibliothèque', 'المكتبة'], `
bw_bibliothecaris|de bibliothecaris|бібліотекар|librarian|le bibliothécaire|أمين المكتبة|📚|De bibliothecaris helpt mij een boek te zoeken.|Бібліотекар допомагає мені знайти книжку.|pl:bibliothecarissen
bw_lidkaart|de lidkaart|читацький квиток (BE)|membership card (BE)|la carte de membre (BE)|بطاقة العضوية (بلجيكا)|💳|Met je lidkaart kun je boeken lenen.|З читацьким квитком можна позичати книжки.|BE
bw_atlas|de atlas|атлас|atlas|l’atlas|الأطلس|🗺️|Zoek België op in de atlas.|Знайди Бельгію в атласі.|pl:atlassen
bw_encyclopedie|de encyclopedie|енциклопедія|encyclopedia|l’encyclopédie|الموسوعة|📚|In de encyclopedie staat veel informatie.|В енциклопедії багато інформації.|pl:encyclopedieën
`],
['bwstation', ['Вокзал', 'The station', 'La gare', 'المحطة'], `
@tr_8
bw_conducteur|de conducteur|контролер|conductor|le contrôleur|مراقب التذاكر|🎫|De conducteur controleert de tickets.|Контролер перевіряє квитки.|
bw_machinist|de machinist|машиніст|train driver|le conducteur de train|سائق القطار|🚆|De machinist rijdt de trein.|Машиніст веде потяг.|pl:machinisten
bw_locomotief|de locomotief|локомотив|locomotive|la locomotive|القاطرة|🚂|De locomotief trekt tien wagons.|Локомотив тягне десять вагонів.|pl:locomotieven
bw_wagon|de wagon|вагон|carriage|le wagon|عربة القطار|🚋|In welke wagon zit jij?|У якому вагоні ти сидиш?|
bw_passagier|de passagier|пасажир|passenger|le passager|الراكب|🧳|De passagiers stappen uit.|Пасажири виходять.|
bw_fietsenstalling|de fietsenstalling|велостоянка|bicycle parking|le parking à vélos|موقف الدراجات|🚲|Mijn fiets staat in de fietsenstalling van het station.|Мій велосипед стоїть на велостоянці вокзалу.|
bw_bagage|de bagage|багаж|luggage|les bagages|الأمتعة|🧳|Laat uw bagage niet alleen.|Не залишайте свій багаж без нагляду.|
bw_roltrap|de roltrap|ескалатор|escalator|l’escalator|السلم المتحرك|🛗|Neem de roltrap naar perron 5.|Підніміться ескалатором на платформу 5.|pl:roltrappen
bw_instappen|instappen|сідати (в транспорт)|to get on|monter (dans)|يصعد (إلى وسيلة نقل)|🚆|Instappen, alstublieft!|Заходьте, будь ласка!|
bw_uitstappen|uitstappen|виходити|to get off|descendre|ينزل|🚉|Waar moet ik uitstappen?|Де мені виходити?|
`],
['bwstadion', ['Стадіон', 'The stadium', 'Le stade', 'الملعب'], `
bw_stadion|het stadion|стадіон|stadium|le stade|الملعب|🏟️|Het stadion zit vol.|Стадіон заповнений.|pl:stadions
bw_tribune|de tribune|трибуна|stand|la tribune|المدرج|🏟️|Wij zitten op de tribune.|Ми сидимо на трибуні.|pl:tribunes
bw_sportwedstrijd|de sportwedstrijd|спортивне змагання|sports match|la compétition sportive|المباراة الرياضية|🏆|Zaterdag gaan we naar een sportwedstrijd.|У суботу ми йдемо на спортивне змагання.|pl:sportwedstrijden
bw_supporter|de supporter|вболівальник|supporter|le supporter|المشجع|📣|De supporters zingen.|Уболівальники співають.|pl:supporters
bw_toeschouwer|de toeschouwer|глядач|spectator|le spectateur|المتفرج|👀|Er zijn veel toeschouwers.|Тут багато глядачів.|pl:toeschouwers
bw_scheidsrechter|de scheidsrechter|суддя|referee|l’arbitre|الحَكَم|🟨|De scheidsrechter fluit.|Суддя свистить.|pl:scheidsrechters
bw_speler|de speler|гравець|player|le joueur|اللاعب|⚽|Elke ploeg heeft elf spelers.|Кожна команда має одинадцять гравців.|
bw_lijnrechter|de lijnrechter|лайнсмен|linesman|le juge de ligne|حَكَم الخط|🚩|De lijnrechter steekt zijn vlag op.|Лайнсмен піднімає прапорець.|pl:lijnrechters
bw_voetbal|het voetbal|футбол|football|le football|كرة القدم|⚽|Mijn zoon speelt voetbal.|Мій син грає у футбол.|
bw_atletiek|de atletiek|легка атлетика|athletics|l’athlétisme|ألعاب القوى|🏃|Atletiek is mijn favoriete sport.|Легка атлетика — мій улюблений спорт.|pl:-
bw_zitplaats|de zitplaats|місце (для сидіння)|seat|la place assise|المقعد|💺|Ik heb een zitplaats op rij 12.|У мене місце в 12-му ряду.|
bw_vrij|vrij|вільно|free|libre|شاغر|✅|Is deze plaats vrij?|Це місце вільне?|
bw_bezet|bezet|зайнято|occupied|occupé|مشغول|🚫|Sorry, deze plaats is bezet.|Вибачте, це місце зайняте.|
`],
['bwschouwburg', ['Театр', 'The theatre', 'Le théâtre', 'المسرح'], `
bw_schouwburg|de schouwburg|театр|theatre|le théâtre|المسرح|🎭|We gaan vanavond naar de schouwburg.|Сьогодні ввечері ми йдемо до театру.|
bw_theater|het theater|театр|theatre|le théâtre|المسرح|🎭|Het theater begint om acht uur.|Вистава в театрі починається о восьмій.|
bw_dansvoorstelling|de dansvoorstelling|танцювальна вистава|dance performance|le spectacle de danse|العرض الراقص|💃|De dansvoorstelling was prachtig.|Танцювальна вистава була чудова.|pl:dansvoorstellingen
bw_programma|het programma|програма|programme|le programme|البرنامج|📄|Wat staat er op het programma?|Що в програмі?|
bw_vestiaire|de vestiaire|гардероб (BE)|cloakroom (BE)|le vestiaire (BE)|غرفة المعاطف (بلجيكا)|🧥|Je kunt je jas in de vestiaire hangen.|Можна повісити куртку в гардеробі.|BE =bw_garderobe pl:vestiaires
bw_garderobe|de garderobe|гардероб|cloakroom|le vestiaire|غرفة المعاطف|🧥|De garderobe is naast de ingang.|Гардероб біля входу.|=bw_vestiaire pl:garderobes
bw_kaartje|het kaartje|квиток|ticket|le billet|التذكرة|🎟️|Twee kaartjes voor vanavond, alstublieft.|Два квитки на сьогодні ввечері, будь ласка.|b1
bw_podium|het podium|сцена|stage|la scène|خشبة المسرح|🎭|De acteurs staan op het podium.|Актори стоять на сцені.|pl:podia
`]
 ];
 // «Zinnen» of the booklet → the word-order game (row: tiles, roles, uk, en, fr, ar) and five dialogues.
 const sentences = [
  ['ik|ben|mijn portefeuille|kwijt', 'SVRR', 'Я загубив гаманець.', 'I’ve lost my wallet.', 'J’ai perdu mon portefeuille.', 'أضعت محفظتي.'],
  ['u|moet|veel|rusten', 'SVRI', 'Вам треба багато відпочивати.', 'You must rest a lot.', 'Vous devez beaucoup vous reposer.', 'يجب أن ترتاح كثيرًا.'],
  ['gaat|dat|pijn|doen', 'VSRI', 'Буде боляче?', 'Will it hurt?', 'Ça va faire mal ?', 'هل سيؤلم ذلك؟'],
  ['welke trein|moet|ik|nemen', 'QVSI', 'Який потяг мені потрібен?', 'Which train should I take?', 'Quel train dois-je prendre ?', 'أي قطار يجب أن آخذ؟'],
  ['moet|ik|overstappen', 'VSI', 'Мені треба пересідати?', 'Do I have to change?', 'Dois-je changer ?', 'هل يجب أن أبدّل القطار؟'],
  ['wanneer|komt|de trein|aan', 'QVSI', 'Коли прибуває потяг?', 'When does the train arrive?', 'Quand le train arrive-t-il ?', 'متى يصل القطار؟'],
  ['wanneer|vertrekt|de volgende trein', 'QVS', 'Коли відправляється наступний потяг?', 'When does the next train leave?', 'Quand part le prochain train ?', 'متى يغادر القطار التالي؟'],
  ['waar|vind|ik|een toilet', 'QVSR', 'Де тут туалет?', 'Where can I find a toilet?', 'Où puis-je trouver des toilettes ?', 'أين أجد مرحاضًا؟'],
  ['ik|ben|op zoek|naar de dienst Bevolking', 'SVRR', 'Я шукаю відділ населення.', 'I’m looking for the population department.', 'Je cherche le service Population.', 'أبحث عن قسم السكان.'],
  ['kan|ik|u|helpen', 'VSRI', 'Чим можу допомогти?', 'Can I help you?', 'Puis-je vous aider ?', 'هل يمكنني مساعدتك؟'],
  ['ik|heb|een gaatje|in mijn tand', 'SVRR', 'У мене дірка в зубі.', 'I have a cavity in my tooth.', 'J’ai une carie à la dent.', 'عندي تسوّس في سني.'],
  ['zijn|er|nog plaatsen|vrij', 'VSRR', 'Чи є ще вільні місця?', 'Are there any seats left?', 'Reste-t-il des places ?', 'هل توجد أماكن شاغرة؟']
 ];
 const dialogues = [
  ['dokter', '🩺', 'У лікаря', 'At the doctor’s', 'Chez le médecin', 'عند الطبيب', [
   ['Dag dokter.', 'Добрий день, лікарю.', 'Hello, doctor.', 'Bonjour docteur.', 'مرحبًا يا دكتور.'],
   ['Dag mevrouw. Wat scheelt er?', 'Добрий день. Що з вами?', 'Hello. What’s wrong?', 'Bonjour madame. Qu’est-ce qui ne va pas ?', 'مرحبًا يا سيدتي. ما بك؟'],
   ['Ik heb pijn in mijn buik.', 'У мене болить живіт.', 'My stomach hurts.', 'J’ai mal au ventre.', 'أشعر بألم في بطني.'],
   ['Doet het pijn als ik hier duw?', 'Болить, коли я тут натискаю?', 'Does it hurt when I press here?', 'Ça fait mal quand j’appuie ici ?', 'هل يؤلمك عندما أضغط هنا؟'],
   ['Ja, een beetje.', 'Так, трохи.', 'Yes, a little.', 'Oui, un peu.', 'نعم، قليلًا.'],
   ['Ik zal u iets voorschrijven tegen de pijn. U moet veel rusten.', 'Я випишу вам щось від болю. Вам треба багато відпочивати.', 'I’ll prescribe something for the pain. You must rest a lot.', 'Je vais vous prescrire quelque chose contre la douleur. Vous devez beaucoup vous reposer.', 'سأصف لك شيئًا ضد الألم. يجب أن ترتاحي كثيرًا.']]],
  ['tandarts', '🦷', 'У стоматолога', 'At the dentist’s', 'Chez le dentiste', 'عند طبيب الأسنان', [
   ['Ik geloof dat ik een gaatje heb.', 'Здається, у мене дірка в зубі.', 'I think I have a cavity.', 'Je crois que j’ai une carie.', 'أظن أن عندي تسوّسًا.'],
   ['Doet u uw mond maar ver open.', 'Відкрийте рот широко.', 'Open your mouth wide, please.', 'Ouvrez bien la bouche.', 'افتح فمك جيدًا من فضلك.'],
   ['Gaat dat pijn doen?', 'Буде боляче?', 'Will it hurt?', 'Ça va faire mal ?', 'هل سيؤلم ذلك؟'],
   ['Nee, u krijgt eerst een prik. Dan vul ik het gaatje.', 'Ні, спочатку я зроблю укол. Потім запломбую дірку.', 'No, first you get an injection. Then I’ll fill the cavity.', 'Non, vous aurez d’abord une piqûre. Ensuite je plombe la carie.', 'لا، ستأخذ حقنة أولًا. ثم أحشو التسوّس.']]],
  ['portefeuille', '👛', 'Загублений гаманець', 'The lost wallet', 'Le portefeuille perdu', 'المحفظة الضائعة', [
   ['Kan ik u helpen?', 'Чим можу допомогти?', 'Can I help you?', 'Puis-je vous aider ?', 'هل يمكنني مساعدتك؟'],
   ['Ja, ik ben mijn portefeuille kwijt.', 'Так, я загубив гаманець.', 'Yes, I’ve lost my wallet.', 'Oui, j’ai perdu mon portefeuille.', 'نعم، أضعت محفظتي.'],
   ['Hoe ziet uw portefeuille eruit?', 'Як виглядає ваш гаманець?', 'What does your wallet look like?', 'À quoi ressemble votre portefeuille ?', 'كيف تبدو محفظتك؟'],
   ['Hij is bruin en klein. Mijn identiteitskaart zit erin.', 'Він коричневий і маленький. У ньому моя ID-картка.', 'It’s brown and small. My identity card is in it.', 'Il est brun et petit. Ma carte d’identité est dedans.', 'إنها بنية وصغيرة. بطاقة هويتي فيها.'],
   ['Is dit uw portefeuille? Controleert u even of alles er nog in zit?', 'Це ваш гаманець? Перевірте, чи все на місці.', 'Is this your wallet? Check whether everything is still in it.', 'C’est votre portefeuille ? Vérifiez si tout est encore dedans.', 'هل هذه محفظتك؟ تحقق من أن كل شيء ما زال فيها.'],
   ['Ja, alles zit erin. Hartelijk bedankt!', 'Так, усе на місці. Щиро дякую!', 'Yes, everything is there. Thanks a lot!', 'Oui, tout y est. Merci beaucoup !', 'نعم، كل شيء فيها. شكرًا جزيلًا!'],
   ['Graag gedaan!', 'Будь ласка!', 'You’re welcome!', 'Je vous en prie !', 'على الرحب والسعة!']]],
  ['gemeentehuis', '🏛️', 'У будинку громади', 'At the town hall', 'À la maison communale', 'في البلدية', [
   ['Kan ik u helpen?', 'Чим можу допомогти?', 'Can I help you?', 'Puis-je vous aider ?', 'هل يمكنني مساعدتك؟'],
   ['Ik ben op zoek naar de dienst Bevolking.', 'Я шукаю відділ населення.', 'I’m looking for the population department.', 'Je cherche le service Population.', 'أبحث عن قسم السكان.'],
   ['De dienst Bevolking bevindt zich op de eerste verdieping, links.', 'Відділ населення на першому поверсі, ліворуч.', 'It’s on the first floor, on the left.', 'Le service Population se trouve au premier étage, à gauche.', 'قسم السكان في الطابق الأول، على اليسار.'],
   ['Ik wil graag informatie over een nieuwe identiteitskaart.', 'Я б хотів інформацію про нову ID-картку.', 'I’d like information about a new identity card.', 'Je voudrais des informations sur une nouvelle carte d’identité.', 'أريد معلومات عن بطاقة هوية جديدة.'],
   ['Dan neemt u een nummer aan het loket.', 'Тоді візьміть номерок біля віконця.', 'Then take a number at the counter.', 'Alors prenez un numéro au guichet.', 'إذن خذ رقمًا عند الشباك.'],
   ['Dank u. Waar vind ik een toilet?', 'Дякую. Де тут туалет?', 'Thank you. Where can I find a toilet?', 'Merci. Où puis-je trouver des toilettes ?', 'شكرًا. أين أجد مرحاضًا؟']]],
  ['station', '🚆', 'На вокзалі', 'At the station', 'À la gare', 'في المحطة', [
   ['Welke trein moet ik nemen naar Brugge?', 'Який потяг мені потрібен до Брюгге?', 'Which train should I take to Bruges?', 'Quel train dois-je prendre pour Bruges ?', 'أي قطار يجب أن آخذ إلى بروج؟'],
   ['De trein naar Oostende. Hij stopt in Brugge.', 'Потяг до Остенде. Він зупиняється в Брюгге.', 'The train to Ostend. It stops in Bruges.', 'Le train pour Ostende. Il s’arrête à Bruges.', 'القطار إلى أوستند. يتوقف في بروج.'],
   ['Moet ik overstappen?', 'Мені треба пересідати?', 'Do I have to change?', 'Dois-je changer ?', 'هل يجب أن أبدّل القطار؟'],
   ['Nee, het is een rechtstreekse trein.', 'Ні, це прямий потяг.', 'No, it’s a direct train.', 'Non, c’est un train direct.', 'لا، إنه قطار مباشر.'],
   ['Wanneer vertrekt de volgende trein?', 'Коли відправляється наступний потяг?', 'When does the next train leave?', 'Quand part le prochain train ?', 'متى يغادر القطار التالي؟'],
   ['Om tien over drie, op perron 4.', 'О 15:10, з платформи 4.', 'At ten past three, from platform 4.', 'À trois heures dix, voie 4.', 'في الثالثة وعشر دقائق، من الرصيف 4.']]]
 ];
 // Toets at the end of the chapter: 15 questions. ['gap', sentence, right, 3 wrong] · ['w', id, 3 ids] what does it mean · ['n', id, 3 ids] say it in Dutch.
 const toets = [
  ['gap', 'Ik was mijn handen aan de ___.', 'wastafel', 'zolder', 'oprit', 'dakgoot'],
  ['w', 'bw_gootsteen', 'bw_zolder', 'bw_plafond', 'bw_trap'],
  ['n', 'bw_stofzuiger', 'bw_bezem', 'bw_emmer', 'bw_radiator'],
  ['w', 'bw_ophaling', 'bw_verontreiniging', 'bw_speelgoed', 'bw_aanhangwagen'],
  ['gap', 'Het lege yoghurtpotje gaat in de ___ zak.', 'blauwe', 'witte', 'groene', 'gele'],
  ['n', 'bw_glasbak', 'bw_gftbak', 'bw_vuilnisbak', 'bw_textielcontainer'],
  ['w', 'bw_wenkbrauw', 'bw_wang', 'bw_kin', 'bw_kaak'],
  ['n', 'bw_elleboog', 'bw_pols', 'bw_enkel', 'bw_heup'],
  ['gap', 'Ik heb pijn in mijn ___. Ik kan niet eten.', 'maag', 'elleboog', 'wenkbrauw', 'hiel'],
  ['w', 'bw_duizelig', 'bw_vermoeid', 'bw_gespannen', 'bw_bleek'],
  ['n', 'bw_snee', 'bw_jeuk', 'bw_kramp', 'bw_buil'],
  ['w', 'bw_ziekenwagen', 'bw_rolstoel', 'bw_brancard', 'bw_couveuse'],
  ['n', 'bw_zakkenroller', 'bw_advocaat', 'bw_scheidsrechter', 'bw_conducteur'],
  ['w', 'bw_rijbewijs', 'bw_visum', 'bw_stempel', 'bw_folder'],
  ['gap', 'Je kunt je jas in de ___ hangen.', 'vestiaire', 'roltrap', 'tribune', 'cel']
 ];
 const PAIR = {uk: 'Бельгійське слово · стандартна нідерландська: ', en: 'Belgian word · standard Dutch: ', fr: 'Mot belge · néerlandais standard : ', ar: 'كلمة بلجيكية · الهولندية القياسية: '};
 const PAIR_BE = {uk: 'У Бельгії також кажуть: ', en: 'In Belgium people also say: ', fr: 'En Belgique, on dit aussi : ', ar: 'في بلجيكا يقولون أيضًا: '};
 const PAIR_NL = {uk: 'Слово з Нідерландів · у Бельгії: ', en: 'Word from the Netherlands · in Belgium: ', fr: 'Mot des Pays-Bas · en Belgique : ', ar: 'كلمة هولندية · في بلجيكا: '};
 const PAIR_SAME = {uk: 'Те саме значення: ', en: 'Same meaning: ', fr: 'Même sens : ', ar: 'المعنى نفسه: '};
 const BE = {uk: 'Бельгійське слово', en: 'Belgian word', fr: 'Mot belge', ar: 'كلمة بلجيكية'};
 const tabs = themes.map(t => t[0]);
 const lines = text => text.trim().split('\n').filter(Boolean);
 let done = false;
 // ctx: {DATA, CATEGORIES, UI, R, curriculum, TOETS, BANK, SENT, DIALOGUES, cardArt}. Runs once; returns what it added.
 function apply(ctx) {
  if (done) return null; done = true;
  const {DATA, CATEGORIES, UI, R, curriculum, TOETS, BANK, SENT, DIALOGUES, cardArt} = ctx, LANGS = ['uk', 'en', 'fr', 'ar'];
  const byId = new Map(), missing = [];
  for (const d of Object.values(DATA)) for (const it of (d && d.items) || []) if (!byId.has(it.id)) byId.set(it.id, it);
  for (const [key, names, text] of themes) {
   const items = [];
   for (const line of lines(text)) {
    if (line[0] === '@') { const it = byId.get(line.slice(1)); if (it) items.push(it); else missing.push(line.slice(1)); continue }
    const [id, nl, uk, en, fr, ar, icon, exNl, exUk, tags = ''] = line.split('|');
    const o = R([[id, nl, en, fr, uk, ar, icon, exNl, exUk]]).items[0]; o.book = 2;
    for (const t of tags.split(' ')) { if (t === 'BE') o.be = 1; else if (t === 'NL') o.nlw = 1; else if (t === 'b1') o.book1 = 1; else if (t[0] === '=') o.pair = t.slice(1) }
    items.push(o); byId.set(id, o);
   }
   DATA[key] = {items};
   names.forEach((n, i) => { const u = UI[LANGS[i]]; if (u) { u.tabs[key] = n; u.subs[key] = n } });
  }
  for (const key of tabs) for (const o of DATA[key].items) if (o.pair && byId.get(o.pair)) { o.pairNl = byId.get(o.pair).nl; o.pairBe = byId.get(o.pair).be ? 1 : 0 }
  // Pictures: as the rest of the app — 3D for the whole topic when every emoji has one, else per card (TEST-052); wrong ones are hidden by modules/card-art/check.js.
  if (cardArt) cardArt.apply(Object.fromEntries(tabs.map(k => [k, DATA[k]])));
  curriculum.extend(chapter[0], chapter[1], tabs, label, 'wonen'); // chapter picture: the existing «Wonen» drawing (img/topics/wonen.svg)
  let at = -1; CATEGORIES.forEach((c, i) => { if (c.lvl === 'a12') at = i });
  CATEGORIES.splice(at + 1, 0, {id: chapter[0], lvl: 'a12', tabs: [...tabs]});
  for (const l of Object.keys(UI)) { const info = curriculum.topicInfo(chapter[0], l); if (info) UI[l].cats[chapter[0]] = info.title }
  if (BANK && SENT) for (const [tiles, roles, uk, en, fr, ar] of sentences) {
   (BANK[chapter[0]] ??= []).push([1, tiles, roles, uk, en, fr, ar]);
   SENT.push({cat: chapter[0], level: 1, q: tiles.split('|'), roles, uk, en, fr, ar, x: undefined, p: '?', again: false});
  }
  if (DIALOGUES) for (const [id, icon, uk, en, fr, ar, rows] of dialogues)
   DIALOGUES.push({id: 'bw_' + id, lvl: 'a12', icon, title: {uk, en, fr, ar}, a: 'Alex', b: 'Sam', hint: 'A1.2', lines: rows.map((r, i) => [i % 2 ? 'B' : 'A', ...r])});
  if (TOETS) {
   const T = (uk, en, fr, ar) => ({uk, en, fr, ar}), prompt = T('Заповни пропуск', 'Fill the gap', 'Complète', 'أكمل الفراغ');
   const questions = toets.map(([kind, a, ...rest]) => {
    if (kind === 'gap') return {type: 'gap', sentence: a, q: prompt, opts: rest, ok: 0};
    const cand = [a, ...rest].map(id => byId.get(id)), it = cand[0];
    if (kind === 'w') return {type: 'mc', q: T(`Що означає «${it.nl}»?`, `What does “${it.nl}” mean?`, `Que signifie « ${it.nl} » ?`, `ما معنى «${it.nl}»؟`), opts: cand.map(x => T(x.uk, x.en, x.fr, x.ar)), ok: 0};
    return {type: 'mc', q: T(`Як нідерландською «${it.uk}»?`, `How do you say “${it.en}” in Dutch?`, `Comment dit-on « ${it.fr} » en néerlandais ?`, `كيف تقول «${it.ar}» بالهولندية؟`), opts: cand.map(x => x.nl), ok: 0};
   });
   const no = curriculum.advanced.findIndex(c => c[0] === chapter[0]) + 1, clean = chapter[1].replace(/^\S+\s/, '');
   TOETS.push({id: curriculum.testId(chapter[0]), lvl: 'a12', group: 'chapter', no, chapter: chapter[0], dutch: clean, title: T(`${no} · ${clean}`, `${no} · ${clean}`, `${no} · ${clean}`, `${no} · ${clean}`), questions});
  }
  return {tabs, missing, cards: tabs.reduce((n, k) => n + DATA[k].items.length, 0)};
 }
 // Line under the meaning on a card: Belgian word and its Netherlands pair (or the reverse), in the interface language.
 function note(it, lang) {
  if (!it || it.book !== 2) return '';
  if (it.be) return (it.pairNl ? (PAIR[lang] || PAIR.uk) + it.pairNl : (BE[lang] || BE.uk));
  if (it.nlw && it.pairNl) return (PAIR_NL[lang] || PAIR_NL.uk) + it.pairNl;
  if (it.pairNl && it.pairBe) return (PAIR_BE[lang] || PAIR_BE.uk) + it.pairNl;
  if (it.pairNl) return (PAIR_SAME[lang] || PAIR_SAME.uk) + it.pairNl;
  return '';
 }
 return {chapter, label, themes, sentences, dialogues, toets, tabs, apply, note};
})();
