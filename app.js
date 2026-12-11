/* lerenbe.com main app script (was inline in index.html until v181: an external file lets the CSP drop 'unsafe-inline').
   Classic script, loaded right after course-curriculum.js; top-level names stay global as before. */
"use strict";
// LerenBe 276: refused localStorage writes, counted by lsSet, saveStore and addXP (see progressTx).
let storageFails=0;
const $=id=>document.getElementById(id);
const LANGS=["nl","en","fr"],UI_LANGS=["uk","en","fr","ar"],PER_ROUND=10;
const NL_ONLY_TABS=["dehet","klanken","vervoegen"];
const tabVisible=k=>targetLang==="nl"||!NL_ONLY_TABS.includes(k);

const UI={
 uk:{build:"Складання",buildLevel:"Рівень",studySub:"Запам’ятай слово",buildSub:"Склади речення з карток",byEar:"🎧 На слух",hint:"💡 Підказка",roles:{Q:"питання",V:"дієслово",S:"підмет",R:"решта",T:"початок (час)",I:"в кінці"},tagline:"A1.1",target:"Вчу",ui:"Пояснення",learned:"Вивчено",review:"До повторення",round:"Раунд",listen:"🔊 Прослухати",repeat:"🔊 Ще раз",autoOn:"🔊 Авто: увімкнено",autoOff:"🔇 Авто: вимкнено",autoOnShort:"🔊 Авто",autoOffShort:"🔇 Авто",speechPlaying:"Зараз звучить",voiceSettings:"🎙️ Голос",voiceTitle:"Налаштування голосу",voiceLabel:"Голос для озвучення",voiceDefault:"Голос пристрою за замовчуванням",voiceRecorded:"🎙 Чоловічий голос · Бельгія",voiceRecordedF:"🎙 Жіночий голос · Бельгія",voiceRecHint:"Записаний голос однаковий на всіх пристроях. Голос пристрою залежить від телефону чи браузера; кращі голоси можна встановити в налаштуваннях системи. Вибір збережеться на цьому пристрої.",voiceSample:"▶ Прослухати зразок",voiceClose:"Готово",voiceHint:"Доступні голоси залежать від пристрою та браузера. Вибір збережеться на цьому пристрої.",voiceMissing:"Для цієї мови не знайдено голосів на пристрої.",voiceSampleText:"Hallo! Dit is een voorbeeld van de Nederlandse uitspraak.",next:"Далі",study:"Вивчати",quiz:"Тест",audio:"Аудіювання",reviewMode:"Повторити",correct:"Правильно! Чудова робота.",incorrect:"Не зовсім. Правильна відповідь:",meaning:"Переклад",noSpeech:"Озвучування недоступне або немає голосу для цієї мови.",speechHelp:"Нідерландський голос не знайдено. На Android відкрий Налаштування → Спеціальні можливості → Виведення тексту в мовлення → Встановити голосові дані та завантаж потрібну мову. Потім повернись у lerenbe.com і натисни «Повторити».",speechAndroidHelp:"Інструкція Android",speechStore:"Speech Services у Google Play",nextTopic:"Наступна тема",again:"Ще раз",accuracy:"точність",finished:"Раунд завершено!",points:"Балів за раунд",right:"Правильні",emptyReview:"Поки немає слів для повторення. Пройди тест, щоб додати слова.",noItems:"У цій темі поки немає слів.",footer:"Тренажер для вивчення та повторення мови: рівні A1.1 і A1.2.",rights:"Усі права захищено",privacy:"Конфіденційність",reportBug:"⚠ Повідомити про помилку",exportProg:"💾 Зберегти прогрес",importProg:"📥 Відновити прогрес",searchPh:"Шукати слово…",searchEmpty:"Нічого не знайдено",searchTitle:"Пошук / перекладач",light:"Світла",dark:"Темна",oranje:"Помаранчева",glass:"Скло",markKnown:"Далі",markAgain:"Повторити пізніше",correctWord:"Правильна відповідь",lessonProgress:"Питання",all:"Усе",
  lCat:"Розділ",lSub:"Підрозділ",lMode:"Режим",
  cats:{comm:"🗣 Спілкування",grammar:"📘 Граматика",nums:"🔢 Числа й час",people:"👨‍👩‍👧 Люди та здоров’я",home:"🏠 Дім і речі",city:"🏙 Місто та послуги"},
  tabs:{uitnodigen:"Картки: запрошення й відмови",kaartjes:"Картки: заповни пропуск",ex8:"Слова до іспиту: мій день",ex9:"Слова до іспиту: запрошення",ex10:"Слова до іспиту: аптека й лікар",ex11:"Слова до іспиту: їжа",lichaammv:"Тіло: множина",klachten:"Мені погано: скарги",klanken:"Kort / lang",graag:"Люблю / не люблю",phrases:"Фрази та привітання",questions:"Питання",pronouns:"Займенники",verbs:"Дієслова",dehet:"Артиклі (de/het)",adjectives:"Прикметники",numbers:"Числа",time:"Час",clock:"Годинник (крути годинник)",months:"Місяці",weather:"Погода й дні",family:"Сім’я",jobs:"Професії",body:"Тіло",doctor:"Лікар та аптека",home:"Дім і кімнати",shop:"Покупки та продукти",clothes:"Одяг",colors:"Кольори",animals:"Тварини",city:"Місто та місця",transport:"Транспорт",gemeente:"Муніципалітет",cvo:"Школа (CVO)",werk:"Робота та банк"},
  subs:{uitnodigen:"Подивись на малюнок і заповни пропуск",kaartjes:"Подивись на малюнок і заповни пропуск",ex8:"Що це означає?",ex9:"Що це означає?",ex10:"Що це означає?",ex11:"Що це означає?",lichaammv:"Як буде множина? У множині завжди de",klachten:"Що в тебе болить?",klanken:"Коротка чи довга голосна?",graag:"Що означає ця активність?",phrases:"Обери правильну фразу",questions:"Що означає це запитальне слово?",pronouns:"Обери переклад займенника",verbs:"Обери переклад дієслова",dehet:"Обери правильний артикль",adjectives:"Обери переклад слова",numbers:"Обери слово для числа",time:"Обери правильне слово",clock:"Котра година на годиннику?",months:"Обери назву місяця",weather:"Погода, дні та час",family:"Хто це в родині?",jobs:"Обери професію",body:"Подивись на іконку та обери слово",doctor:"Обери правильну назву",home:"Подивись на іконку та обери слово",shop:"Супермаркет, продукти та фрази",clothes:"Подивись на іконку та обери слово",colors:"Подивись на колір і обери слово",animals:"Подивись на іконку та обери слово",city:"Подивись на іконку та обери слово",transport:"Орієнтування та транспорт",gemeente:"Подивись на іконку та обери слово",cvo:"Подивись на іконку та обери слово",werk:"Робота, офіс і банк"},
  modes:{study:"Вивчати",quiz:"Тест",audio:"Аудіювання",review:"Повторити",toets:"Toets A1"},reviewSub:"Обери переклад",audioSub:"Послухай і обери переклад",toetsTitle:"Toets A1",toetsChoose:"Обери тест",toetsScore:"Твій результат",toetsPassed:"Склав!",toetsFailed:"Ще трохи практики",toetsNext:"Наступне питання",toetsFinish:"Завершити тест",toetsAgain:"Ще раз цей тест",toetsBack:"До списку тестів",toetsQ:"Питання",toetsOf:"з"},
 en:{build:"Build",buildLevel:"Level",studySub:"Learn this word",buildSub:"Build the sentence from the tiles",byEar:"🎧 By ear",hint:"💡 Hint",roles:{Q:"question",V:"verb",S:"subject",R:"rest",T:"start (time)",I:"at the end"},tagline:"A1.1",target:"Learn",ui:"Explain in",learned:"Learned",review:"To review",round:"Round",listen:"🔊 Listen",repeat:"🔊 Again",autoOn:"🔊 Auto: on",autoOff:"🔇 Auto: off",autoOnShort:"🔊 Auto",autoOffShort:"🔇 Auto",speechPlaying:"Speaking now",voiceSettings:"🎙️ Voice",voiceTitle:"Voice settings",voiceLabel:"Speech voice",voiceDefault:"Device default voice",voiceRecorded:"🎙 Male voice · Belgium",voiceRecordedF:"🎙 Female voice · Belgium",voiceRecHint:"The recorded voice sounds the same on every device. Device voices depend on your phone or browser; you can install better ones in your system settings. Your choice is saved on this device.",voiceSample:"▶ Play sample",voiceClose:"Done",voiceHint:"Available voices depend on this device and browser. Your choice is saved on this device.",voiceMissing:"No voices for this language were found on this device.",voiceSampleText:"Hallo! Dit is een voorbeeld van de Nederlandse uitspraak.",next:"Next",study:"Study",quiz:"Quiz",audio:"Listening",reviewMode:"Review",correct:"Correct! Great job.",incorrect:"Not quite. The correct answer is:",meaning:"Translation",noSpeech:"Speech is unavailable or there is no voice for this language.",speechHelp:"No Dutch voice was found. On Android, open Settings → Accessibility → Text-to-speech output → Install voice data, then download the language you need. Return to lerenbe.com and tap Replay.",speechAndroidHelp:"Android instructions",speechStore:"Speech Services on Google Play",nextTopic:"Next topic",again:"Try again",accuracy:"accuracy",finished:"Round complete!",points:"Points this round",right:"Correct",emptyReview:"No words to review yet. Take a quiz to add words.",noItems:"There are no words in this topic yet.",footer:"Language trainer for levels A1.1 and A1.2.",rights:"All rights reserved",privacy:"Privacy",reportBug:"⚠ Report a bug",exportProg:"💾 Save progress",importProg:"📥 Restore progress",searchPh:"Search a word…",searchEmpty:"Nothing found",searchTitle:"Search / translator",light:"Light",dark:"Dark",oranje:"Orange",glass:"Glass",markKnown:"Next",markAgain:"Review later",correctWord:"Correct answer",lessonProgress:"Question",all:"All",
  lCat:"Category",lSub:"Subtopic",lMode:"Mode",
  cats:{comm:"🗣 Communication",grammar:"📘 Grammar",nums:"🔢 Numbers & Time",people:"👨‍👩‍👧 People & Health",home:"🏠 Home & Things",city:"🏙 City & Services"},
  tabs:{uitnodigen:"Cards: invitations & excuses",kaartjes:"Cards: fill the gap",ex8:"Exam words: my day",ex9:"Exam words: invitations",ex10:"Exam words: pharmacy & doctor",ex11:"Exam words: food",lichaammv:"Body: plurals",klachten:"Feeling ill: complaints",klanken:"Short / long",graag:"Like / don't like",phrases:"Phrases & greetings",questions:"Questions",pronouns:"Pronouns",verbs:"Verbs",dehet:"Articles (de/het)",adjectives:"Adjectives",numbers:"Numbers",time:"Time",clock:"Clock (Hours)",months:"Months",weather:"Weather & Days",family:"Family",jobs:"Jobs",body:"Body",doctor:"Doctor & Pharmacy",home:"Home & rooms",shop:"Shopping & Groceries",clothes:"Clothes",colors:"Colours",animals:"Animals",city:"City & places",transport:"Transport",gemeente:"Municipality",cvo:"School (CVO)",werk:"Work & bank"},
  subs:{uitnodigen:"Look at the picture and fill the gap",kaartjes:"Look at the picture and fill the gap",ex8:"What does it mean?",ex9:"What does it mean?",ex10:"What does it mean?",ex11:"What does it mean?",lichaammv:"What is the plural? Plural is always de",klachten:"What hurts?",klanken:"Short or long vowel?",graag:"What does this activity mean?",phrases:"Choose the right phrase",questions:"What does this question word mean?",pronouns:"Choose the pronoun translation",verbs:"Choose the verb translation",dehet:"Choose the correct article",adjectives:"Choose the translation",numbers:"Choose the word for the number",time:"Choose the right word",clock:"What time is it on the clock?",months:"Choose the month",weather:"Weather, days and time",family:"Who is this in family?",jobs:"Choose the job",body:"Look at the icon and choose the word",doctor:"Doctor's appointment & health",home:"Look at the icon and choose the word",shop:"Supermarket, groceries and phrases",clothes:"Look at the icon and choose the word",colors:"Look at the colour and choose the word",animals:"Look at the icon and choose the word",city:"Look at the icon and choose the word",transport:"Transport and directions",gemeente:"Look at the icon and choose the word",cvo:"Look at the icon and choose the word",werk:"Work, office and bank"},
  modes:{study:"Study",quiz:"Quiz",audio:"Audio",review:"Review",toets:"Toets A1"},reviewSub:"Choose the translation",audioSub:"Listen and choose the translation",toetsTitle:"Toets A1",toetsChoose:"Choose a test",toetsScore:"Your score",toetsPassed:"Passed!",toetsFailed:"Need more practice",toetsNext:"Next question",toetsFinish:"Finish test",toetsAgain:"Retry this test",toetsBack:"Back to tests",toetsQ:"Question",toetsOf:"of"},
 fr:{build:"Construire",buildLevel:"Niveau",studySub:"Apprends ce mot",buildSub:"Construis la phrase avec les cartes",byEar:"🎧 À l'oreille",hint:"💡 Indice",roles:{Q:"question",V:"verbe",S:"sujet",R:"reste",T:"début (temps)",I:"à la fin"},tagline:"A1.1",target:"J'apprends",ui:"Explications",learned:"Appris",review:"À réviser",round:"Tour",listen:"🔊 Écouter",repeat:"🔊 Encore",autoOn:"🔊 Auto : activé",autoOff:"🔇 Auto : désactivé",autoOnShort:"🔊 Auto",autoOffShort:"🔇 Auto",speechPlaying:"Lecture en cours",voiceSettings:"🎙️ Voix",voiceTitle:"Paramètres vocaux",voiceLabel:"Voix de synthèse",voiceDefault:"Voix par défaut de l’appareil",voiceRecorded:"🎙 Voix masculine · Belgique",voiceRecordedF:"🎙 Voix féminine · Belgique",voiceRecHint:"La voix enregistrée est identique sur tous les appareils. Les voix de l’appareil dépendent du téléphone ou du navigateur ; vous pouvez en installer de meilleures dans les réglages du système. Votre choix est enregistré sur cet appareil.",voiceSample:"▶ Écouter un exemple",voiceClose:"Terminé",voiceHint:"Les voix disponibles dépendent de l’appareil et du navigateur. Votre choix est enregistré sur cet appareil.",voiceMissing:"Aucune voix pour cette langue n’a été trouvée sur cet appareil.",voiceSampleText:"Hallo! Dit is een voorbeeld van de Nederlandse uitspraak.",next:"Suivant",study:"Apprendre",quiz:"Quiz",audio:"Écoute",reviewMode:"Révision",correct:"Correct ! Bravo.",incorrect:"Pas tout à fait. La bonne réponse est :",meaning:"Traduction",noSpeech:"La synthèse vocale est indisponible ou il n'y a pas de voix pour cette langue.",speechHelp:"Aucune voix néerlandaise n’a été trouvée. Sur Android, ouvrez Paramètres → Accessibilité → Synthèse vocale → Installer les données vocales, puis téléchargez la langue souhaitée. Revenez dans lerenbe.com et touchez Réécouter.",speechAndroidHelp:"Instructions Android",speechStore:"Speech Services sur Google Play",nextTopic:"Sujet suivant",again:"Récommencer",accuracy:"précision",finished:"Tour terminé !",points:"Points de ce tour",right:"Correctes",emptyReview:"Aucun mot à réviser. Fais un quiz pour ajouter des mots.",noItems:"Il n'y a pas encore de mots dans ce thème.",footer:"Application de révision, niveaux A1.1 et A1.2.",rights:"Tous droits réservés",privacy:"Confidentialité",reportBug:"⚠ Signaler une erreur",exportProg:"💾 Sauvegarder",importProg:"📥 Restaurer",searchPh:"Chercher un mot…",searchEmpty:"Rien trouvé",searchTitle:"Recherche / traducteur",light:"Clair",dark:"Sombre",oranje:"Orange",glass:"Verre",markKnown:"Suivant",markAgain:"À réviser",correctWord:"Bonne réponse",lessonProgress:"Question",all:"Tout",
  lCat:"Catégorie",lSub:"Sous-thème",lMode:"Mode",
  cats:{comm:"🗣 Communication",grammar:"📘 Grammaire",nums:"🔢 Nombres & Temps",people:"👨‍👩‍👧 Personnes & Santé",home:"🏠 Maison & Objets",city:"🏙 Ville & Services"},
  tabs:{uitnodigen:"Cartes : invitations et refus",kaartjes:"Cartes : complète",ex8:"Mots d'examen : ma journée",ex9:"Mots d'examen : invitations",ex10:"Mots d'examen : pharmacie et médecin",ex11:"Mots d'examen : alimentation",lichaammv:"Corps : pluriel",klachten:"Je suis malade : plaintes",klanken:"Court / long",graag:"J'aime / je n'aime pas",phrases:"Phrases & salutations",questions:"Questions",pronouns:"Pronoms",verbs:"Verbes",dehet:"Articles (de/het)",adjectives:"Adjectifs",numbers:"Nombres",time:"Temps",clock:"Heures",months:"Mois",weather:"Météo & Jours",family:"Famille",jobs:"Métiers",body:"Corps",doctor:"Médecin",home:"Maison & pièces",shop:"Achats & Courses",clothes:"Vêtements",colors:"Couleurs",animals:"Animaux",city:"Ville & lieux",transport:"Transports",gemeente:"Commune",cvo:"École (CVO)",werk:"Travail & banque"},
  subs:{uitnodigen:"Regarde l’image et complète",kaartjes:"Regarde l’image et complète",ex8:"Qu'est-ce que ça veut dire ?",ex9:"Qu'est-ce que ça veut dire ?",ex10:"Qu'est-ce que ça veut dire ?",ex11:"Qu'est-ce que ça veut dire ?",lichaammv:"Quel est le pluriel ? Toujours de au pluriel",klachten:"Qu'est-ce qui te fait mal ?",klanken:"Voyelle courte ou longue ?",graag:"Que signifie cette activité ?",phrases:"Choisis la bonne expression",questions:"Que signifie ce mot interrogatif ?",pronouns:"Choisis la traduction du pronom",verbs:"Choisis la traduction du verbe",dehet:"Choisis le bon article",adjectives:"Choisis la traduction",numbers:"Choisis le mot du nombre",time:"Choisis le bon mot",clock:"Quelle heure est-il sur l'horloge ?",months:"Choisis le mois",weather:"Météo, jours et temps",family:"Qui est-ce dans la famille ?",jobs:"Choisis le métier",body:"Regarde l'icône et choisis le mot",doctor:"Rendez-vous médical et santé",home:"Regarde l'icône et choisis le mot",shop:"Supermarché, courses et phrases",clothes:"Regarde l'icône et choisis le mot",colors:"Regarde la couleur et choisis le mot",animals:"Regarde l'icône et choisis le mot",city:"Regarde l'icône et choisis le mot",transport:"Transports et directions",gemeente:"Regarde l'icône et choisis le mot",cvo:"Regarde l\'icône et choisis le mot",werk:"Travail, bureau et banque"},
  modes:{study:"Apprendre",quiz:"Quiz",audio:"Écoute",review:"Révision",toets:"Toets A1"},reviewSub:"Choisis la traduction",audioSub:"Écoute et choisis la traduction",toetsTitle:"Toets A1",toetsChoose:"Choisis un test",toetsScore:"Ton résultat",toetsPassed:"Réussi !",toetsFailed:"Encore un peu de pratique",toetsNext:"Question suivante",toetsFinish:"Terminer le test",toetsAgain:"Refaire ce test",toetsBack:"Liste des tests",toetsQ:"Question",toetsOf:"sur"},
 ar:{build:"تركيب",buildLevel:"المستوى",studySub:"تعلّم هذه الكلمة",buildSub:"ركّب الجملة من البطاقات",byEar:"🎧 بالسمع",hint:"💡 تلميح",roles:{Q:"سؤال",V:"فعل",S:"فاعل",R:"البقية",T:"البداية (وقت)",I:"في النهاية"},tagline:"A1.1",target:"أتعلّم",ui:"الشرح بـ",learned:"المتعلمة",review:"للمراجعة",round:"جولة",listen:"🔊 استمع",repeat:"🔊 مرة أخرى",autoOn:"🔊 تلقائي: تشغيل",autoOff:"🔇 تلقائي: إيقاف",autoOnShort:"🔊 تلقائي",autoOffShort:"🔇 تلقائي",speechPlaying:"يُشغَّل الآن",voiceSettings:"🎙️ الصوت",voiceTitle:"إعدادات الصوت",voiceLabel:"صوت القراءة",voiceDefault:"الصوت الافتراضي للجهاز",voiceRecorded:"🎙 صوت رجالي · بلجيكا",voiceRecordedF:"🎙 صوت نسائي · بلجيكا",voiceRecHint:"الصوت المسجَّل هو نفسه على كل الأجهزة. أصوات الجهاز تعتمد على الهاتف أو المتصفح، ويمكنك تثبيت أصوات أفضل من إعدادات النظام. سيتم حفظ اختيارك على هذا الجهاز.",voiceSample:"▶ استمع إلى عينة",voiceClose:"تم",voiceHint:"تعتمد الأصوات المتاحة على الجهاز والمتصفح. سيتم حفظ اختيارك على هذا الجهاز.",voiceMissing:"لم يتم العثور على أصوات لهذه اللغة على الجهاز.",voiceSampleText:"Hallo! Dit is een voorbeeld van de Nederlandse uitspraak.",next:"التالي",study:"دراسة",quiz:"اختبار",audio:"استماع",reviewMode:"مراجعة",correct:"صحيح! عمل ممتاز.",incorrect:"ليس تماماً. الإجابة الصحيحة:",meaning:"الترجمة",noSpeech:"الصوت غير متاح أو لا يوجد صوت لهذه اللغة.",speechHelp:"لم يتم العثور على صوت هولندي. على Android افتح الإعدادات ← إمكانية الوصول ← تحويل النص إلى كلام ← تثبيت بيانات الصوت، ثم نزّل اللغة المطلوبة. ارجع إلى lerenbe.com واضغط إعادة الاستماع.",speechAndroidHelp:"تعليمات Android",speechStore:"Speech Services على Google Play",nextTopic:"الموضوع التالي",again:"مرة أخرى",accuracy:"الدقة",finished:"اكتملت الجولة!",points:"النقاط هذه الجولة",right:"صحيح",emptyReview:"لا توجد كلمات للمراجعة بعد. قم بإجراء اختبار لإضافة كلمات.",noItems:"لا توجد كلمات في هذا الموضوع بعد.",footer:"تطبيق لتعلّم اللغة ومراجعتها: المستويان A1.1 وA1.2.",rights:"جميع الحقوق محفوظة",privacy:"الخصوصية",reportBug:"⚠ الإبلاغ عن خطأ",exportProg:"💾 حفظ التقدم",importProg:"📥 استعادة",searchPh:"ابحث عن كلمة…",searchEmpty:"لم يتم العثور على شيء",searchTitle:"بحث / مترجم",light:"فاتح",dark:"داكن",oranje:"برتقالي",glass:"زجاج",markKnown:"التالي",markAgain:"مراجعة لاحقاً",correctWord:"الإجابة الصحيحة",lessonProgress:"سؤال",all:"الكل",
  lCat:"التصنيف",lSub:"القسم الفرعي",lMode:"الوضع",
  cats:{comm:"🗣 التواصل",grammar:"📘 القواعد",nums:"🔢 الأرقام والوقت",people:"👨‍👩‍👧 الناس والصحة",home:"🏠 البيت والأشياء",city:"🏙 المدينة والخدمات"},
  tabs:{uitnodigen:"بطاقات: الدعوات والاعتذار",kaartjes:"بطاقات: أكمل الفراغ",ex8:"كلمات الامتحان: يومي",ex9:"كلمات الامتحان: الدعوات",ex10:"كلمات الامتحان: الصيدلية والطبيب",ex11:"كلمات الامتحان: الطعام",lichaammv:"الجسم: الجمع",klachten:"الشكاوى الصحية",klanken:"قصير / طويل",graag:"أحب / لا أحب",phrases:"عبارات وتحيات",questions:"الأسئلة",pronouns:"الضمائر",verbs:"الأفعال",dehet:"أدوات التعريف",adjectives:"الصفات",numbers:"الأعداد",time:"الوقت",clock:"الساعات",months:"الشهور",weather:"الطقس والأيام",family:"العائلة",jobs:"المهن",body:"الجسم",doctor:"الطبيب والصيدلية",home:"البيت وغرف",shop:"التسوق والمواد الغذائية",clothes:"الملابس",colors:"الألوان",animals:"الحيوانات",city:"المدينة والأماكن",transport:"المواصلات",gemeente:"البلدية",cvo:"المدرسة (CVO)",werk:"العمل والبنك"},
  subs:{uitnodigen:"انظر إلى الصورة وأكمل الفراغ",kaartjes:"انظر إلى الصورة وأكمل الفراغ",ex8:"ماذا يعني هذا؟",ex9:"ماذا يعني هذا؟",ex10:"ماذا يعني هذا؟",ex11:"ماذا يعني هذا؟",lichaammv:"ما هو الجمع؟ الجمع دائمًا مع de",klachten:"ماذا يؤلمك؟",klanken:"حرف علة قصير أم طويل؟",graag:"ماذا يعني هذا النشاط؟",phrases:"اختر العبارة الصحيحة",questions:"ماذا تعني كلمة الاستفهام هذه؟",pronouns:"اختر ترجمة الضمير",verbs:"اختر ترجمة الفعل",dehet:"اختر أداة التعريف الصحيحة",adjectives:"اختر الترجمة",numbers:"اختر كلمة العدد",time:"اختر الكلمة الصحيحة",clock:"كم الساعة على مدار الساعة؟",months:"اختر الشهر",weather:"الطقس والأيام والوقت",family:"من هذا في العائلة؟",jobs:"اختر المهنة",body:"انظر إلى الأيقونة واختر الكلمة",doctor:"موعد الطبيب والصحة",home:"انظر إلى الأيقونة واختر الكلمة",shop:"السوبرماركت والمنتجات والعبارات",clothes:"انظر إلى الأيقونة واختر الكلمة",colors:"انظر إلى اللون واختر الكلمة",animals:"انظر إلى الأيقونة واختر الكلمة",city:"انظر إلى الأيقونة واختر الكلمة",transport:"المواصلات والاتجاهات",gemeente:"انظر إلى الأيقونة واختر الكلمة",cvo:"انظر إلى الأيقونة واختر الكلمة",werk:"العمل والمكتب والبنك"},
  modes:{study:"دراسة",quiz:"اختبار",audio:"استماع",review:"مراجعة",toets:"Toets A1"},reviewSub:"اختر الترجمة",audioSub:"استمع واختر الترجمة",toetsTitle:"Toets A1",toetsChoose:"اختر اختباراً",toetsScore:"نتيجتك",toetsPassed:"نجحت!",toetsFailed:"تحتاج إلى مزيد من التدريب",toetsNext:"السؤال التالي",toetsFinish:"إنهاء الاختبار",toetsAgain:"أعد هذا الاختبار",toetsBack:"قائمة الاختبارات",toetsQ:"سؤال",toetsOf:"من"}
};

// Diphthongs lesson labels for every explanation language.
const DIPH_TAB_LABELS={uk:"Дифтонги",en:"Diphthongs",fr:"Diphtongues",ar:"الأصوات المزدوجة"};
for(const [lang,label] of Object.entries(DIPH_TAB_LABELS)){
 if(UI[lang]){UI[lang].tabs.diphthongs=label;UI[lang].subs.diphthongs=label;}
}
// Levels: unlock by points (need) or by passing the level test
const LEVELS=[{id:"a11",name:"A1.1",need:0},{id:"a12",name:"A1.2",need:1000},{id:"a21",name:"A2",need:0}];
const CATEGORIES=[
 {id:"comm",lvl:"a11", tabs:["phrases", "questions", "pronouns", "graag"]},
 {id:"grammar",lvl:"a11", tabs:["klanken", "diphthongs", "vervoegen", "verbs", "dehet", "adjectives"]},
 {id:"nums",lvl:"a11", tabs:["numbers", "time", "clock", "months", "weather"]},
 {id:"people",lvl:"a11", tabs:["family", "jobs", "body", "lichaammv", "klachten", "doctor", "kaartjes"]},
 {id:"home",lvl:"a11", tabs:["home", "shop", "clothes", "colors", "animals"]},
 {id:"city",lvl:"a11", tabs:["city", "transport", "gemeente", "cvo", "werk"]},
 {id:"dag",lvl:"a12", tabs:["routine","separable"]},
 {id:"plans",lvl:"a12", tabs:["modal","toekomst","afspraak"]},
 {id:"past",lvl:"a12", tabs:["perfectum","verleden"]},
 {id:"wonen",lvl:"a12", tabs:["huren"]},
 {id:"contact",lvl:"a12", tabs:["telefoon","mail"]},
 {id:"grammar2",lvl:"a12", tabs:["bezit","niet","objpron"]}
];
// A1.2 labels for all explanation languages
(()=>{const T={
 uk:{cats:{dag:"☀️ Мій день",plans:"📅 Плани",past:"⏪ Минулий час",wonen:"🏡 Житло",contact:"✉️ Телефон і лист",grammar2:"📘 Граматика 2"},
  tabs:{toekomst:"Майбутнє: gaan + інфінітив",vervoegen:"Дієслово в історії",routine:"Розпорядок дня",separable:"Дієслова, що розділяються",modal:"Модальні дієслова",afspraak:"Домовитися про зустріч",perfectum:"Perfectum (минулий час)",verleden:"Коли це було?",huren:"Оренда житла",telefoon:"Телефон",mail:"Лист, e-mail",bezit:"Присвійні займенники",niet:"Заперечення niet / geen",objpron:"Кого? Кому?"},
  subs:{toekomst:"Що ти будеш робити?",vervoegen:"Обери правильну форму дієслова",routine:"Що ти робиш протягом дня?",separable:"Обери правильне дієслово",modal:"Обери модальне дієслово",afspraak:"Обери правильну фразу",perfectum:"Що ти робив?",verleden:"Коли це було?",huren:"Обери слово про житло",telefoon:"Розмова телефоном",mail:"Обери фразу для листа",bezit:"Чий це?",niet:"Як сказати «ні»?",objpron:"Кого? Кому?"}},
 en:{cats:{dag:"☀️ My day",plans:"📅 Plans",past:"⏪ Past tense",wonen:"🏡 Housing",contact:"✉️ Phone & e-mail",grammar2:"📘 Grammar 2"},
  tabs:{toekomst:"Future: gaan + infinitive",vervoegen:"Verbs in a story",routine:"Daily routine",separable:"Separable verbs",modal:"Modal verbs",afspraak:"Appointments",perfectum:"Perfect tense",verleden:"When was it?",huren:"Renting a home",telefoon:"Phone",mail:"E-mail",bezit:"Possessives",niet:"Negation niet / geen",objpron:"Object pronouns"},
  subs:{toekomst:"What are you going to do?",vervoegen:"Choose the right form of the verb",routine:"What do you do during the day?",separable:"Choose the right verb",modal:"Choose the modal verb",afspraak:"Choose the right phrase",perfectum:"What did you do?",verleden:"When was it?",huren:"Choose the housing word",telefoon:"On the phone",mail:"Choose a phrase for the e-mail",bezit:"Whose is it?",niet:"How do you say “no”?",objpron:"Whom?"}},
 fr:{cats:{dag:"☀️ Ma journée",plans:"📅 Projets",past:"⏪ Passé",wonen:"🏡 Logement",contact:"✉️ Téléphone & e-mail",grammar2:"📘 Grammaire 2"},
  tabs:{toekomst:"Futur : gaan + infinitif",vervoegen:"Verbes en histoire",routine:"Routine",separable:"Verbes séparables",modal:"Verbes modaux",afspraak:"Rendez-vous",perfectum:"Passé composé",verleden:"C'était quand ?",huren:"Louer un logement",telefoon:"Téléphone",mail:"E-mail",bezit:"Possessifs",niet:"Négation niet / geen",objpron:"Pronoms objets"},
  subs:{toekomst:"Qu'est-ce que tu vas faire ?",vervoegen:"Choisis la bonne forme du verbe",routine:"Que fais-tu pendant la journée ?",separable:"Choisis le bon verbe",modal:"Choisis le verbe modal",afspraak:"Choisis la bonne phrase",perfectum:"Qu'as-tu fait ?",verleden:"C'était quand ?",huren:"Choisis le mot sur le logement",telefoon:"Au téléphone",mail:"Choisis une phrase pour l'e-mail",bezit:"À qui est-ce ?",niet:"Comment dire « non » ?",objpron:"Qui ? À qui ?"}},
 ar:{cats:{dag:"☀️ يومي",plans:"📅 الخطط",past:"⏪ الماضي",wonen:"🏡 السكن",contact:"✉️ الهاتف والبريد",grammar2:"📘 القواعد 2"},
  tabs:{toekomst:"المستقبل: gaan + المصدر",vervoegen:"الأفعال في قصة",routine:"الروتين اليومي",separable:"أفعال منفصلة",modal:"الأفعال المساعدة",afspraak:"المواعيد",perfectum:"الماضي التام",verleden:"متى كان ذلك؟",huren:"استئجار السكن",telefoon:"الهاتف",mail:"البريد الإلكتروني",bezit:"ضمائر الملكية",niet:"النفي niet / geen",objpron:"ضمائر المفعول"},
  subs:{toekomst:"ماذا ستفعل؟",vervoegen:"اختر الصيغة الصحيحة للفعل",routine:"ماذا تفعل خلال اليوم؟",separable:"اختر الفعل الصحيح",modal:"اختر الفعل المساعد",afspraak:"اختر العبارة الصحيحة",perfectum:"ماذا فعلت؟",verleden:"متى كان ذلك؟",huren:"اختر كلمة عن السكن",telefoon:"على الهاتف",mail:"اختر عبارة للرسالة",bezit:"لمن هذا؟",niet:"كيف تقول «لا»؟",objpron:"مَن؟ لِمَن؟"}}};
 for(const l in T){for(const k of ["cats","tabs","subs"])Object.assign(UI[l][k],T[l][k])}})();

const ERASER='<svg viewBox="4 4 56 56" width="50" height="50" role="img" aria-label="eraser"><g transform="rotate(-35 32 32)"><rect x="6" y="20" width="52" height="24" rx="5" fill="#F4A6B5"/><path d="M34 20h19a5 5 0 0 1 5 5v14a5 5 0 0 1-5 5H34z" fill="#5B7BD9"/><rect x="6" y="20" width="52" height="24" rx="5" fill="none" stroke="#20243A" stroke-opacity=".35" stroke-width="2"/><path d="M34 20v24" stroke="#20243A" stroke-opacity=".35" stroke-width="2"/></g></svg>';
const KIT='<svg viewBox="0 0 64 64" width="50" height="50" role="img" aria-label="first aid kit"><path d="M23 18v-4a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v4" fill="none" stroke="#20243A" stroke-opacity=".55" stroke-width="3"/><rect x="6" y="18" width="52" height="36" rx="6" fill="#E5484D"/><rect x="6" y="18" width="52" height="36" rx="6" fill="none" stroke="#20243A" stroke-opacity=".3" stroke-width="2"/><rect x="28" y="26" width="8" height="20" rx="1.5" fill="#fff"/><rect x="22" y="32" width="20" height="8" rx="1.5" fill="#fff"/></svg>';
const REG='<svg viewBox="0 0 64 64" width="50" height="50" role="img" aria-label="cash register"><rect x="29" y="19" width="6" height="8" fill="#3A4660"/><rect x="16" y="6" width="32" height="15" rx="3" fill="#2B3447"/><rect x="20" y="10" width="18" height="4" rx="1" fill="#7BE0A4"/><path d="M13 27h38l5 13H8z" fill="#5B6B8C"/><g fill="#E8ECF5"><rect x="16" y="30" width="6" height="3" rx="1"/><rect x="25" y="30" width="6" height="3" rx="1"/><rect x="34" y="30" width="6" height="3" rx="1"/><rect x="43" y="30" width="5" height="3" rx="1"/><rect x="14" y="35" width="6" height="3" rx="1"/><rect x="23" y="35" width="6" height="3" rx="1"/><rect x="32" y="35" width="6" height="3" rx="1"/><rect x="41" y="35" width="7" height="3" rx="1"/></g><rect x="8" y="40" width="48" height="16" rx="3" fill="#3A4660"/><rect x="14" y="45" width="36" height="6" rx="2" fill="#9AA7C2"/><rect x="28" y="46.5" width="8" height="3" rx="1.5" fill="#3A4660"/></svg>';

// Les 10 gap cards ("kaartjes"): hand-drawn line illustrations, white card background so they read in dark mode too
const KT_S="#F6C9A8",KT_R="#E5484D";
const KS=(l,b)=>`<svg viewBox="0 0 64 64" width="64" height="64" role="img" class="kt-img" aria-label="${l}"><rect x="1" y="1" width="62" height="62" rx="9" fill="#fff" stroke="#20243A" stroke-opacity=".15"/><g fill="none" stroke="#20243A" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${b}</g></svg>`;
const OUCH=(x,y)=>`<path d="M${x} ${y-4.5}l1.4 3 3.3.3-2.5 2.1.8 3.2-3-1.7-3 1.7.8-3.2-2.5-2.1 3.3-.3z" fill="${KT_R}" stroke="${KT_R}" stroke-width="1"/><path d="M${x-7} ${y-5}q2-1.5 0-3.5M${x+7} ${y-5}q-2-1.5 0-3.5M${x-7} ${y+5}q2 1.5 0 3.5M${x+7} ${y+5}q-2 1.5 0 3.5" stroke="${KT_R}" stroke-width="1.3"/>`;
const KTX=(x,y,t,s=9,c="#20243A")=>`<text x="${x}" y="${y}" font-family="Nunito,sans-serif" font-size="${s}" font-weight="800" fill="${c}" stroke="none" text-anchor="middle">${t}</text>`;
const FACE=(cy=30,m="sad",eyes="o")=>`<path d="M17 ${cy-3}a15 15 0 0 1 30 0" fill="#7A5235" stroke="none"/><circle cx="32" cy="${cy}" r="14" fill="${KT_S}"/><path d="M22 ${cy-7}q5-6 20 0" fill="#7A5235" stroke="none"/>`+
 (eyes==="o"?`<circle cx="27" cy="${cy-1}" r="1.4" fill="#20243A" stroke="none"/><circle cx="37" cy="${cy-1}" r="1.4" fill="#20243A" stroke="none"/>`:`<path d="M24.5 ${cy-1}q2.5 1.8 5 0M34.5 ${cy-1}q2.5 1.8 5 0"/>`)+
 (m==="sad"?`<path d="M28 ${cy+7}q4-3 8 0"/>`:m==="o"?`<ellipse cx="32" cy="${cy+7}" rx="2" ry="2.4"/>`:`<path d="M28 ${cy+6}q4 3 8 0"/>`);
const PERSON=`<circle cx="32" cy="12" r="6" fill="${KT_S}"/><path d="M26 9a6 6 0 0 1 12 0" fill="#7A5235" stroke="none"/><path d="M24 21h16l2 19H22z" fill="#8FB8E8"/><path d="M24 22l-6 15M40 22l6 15" stroke-width="3.2" stroke="${KT_S}"/><path d="M27.5 40v19M36.5 40v19" stroke-width="4.2" stroke="#4A5068"/>`;
const LUNGS=c=>`<path d="M29 21c-9-1-15 9-15 23 0 6 4 8 8 6l7-5z" fill="${c}"/><path d="M35 21c9-1 15 9 15 23 0 6-4 8-8 6l-7-5z" fill="${c}"/><path d="M32 7v17M32 24l-6 7M32 24l6 7"/>`;
const PAPER=(x,y,inner)=>`<path d="M${x} ${y}h18l5 5v25h-23z" fill="#fff"/><path d="M${x+18} ${y}v5h5"/>${inner}`;
const PILLS=(x,y)=>`<rect x="${x}" y="${y+4}" width="12" height="17" rx="2" fill="#F2C14E"/><rect x="${x-1}" y="${y}" width="14" height="5" rx="1.5" fill="#fff"/><path d="M${x+3} ${y+12}h6"/>`;
const ARROW=(x1,y,x2)=>`<path d="M${x1} ${y}H${x2}M${x2-4} ${y-3.5}l4 3.5-4 3.5" stroke="${KT_R}" stroke-width="2.2"/>`;
const CROSS=(x,y)=>`<rect x="${x}" y="${y}" width="16" height="16" rx="3" fill="#2FA866" stroke="none"/><path d="M${x+8} ${y+3.5}v9M${x+3.5} ${y+8}h9" stroke="#fff" stroke-width="2.6"/>`;
const CLOCK=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><path d="M${x} ${y-r*.6}V${y}l${r*.45} ${r*.3}"/>`;
const THERMO=`<rect x="27" y="8" width="10" height="38" rx="5" fill="#fff"/><circle cx="32" cy="50" r="8" fill="${KT_R}"/><path d="M32 46V18" stroke="${KT_R}" stroke-width="4"/><path d="M37 16h3M37 23h3M37 30h3M37 37h3"/>`;
const KT_IMG={
 longen:KS("lungs",LUNGS("#F4A3A3")),
 ogen:KS("eyes",`<path d="M9 22q6-4 14-1M41 21q8-3 14 1" stroke-width="2.4" stroke="#7A5235"/><path d="M8 33q9-10 18 0q-9 10-18 0z" fill="#fff"/><path d="M38 33q9-10 18 0q-9 10-18 0z" fill="#fff"/><circle cx="17" cy="33" r="4" fill="#4A7BD0"/><circle cx="47" cy="33" r="4" fill="#4A7BD0"/><circle cx="17" cy="33" r="1.6" fill="#20243A" stroke="none"/><circle cx="47" cy="33" r="1.6" fill="#20243A" stroke="none"/>`),
 sigaret:KS("cigarette and lungs",`<g transform="translate(14 2) scale(.56)">${LUNGS("#B9BCC6")}</g><rect x="8" y="44" width="34" height="7" rx="1.5" fill="#fff"/><rect x="42" y="44" width="11" height="7" rx="1.5" fill="#E8A25A"/><path d="M8 44v7" stroke="${KT_R}" stroke-width="2.4"/><path d="M6 41q-3-4 0-7t0-7" stroke="#9AA0AE"/><path d="M48 12l8 8M56 12l-8 8" stroke="${KT_R}" stroke-width="2.6"/>`),
 maaltijd:KS("meal, then medicine",`<circle cx="17" cy="36" r="11" fill="#fff"/><circle cx="17" cy="36" r="6.5" fill="#F7E3C4"/><path d="M4 26v8M2 26v5q0 3 2 3t2-3v-5M4 34v13" stroke-width="1.4"/>${ARROW(30,36,40)}${PILLS(45,26)}${KTX(32,16,"1","9",KT_R)}${KTX(51,16,"2","9",KT_R)}`),
 spray:KS("nasal spray four times a day",`<rect x="14" y="30" width="16" height="26" rx="3" fill="#8FB8E8"/><rect x="17" y="24" width="10" height="6" fill="#fff"/><path d="M19.5 24l1-12h3l1 12z" fill="#fff"/><path d="M18 40h8"/><path d="M27 12q4-2 6 2M27 9q6-3 9 3" stroke="#4A7BD0" stroke-width="1.3"/>${KTX(46,38,"4×","15",KT_R)}${KTX(46,50,"/dag","8")}`),
 apotheker:KS("prescription to the pharmacist",PAPER(5,14,`${KTX(16,30,"Rx","10",KT_R)}<path d="M9 36h13M9 41h10"/>`)+ARROW(30,30,38)+`<circle cx="50" cy="20" r="6" fill="${KT_S}"/><path d="M41 44q0-14 9-14t9 14z" fill="#fff"/>`+CROSS(42,44)),
 briefje:KS("sick note to the boss",PAPER(4,14,`${KTX(15,27,"+","13",KT_R)}<path d="M8 33h13M8 38h10M8 43h12"/>`)+ARROW(29,30,37)+`<circle cx="50" cy="20" r="6" fill="${KT_S}"/><path d="M40 50q0-18 10-18t10 18z" fill="#4A5068"/><path d="M50 32l-2 4 2 10 2-10z" fill="${KT_R}" stroke="${KT_R}" stroke-width="1"/>`),
 voorschrift:KS("prescription",PAPER(10,8,`${KTX(21,24,"Rx","11",KT_R)}<path d="M14 31h14M14 36h11M14 41h13"/><path d="M15 48q3-4 5 0t5-1" stroke="#4A7BD0"/>`)+CROSS(40,40)),
 beterschap:KS("flowers: get well soon",`<path d="M32 58V30M32 44l-9-12M32 44l9-12M32 50l-5-4" stroke="#2FA866" stroke-width="2"/><circle cx="32" cy="22" r="6" fill="#F4A6B5"/><circle cx="21" cy="28" r="5.5" fill="#F2C14E"/><circle cx="43" cy="28" r="5.5" fill="#B39DDB"/><circle cx="32" cy="22" r="2" fill="#F2C14E" stroke="none"/><path d="M48 10a3 3 0 0 1 5 0a3 3 0 0 1 5 0q0 4-5 8q-5-4-5-8z" fill="${KT_R}" stroke="${KT_R}" stroke-width="1"/>`),
 geentijd:KS("no time",CLOCK(28,34,18)+`<path d="M44 12l10 10M54 12l-10 10" stroke="${KT_R}" stroke-width="2.6"/>`),
 ziek:KS("thermometer: ill",THERMO+`${KTX(52,34,"39°","10",KT_R)}`),
 bed:KS("ill in bed",`<path d="M6 30v24M58 42v12M6 46h52"/><rect x="6" y="38" width="52" height="8" fill="#fff"/><circle cx="16" cy="32" r="6" fill="${KT_S}"/><path d="M22 38q10-8 34 0z" fill="#8FB8E8"/><path d="M12 32q2 1.5 4 0M18 32q1 1 2 0"/><rect x="36" y="14" width="5" height="16" rx="2.5" fill="#fff"/><circle cx="38.5" cy="31" r="3.5" fill="${KT_R}" stroke="none"/>`),
 keelontsteking:KS("throat infection",FACE(22,"o")+`<path d="M26 35v20M38 35v20" fill="${KT_S}"/><rect x="26" y="35" width="12" height="20" fill="${KT_S}" stroke="none"/><ellipse cx="32" cy="45" rx="4" ry="5" fill="${KT_R}" stroke="none"/><circle cx="51" cy="44" r="5" fill="#7BC67E"/><path d="M51 36v3M51 49v3M43 44h3M56 44h3M45.5 38.5l2 2M54.5 47.5l2 2M56.5 38.5l-2 2M45.5 49.5l2-2" stroke="#3E8E41"/>`),
 verkouden:KS("cold: coughing and sneezing",FACE(30,"o","x")+`<path d="M39 34l12-4 2 9-12 3z" fill="#fff"/><path d="M14 40l-4 2M14 44l-5 4M17 47l-3 5" stroke="#4A7BD0" stroke-width="1.6"/><circle cx="56" cy="22" r="1.6" fill="#4A7BD0" stroke="none"/><circle cx="58" cy="28" r="1.3" fill="#4A7BD0" stroke="none"/>`),
 rug:KS("back pain",`<circle cx="46" cy="16" r="6" fill="${KT_S}"/><path d="M41 21q-14 2-18 16l6 3q4-10 14-13z" fill="#8FB8E8"/><path d="M25 39l-3 18M30 40l1 17" stroke-width="4.2" stroke="#4A5068"/><path d="M40 25l6 14" stroke-width="3.2" stroke="${KT_S}"/><path d="M28 30q-3 0-4 3" stroke-width="3" stroke="${KT_S}"/>${OUCH(26,20)}`),
 hand:KS("hand pain",`<path d="M22 56V36l-6-9q-2-4 2-5t6 4l3 4V14q0-3 3-3t3 3v14-17q0-3 3-3t3 3v17-14q0-3 3-3t3 3v16-11q0-3 3-3t3 3v20q0 12-9 19z" fill="${KT_S}"/>${OUCH(15,19)}`),
 knie:KS("knee pain",`<path d="M20 6h12l2 26-6 2z" fill="#4A5068"/><path d="M28 34l6-2 4 22h-8z" fill="${KT_S}"/><path d="M30 54h14q2 4-2 4H30z" fill="#fff"/><circle cx="31" cy="33" r="3.5" fill="${KT_S}"/>${OUCH(44,30)}`),
 neus:KS("nose pain",FACE(32,"sad")+`<path d="M32 30q-3 6 0 7q3-1 0-7" fill="#E9AF8C"/>${OUCH(48,16)}`),
 voet:KS("foot pain",`<path d="M18 8h12v30q2 6 14 8t12 8q0 4-6 4H18z" fill="${KT_S}"/><path d="M44 50v8M49 50v8"/>${OUCH(46,28)}`),
 been:KS("leg pain",`<path d="M22 4h14l-1 26h-12z" fill="#4A5068"/><path d="M23 30h12l-2 22h-8z" fill="${KT_S}"/><rect x="22" y="38" width="14" height="6" fill="#fff"/><path d="M25 52h8q10 2 10 6H25z" fill="#fff"/>${OUCH(46,40)}`),
 keelpijn:KS("sore throat",FACE(22,"sad")+`<rect x="26" y="35" width="12" height="20" fill="${KT_S}" stroke="none"/><path d="M26 35v20M38 35v20"/>${OUCH(32,45)}`),
 buikpijn:KS("stomach ache",PERSON+`<path d="M24 31q8 4 16 0" stroke-width="3.2" stroke="${KT_S}"/>${OUCH(50,28)}`),
 hoofdpijn:KS("headache",FACE(38,"sad")+OUCH(32,13)),
 oorpijn:KS("earache",`<ellipse cx="17" cy="31" rx="3.5" ry="5" fill="${KT_S}"/><ellipse cx="47" cy="31" rx="3.5" ry="5" fill="${KT_S}"/>`+FACE(31,"sad")+OUCH(51,15)),
 tandpijn:KS("toothache",FACE(30,"sad")+`<path d="M40 31q6 2 4 10" fill="#E9AF8C" stroke="none"/><path d="M45 45q0-4 4.5-4 1.5 0 2.5 1 1-1 2.5-1 4.5 0 4.5 4 0 4-1.5 7-1 5-2.5 5-1.5-4-3-4t-3 4q-1.5 0-2.5-5-1.5-3-1.5-7z" fill="#fff"/>${OUCH(50,15)}`),
 schouder:KS("shoulder pain",PERSON+OUCH(46,19)),
 moe:KS("tired",FACE(34,"o","x")+`${KTX(46,16,"Z","9","#4A7BD0")}${KTX(53,10,"Z","7","#4A7BD0")}${KTX(40,22,"z","7","#4A7BD0")}`),
 afspraak:KS("where shall we meet?",`<path d="M22 50q-14-16-14-26a14 14 0 0 1 28 0q0 10-14 26z" fill="${KT_R}" stroke="none"/><circle cx="22" cy="24" r="5" fill="#fff" stroke="none"/><rect x="37" y="34" width="22" height="16" rx="1.5" fill="#20243A" stroke="none"/><path d="M37 33l21-5 1 4-21 5z" fill="#fff"/><path d="M42 32l2-3M48 31l2-3M54 29l2-3" stroke-width="2.4"/>${KTX(48,22,"?","14","#4A7BD0")}`),
 spijt:KS("sorry",FACE(30,"sad")+`<path d="M24 22l5 2M40 22l-5 2"/><path d="M40 33q-1 3 0 4q1-1 0-4" fill="#4A7BD0" stroke="#4A7BD0"/>`) ,
 mond:KS("mouth",`<path d="M15 26a17 17 0 0 1 34 0" fill="#7A5235" stroke="none"/><circle cx="32" cy="30" r="17" fill="${KT_S}"/><path d="M19 22q6-8 26 0" fill="#7A5235" stroke="none"/><circle cx="26" cy="27" r="1.6" fill="#20243A" stroke="none"/><circle cx="38" cy="27" r="1.6" fill="#20243A" stroke="none"/><ellipse cx="32" cy="40" rx="8" ry="6" fill="#9B2C34"/><ellipse cx="32" cy="43" rx="4.6" ry="2.6" fill="#F4A3A3" stroke="none"/><ellipse cx="32" cy="40" rx="12.5" ry="9.5" stroke="${KT_R}" stroke-width="1.6" stroke-dasharray="3 2.5"/>`),
 vingers:KS("five fingers on a hand",`<path d="M22 56V36l-6-9q-2-4 2-5t6 4l3 4V14q0-3 3-3t3 3v14-17q0-3 3-3t3 3v17-14q0-3 3-3t3 3v16-11q0-3 3-3t3 3v20q0 12-9 19z" fill="${KT_S}"/>${KTX(36,48,"5","13",KT_R)}`),
 tenen:KS("five toes on a foot",`<path d="M25 27C20 37 21 51 27 58C33 63 44 61 45 52C46 43 47 34 45 27Z" fill="${KT_S}"/><circle cx="28" cy="20" r="6" fill="${KT_S}"/><circle cx="37" cy="16.5" r="4.2" fill="${KT_S}"/><circle cx="43" cy="19" r="3.6" fill="${KT_S}"/><circle cx="47" cy="23.5" r="3.2" fill="${KT_S}"/><circle cx="49.5" cy="28.5" r="2.8" fill="${KT_S}"/>${KTX(17,52,"5","14",KT_R)}`),
 volwassene:KS("child and adult",`<path d="M17 41v17M25 41v17" stroke="#4A5068" stroke-width="4.2"/><path d="M14 20h14l2 21H12z" fill="#8FB8E8"/><circle cx="21" cy="11" r="6" fill="${KT_S}"/><path d="M15 8a6 6 0 0 1 12 0" fill="#7A5235" stroke="none"/><path d="M42.5 52v7M49.5 52v7" stroke="#4A5068" stroke-width="3.2"/><path d="M40.5 40h11l1.5 12H39z" fill="#F2C14E"/><circle cx="46" cy="33" r="4.6" fill="${KT_S}"/><path d="M41.4 31a4.6 4.6 0 0 1 9.2 0" fill="#7A5235" stroke="none"/>${KTX(46,22,"1","11",KT_R)}${KTX(35,31,"2","11",KT_R)}`),
 geenzin:KS("no desire",FACE(36,"sad")+`<circle cx="49" cy="14" r="8" fill="#fff" stroke="${KT_R}" stroke-width="2.2"/><path d="M43.3 19.7l11.4-11.4" stroke="${KT_R}" stroke-width="2.2"/>`),
 ontbijt:KS("breakfast at eight fifteen",`<circle cx="13" cy="13" r="4.5" fill="#F2C14E"/><path d="M13 4v2M13 20v2M4 13h2M20 13h2M7 7l1.5 1.5M18.5 17.5L20 19M7 19l1.5-1.5M18.5 8.5L20 7" stroke="#C48A12" stroke-width="1.4"/><path d="M36 10h14v8q0 7-7 7t-7-7z" fill="#fff"/><path d="M50 12q6 0 0 8"/><path d="M40 4q-2 3 0 5M45 4q-2 3 0 5"/><ellipse cx="32" cy="52" rx="24" ry="7" fill="#fff"/><path d="M12 48q4-13 20-13t20 13q-7 5-20 5t-20-5z" fill="#E8A857"/><path d="M22 38l4 14M32 36v17M42 38l-4 14" stroke="#B9772A" stroke-width="1.4"/>`),
 uitnodiging:KS("invitation envelope",`<rect x="8" y="17" width="48" height="33" rx="4" fill="#fff"/><path d="M8 20l24 17 24-17"/><path d="M32 49q-8-6-8-10a4.3 4.3 0 0 1 8-1.5a4.3 4.3 0 0 1 8 1.5q0 4-8 10z" fill="${KT_R}" stroke="none"/><path d="M12 8l2 4M20 5v4M46 6l-2 4M54 10l-3 3" stroke="#F2C14E" stroke-width="2"/>`),
 siroop:KS("syrup three times a day",`<rect x="12" y="26" width="18" height="30" rx="3" fill="#B9772A"/><rect x="16" y="19" width="10" height="7" rx="1.5" fill="#fff"/><rect x="15" y="34" width="12" height="12" rx="1" fill="#fff"/><path d="M18 40h6"/>${KTX(47,38,"3×","15",KT_R)}${KTX(47,50,"/dag","8")}`),
 koorts38:KS("thermometer: 38 degrees",THERMO+`${KTX(52,34,"38°","10",KT_R)}`),
 wandelen:KS("walking in the morning",`<circle cx="13" cy="12" r="5" fill="#F2C14E" stroke="#C48A12"/><path d="M30 38l-7 18M36 38l7 18" stroke-width="4.2" stroke="#4A5068"/><path d="M29 22l-7 13M39 22l6 12" stroke-width="3.2" stroke="${KT_S}"/><path d="M28 20h12l1 19H27z" fill="#8FB8E8"/><circle cx="34" cy="12" r="6" fill="${KT_S}"/><path d="M28 9a6 6 0 0 1 12 0" fill="#7A5235" stroke="none"/><path d="M4 58h56"/>`),
 zwemmen:KS("swimming",`<rect x="2" y="36" width="60" height="24" fill="#CFE6FA" stroke="none"/><path d="M31 33q10-9 20-2" stroke="${KT_S}" stroke-width="3.6"/><circle cx="26" cy="31" r="6" fill="${KT_S}"/><path d="M20 28a6 6 0 0 1 12 0" fill="#7A5235" stroke="none"/><path d="M4 44q6-5 12 0t12 0 12 0 12 0 12 0M4 54q6-5 12 0t12 0 12 0 12 0 12 0" stroke="#4A7BD0"/>`),
 markt:KS("market stall",`<path d="M6 24h52l-4-14H10z" fill="${KT_R}"/><path d="M6 24q6.5 7 13 0q6.5 7 13 0q6.5 7 13 0q6.5 7 13 0" fill="#fff"/><rect x="9" y="38" width="46" height="6" fill="#B9772A"/><path d="M12 44v14M52 44v14"/><circle cx="20" cy="34" r="4.2" fill="${KT_R}"/><circle cx="31" cy="34" r="4.2" fill="#F2C14E"/><circle cx="42" cy="34" r="4.2" fill="#2FA866"/>`),
 zee:KS("sailing boat at sea",`<rect x="2" y="44" width="60" height="16" fill="#CFE6FA" stroke="none"/><path d="M30 6v34M30 9l17 28H30zM28 15L15 37h13z" fill="#fff"/><path d="M13 40h40l-6 8H19z" fill="#B9772A"/><path d="M4 54q6-5 12 0t12 0 12 0 12 0 12 0" stroke="#4A7BD0"/>`),
 concert:KS("concert",`<path d="M24 44V14l22-5v31" /><circle cx="19" cy="45" r="6" fill="#20243A"/><circle cx="41" cy="40" r="6" fill="#20243A"/><path d="M24 22l22-5" stroke-width="4"/><path d="M8 12l3 3M54 24l4-2M10 30l-4 1M52 52l3 3" stroke="#F2C14E" stroke-width="2.2"/>`),
 thuis:KS("at my home",`<path d="M5 32L32 8l27 24z" fill="${KT_R}"/><rect x="12" y="32" width="40" height="25" fill="#fff"/><rect x="27" y="40" width="10" height="17" fill="#B9772A"/><rect x="16" y="37" width="8" height="8" fill="#8FB8E8"/><rect x="41" y="37" width="8" height="8" fill="#8FB8E8"/>`),
 werken:KS("working at a laptop",`<rect x="12" y="12" width="40" height="28" rx="3" fill="#fff"/><rect x="16" y="16" width="32" height="20" fill="#8FB8E8"/><path d="M6 44h52l-4 9H10z" fill="#C9CFDC"/><path d="M20 22h14M20 27h20M20 32h10" stroke="#fff" stroke-width="1.6"/>`),
 cinema:KS("cinema",`<rect x="8" y="22" width="48" height="31" rx="3" fill="#fff"/><rect x="8" y="12" width="48" height="10" rx="2" fill="#20243A"/><path d="M17 12l-4 10M29 12l-4 10M41 12l-4 10M53 12l-4 10" stroke="#fff" stroke-width="3"/><path d="M32 29l2.6 5.4 5.9.7-4.3 4 1.2 5.8-5.4-3-5.4 3 1.2-5.8-4.3-4 5.9-.7z" fill="${KT_R}" stroke="none"/>`),
 kar:KS("shopping cart",`<circle cx="26" cy="27" r="5.5" fill="${KT_R}"/><rect x="33" y="21" width="9" height="12" rx="2" fill="#F2C14E"/><path d="M45 14l5 17" stroke="#2FA866" stroke-width="3.4"/><path d="M5 9h8l6 30h27l6-22H15" /><path d="M18 34h31" /><circle cx="23" cy="49" r="4" fill="#fff"/><circle cx="43" cy="49" r="4" fill="#fff"/>`)
};
/* Body-map pictures: the part that hurts is marked with a red glow, so the picture itself says where the pain is. */
const HLT=(x,y,rx,ry=rx)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${KT_R}" fill-opacity=".28" stroke="${KT_R}" stroke-width="1.8"/><ellipse cx="${x}" cy="${y}" rx="${rx*.38}" ry="${ry*.38}" fill="${KT_R}" fill-opacity=".85" stroke="none"/>`;
const FIGL=`<path d="M27.5 44v11M36.5 44v11" stroke-width="4.4" stroke="${KT_S}"/><path d="M22 38h20l-1.2 9h-7.3l-1.5-3.5-1.5 3.5h-7.3z" fill="#4A5068"/><ellipse cx="26.5" cy="56.5" rx="4.6" ry="2.2" fill="#fff"/><ellipse cx="37.5" cy="56.5" rx="4.6" ry="2.2" fill="#fff"/>`;
const FIGH=`<circle cx="32" cy="10" r="6.2" fill="${KT_S}"/><path d="M25.8 9.5a6.2 6.2 0 0 1 12.4 0q-6.2-3.8-12.4 0z" fill="#7A5235" stroke="none"/><circle cx="29.8" cy="11" r=".9" fill="#20243A" stroke="none"/><circle cx="34.2" cy="11" r=".9" fill="#20243A" stroke="none"/><path d="M30 14q2-1.4 4 0"/>`;
const FIGT=`<path d="M24 19.5h16l2.5 19.5h-21z" fill="#8FB8E8"/>`;
const FIGA=`<path d="M24 22l-5.5 17M40 22l5.5 17" stroke-width="3.4" stroke="${KT_S}"/>`;
const FIG=(arms=FIGA)=>FIGL+FIGT+arms+FIGH;
const SHIRT=`<path d="M8 64q2-15 24-15t24 15z" fill="#8FB8E8"/>`;
const NECK=(y)=>`<rect x="27" y="${y}" width="10" height="16" fill="${KT_S}" stroke="none"/><path d="M27 ${y}v16M37 ${y}v16"/>`;
const LEGS=`<path d="M14 3h36v10H14z" fill="#4A5068"/><path d="M24 13v38M40 13v38" stroke="${KT_S}" stroke-width="12"/><path d="M18 13v38M30 13v38M34 13v38M46 13v38" stroke="none"/><path d="M17.5 51q-1.5 8 4 8h9q2-3-2-8zM46.5 51q1.5 8-4 8h-9q-2-3 2-8z" fill="#fff"/>`;
const BACKFIG=`<path d="M27.5 44v10M36.5 44v10" stroke-width="4.4" stroke="${KT_S}"/><path d="M22 38h20l-1.2 9H23.2z" fill="#4A5068"/><ellipse cx="26.5" cy="56.5" rx="4.6" ry="2.2" fill="#fff"/><ellipse cx="37.5" cy="56.5" rx="4.6" ry="2.2" fill="#fff"/><path d="M24 19.5h16l2.5 19.5h-21z" fill="#8FB8E8"/><path d="M32 20v18" stroke-dasharray="2 2" stroke-width="1.4" stroke="#4A7BD0"/><path d="M24 22l-5 12 7 4M40 22l5 12-7 4" stroke-width="3.4" stroke="${KT_S}"/><circle cx="32" cy="10" r="6.2" fill="#7A5235"/>`;
Object.assign(KT_IMG,{
 buikpijn:KS("stomach ache",FIG(`<path d="M24.5 22l-4 11 9.5 4M39.5 22l4 11-9.5 4" stroke-width="3.4" stroke="${KT_S}"/>`)+HLT(32,31,8,6.5)+OUCH(54,24)),
 schouder:KS("shoulder pain",FIG()+HLT(41.5,22,6.2)+OUCH(54,14)),
 knie:KS("knee pain",LEGS+HLT(24,33,8)+OUCH(54,30)),
 been:KS("leg pain",LEGS+HLT(24,33,8,16)+OUCH(54,30)),
 voet:KS("foot pain",LEGS+HLT(26,55,9,6)+OUCH(54,40)),
 rug:KS("back pain",BACKFIG+HLT(32,33,6.5,5.5)+OUCH(53,30)),
 hoofdpijn:KS("headache",SHIRT+NECK(37)+FACE(27,"sad","x")+HLT(32,15,13,7)+OUCH(8,14)+OUCH(56,14)),
 oorpijn:KS("earache",SHIRT+NECK(40)+`<ellipse cx="17.5" cy="29" rx="3.6" ry="5.2" fill="${KT_S}"/><ellipse cx="46.5" cy="29" rx="3.6" ry="5.2" fill="${KT_S}"/>`+FACE(29,"sad")+HLT(47.5,29,6.5,8)+OUCH(57,13)),
 keelpijn:KS("sore throat",NECK(33)+SHIRT+FACE(20,"sad")+HLT(32,43.5,7.5,6)+OUCH(53,38)),
 tandpijn:KS("toothache",`<path d="M10 22q22-14 44 0v7q-22-10-44 0z" fill="#F4A3A3"/><path d="M16 27q16-5 32 0q3 14-3 26-1.5 6-4.5 6-2-6-3.5-13-1-3-5-3t-5 3q-1.5 7-3.5 13-3 0-4.5-6-6-12-3-26z" fill="#fff"/><circle cx="24" cy="36" r="4.4" fill="${KT_R}" stroke="none"/><circle cx="24" cy="36" r="8" fill="none" stroke="${KT_R}" stroke-width="1.6" stroke-dasharray="2.5 2"/>`+OUCH(54,12)+OUCH(8,12)),
 neus:KS("nose pain",SHIRT+NECK(40)+FACE(27,"sad")+`<path d="M32 26q-3.2 4.6-1.4 6q2.8 1 5.6-.4q-1.8-.9-1.8-2.2z" fill="#E9AF8C"/>`+HLT(32.5,30.2,4.3,4)+OUCH(54,16)),
 hand:KS("hand pain",`<path d="M22 56V36l-6-9q-2-4 2-5t6 4l3 4V14q0-3 3-3t3 3v14-17q0-3 3-3t3 3v17-14q0-3 3-3t3 3v16-11q0-3 3-3t3 3v20q0 12-9 19z" fill="${KT_S}"/>`+HLT(35,41,8,7)+OUCH(14,16))
});
// [id, gap sentence, answer, en, fr, uk, ar, picture, distractor group, sentence uk]
const KT=rows=>({items:rows.map(([id,gap,nl,en,fr,uk,ar,img,grp,ex_uk])=>({id,gap,nl,en,fr,uk,ar,icon:KT_IMG[img],grp,ex_nl:gap.replace("___",nl).replace(/(^|— )([a-z])/g,(m,a,b)=>a+b.toUpperCase()),ex_uk}))});

const KEYS=["id","nl","en","fr","uk","ar","icon","ex_nl","ex_uk","art_nl","art_fr"];
const R=rows=>({items:(rows||[]).filter(r=>Array.isArray(r)).map(r=>{const o={};KEYS.forEach((k,i)=>{if(r[i]!==undefined)o[k]=r[i]});return o})});

const DATA={
 family:R([
  ["fam_moeder","de moeder","mother","la mère","мама","الأم","👩","Mijn moeder kookt graag.","Моя мама любить готувати."],
  ["fam_vader","de vader","father","le père","тато","الأب","👨","Mijn vader werkt in Antwerpen.","Мій тато працює в Антверпені."],
  ["fam_ouders","de ouders","parents","les parents","батьки","الوالدان","👨‍👩‍👧","Mijn ouders wonen in Oekraïne.","Мої батьки живуть в Україні."],
  ["fam_zoon","de zoon","son","le fils","син","الابن","👦","Mijn zoon is acht jaar.","Моєму синові вісім років."],
  ["fam_dochter","de dochter","daughter","la fille","донька","الابنة","👧","Mijn dochter gaat naar school.","Моя донька ходить до школи."],
  ["fam_broer","de broer","brother","le frère","брат","الأخ","🧑","Mijn broer woont in Gent.","Мій брат живе в Генті."],
  ["fam_zus","de zus","sister","la sœur","сестра","الأخت","👩‍🦰","Mijn zus werkt in het ziekenhuis.","Моя сестра працює в лікарні."],
  ["fam_oma","de oma","grandmother","la grand-mère","бабуся","الجدة","👵","Mijn oma woont in Oekraïne.","Моя бабуся живе в Україні."],
  ["fam_opa","de opa","grandfather","le grand-père","дідусь","الجد","👴","Mijn opa is tachtig jaar.","Моєму дідусеві вісімдесят років."],
  ["fam_kind","het kind","child","l'enfant","дитина","الطفل","🧒","Het kind speelt buiten.","Дитина грає надворі."],
  ["fam_kinderen","de kinderen","children","les enfants","діти","الأطفال","👧","Mijn kinderen gaan naar school.","Мої діти ходять до школи."],
  ["fam_man","mijn man","my husband","mon mari","мій чоловік","زوجي","🤵","Mijn man werkt in Brussel.","Мій чоловік працює в Брюсселі."],
  ["fam_vrouw","mijn vrouw","my wife","ma femme","моя дружина","زوجتي","👩","Mijn vrouw leert Nederlands.","Моя дружина вчить нідерландську."],
  ["fam_tante","de tante","aunt","la tante","тітка","العمة / الخالة","👩","Mijn tante woont in Lviv.","Моя тітка живе у Львові."],
  ["fam_oom","de oom","uncle","l'oncle","дядько","العم / الخال","👨","Mijn oom heeft een auto.","У мого дядька є автомобіль."],
  ["fam_gezin","het gezin","family","la famille","сім’я","الأسرة","👪","Ons gezin woont in België.","Наша сім’я живе в Бельгії."]
 ]),
 graag:R([
  ["gr_koken", "koken", "to cook", "cuisiner", "готувати", "الطهي", "🍳", "Ik kook graag.", "Я люблю готувати."],
  ["gr_boodschappen", "boodschappen doen", "to do the shopping", "faire les courses", "ходити по продукти", "شراء البقالة", "🛒", "Ik doe graag boodschappen.", "Я люблю ходити по продукти."],
  ["gr_afwassen", "afwassen", "to wash the dishes", "faire la vaisselle", "мити посуд", "غسل الصحون", "🍽️", "Ik was niet graag af.", "Я не люблю мити посуд."],
  ["gr_stofzuigen", "stofzuigen", "to vacuum", "passer l'aspirateur", "пилососити", "التنظيف بالمكنسة الكهربائية", "🧹", "Ik stofzuig niet graag.", "Я не люблю пилососити."],
  ["gr_was", "de was doen", "to do the laundry", "faire la lessive", "прати білизну", "غسل الملابس", "🧺", "Ik doe niet graag de was.", "Я не люблю прати."],
  ["gr_strijken", "strijken", "to iron", "repasser", "прасувати", "كي الملابس", "👔", "Ik strijk niet graag.", "Я не люблю прасувати."],
  ["gr_poetsen", "poetsen", "to clean", "nettoyer", "прибирати", "التنظيف", "🧽", "Ik poets niet graag.", "Я не люблю прибирати."],
  ["gr_tuin", "in de tuin werken", "to work in the garden", "jardiner", "працювати в саду", "العمل في الحديقة", "🌱", "Ik werk niet graag in de tuin.", "Я не люблю працювати в саду."],
  ["gr_zwemmen", "zwemmen", "to swim", "nager", "плавати", "السباحة", "🏊", "Ik zwem graag.", "Я люблю плавати."],
  ["gr_fietsen", "fietsen", "to cycle", "faire du vélo", "їздити на велосипеді", "ركوب الدراجة", "🚴", "Ik fiets graag.", "Я люблю їздити на велосипеді."],
  ["gr_lopen", "lopen", "to run", "courir", "бігати", "الجري", "🏃", "Ik loop graag.", "Я люблю бігати."],
  ["gr_voetballen", "voetballen", "to play football", "jouer au football", "грати у футбол", "لعب كرة القدم", "⚽", "Ik voetbal graag.", "Я люблю грати у футбол."],
  ["gr_fitness", "naar de fitness gaan", "to go to the gym", "aller à la salle de sport", "ходити у фітнес", "الذهاب إلى النادي الرياضي", "🏋️", "Ik ga graag naar de fitness.", "Я люблю ходити у фітнес."],
  ["gr_dansen", "dansen", "to dance", "danser", "танцювати", "الرقص", "💃", "Ik dans graag.", "Я люблю танцювати."],
  ["gr_lezen", "lezen", "to read", "lire", "читати", "القراءة", "📖", "Ik lees graag.", "Я люблю читати."],
  ["gr_wandelen", "wandelen", "to go for a walk", "se promener", "гуляти пішки", "المشي للتنزه", "🚶", "Ik wandel graag.", "Я люблю гуляти пішки."],
  ["gr_serie", "een serie kijken", "to watch a series", "regarder une série", "дивитися серіал", "مشاهدة مسلسل", "📺", "Ik kijk graag een serie.", "Я люблю дивитися серіали."],
  ["gr_winkelen", "winkelen", "to go shopping", "faire du shopping", "ходити по магазинах", "التسوق", "🛍️", "Ik winkel graag.", "Я люблю ходити по магазинах."],
  ["gr_fotos", "foto's nemen", "to take photos", "prendre des photos", "робити фото", "التقاط الصور", "📸", "Ik neem graag foto's.", "Я люблю робити фото."],
  ["gr_muziek", "naar muziek luisteren", "to listen to music", "écouter de la musique", "слухати музику", "الاستماع إلى الموسيقى", "🎧", "Ik luister graag naar muziek.", "Я люблю слухати музику."],
  ["gr_cinema", "naar de cinema gaan", "to go to the cinema", "aller au cinéma", "ходити в кіно", "الذهاب إلى السينما", "🎬", "Ik ga graag naar de cinema.", "Я люблю ходити в кіно."],
  ["gr_cafe", "op café gaan", "to go to a café", "aller au café", "ходити в кафе", "الذهاب إلى المقهى", "🍻", "Ik ga niet graag op café.", "Я не люблю ходити в кафе."],
  ["gr_restaurant", "op restaurant gaan", "to go to a restaurant", "aller au restaurant", "ходити в ресторан", "الذهاب إلى مطعم", "🍴", "Ik ga graag op restaurant.", "Я люблю ходити в ресторан."],
  ["gr_graag", "graag", "gladly, like to", "volontiers (aimer)", "охоче (люблю)", "بكل سرور", "👍", "Ik lees graag.", "Я люблю читати."],
  ["gr_nietgraag", "niet graag", "not like to", "ne pas aimer", "не люблю", "لا أحب", "👎", "Ik strijk niet graag.", "Я не люблю прасувати."],
  ["gr_elkedag", "elke dag", "every day", "tous les jours", "щодня", "كل يوم", "📅", "Ik kook elke dag.", "Я готую щодня."],
  ["gr_weekend", "in het weekend", "at the weekend", "le week-end", "у вихідні", "في عطلة نهاية الأسبوع", "🗓️", "Ik voetbal in het weekend.", "У вихідні я граю у футбол."],
  ["gr_watdoe", "Wat doe jij graag?", "What do you like to do?", "Qu'est-ce que tu aimes faire ?", "Що ти любиш робити?", "ماذا تحب أن تفعل؟", "❓", "Ik lees graag.", "Я люблю читати."]
 ]),
 pronouns:R([
  ["pro_ik","ik","I","je","я","أنا","👤","Ik ben thuis.","Я вдома."],
  ["pro_jij","jij / je","you (singular)","tu","ти","أنتَ / أنتِ","👉","Jij bent aardig.","Ти добрий."],
  ["pro_u","u","you (formal)","vous (politesse)","Ви (ввічливо)","حضرتك (رسمي)","🤝","Hoe heet u?","Як Вас звати?"],
  ["pro_hij","hij","he","il","він","هو","👨","Hij werkt hard.","Він багато працює."],
  ["pro_zij","zij / ze","she","elle","вона","هي","👩","Zij leest een boek.","Вона читає книжку."],
  ["pro_wij","wij / we","we","nous","ми","نحن","👥","Wij zijn samen.","Ми разом."],
  ["pro_jullie","jullie","you (plural)","vous (pluriel)","ви (до кількох людей)","أنتم","🧑‍🤝‍🧑","Hebben jullie kinderen?","Чи є у вас діти?"]
 ]),
 verbs:R([
  ["v_zijn","zijn","to be","être","бути","يكون","✨","Ik ben cursist.","Я слухач курсів."],
  ["v_hebben","hebben","to have","avoir","мати","يملك / لديه","🤲","Ik heb een vraag.","У мене є запитання."],
  ["v_wonen","wonen","to live / reside","habiter","жити / мешкати","يسكن / يعيش","🏡","Ik woon in België.","Я живу в Бельгії."],
  ["v_spreken","spreken","to speak","parler","говорити / розмовляти","يتحدث / يتكلم","🗣️","Ik spreek Nederlands.","Я розмовляю нідерландською."],
  ["v_werken","werken","to work","travailler","працювати","يعمل","💼","Hij werkt vandaag.","Він сьогодні працює."],
  ["v_doen_1","ik doe","I do","je fais","я роблю","أنا أفعل","🛠️","Ik doe de deur open.","Я відчиняю двері."],
  ["v_doen_2","jij doet","you do","tu fais","ти робиш","أنت تفعل","👉","Wat doe jij vandaag?","Що ти робиш сьогодні?"],
  ["v_doen_3","hij doet","he does","il fait","він робить","هو يفعل","👨","Hij doet zijn best.","Він робить усе можливе."]
 ]),
 dehet:R([
  ["art_les","les","lesson","cours","урок","درس","📚","De les begint om 9 uur.","Урок починається о 9:00.","de","le"],
  ["art_boek","boek","book","livre","книга","كتاب","📖","Het boek is open.","Книга відкрита.","het","le"],
  ["art_paspoort","paspoort","passport","passeport","паспорт","جواز سفر","🛂","Het paspoort is geldig.","Паспорт дійсний.","het","le"],
  ["art_afspraak","afspraak","appointment","rendez-vous","зустріч / запис","موعد","📅","Ik heb een afspraak.","У мене є запис.","de","le"],
  ["art_dokter","dokter","doctor","médecin","лікар","طبيب","🩺","De dokter helpt mij.","Лікар допомагає мені.","de","le"],
  ["art_huis","huis","house","maison","будинок","بيت","🏠","Het huis is groot.","Будинок великий.","het","la"],
  ["art_school","school","school","école","школа","مدرسة","🏫","De school begint om negen uur.","Школа починається о дев’ятій.","de","la"],
  ["art_auto","auto","car","voiture","автомобіль","سيارة","🚗","De auto is rood.","Автомобіль червоний.","de","la"],
  ["art_raam","raam","window","fenêtre","вікно","نافذة","🪟","Het raam is open.","Вікно відчинене.","het","la"],
  ["art_stoel","stoel","chair","chaise","стілець","كرسي","🪑","De stoel is vrij.","Стілець вільний.","de","la"]
 ]),
 questions:R([
  ["q_wat","wat","what","quoi","що","ماذا / ما","❓","Wat is dit?","Що це?"],
  ["q_wie","wie","who","qui","хто","مَن","🙋‍♂️","Wie komt morgen?","Хто прийде завтра?"],
  ["q_wie_2","wie woont hier?","who lives here?","qui habite ici?","хто тут живе?","من يسكن هنا؟","🏠","Wie woont hier in de buurt?","Хто тут живе поблизу?"],
  ["q_wie_3","wie werkt in Amsterdam","who works in Amsterdam","qui travaille à Amsterdam","хто працює в Амстердамі","من يعمل في أمستردام","💼","Wie werkt in Amsterdam?","Хто працює в Амстердамі?"],
  ["q_waar","waar","where","où","де","أين","📍","Waar is het toilet?","Де туалет?"],
  ["q_wanneer","wanneer","when","quand","коли","متى","⏰","Wanneer is de pauze?","Коли перерва?"],
  ["q_waarom","waarom","why","pourquoi","чому","لماذا","🤔","Waarom leer je Nederlands?","Чому ти вчиш нідерландську?"],
  ["q_hoe","hoe","how","comment","як","كيف","💬","Hoe heet je?","Як тебе звати?"],
  ["q_hoeveel","hoeveel","how much / how many","combien","скільки","كم","🔢","Hoeveel kost dit?","Скільки це коштує?"],
  ["q_hoelaat","hoe laat","what time","quelle heure","котра година","كم الساعة","🕒","Hoe laat is het?","Котра година?"],
  ["q_welke","welke / welk","which","quel","який / яка","أي","👆","Welke kleur is dit?","Який це колір?"]
 ]),
 cvo:R([
  ["cvo_1","de cursist","student","l'étudiant","слухач курсів / учень","طالب في الدورة","🎓","Ik ben een cursist.","Я слухач курсів."],
  ["cvo_2","de leraar / docent","teacher","le professeur","учитель / викладач","المعلم","👨‍🏫","De leraar spreekt duidelijk.","Учитель говорить чітко."],
  ["cvo_3","het huiswerk","homework","les devoirs","домашнє завдання","الواجب المنزلي","📝","Ik maak mijn huiswerk.","Я роблю домашнє завдання."],
  ["cvo_4","de pauze","break","la pause","перерва","الاستراحة","☕","Het is tijd voor pauze.","Час для перерви."],
  ["cvo_5","het potlood","pencil","le crayon","олівець","قلم رصاص","✏️","Heb je een potlood?","У тебе є олівець?"],
  ["cvo_6","de gom","eraser","la gomme","гумка","ممحاة",'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" class="kt-img"><g transform="rotate(-35 50 50)"><rect x="14" y="34" width="72" height="34" rx="7" fill="#f9a8d4" stroke="#be185d" stroke-width="4"/><rect x="14" y="34" width="28" height="34" rx="7" fill="#93c5fd" stroke="#1d4ed8" stroke-width="4"/></g></svg>',"Mag ik de gom gebruiken?","Можна скористатися гумкою?"],
  ["cvo_7","het schrift","notebook","le cahier","зошит","الدفتر","📓","Schrijf in je schrift.","Пиши в зошиті."],
  ["cvo_8","de les","lesson","le cours","урок","الدرس","📚","De les begint om negen uur.","Урок починається о дев’ятій."],
  ["cvo_9","het examen","exam","l'examen","іспит","الامتحان","📋","Volgende week heb ik een examen.","Наступного тижня в мене іспит."],
  ["cvo_10","de klas","class / classroom","la classe","клас","الفصل","🏫","Onze klas is groot.","Наш клас великий."],
  ["cvo_11","het bord","blackboard / board","le tableau","дошка","السبورة","黒板","Schrijf het op het bord.","Напиши це на дошці."],
  ["cvo_12","de tas","bag","le sac","сумка (шкільна)","الحقيبة","🎒","Mijn tas is zwaar.","Моя сумка важка."],
  ["cvo_13","het woordenboek","dictionary","le dictionnaire","словник","القاموس","📖","Ik gebruik een woordenboek.","Я користуюсь словником."],
  ["cvo_14","begrijpen","to understand","comprendre","розуміти","يفهم","💡","Begrijp je de les?","Ти розумієш урок?"],
  ["cvo_15","herhalen","to repeat","répéter","повторювати","يكرر","🔁","Kunt u dat herhalen?","Чи можете повторити?"]
 ]),
 gemeente:R([
  ["gem_1","het stadhuis / gemeentehuis","city hall","la maison communale","ратуша / муніципалітет","مبنى البلدية","🏛️","Ik ga naar het gemeentehuis.","Я йду до муніципалітету."],
  ["gem_2","de identiteitskaart","ID card","la carte d'identité","посвідчення особи","بطاقة الهوية","🪪","Hier is mijn identiteitskaart.","Ось моє посвідчення особи."],
  ["gem_3","het adres","address","l'adresse","адреса","العنوان","🏠","Wat is uw adres?","Яка Ваша адреса?"],
  ["gem_4","het formulier","form","le formulaire","бланк / формуляр","استمارة","📄","Vul dit formulier in.","Заповніть цей бланк."],
  ["gem_5","de handtekening","signature","la signature","підпис","التوقيع","✍️","Zet hier uw handtekening.","Поставте тут свій підпис."],
  ["gem_6","inschrijven","to register","s'inscrire","реєструватися","التسجيل","📋","Ik moet mij inschrijven.","Мені треба зареєструватися."],
  ["gem_7","het paspoort","passport","le passeport","паспорт","جواز السفر","🛂","Mijn paspoort is geldig.","Мій паспорт дійсний."],
  ["gem_8","de verblijfsvergunning","residence permit","le titre de séjour","посвідка на проживання","تصريح الإقامة","📑","Ik heb een verblijfsvergunning nodig.","Мені потрібна посвідка на проживання."],
  ["gem_9","de geboorteakte","birth certificate","l'acte de naissance","свідоцтво про народження","شهادة الميلاد","📜","Ik heb mijn geboorteakte meegenomen.","Я взяв свідоцтво про народження."],
  ["gem_10","de wachtkamer","waiting room","la salle d'attente","зала очікування","غرفة الانتظار","🪑","Wacht in de wachtkamer, alstublieft.","Зачекайте в залі очікування, будь ласка."],
  ["gem_11","het loket","counter / desk","le guichet","віконце / каса","الشباك","🪟","Ga naar loket nummer 3.","Підійдіть до віконця номер 3."],
  ["gem_12","de aanvraag","application / request","la demande","заява / запит","الطلب","📨","Ik doe een aanvraag.","Я подаю заяву."]
 ]),
 kaartjes:KT([
  ["kt_1","Ik heb 2 ___ om te ademen.","longen","lungs","poumons","легені","الرئتان","longen","lijf","У мене 2 легені, щоб дихати."],
  ["kt_2","Ik heb 2 ___ om te kijken.","ogen","eyes","yeux","очі","العينان","ogen","lijf","У мене 2 ока, щоб дивитися."],
  ["kt_3","Sigaretten zijn niet gezond: ze zijn slecht voor de ___.","gezondheid","health","santé","здоров’я","الصحة","sigaret","lijf","Сигарети шкідливі: вони погані для здоров’я."],
  ["kt_4","Ik heb pijn aan mijn ___.","hand","hand","main","кисть руки","اليد","hand","lijf","У мене болить кисть руки."],
  ["kt_5","Ik heb pijn ___ mijn knie.","aan","(pain) in / at","à (mal au …)","прийменник: pijn aan","في (ألم في …)","knie",["op","met","van"],"У мене болить коліно."],
  ["kt_6","Hij heeft pijn aan zijn ___.","neus","nose","nez","ніс","الأنف","neus","lijf","У нього болить ніс."],
  ["kt_7","Hij heeft pijn aan zijn ___.","voet","foot","pied","стопа","القدم","voet","lijf","У нього болить стопа."],
  ["kt_8","Tom heeft pijn aan zijn ___.","been","leg","jambe","нога","الساق","been","lijf","У Тома болить нога."],
  ["kt_9","Wat scheelt er? — Ik heb pijn aan mijn ___.","schouder","shoulder","épaule","плече","الكتف","schouder","lijf","Що трапилося? — У мене болить плече."],
  ["kt_10","Wat scheelt er? — Ik heb ___.","keelpijn","sore throat","mal de gorge","біль у горлі","ألم الحلق","keelpijn","pijn","Що трапилося? — У мене болить горло."],
  ["kt_11","Wat scheelt er? — Ik heb ___.","buikpijn","stomach ache","mal au ventre","біль у животі","ألم البطن","buikpijn","pijn","Що трапилося? — У мене болить живіт."],
  ["kt_12","Wat scheelt er? — Ik heb ___.","hoofdpijn","headache","mal de tête","головний біль","الصداع","hoofdpijn","pijn","Що трапилося? — У мене болить голова."],
  ["kt_13","Wat scheelt er? — Ik heb ___.","oorpijn","earache","mal à l'oreille","біль у вусі","ألم الأذن","oorpijn","pijn","Що трапилося? — У мене болить вухо."],
  ["kt_14","Wat scheelt er? — Ik heb ___.","tandpijn","toothache","mal aux dents","зубний біль","ألم الأسنان","tandpijn","pijn","Що трапилося? — У мене болить зуб."],
  ["kt_15","Ik ___.","heb rugpijn","have back pain","ai mal au dos","маю біль у спині","لدي ألم في الظهر","rug","pijn","У мене болить спина."],
  ["kt_16","Ik hoest en ik nies = Ik ben ___.","verkouden","have a cold","enrhumé","застуджений","مصاب بالزكام","verkouden","pijn","Я кашляю і чхаю = я застудився."],
  ["kt_17","Ik ben te ___.","moe","tired","fatigué","втомлений","متعب","moe","pijn","Я занадто втомлений."],
  ["kt_18","Een infectie van de keel = ___.","de keelontsteking","throat infection","l'angine","запалення горла","التهاب الحلق","keelontsteking","dokter","Інфекція горла = запалення горла."],
  ["kt_19","Moet ik dit medicijn voor of ___ de maaltijd nemen?","na","after","après","після","بعد","maaltijd",["tijdens","met","zonder"],"Мені приймати ці ліки до чи після їжі?"],
  ["kt_20","U moet de neusspray 4 ___ per dag nemen.","keer","times","fois","рази","مرات","spray",["uur","dagen","weken"],"Вам треба брати спрей для носа 4 рази на день."],
  ["kt_21","Je moet het voorschrift aan de ___ geven.","apotheker","pharmacist","pharmacien","фармацевт (аптекар)","الصيدلي","apotheker","dokter","Рецепт треба віддати фармацевту."],
  ["kt_22","Dit papier geef je aan de apotheker: ___.","het voorschrift","prescription","l'ordonnance","рецепт","الوصفة الطبية","voorschrift","dokter","Цей папір ви даєте фармацевту: рецепт."],
  ["kt_23","Dit papier geef je aan je baas op het werk: ___.","het ziekbriefje","sick note","le certificat médical","довідка про хворобу (лікарняний)","الشهادة المرضية","briefje","dokter","Цей папір ви віддаєте шефу на роботі: довідка про хворобу."],
  ["kt_24","Jouw collega is ziek. Wat zeg je? — ___","Veel beterschap!","Get well soon!","Bon rétablissement !","Швидкого одужання!","الشفاء العاجل!","beterschap",["Proficiat!","Smakelijk!","Goede reis!"],"Твій колега хворий. Що ти скажеш? — Швидкого одужання!"],
  ["kt_25","— Waarom kom je niet naar de les? — ___ ik geen tijd heb.","omdat","because (verb at the end)","parce que","тому що (дієслово в кінці)","لأن","geentijd",["want","maar","dus"],"— Чому ти не приходиш на урок? — Тому що в мене немає часу."],
  ["kt_26","Ik kom niet naar de les ___ ik ziek ben.","omdat","because (verb at the end)","parce que","тому що (дієслово в кінці)","لأن","ziek",["want","maar","dus"],"Я не прийду на урок, тому що я хворий."],
  ["kt_27","Ik kom niet naar de les, ___ ik ben ziek.","want","because (normal word order)","car","бо (звичайний порядок слів)","لأنّ (ترتيب عادي)","bed",["omdat","dat","als"],"Я не прийду на урок, бо я хворий."],
  ["kt_28","— Ga je mee naar de cinema? — Ja, dat is goed! Waar ___?","spreken we af","shall we meet","on se retrouve","зустрінемося","نلتقي","afspraak",["we spreken af","afspreken we","spreken we op"],"— Підеш зі мною в кіно? — Так, добре! Де зустрінемося?"],
  ["kt_29","— Ga je mee naar de cinema? — Nee, sorry. Ik heb geen ___.","tijd","time","temps","час","الوقت","geentijd",["uur","dag","klok"],"— Підеш зі мною в кіно? — Ні, вибач. У мене немає часу."],
  ["kt_30","Het ___ me, ik kan niet komen.","spijt","sorry (het spijt me)","désolé (ça me désole)","шкода (Het spijt me — мені шкода)","آسف","spijt",["gaat","doet","is"],"Мені шкода, я не можу прийти."],
  ["course_kt_31","Ik eet, ik spreek en ik drink met mijn ___.","mond","mouth","bouche","рот","الفم","mond",["neus","oor","hand"],"Я їм, говорю і п’ю ротом."],
  ["course_kt_32","Ik adem met mijn neus en mijn ___.","longen","lungs","poumons","легені","الرئتان","longen",["oren","tanden","armen"],"Я дихаю носом і легенями."],
  ["course_kt_33","Ik heb 5 ___ aan elke hand.","vingers","fingers","doigts","пальці рук","أصابع اليد","vingers",["tenen","tanden","handen"],"У мене по 5 пальців на кожній руці."],
  ["course_kt_34","Ik heb 5 ___ aan elke voet.","tenen","toes","orteils","пальці ніг","أصابع القدم","tenen",["tanden","vingers","voeten"],"У мене по 5 пальців на кожній нозі."],
  ["course_kt_35","Een kind neemt 1 tablet. Een ___ neemt 2 tabletten.","volwassene","adult","adulte","дорослий","البالغ","volwassene",["dokter","apotheker","baby"],"Дитина приймає 1 таблетку. Дорослий приймає 2 таблетки."],
  ["course_kt_36","Je moet de siroop 3 ___ per dag nemen.","keer","times","fois","рази","مرات","siroop",["tijd","uur","dag"],"Тобі треба приймати сироп 3 рази на день."],
  ["course_kt_37","— Ga je mee lopen? — Nee, het spijt me, ik heb geen ___.","zin","desire (geen zin = don’t feel like it)","envie (pas envie)","бажання (geen zin — не маю бажання)","الرغبة (ليست لدي رغبة)","geenzin",["pijn","koorts","moe"],"— Підеш бігати? — Ні, мені шкода, я не маю бажання."],
  ["course_kt_38","Wat ___ er? — Ik heb griep.","scheelt","is wrong (Wat scheelt er?)","ne va pas (Qu’est-ce qui ne va pas ?)","трапилося (Wat scheelt er? — Що трапилося?)","ما المشكلة (Wat scheelt er؟)","ziek",["schelt","scheel","scheelen"],"Що трапилося? — У мене грип."],
  ["course_kt_39","Ik hoest en ik ___ de hele dag.","nies","sneeze","éternue","чхаю","أعطس","verkouden",["niest","niezen","neis"],"Я кашляю і чхаю цілий день."],
  ["course_kt_40","38° C? Je hebt ___!","koorts","fever","fièvre","температура","حمى","koorts38",["keelpijn","buikpijn","oorpijn"],"38° C? У тебе температура!"],
  ["course_kt_41","Om 08:15 ___ ik.","ontbijt","have breakfast","prends le petit-déjeuner","снідаю","أتناول الفطور","ontbijt",["ontbijten","ontbeet","ontbijd"],"О 08:15 я снідаю."],
  ["course_kt_42","Bedankt voor de ___, maar ik kan niet naar het feest komen.","uitnodiging","invitation","invitation","запрошення","الدعوة","uitnodiging",["uitnodigingen","uitnodigen","nodiging"],"Дякую за запрошення, але я не можу прийти на свято."],
  ["course_kt_43","Ik ga naar de supermarkt en ik doe ___.","boodschappen","shopping","les courses","покупки","التسوق","kar",["boodschapen","bodschappen","boodschap"],"Я йду в супермаркет і роблю покупки."]
 ]),
 uitnodigen:KT([
  ["course_up_1","Ik ___ morgenvroeg wandelen. Ga je mee?","ga","(I) go / am going to","vais","йду (gaan)","أذهب","wandelen",["ben","heb","doe"],"Завтра рано-вранці я йду гуляти. Підеш зі мною?"],
  ["course_up_2","Ik ___ in het weekend zwemmen. Ga je mee?","ga","(I) go / am going to","vais","йду (gaan)","أذهب","zwemmen",["ben","heb","doe"],"У вихідні я йду плавати. Підеш зі мною?"],
  ["course_up_3","Ga je mee naar de ___?","markt","market","marché","ринок","السوق","markt",["markten","mark","marked"],"Підеш зі мною на ринок?"],
  ["course_up_4","Ga je mee naar de ___?","zee","sea","mer","море","البحر","zee",["zeeën","zeen","zij"],"Підеш зі мною на море?"],
  ["course_up_5","— Ik ga morgenavond naar een concert. Ga je mee? — Ja, dat is goed. Waar spreken we af? — Bij mij ___.","thuis","at home","à la maison","вдома","في البيت","concert",["huis","tuis","thuisen"],"— Завтра ввечері я йду на концерт. Підеш? — Так, добре. Де зустрічаємось? — У мене вдома."],
  ["course_up_6","Waar ___ we af?","spreken","(we) meet / arrange","on se retrouve","зустрічаємося (spreken af)","نلتقي","afspraak",["spreek","spreekt","sprake"],"Де ми зустрічаємося?"],
  ["course_up_7","— Waar spreken we ___? — Aan de ingang van de cinema.","af","(spreken) af = arrange to meet","(se retrouver)","(spreken) af = домовлятися про зустріч","(نلتقي)","cinema",["op","aan","uit"],"— Де зустрічаємось? — Біля входу в кінотеатр."],
  ["course_up_8","— Ik ga morgen naar de zee. Ga je mee? — Nee, ik ___ niet. Een andere keer misschien.","kan","can","peux","можу","أستطيع","zee",["ben","heb","kunt"],"— Завтра я їду на море. Підеш? — Ні, не можу. Може, іншим разом."],
  ["course_up_9","— Ik ga zaterdag naar de zee. Ga je mee? — Nee, ___. Ik heb geen tijd.","het spijt me","I’m sorry","je suis désolé","мені шкода","آسف","geentijd",["het spijt mee","hij spijt me","het spit me"],"— У суботу я їду на море. Підеш? — Ні, мені шкода. У мене немає часу."],
  ["course_up_10","— Ik ga naar de cinema. Ga je ___? — Nee, het spijt me, ik heb geen tijd.","mee","along (with me)","avec moi","разом (зі мною)","معي","cinema",["met","me","mij"],"— Я йду в кіно. Підеш зі мною? — Ні, мені шкода, у мене немає часу."],
  ["course_up_11","— Ga je mee? — Het spijt me. Ik heb geen tijd: ik ___ werken.","moet","must","dois","мушу","يجب","werken",["heb","ben","wordt"],"— Підеш зі мною? — Мені шкода. У мене немає часу: я мушу працювати."],
  ["course_up_12","— Ga je mee? — Nee, het spijt me, ik ___ niet. Ik moet werken.","kan","can","peux","можу","أستطيع","werken",["ben","heb","kunt"],"— Підеш? — Ні, мені шкода, я не можу. Я мушу працювати."],
  ["course_up_13","— Ga je mee? — Het spijt me, ik ben te moe. Een andere keer misschien. — ___!","Spijtig","a pity","dommage","шкода","مؤسف","moe",["Proficiat","Smakelijk","Goede reis"],"— Підеш? — Мені шкода, я надто втомлений. Може, іншим разом. — Шкода!"],
  ["course_up_14","Ik heb geen zin. Een andere ___ misschien?","keer","time (occasion)","fois","раз","مرة","geenzin",["zin","uur","weg"],"У мене немає бажання. Може, іншим разом?"],
  ["course_up_15","Het spijt me, ___.","ik kan niet komen","I can’t come","je ne peux pas venir","я не можу прийти","لا أستطيع الحضور","spijt",["ik niet kan komen","ik kan komen niet","kan ik niet komen"],"Мені шкода, я не можу прийти."]
 ]),
 doctor:R([
  ["doc_1","de ziekte","illness","la maladie","хвороба","المرض","🤒","Griep is een ziekte.","Грип — це хвороба."],
  ["doc_2","de pijn","pain","la douleur","біль","الألم","🤕","Ik heb veel pijn.","Мені дуже боляче."],
  ["doc_3","de koorts","fever","la fièvre","температура / лихоманка","الحمى","🌡️","Ik heb hoge koorts.","У мене висока температура."],
  ["doc_4","de apotheek","pharmacy","la pharmacie","аптека","الصيدلية","💊","De apotheek is dicht.","Аптека зачинена."],
  ["doc_5","het medicijn","medicine","le médicament","ліки","الدواء","💊","Neem dit medicijn elke dag.","Приймайте ці ліки щодня."],
  ["doc_6","de dokter","doctor","le médecin","лікар","الطبيب","🩺","Ik ga naar de dokter.","Я йду до лікаря."],
  ["doc_7","de afspraak","appointment","le rendez-vous","запис / прийом","الموعد","📅","Ik heb een afspraak om 10 uur.","У мене запис о 10 годині."],
  ["doc_8","de hoest","cough","la toux","кашель","السعال","😷","Ik heb een droge hoest.","У мене сухий кашель."],
  ["doc_9","de verkoudheid","cold (illness)","le rhume","застуда","الزكام","🤧","Ik heb een verkoudheid.","У мене застуда."],
  ["doc_10","het recept","prescription","l'ordonnance","рецепт","الوصفة الطبية","📝","De dokter geeft een recept.","Лікар виписує рецепт."],
  ["doc_11","het ziekenhuis","hospital","l'hôpital","лікарня","المستشفى","🏥","Hij ligt in het ziekenhuis.","Він у лікарні."],
  ["doc_12","ziek","ill / sick","malade","хворий","مريض","🤒","Ik voel me ziek.","Я почуваюся хворим."],
  ["doc_13","beter","better","mieux","краще","أفضل","😊","Ik voel me al beter.","Мені вже краще."],
  ["doc_14","de keel","throat","la gorge","горло","الحلق",KT_IMG.keelpijn,"Mijn keel doet pijn.","У мене болить горло."],
  ["doc_16","Wat scheelt er?","What's wrong?","Qu'est-ce qui ne va pas ?","Що з вами? Що болить?","ما المشكلة؟","🩺","Dag mevrouw, wat scheelt er?","Добрий день, пані, що з вами?"],
  ["doc_17","verkouden","having a cold","enrhumé","застуджений","مصاب بالزكام","🤧","Ik ben verkouden.","Я застудився."],
  ["doc_18","de keelpijn","sore throat","le mal de gorge","біль у горлі","ألم الحلق",KT_IMG.keelpijn,"Zij heeft keelpijn.","У неї болить горло."],
  ["doc_15","de buik","belly / stomach","le ventre","живіт","البطن",KT_IMG.buikpijn,"Ik heb pijn in mijn buik.","У мене болить живіт."]
 ]),
 shop:R([
  ["sh_1","de winkelkar","shopping cart","le Caddie","візок для покупок","عربة التسوق","🛒","Neem een winkelkar.","Візьміть візок."],
  ["sh_2","de kassa","checkout","la caisse","каса","الصندوق","🧾","Betaal aan de kassa.","Розрахуйтеся на касі."],
  ["sh_3","het bonnetje","receipt","le ticket de caisse","чек","الإيصال","🧾","Wilt u het bonnetje?","Бажаєте чек?"],
  ["sh_4","de korting","discount","la réduction","знижка","الخصم","🏷️","Er is 20% korting.","Діє знижка 20%."],
  ["sh_zak","de zak","bag","le sac","пакет","الكيس","🛍️","Deze zak is van Action.","Цей пакет з Action."],
  ["sh_melk","de melk","milk","le lait","молоко","الحليب","🥛","Ik koop een liter melk.","Я купую літр молока."],
  ["sh_brood","het brood","bread","le pain","хліб","الخبز","🍞","Vers brood is lekker.","Свіжий хліб смачний."],
  ["sh_kaas","de kaas","cheese","le fromage","сир","الجبن","🧀","Belgische kaas is lekker.","Бельгійський сир смачний."],
  ["sh_eieren","de eieren","eggs","les œufs","яйця","البيض","🥚","Ik heb zes eieren nodig.","Мені потрібно 6 яєць."],
  ["sh_boter","de boter","butter","le beurre","масло","الزبدة","🧈","Boter staat in de koelkast.","Масло лежить у холодильнику."],
  ["sh_bananen","de bananen","bananas","les bananes","банани","الموز","🍌","Twee bananen, alstublieft.","Два банани, будь ласка."],
  ["sh_appels","de appels","apples","les pommes","яблука","التفاح","🍎","Rode appels zijn zoet.","Червоні яблука солодкі."],
  ["sh_komkommer","de komkommer","cucumber","le concombre","огірок","الخيار","🥒","Ik snijd de komkommer.","Я ріжу огірок."],
  ["sh_tomaten","de tomaten","tomatoes","les tomates","помідори","الطماطم","🍅","Verse tomaten voor de salade.","Свіжі помідори для салату."],
  ["sh_aardappelen","de aardappelen","potatoes","les pommes de terre","картопля","البطاطس","🥔","Aardappelen koken.","Варити картоплю."],
  ["sh_ui","de ui","onion","l'oignon","цибуля","البصل","🧅","Snijd een ui fijn.","Дрібно наріжте цибулю."],
  ["sh_ketchup","de ketchup","ketchup","le ketchup","кетчуп","الكاتشب","🥫","Ketchup bij de frietjes.","Кетчуп до картоплі фрі."],
  ["sh_mayonaise","de mayonaise","mayonnaise","la mayonnaise","майонез","المايونيز","🥫","Belgen eten friet met mayonaise.","Бельгійці їдять фрі з майонезом."],
  ["sh_zout","het zout","salt","le sel","сіль","الملح","🧂","Een beetje zout, alstublieft.","Трохи солі, будь ласка."],
  ["sh_suiker","de suiker","sugar","le sucre","цукор","السكر","🍬","Koffie met suiker.","Кава з цукром."],
  ["sh_koffie","de koffie","coffee","le café","кава","القهوة","☕","Een kopje koffie, aub.","Чашку кави, будь ласка."],
  ["sh_water","het water","water","l'eau","вода","الماء","💧","Spuitwater of plat water?","Газована чи негазована вода?"],
  ["sh_rijst","de rijst","rice","le riz","рис","الأرز","🍚","Ik kook rijst.","Я варю рис."],
  ["sh_pasta","de pasta","pasta","les pâtes","паста / макарони","المعكرونة","🍝","Pasta met tomatensaus.","Паста з томатним соусом."],
  ["sh_vlees","het vlees","meat","la viande","м’ясо","اللحم","🥩","Ik eet weinig vlees.","Я їм мало м’яса."],
  ["sh_vis","de vis","fish","le poisson","риба","السمك","🐟","Verse vis is gezond.","Свіжа риба корисна."],
  ["sh_kip","de kip","chicken","le poulet","курка","الدجاج","🍗","Kip met groenten.","Курка з овочами."],
  ["sh_soep","de soep","soup","la soupe","суп","الحساء","🍲","Oma maakt lekkere soep.","Бабуся готує смачний суп."],
  ["sh_salade","de salade","salad","la salade","салат","السلطة","🥗","Een salade, alstublieft.","Салат, будь ласка."],
  ["sh_fruit","het fruit","fruit","les fruits","фрукти","الفواكه","🍇","Ik eet elke dag fruit.","Я їм фрукти щодня."],
  ["sh_groenten","de groenten","vegetables","les légumes","овочі","الخضروات","🥦","Eet meer groenten.","Їж більше овочів."],
  ["sh_yoghurt","de yoghurt","yoghurt","le yaourt","йогурт","الزبادي","🥛","Yoghurt met fruit.","Йогурт з фруктами."],
  ["sh_sap","het sap","juice","le jus","сік","العصير","🧃","Appelsap of sinaasappelsap?","Яблучний чи апельсиновий сік?"],
  ["sh_thee","de thee","tea","le thé","чай","الشاي","🍵","Een kop thee, alstublieft.","Чашку чаю, будь ласка."],
  ["sh_bier","het bier","beer","la bière","пиво","البيرة","🍺","Een Belgisch bier, aub.","Бельгійське пиво, будь ласка."],
  ["sh_wijn","de wijn","wine","le vin","вино","النبيذ","🍷","Rode of witte wijn?","Червоне чи біле вино?"],
  ["sh_chocolade","de chocolade","chocolate","le chocolat","шоколад","الشوكولاتة","🍫","Belgische chocolade is beroemd.","Бельгійський шоколад знаменитий."],
  ["sh_koekjes","de koekjes","cookies / biscuits","les biscuits","печиво","البسكويت","🍪","Koekjes bij de koffie.","Печиво до кави."]
 ]),
 transport:R([
  ["tr_1","het ticket","ticket","le billet","квиток","التذكرة","🎟️","Een ticket naar Brussel, alstublieft.","Квиток до Брюсселя, будь ласка."],
  ["tr_2","de halte","bus stop","l'arrêt de bus","зупинка","موقف الحافلة","🚏","Waar is de bushalte?","Де автобусна зупинка?"],
  ["tr_3","links","left","à gauche","ліворуч","يساراً","⬅️","Ga naar links.","Поверніть ліворуч."],
  ["tr_4","rechts","right","à droite","праворуч","يميناً","➡️","Sla rechtsaf.","Поверніть праворуч."],
  ["tr_5","rechtdoor","straight ahead","tout droit","прямо","إلى الأمام مباشرة","⬆️","Ga rechtdoor.","Ідіть прямо."],
  ["tr_6","de bus","bus","le bus","автобус","الحافلة","🚌","Ik neem de bus naar school.","Я їду автобусом до школи."],
  ["tr_7","de tram","tram","le tram","трамвай","الترام","🚊","De tram stopt hier.","Трамвай зупиняється тут."],
  ["tr_8","de trein","train","le train","потяг","القطار","🚆","De trein naar Antwerpen is vertraagd.","Потяг до Антверпена затримується."],
  ["tr_9","het station","station","la gare","вокзал","المحطة","🚉","Het station is dichtbij.","Вокзал поруч."],
  ["tr_10","de fiets","bicycle","le vélo","велосипед","الدراجة","🚲","Ik ga met de fiets.","Я їду на велосипеді."],
  ["tr_11","de auto","car","la voiture","автомобіль","السيارة","🚗","De auto staat voor de deur.","Машина стоїть перед дверима."],
  ["tr_12","parkeren","to park","stationner","паркуватися","ركن السيارة","🅿️","Mag ik hier parkeren?","Можна тут паркуватися?"],
  ["tr_13","overstappen","to change (transport)","changer","пересідати","التبديل","🔄","Je moet overstappen in Brussel.","Тобі треба пересісти в Брюсселі."],
  ["tr_14","de vertraging","delay","le retard","затримка","التأخير","⏰","Er is een vertraging van tien minuten.","Затримка десять хвилин."],
  ["tr_15","het perron","platform","le quai","платформа","الرصيف","🛤️","De trein vertrekt van perron 3.","Потяг відправляється з платформи 3."],
  ["tr_16","de kaart","travel card","la carte","проїзна картка","بطاقة النقل","💳","Heb je een MOBIB-kaart?","У тебе є картка MOBIB?"],
  ["tr_17","te voet","on foot","à pied","пішки","سيراً على الأقدام","🚶","Ik ga te voet naar de winkel.","Я йду пішки до магазину."],
  ["tr_18","het verkeer","traffic","la circulation","рух","المرور","🚦","Er is veel verkeer vandaag.","Сьогодні великий рух."]
 ]),
 weather:R([
  ["w_1","de regen","rain","la pluie","дощ","المطر","🌧️","Er komt veel regen vandaag.","Сьогодні буде сильний дощ."],
  ["w_2","de zon","sun","le soleil","сонце","الشمس","☀️","De zon schijnt.","Сонце світить."],
  ["w_3","koud","cold","froid","холодно","بارد","❄️","Het is heel koud buiten.","Надворі дуже холодно."],
  ["w_4","warm","warm / hot","chaud","тепло / гаряче","دافئ / حار","🔥","Het is warm in de zomer.","Влітку тепло."],
  ["d_1","maandag","Monday","lundi","понеділок","الاثنين","📅"],
  ["d_2","dinsdag","Tuesday","mardi","вівторок","الثلاثاء","📅"],
  ["d_3","woensdag","Wednesday","mercredi","середа","الأربعاء","📅"],
  ["d_4","donderdag","Thursday","jeudi","четвер","الخميس","📅"],
  ["d_5","vrijdag","Friday","vendredi","п’ятниця","الجمعة","📅"],
  ["d_6","zaterdag","Saturday","samedi","субота","السبت","📅"],
  ["d_7","zondag","Sunday","dimanche","неділя","الأحد","📅"]
 ])
};

const dot=c=>'<svg viewBox="0 0 64 64" width="50" height="50" role="img" aria-hidden="true"><circle cx="32" cy="32" r="24" fill="'+c+'" stroke="#20243A" stroke-opacity=".35" stroke-width="3"/></svg>';
Object.assign(DATA,{
 phrases:R([
  ["phr_1", "hallo", "hello", "bonjour / salut", "привіт", "مرحبا", "👋", "Hallo, hoe gaat het?", "Привіт, як справи?"],
  ["phr_2", "goedemorgen", "good morning", "bonjour (le matin)", "доброго ранку", "صباح الخير", "🌅", "Goedemorgen, meneer.", "Доброго ранку, пане."],
  ["phr_3", "goedemiddag", "good afternoon", "bon après-midi", "добрий день", "نهارك سعيد", "🌞", "Goedemiddag, mevrouw.", "Добрий день, пані."],
  ["phr_4", "goedenavond", "good evening", "bonsoir", "добрий вечір", "مساء الخير", "🌆", "Goedenavond, mevrouw.", "Добрий вечір, пані."],
  ["phr_5", "goedenacht", "good night", "bonne nuit", "на добраніч", "تصبح على خير", "🌙", "Goedenacht en slaap lekker.", "На добраніч і приємних снів."],
  ["phr_6", "tot ziens", "goodbye", "au revoir", "до побачення", "إلى اللقاء", "🖐️", "Tot ziens en tot morgen!", "До побачення і до завтра!"],
  ["phr_7", "dank u wel", "thank you (formal)", "merci beaucoup", "дякую (ввічливо)", "شكرًا جزيلًا", "🙏", "Dank u wel voor de hulp.", "Дякую за допомогу."],
  ["phr_8", "alsjeblieft", "please / here you go", "s'il te plaît", "будь ласка (на ти)", "من فضلك", "🙂", "Een koffie, alsjeblieft.", "Каву, будь ласка."],
  ["phr_9", "graag gedaan", "you're welcome", "de rien", "нема за що", "على الرحب والسعة", "😊", "Graag gedaan!", "Нема за що!"],
  ["phr_10", "sorry", "sorry", "désolé", "вибач", "آسف", "🙇", "Sorry, ik ben te laat.", "Вибач, я запізнився."],
  ["phr_11", "pardon", "excuse me", "pardon", "перепрошую", "عفوًا", "🙋", "Pardon, waar is het station?", "Перепрошую, де вокзал?"],
  ["phr_12", "ja", "yes", "oui", "так", "نعم", "✅", "Ja, dat klopt.", "Так, це правильно."],
  ["phr_13", "nee", "no", "non", "ні", "لا", "❌", "Nee, dank u.", "Ні, дякую."],
  ["phr_14", "welkom", "welcome", "bienvenue", "ласкаво просимо", "أهلًا وسهلًا", "🤗", "Welkom in België!", "Ласкаво просимо до Бельгії!"],
  ["phr_15", "ik begrijp het niet", "I don't understand", "je ne comprends pas", "я не розумію", "لا أفهم", "🤷", "Sorry, ik begrijp het niet.", "Вибач, я не розумію."],
  ["phr_16", "kunt u dat herhalen?", "can you repeat that?", "pouvez-vous répéter ?", "чи можете повторити?", "هل يمكنك أن تكرر؟", "🔁", "Kunt u dat herhalen, alstublieft?", "Чи можете Ви повторити, будь ласка?"],
  ["phr_17", "leuk je te ontmoeten", "nice to meet you", "enchanté", "приємно познайомитися", "سررت بلقائك", "🤝", "Leuk je te ontmoeten!", "Приємно познайомитися!"],
  ["phr_18", "hoe gaat het?", "how are you?", "comment ça va ?", "як справи?", "كيف حالك؟", "😊", "Hallo, hoe gaat het met jou?", "Привіт, як у тебе справи?"],
  ["phr_19", "goed, dank je", "fine, thank you", "ça va bien, merci", "добре, дякую", "بخير، شكراً", "👍", "Goed, dank je. En met jou?", "Добре, дякую. А в тебе?"],
  ["phr_20", "tot morgen", "see you tomorrow", "à demain", "до завтра", "إلى الغد", "👋", "Tot morgen in de les!", "До завтра на уроці!"],
  ["phr_21", "geen probleem", "no problem", "pas de problème", "без проблем", "لا مشكلة", "👌", "Geen probleem, ik help je.", "Без проблем, я допоможу."],
  ["phr_22", "mag ik ... ?", "may I ... ?", "est-ce que je peux ... ?", "можна мені ... ?", "هل يمكنني ... ؟", "🙋", "Mag ik een vraag stellen?", "Можна поставити запитання?"],
  ["phr_23", "ik weet het niet", "I don't know", "je ne sais pas", "я не знаю", "لا أعرف", "🤷‍♂️", "Sorry, ik weet het niet.", "Вибач, я не знаю."],
  ["phr_24", "spreekt u Engels?", "do you speak English?", "parlez-vous anglais ?", "Ви розмовляєте англійською?", "هل تتحدث الإنجليزية؟", "🇬🇧", "Spreekt u Engels of Frans?", "Ви розмовляєте англійською чи французькою?"],
  ["phr_25", "een moment, alstublieft", "one moment, please", "un moment, s'il vous plaît", "хвилинку, будь ласка", "لحظة من فضلك", "⏳", "Een moment, alstublieft.", "Хвилинку, будь ласка."]
 ]),
 numbers:R([
  ["num_1", "nul", "0 · zero", "0 · zéro", "0 · нуль", "0 · صفر", "0️⃣", "Het is nul graden.", "Нуль градусів."],
  ["num_2", "één", "1 · one", "1 · un", "1 · один", "1 · واحد", "1️⃣", "Ik heb één broer.", "У мене один брат."],
  ["num_3", "twee", "2 · two", "2 · deux", "2 · два", "2 · اثنان", "2️⃣", "Ik heb twee kinderen.", "У мене двоє дітей."],
  ["num_4", "drie", "3 · three", "3 · trois", "3 · три", "3 · ثلاثة", "3️⃣", "Drie koffie, alstublieft.", "Три кави, будь ласка."],
  ["num_5", "vier", "4 · four", "4 · quatre", "4 · чотири", "4 · أربعة", "4️⃣", "Het is vier uur.", "Зараз четверта година."],
  ["num_6", "vijf", "5 · five", "5 · cinq", "5 · п’ять", "5 · خمسة", "5️⃣", "Vijf minuten pauze.", "П’ять хвилин перерви."],
  ["num_7", "zes", "6 · six", "6 · six", "6 · шість", "6 · ستة", "6️⃣", "Ik heb zes eieren nodig.", "Мені потрібно шість яєць."],
  ["num_8", "zeven", "7 · seven", "7 · sept", "7 · сім", "7 · سبعة", "7️⃣", "De les begint om zeven uur.", "Урок починається о сьомій."],
  ["num_9", "acht", "8 · eight", "8 · huit", "8 · вісім", "8 · ثمانية", "8️⃣", "Ik sta om acht uur op.", "Я встаю о восьмій."],
  ["num_10", "negen", "9 · nine", "9 · neuf", "9 · дев’ять", "9 · تسعة", "9️⃣", "De winkel sluit om negen uur.", "Магазин зачиняється о дев’ятій."],
  ["num_11", "tien", "10 · ten", "10 · dix", "10 · десять", "10 · عشرة", "🔟", "Tien euro, alstublieft.", "Десять євро, будь ласка."],
  ["num_12", "elf", "11 · eleven", "11 · onze", "11 · одинадцять", "11 · أحد عشر", "🔢", "Er zijn elf studenten.", "Є одинадцять студентів."],
  ["num_13", "twaalf", "12 · twelve", "12 · douze", "12 · дванадцять", "12 · اثنا عشر", "🔢", "Het is twaalf uur.", "Зараз дванадцята година."],
  ["num_14", "vijftien", "15 · fifteen", "15 · quinze", "15 · п’ятнадцять", "15 · خمسة عشر", "🔢", "Het kost vijftien euro.", "Це коштує п’ятнадцять євро."],
  ["num_15", "twintig", "20 · twenty", "20 · vingt", "20 · двадцять", "20 · عشرون", "🔢", "Twintig minuten wachten.", "Чекати двадцять хвилин."],
  ["num_16", "dertig", "30 · thirty", "30 · trente", "30 · тридцять", "30 · ثلاثون", "🔢", "Dertig minuten pauze.", "Тридцять хвилин перерви."],
  ["num_17", "vijftig", "50 · fifty", "50 · cinquante", "50 · п’ятдесят", "50 · خمسون", "🔢", "Vijftig procent korting.", "Знижка п’ятдесят відсотків."],
  ["num_18", "honderd", "100 · one hundred", "100 · cent", "100 · сто", "100 · مئة", "🔢", "Het kost honderd euro.", "Це коштує сто євро."]
 ]),
 time:R([
  ["tim_1", "vandaag", "today", "aujourd'hui", "сьогодні", "اليوم", "📆", "Vandaag heb ik les.", "Сьогодні в мене урок."],
  ["tim_2", "morgen", "tomorrow", "demain", "завтра", "غدًا", "🌅", "Morgen ga ik naar de dokter.", "Завтра я йду до лікаря."],
  ["tim_3", "gisteren", "yesterday", "hier", "вчора", "أمس", "⏮️", "Gisteren was het koud.", "Вчора було холодно."],
  ["tim_4", "nu", "now", "maintenant", "зараз", "الآن", "⏱️", "Ik leer nu Nederlands.", "Зараз я вчу нідерландську."],
  ["tim_5", "de ochtend", "morning", "le matin", "ранок", "الصباح", "🌄", "In de ochtend drink ik koffie.", "Вранці я п’ю каву."],
  ["tim_sm", "'s morgens", "in the morning", "le matin (adv.)", "вранці", "صباحاً", "🌅", "Ik werk 's morgens.", "Я працюю вранці."],
  ["tim_6", "de middag", "afternoon", "l'après-midi", "після обіду", "بعد الظهر", "🌞", "In de middag heb ik les.", "Після обіду в мене урок."],
  ["tim_7", "de avond", "evening", "le soir", "вечір", "المساء", "🌆", "In de avond kijk ik tv.", "Ввечері я дивлюся телевізор."],
  ["tim_av", "'s avonds", "in the evening", "le soir (adv.)", "ввечері", "مساءً", "🌆", "Ik rust 's avonds uit.", "Я відпочиваю ввечері."],
  ["tim_8", "de nacht", "night", "la nuit", "ніч", "الليل", "🌙", "In de nacht is het donker.", "Вночі темно."],
  ["tim_9", "de week", "week", "la semaine", "тиждень", "الأسبوع", "🗓️", "Een week heeft zeven dagen.", "У тижні сім днів."],
  ["tim_10", "de maand", "month", "le mois", "місяць", "الشهر", "📅", "Het is een nieuwe maand.", "Це новий місяць."],
  ["tim_11", "het jaar", "year", "l'année", "рік", "السنة", "🎉", "Een jaar heeft twaalf maanden.", "У році дванадцять місяців."],
  ["tim_12", "het uur", "hour", "l'heure", "година", "الساعة", "🕐", "Een uur heeft zestig minuten.", "У годині шістдесят хвилин."],
  ["tim_13", "de minuut", "minute", "la minute", "хвилина", "الدقيقة", "⏲️", "Wacht een minuut, alstublieft.", "Зачекайте хвилину, будь ласка."]
 ]),
 clock:R([
  ["clk_1", "het is twaalf uur", "it is twelve o'clock", "il est midi / minuit", "зараз дванадцята година", "الساعة الثانية عشرة", "🕛", "Om twaalf uur lunchen wij.", "О дванадцятій ми обідаємо."],
  ["clk_2", "het is een uur", "it is one o'clock", "il est une heure", "зараз перша година", "الساعة الواحدة", "🕐", "De les begint om een uur.", "Урок починається о першій."],
  ["clk_3", "het is half twee", "it is half past one (1:30)", "il est une heure et demie", "зараз пів на другу (1:30)", "الواحدة والنصف", "🕜", "We vertrekken om half twee.", "Ми вирушаємо о пів на другу."],
  ["clk_4", "het is kwart over twee", "it is quarter past two (2:15)", "il est deux heures et quart", "зараз чверть на третю (2:15)", "الثانية والربع", "🕒", "Het is kwart over twee.", "Зараз чверть на третю."],
  ["clk_5", "het is kwart voor drie", "it is quarter to three (2:45)", "il est trois heures moins le quart", "зараз за чверть третя (2:45)", "إلا ربع الثالثة", "🕒", "Kom om kwart voor drie.", "Приходь за чверть третя."],
  ["clk_6", "het is drie uur", "it is three o'clock", "il est trois heures", "зараз третя година", "الساعة الثالثة", "🕒", "Om drie uur is er pauze.", "О третій є перерва."],
  ["clk_7", "het is half vier", "it is half past three (3:30)", "il est trois heures et demie", "зараз пів на четверту (3:30)", "الثالثة والنصف", "🕞", "De winkel sluit om half vier.", "Магазин зачиняється о пів на четверту."],
  ["clk_8", "het is vijf uur", "it is five o'clock", "il est cinq heures", "зараз п’ята година", "الساعة الخامسة", "🕔", "Ik ga om vijf uur naar huis.", "Я йду додому о п’ятій."],
  ["clk_9", "het is half zes", "it is half past five (5:30)", "il est cinq heures et demie", "зараз пів на шосту (5:30)", "الخامسة والنصف", "🕠", "Het eten is om half zes.", "Вечеря о пів на шосту."],
  ["clk_10", "het is zeven uur", "it is seven o'clock", "il est sept heures", "зараз сьома година", "الساعة السابعة", "🕖", "Ik sta om zeven uur op.", "Я встаю о сьомій."],
  ["clk_11", "het is half acht", "it is half past seven (7:30)", "il est sept heures et demie", "зараз пів на восьму (7:30)", "السابعة والنصف", "🕢", "De bus komt om half acht.", "Автобус приїжджає о пів на восьму."],
  ["clk_12", "het is negen uur", "it is nine o'clock", "il est neuf heures", "зараз дев’ята година", "الساعة التاسعة", "🕘", "De les begint om negen uur.", "Урок починається о дев’ятій."],
  ["clk_13", "het is tien uur", "it is ten o'clock", "il est dix heures", "зараз десята година", "الساعة العاشرة", "🕙", "Om tien uur ga ik slapen.", "О десятій я лягаю спати."],
  ["clk_14", "het is kwart over acht", "it is quarter past eight (8:15)", "il est huit heures et quart", "зараз чверть на дев’яту (8:15)", "الثامنة والربع", "🕣", "Ik vertrek om kwart over acht.", "Я вирушаю о чверть на дев’яту."],
  ["clk_15", "het is kwart voor tien", "it is quarter to ten (9:45)", "il est dix heures moins le quart", "зараз за чверть десята (9:45)", "إلا ربع العاشرة", "🕤", "De winkel opent om kwart voor tien.", "Магазин відкривається за чверть десята."]
 ]),
 months:R([
  ["mon_1", "januari", "January", "janvier", "січень", "يناير", "❄️"],
  ["mon_2", "februari", "February", "février", "лютий", "فبراير", "❄️"],
  ["mon_3", "maart", "March", "mars", "березень", "مارس", "🌸"],
  ["mon_4", "april", "April", "avril", "квітень", "أبريل", "🌸"],
  ["mon_5", "mei", "May", "mai", "травень", "مايو", "🌸"],
  ["mon_6", "juni", "June", "juin", "червень", "يونيو", "☀️"],
  ["mon_7", "juli", "July", "juillet", "липень", "يوليو", "☀️"],
  ["mon_8", "augustus", "August", "août", "серпень", "أغسطس", "☀️"],
  ["mon_9", "september", "September", "septembre", "вересень", "سبتمبر", "🍂"],
  ["mon_10", "oktober", "October", "octobre", "жовтень", "أكتوبر", "🍂"],
  ["mon_11", "november", "November", "novembre", "листопад", "نوفمبر", "🍂"],
  ["mon_12", "december", "December", "décembre", "грудень", "ديسمبر", "❄️"]
 ]),
 colors:R([
  ["col_1", "rood", "red", "rouge", "червоний", "أحمر", dot("#E5484D"), "De bus is rood.", "Автобус червоний."],
  ["col_2", "blauw", "blue", "bleu", "синій", "أزرق", dot("#3B82F6"), "De lucht is blauw.", "Небо синє."],
  ["col_3", "groen", "green", "vert", "зелений", "أخضر", dot("#22A055"), "Het gras is groen.", "Трава зелена."],
  ["col_4", "geel", "yellow", "jaune", "жовтий", "أصفر", dot("#F2C94C"), "De banaan is geel.", "Банан жовтий."],
  ["col_5", "zwart", "black", "noir", "чорний", "أسود", dot("#111827"), "De kat is zwart.", "Кіт чорний."],
  ["col_6", "wit", "white", "blanc", "білий", "أبيض", dot("#FFFFFF"), "De sneeuw is wit.", "Сніг білий."],
  ["col_7", "oranje", "orange", "orange", "помаранчевий", "برتقالي", dot("#F2994A"), "De wortel is oranje.", "Морква помаранчева."],
  ["col_8", "paars", "purple", "violet", "фіолетовий", "بنفسجي", dot("#8B5CF6"), "De bloem is paars.", "Квітка фіолетова."],
  ["col_9", "roze", "pink", "rose", "рожевий", "وردي", dot("#F48FB1"), "De roos is roze.", "Троянда рожева."],
  ["col_10", "grijs", "grey", "gris", "сірий", "رمادي", dot("#9CA3AF"), "De muur is grijs.", "Стіна сіра."],
  ["col_11", "bruin", "brown", "brun", "коричневий", "بني", dot("#8B5E3C"), "Het brood is bruin.", "Хліб коричневий."]
 ]),
 adjectives:R([
  ["adj_1", "groot", "big", "grand", "великий", "كبير", "🐘", "Het huis is groot.", "Будинок великий."],
  ["adj_2", "klein", "small", "petit", "малий", "صغير", "🐜", "De kamer is klein.", "Кімната маленька."],
  ["adj_3", "goed", "good", "bon", "добрий / хороший", "جيد", "👍", "Dit is een goed boek.", "Це хороша книга."],
  ["adj_4", "slecht", "bad", "mauvais", "поганий", "سيئ", "👎", "Het weer is slecht.", "Погода погана."],
  ["adj_5", "nieuw", "new", "nouveau", "новий", "جديد", "🆕", "Ik heb een nieuwe fiets.", "У мене новий велосипед."],
  ["adj_6", "oud", "old", "vieux", "старий", "قديم", "👴", "Dit huis is oud.", "Цей будинок старий."],
  ["adj_7", "mooi", "beautiful", "beau", "красивий", "جميل", "🌸", "De tuin is mooi.", "Сад красивий."],
  ["adj_8", "lekker", "tasty / nice", "bon / délicieux", "смачний", "لذيذ", "😋", "De koffie is lekker.", "Кава смачна."],
  ["adj_9", "duur", "expensive", "cher", "дорогий", "غالٍ", "💸", "Dit is te duur.", "Це занадто дорого."],
  ["adj_10", "goedkoop", "cheap", "bon marché", "дешевий", "رخيص", "🏷️", "De appels zijn goedkoop.", "Яблука дешеві."],
  ["adj_11", "snel", "fast", "rapide", "швидкий", "سريع", "🐇", "De trein is snel.", "Потяг швидкий."],
  ["adj_12", "langzaam", "slow", "lent", "повільний", "بطيء", "🐢", "De bus is langzaam.", "Автобус повільний."],
  ["adj_13", "makkelijk", "easy", "facile", "легкий", "سهل", "😌", "De les is makkelijk.", "Урок легкий."],
  ["adj_14", "moeilijk", "difficult", "difficile", "складний", "صعب", "🧩", "Nederlands is moeilijk.", "Нідерландська складна."],
  ["adj_15", "blij", "happy", "content", "радий", "سعيد", "😀", "Ik ben blij.", "Я радий."],
  ["adj_16", "moe", "tired", "fatigué", "втомлений", "متعب", "😴", "Ik ben moe.", "Я втомлений."],
  ["adj_17", "ziek", "ill / sick", "malade", "хворий", "مريض", "🤒", "Hij is ziek.", "Він хворий."],
  ["adj_18", "open", "open", "ouvert", "відчинений", "مفتوح", "🔓", "De winkel is open.", "Магазин відчинений."],
  ["adj_19", "dicht", "closed", "fermé", "зачинений", "مغلق", "🔒", "De apotheek is dicht.", "Аптека зачинена."],
  ["adj_20", "aardig", "kind / nice", "aimable", "добрий / привітний", "لطيف", "😊", "Zij is erg aardig.", "Вона дуже добра."],
  ["adj_21", "vriendelijk", "friendly", "amical", "дружелюбний", "ودي", "🤝", "De mensen hier zijn vriendelijk.", "Люди тут дружелюбні."],
  ["adj_22", "lief", "sweet", "gentil", "милий", "حلو / لطيف", "❤️", "Wat een lief kind!", "Яка мила дитина!"],
  ["adj_23", "eerlijk", "honest", "honnête", "чесний", "صادق", "🤝", "Hij is een eerlijke man.", "Він чесна людина."],
  ["adj_24", "geduldig", "patient", "patient", "терплячий", "صبور", "⏳", "We moeten geduldig zijn.", "Ми маємо бути терплячими."],
  ["adj_25", "rustig", "quiet / calm", "calme", "спокійний", "هادئ", "🌿", "Ik woon in een rustige buurt.", "Я живу в спокійному районі."],
  ["adj_26", "slim", "smart", "intelligent", "розумний", "ذكي", "💡", "Dat is een slim idee.", "Це розумна ідея."],
  ["adj_27", "behulpzaam", "helpful", "serviable", "готовий допомогти", "متعاون", "🤲", "De buurman is erg behulpzaam.", "Сусід дуже готовий допомогти."]
 ]),
 home:R([
  ["hom_1", "de keuken", "kitchen", "la cuisine", "кухня", "المطبخ", "🍳", "Ik kook in de keuken.", "Я готую на кухні."],
  ["hom_2", "de slaapkamer", "bedroom", "la chambre", "спальня", "غرفة النوم", "😴", "De slaapkamer is klein.", "Спальня маленька."],
  ["hom_3", "de badkamer", "bathroom", "la salle de bain", "ванна кімната", "الحمّام", "🛁", "De badkamer is schoon.", "Ванна кімната чиста."],
  ["hom_4", "de woonkamer", "living room", "le salon", "вітальня", "غرفة المعيشة", "🛋️", "De woonkamer is groot.", "Вітальня велика."],
  ["hom_5", "het toilet", "toilet", "les toilettes", "туалет", "المرحاض", "🚽", "Waar is het toilet?", "Де туалет?"],
  ["hom_6", "de tuin", "garden", "le jardin", "сад", "الحديقة", "🌳", "De tuin is mooi.", "Сад гарний."],
  ["hom_7", "de deur", "door", "la porte", "двері", "الباب", "🚪", "Doe de deur dicht.", "Зачини двері."],
  ["hom_8", "het bed", "bed", "le lit", "ліжко", "السرير", "🛏️", "Het bed is zacht.", "Ліжко м’яке."],
  ["hom_9", "de tafel", "table", "la table", "стіл", "الطاولة", "🍽️", "De tafel is rond.", "Стіл круглий."],
  ["hom_10", "de koelkast", "fridge", "le réfrigérateur", "холодильник", "الثلاجة", "🧊", "De melk staat in de koelkast.", "Молоко стоїть у холодильнику."],
  ["hom_11", "de lamp", "lamp", "la lampe", "лампа", "المصباح", "💡", "Doe de lamp aan.", "Увімкни лампу."],
  ["hom_12", "de sleutel", "key", "la clé", "ключ", "المفتاح", "🔑", "Waar is mijn sleutel?", "Де мій ключ?"],
  ["hom_13", "het appartement", "apartment", "l'appartement", "квартира", "الشقة", "🏢", "Ons appartement is klein.", "Наша квартира маленька."],
  ["hom_14", "de buurman", "neighbor (male)", "le voisin", "сусід", "جار", "👨", "Mijn buurman is vriendelijk.", "Мій сусід дружелюбний."],
  ["hom_15", "de buurvrouw", "neighbor (female)", "la voisine", "сусідка", "جارة", "👩", "De buurvrouw helpt mij.", "Сусідка допомагає мені."],
  ["hom_16", "de buren", "neighbors", "les voisins", "сусіди", "الجيران", "🧑‍🤝‍🧑", "Onze buren zijn aardig.", "Наші сусіди добрі."],
  ["hom_17", "de buurt", "neighborhood", "le quartier", "район", "حي", "🏘️", "Ik woon in een gezellige buurt.", "Я живу в затишному районі."]
 ]),
 body:R([
  ["bod_1", "het hoofd", "head", "la tête", "голова", "الرأس", "👤", "Mijn hoofd doet pijn.", "У мене болить голова."],
  ["bod_2", "het gezicht", "face", "le visage", "обличчя", "الوجه", "🙂", "Was je gezicht.", "Умий обличчя."],
  ["bod_3", "het oog", "eye", "l'œil", "око", "العين", "👁️", "Mijn oog doet pijn.", "У мене болить око."],
  ["bod_4", "het oor", "ear", "l'oreille", "вухо", "الأذن", "👂", "Mijn oor doet pijn.", "У мене болить вухо."],
  ["bod_5", "de neus", "nose", "le nez", "ніс", "الأنف", "👃", "Ik heb een kleine neus.", "У мене маленький ніс."],
  ["bod_6", "de mond", "mouth", "la bouche", "рот", "الفم", "👄", "Doe je mond open.", "Відкрий рот."],
  ["bod_7", "de tand", "tooth", "la dent", "зуб", "السن", "🦷", "Mijn tand doet pijn.", "У мене болить зуб."],
  ["bod_8", "de hand", "hand", "la main", "рука (кисть)", "اليد", "✋", "Geef mij je hand.", "Дай мені свою руку."],
  ["bod_9", "de arm", "arm", "le bras", "рука (від плеча)", "الذراع", "💪", "Mijn arm doet pijn.", "У мене болить рука."],
  ["bod_10", "het been", "leg", "la jambe", "нога", "الساق / الرجل", "🦵", "Mijn been doet pijn.", "У мене болить нога."],
  ["bod_11", "de voet", "foot", "le pied", "стопа", "القدم", "🦶", "Mijn voet doet pijn.", "У мене болить стопа."],
  ["bod_12", "het hart", "heart", "le cœur", "серце", "القلب", "❤️", "Mijn hart klopt snel.", "Моє серце б’ється швидко."],
  ["bod_13", "het lichaam", "body", "le corps", "тіло", "الجسم", "🧍", "Sport is goed voor je lichaam.", "Спорт корисний для тіла."],
  ["bod_14", "de schouder", "shoulder", "l'épaule", "плече", "الكتف", "🤷", "Mijn schouder doet pijn.", "У мене болить плече."],
  ["bod_15", "de buik", "belly", "le ventre", "живіт", "البطن", "🫃", "Ik heb pijn in mijn buik.", "У мене болить живіт."],
  ["bod_16", "de rug", "back", "le dos", "спина", "الظهر", "🧎", "Mijn rug doet pijn.", "У мене болить спина."],
  ["bod_17", "de knie", "knee", "le genou", "коліно", "الركبة", "🦵", "Ik heb twee knieën.", "У мене два коліна."],
  ["bod_18", "de vinger", "finger", "le doigt", "палець (на руці)", "الإصبع", "☝️", "Ik heb tien vingers.", "У мене десять пальців."],
  ["bod_19", "de teen", "toe", "l'orteil", "палець (на нозі)", "إصبع القدم", "🦶", "Mijn teen doet pijn.", "У мене болить палець на нозі."],
  ["bod_20", "de keel", "throat", "la gorge", "горло", "الحلق", "🗣️", "Ik heb pijn in mijn keel.", "У мене болить горло."]
 ]),
 ex8:R([
  ["course_ex8_1","het huishouden doen","to do the housework","faire le ménage","вести господарство","القيام بأعمال المنزل","🏠","Hij doet het huishouden.","Він веде господарство."],
  ["course_ex8_2","sporten","to do sport","faire du sport","займатися спортом","ممارسة الرياضة","🏃","Mijn broer sport elke dag.","Мій брат щодня займається спортом."],
  ["course_ex8_3","relaxen","to relax","se détendre","відпочивати","الاسترخاء","🛋️","Op zondag relax ik.","У неділю я відпочиваю."],
  ["course_ex8_4","werkloos","unemployed","au chômage","безробітний","عاطل عن العمل","📄","John is werkloos.","Джон безробітний."],
  ["course_ex8_5","studeren","to study","étudier","навчатися","يدرس","📚","Hua studeert Nederlands.","Хуа вивчає нідерландську."],
  ["course_ex8_6","thuiskomen","to come home","rentrer à la maison","приходити додому","يعود إلى البيت","🏡","Hij komt om kwart voor zes thuis.","Він приходить додому о 17:45."],
  ["course_ex8_7","naar school brengen","to take to school","emmener à l'école","відводити до школи","يوصل إلى المدرسة","🎒","Zij brengt haar dochter om half negen naar school.","Вона відводить доньку до школи о пів на дев’яту."],
  ["course_ex8_8","van school halen","to pick up from school","chercher à l'école","забирати зі школи","يأخذ من المدرسة","🚸","Hij haalt zijn zoon om half vier van school.","Він забирає сина зі школи о пів на четверту."],
  ["course_ex8_9","werk hebben","to have a job","avoir du travail","мати роботу","لديه عمل","💼","Zij heeft geen werk.","У неї немає роботи."],
  ["course_ex8_10","tv-kijken","to watch TV","regarder la télé","дивитися телевізор","يشاهد التلفاز","📺","Hij kijkt graag tv.","Він любить дивитися телевізор."],
  ["course_ex8_11","de bus nemen","to take the bus","prendre le bus","їхати автобусом","يركب الحافلة","🚌","Jana neemt elke dag de bus.","Яна щодня їздить автобусом."],
  ["course_ex8_12","een douche nemen","to take a shower","prendre une douche","приймати душ","يستحم","🚿","Emilio neemt niet elke dag een douche.","Еміліо не щодня приймає душ."],
  ["course_ex8_13","de badkamer","bathroom","la salle de bain","ванна кімната","الحمّام","🛁","Dan gaat hij naar de badkamer.","Потім він іде у ванну кімнату."],
  ["course_ex8_14","de firma","company","l'entreprise","фірма","الشركة","🏢","Ali werkt voor de firma Saniwel.","Алі працює на фірму «Saniwel»."],
  ["course_ex8_15","het nieuws","news","les infos","новини","الأخبار","📰","Hij kijkt naar het nieuws op zijn laptop.","Він дивиться новини на ноутбуці."],
  ["course_ex8_16","de laptop","laptop","l'ordinateur portable","ноутбук","الحاسوب المحمول","💻","Ik werk op mijn laptop.","Я працюю на ноутбуці."],
  ["course_ex8_17","Wablief?","Pardon? (BE)","Pardon ? (BE)","Перепрошую? Що ви сказали?","عفوًا؟ ماذا قلت؟","❓","Wablief? Kun je dat herhalen, alsjeblieft?","Перепрошую? Можеш повторити, будь ласка?"],
  ["course_ex8_18","de was doen","to do the laundry","faire la lessive","прати","غسل الملابس","🧺","Joke doet de was.","Йоке пере білизну."],
  ["course_ex8_19","stofzuigen","to vacuum","passer l'aspirateur","пилососити","يكنس بالمكنسة الكهربائية","🧹","Ik ben aan het stofzuigen.","Я зараз пилососю."],
  ["course_ex8_20","strijken","to iron","repasser","прасувати","يكوي","👕","Ik strijk niet graag.","Я не люблю прасувати."]
 ]),
 ex9:R([
  ["course_ex9_1","de markt – de markten","market","le marché","ринок","السوق","🧺","Ik ga morgenvroeg naar de markt.","Завтра рано-вранці я йду на ринок."],
  ["course_ex9_2","de stad – de steden","city","la ville","місто","المدينة","🏙️","Gent is een mooie stad.","Гент — гарне місто."],
  ["course_ex9_3","de plaats – de plaatsen","place","l'endroit","місце","المكان","📍","Het park is een mooie plaats.","Парк — гарне місце."],
  ["course_ex9_4","het museum – de musea","museum","le musée","музей","المتحف","🏛️","Het museum is op maandag dicht.","У понеділок музей зачинений."],
  ["course_ex9_5","het winkelcentrum","shopping centre","le centre commercial","торговий центр","مركز التسوق","🛍️","We gaan naar het winkelcentrum.","Ми йдемо в торговий центр."],
  ["course_ex9_6","de tramhalte","tram stop","l'arrêt de tram","трамвайна зупинка","موقف الترام","🚋","Ga rechtdoor tot aan de tramhalte.","Іди прямо до трамвайної зупинки."],
  ["course_ex9_7","de bushalte","bus stop","l'arrêt de bus","автобусна зупинка","موقف الحافلة","🚏","We spreken af aan de bushalte.","Зустрічаємося на автобусній зупинці."],
  ["course_ex9_8","de route","route","l'itinéraire","маршрут","الطريق","🗺️","Ik zoek de route op Google Maps.","Я шукаю маршрут у Google Maps."],
  ["course_ex9_9","de sms – de sms'en","text message","le SMS","смс","الرسالة القصيرة","📱","Ik stuur elke dag een sms naar mijn mama.","Я щодня надсилаю мамі смс."],
  ["course_ex9_10","het bericht – de berichten","message","le message","повідомлення","الرسالة","💬","Stuur een bericht naar je man.","Надішли повідомлення своєму чоловікові."],
  ["course_ex9_11","de bloem – de bloemen","flower","la fleur","квітка","الزهرة","🌷","Ik neem bloemen mee voor jou.","Я принесу тобі квіти."],
  ["course_ex9_12","een bos bloemen","a bunch of flowers","un bouquet de fleurs","букет квітів","باقة زهور","💐","Ik koop een bos bloemen.","Я купую букет квітів."],
  ["course_ex9_13","de praline – de pralines","praline","la praline","цукерка-праліне","الحلوى البرالين","🍫","Hij neemt pralines mee voor haar.","Він приносить їй праліне."],
  ["course_ex9_14","meegaan","to come along","venir avec","йти разом","يذهب مع","👫","Ga je mee wandelen?","Підеш зі мною погуляти?"],
  ["course_ex9_15","op bezoek gaan","to go visiting","rendre visite","йти в гості","يذهب في زيارة","🚪","Zondag gaan we op bezoek bij oma.","У неділю ми йдемо в гості до бабусі."],
  ["course_ex9_16","morgenvroeg","tomorrow morning (early)","demain matin tôt","завтра рано-вранці","غدًا صباحًا باكرًا","🌅","Ik ga morgenvroeg naar de markt.","Завтра рано-вранці я йду на ринок."],
  ["course_ex9_17","morgenmiddag","tomorrow afternoon","demain après-midi","завтра вдень","غدًا بعد الظهر","🌤️","Morgenmiddag heb ik les.","Завтра вдень у мене урок."],
  ["course_ex9_18","morgenavond","tomorrow evening","demain soir","завтра ввечері","غدًا مساءً","🌙","Morgenavond ga ik naar de cinema.","Завтра ввечері я йду в кіно."],
  ["course_ex9_19","zaterdagmorgen","Saturday morning","samedi matin","у суботу вранці","صباح السبت","☀️","Zaterdagmorgen ga ik zwemmen.","У суботу вранці я йду плавати."],
  ["course_ex9_20","zaterdagmiddag","Saturday afternoon","samedi après-midi","у суботу вдень","بعد ظهر السبت","🌤️","Zaterdagmiddag werk ik in de tuin.","У суботу вдень я працюю в саду."],
  ["course_ex9_21","zaterdagavond","Saturday evening","samedi soir","у суботу ввечері","مساء السبت","🌃","Ik ga zaterdagavond naar de cinema.","У суботу ввечері я йду в кіно."],
  ["course_ex9_22","Ga linksaf.","Turn left.","Tourne à gauche.","Поверни ліворуч.","انعطف يسارًا.","⬅️","Ga linksaf aan de school.","Біля школи поверни ліворуч."],
  ["course_ex9_23","Ga rechtsaf.","Turn right.","Tourne à droite.","Поверни праворуч.","انعطف يمينًا.","➡️","Ga rechtsaf aan de bushalte.","Біля зупинки поверни праворуч."],
  ["course_ex9_24","Ga rechtdoor.","Go straight on.","Va tout droit.","Іди прямо.","امشِ مباشرة.","⬆️","Ga rechtdoor tot aan de bushalte.","Іди прямо до автобусної зупинки."],
  ["course_ex9_25","Ik ben moe.","I'm tired.","Je suis fatigué.","Я втомився.","أنا متعب.","😴","Het spijt me, maar ik ben moe.","Вибач, але я втомився."],
  ["course_ex9_26","Ja, dat is goed!","Yes, that's fine!","Oui, d'accord !","Так, добре!","نعم، حسنًا!","👍","Ga je mee? — Ja, dat is goed!","Підеш зі мною? — Так, добре!"],
  ["course_ex9_27","Hoe laat spreken we af?","What time shall we meet?","À quelle heure on se voit ?","О котрій зустрінемося?","في أي ساعة نلتقي؟","🕖","Hoe laat spreken we af? — Om half acht.","О котрій зустрінемося? — О пів на восьму."],
  ["course_ex9_28","Ik ben aan het lezen.","I'm reading (right now).","Je suis en train de lire.","Я зараз читаю.","أنا أقرأ الآن.","📖","Ik kan niet, want ik ben aan het koken.","Я не можу, бо зараз готую."],
  ["course_ex9_29","trouwen","to get married","se marier","одружуватися","يتزوج","💍","Victor en Marie gaan trouwen.","Віктор і Марі одружуються."],
  ["course_ex9_30","het huwelijk","wedding, marriage","le mariage","весілля, шлюб","الزواج","💒","Proficiat met jullie huwelijk!","Вітаю з весіллям!"],
  ["course_ex9_31","het dansfeest","dance party","la soirée dansante","вечірка з танцями","حفلة الرقص","💃","Het dansfeest begint om 20 uur.","Вечірка з танцями починається о 20:00."],
  ["course_ex9_32","verjaren","to have a birthday","fêter son anniversaire","святкувати день народження","يحتفل بعيد ميلاده","🎂","Rita verjaart op 3 juni.","У Ріти день народження 3 червня."],
  ["course_ex9_33","Bedankt voor de uitnodiging.","Thanks for the invitation.","Merci pour l'invitation.","Дякую за запрошення.","شكرًا على الدعوة.","✉️","Bedankt voor de uitnodiging, ik kom graag.","Дякую за запрошення, я з радістю прийду."]
 ]),
 ex10:R([
  ["course_ex10_1","het antibioticum – de antibiotica","antibiotic","l'antibiotique","антибіотик","المضاد الحيوي","💊","De dokter schrijft een antibioticum voor.","Лікар виписує антибіотик."],
  ["course_ex10_2","de hoestsiroop","cough syrup","le sirop contre la toux","сироп від кашлю","شراب السعال","🧴","Neem de hoestsiroop in voor je gaat slapen.","Прийми сироп від кашлю перед сном."],
  ["course_ex10_3","het tablet – de tabletten","tablet","le comprimé","таблетка","القرص","💊","Neem een tablet na de maaltijd.","Прийми таблетку після їжі."],
  ["course_ex10_4","de neusspray","nasal spray","le spray nasal","спрей для носа","بخاخ الأنف","👃","Gebruik de neusspray twee keer per dag.","Користуйся спреєм для носа двічі на день."],
  ["course_ex10_5","hoesten","to cough","tousser","кашляти","يسعل","😷","Ik moet veel hoesten.","Я сильно кашляю."],
  ["course_ex10_6","niezen","to sneeze","éternuer","чхати","يعطس","🤧","Ik moet veel niezen.","Я часто чхаю."],
  ["course_ex10_7","aandoen","to put on","mettre","вдягати","يلبس","🧥","Sam doet zijn jas aan.","Сем вдягає куртку."],
  ["course_ex10_8","uitdoen","to take off","enlever","знімати","يخلع","👕","Mark doet zijn hemd uit.","Марк знімає сорочку."],
  ["course_ex10_9","inademen","to breathe in","inspirer","вдихати","يستنشق","🌬️","Ik adem diep in.","Я глибоко вдихаю."],
  ["course_ex10_10","uitademen","to breathe out","expirer","видихати","يزفر","💨","Daarna adem ik langzaam uit.","Потім я повільно видихаю."],
  ["course_ex10_11","innemen","to take (medicine)","prendre (un médicament)","приймати (ліки)","يتناول (الدواء)","💊","Ik neem een tablet voor de maaltijd in.","Я приймаю таблетку перед їжею."],
  ["course_ex10_12","uitsteken","to stick out","tirer (la langue)","висувати (язик)","يُخرج (اللسان)","👅","Bij de dokter steek ik mijn tong uit.","У лікаря я висуваю язик."],
  ["course_ex10_13","het voorschrift","prescription","l'ordonnance","рецепт","الوصفة الطبية","📝","Dit medicijn is zonder voorschrift.","Ці ліки продаються без рецепта."],
  ["course_ex10_14","met voorschrift – zonder voorschrift","with / without prescription","avec / sans ordonnance","за рецептом / без рецепта","بوصفة / بدون وصفة","📋","Paracetamol is zonder voorschrift.","Парацетамол продається без рецепта."],
  ["course_ex10_15","de griep","flu","la grippe","грип","الإنفلونزا","🤒","Ik heb griep en ik blijf thuis.","У мене грип, і я лишаюся вдома."],
  ["course_ex10_16","de keelontsteking","throat infection","l'angine","ангіна, запалення горла","التهاب الحلق",KT_IMG.keelpijn,"Hij heeft een keelontsteking.","У нього запалення горла."],
  ["course_ex10_17","de bronchitis","bronchitis","la bronchite","бронхіт","التهاب الشعب الهوائية","🫁","Meneer Janssens heeft een bronchitis.","У пана Янссенса бронхіт."],
  ["course_ex10_18","de zuigtablet – de zuigtabletten","lozenge","la pastille","льодяник для смоктання","قرص المص","🍬","Zuigtabletten helpen tegen keelpijn.","Льодяники допомагають від болю в горлі."],
  ["course_ex10_19","de eetlepel","tablespoon","la cuillère à soupe","столова ложка","ملعقة كبيرة","🥄","Neem drie keer per dag een eetlepel.","Приймай по столовій ложці тричі на день."],
  ["course_ex10_20","het hemd","shirt","la chemise","сорочка","القميص","👔","Doe uw hemd maar even uit.","Зніміть, будь ласка, сорочку."],
  ["course_ex10_21","de tong","tongue","la langue","язик","اللسان","👅","Steek je tong eens uit!","Покажи язик!"],
  ["course_ex10_22","Zeg eens aaa!","Say aah!","Dites « aaa » !","Скажи «а-а-а»!","قل آآآ!","🩺","Doe je mond open. Zeg eens aaa!","Відкрий рот. Скажи «а-а-а»!"],
  ["course_ex10_23","Adem diep in en uit.","Breathe in and out deeply.","Inspirez et expirez profondément.","Глибоко вдихни й видихни.","خذ نفسًا عميقًا وأخرجه.","🌬️","Adem eens diep in en uit.","Глибоко вдихни й видихни."],
  ["course_ex10_24","volwassenen","adults","adultes","дорослі","البالغون","🧑","Volwassenen: maximaal 4 tabletten per dag.","Дорослим: максимум 4 таблетки на день."],
  ["course_ex10_25","maximaal","at most","au maximum","максимум","كحد أقصى","⬆️","Maximaal 4 x per dag 1 tablet.","Максимум 4 рази на день по 1 таблетці."],
  ["course_ex10_26","minimaal","at least","au minimum","щонайменше","على الأقل","⬇️","Minimaal 4 uur tussen 2 innames.","Щонайменше 4 години між двома прийомами."],
  ["course_ex10_27","drie keer per dag","three times a day","trois fois par jour","тричі на день","ثلاث مرات في اليوم","🔁","Neem de siroop drie keer per dag.","Приймай сироп тричі на день."],
  ["course_ex10_28","voor / tijdens / na de maaltijd","before / during / after the meal","avant / pendant / après le repas","до / під час / після їжі","قبل / أثناء / بعد الوجبة","🍽️","Neem een tablet na de maaltijd.","Прийми таблетку після їжі."],
  ["course_ex10_29","de apotheek – de apotheken","pharmacy","la pharmacie","аптека","الصيدلية","🏥","Ik koop hoestsiroop in de apotheek.","Я купую сироп від кашлю в аптеці."],
  ["course_ex10_30","het medicijn – de medicijnen","medicine","le médicament","ліки","الدواء","💊","Neemt u medicijnen?","Ви приймаєте ліки?"]
 ]),
 ex11:R([
  ["course_ex11_1","het bestek","cutlery","les couverts","столові прибори","أدوات المائدة","🍴","Het bestek ligt op tafel.","Прибори лежать на столі."],
  ["course_ex11_2","het mes – de messen","knife","le couteau","ніж","السكين","🔪","Ik snij het brood met een mes.","Я ріжу хліб ножем."],
  ["course_ex11_3","de lepel – de lepels","spoon","la cuillère","ложка","الملعقة","🥄","Ik eet soep met een lepel.","Я їм суп ложкою."],
  ["course_ex11_4","de vork – de vorken","fork","la fourchette","виделка","الشوكة","🍴","Waar is mijn vork?","Де моя виделка?"],
  ["course_ex11_5","het servies","dishes, crockery","la vaisselle","посуд (тарілки, чашки)","أطباق المائدة","🍽️","Het servies is wit.","Посуд білий."],
  ["course_ex11_6","het bord – de borden","plate","l'assiette","тарілка","الصحن","🍽️","Zet de borden op tafel.","Постав тарілки на стіл."],
  ["course_ex11_7","de kop – de koppen","cup","la tasse","чашка","الفنجان","☕","Ik drink een kop koffie.","Я п’ю чашку кави."],
  ["course_ex11_8","de kom – de kommen","bowl","le bol","миска","الوعاء","🥣","Ik eet muesli uit een kom.","Я їм мюслі з миски."],
  ["course_ex11_9","het ontbijt","breakfast","le petit-déjeuner","сніданок","الفطور","🍳","Wat eet je bij het ontbijt?","Що ти їси на сніданок?"],
  ["course_ex11_10","het middageten / de lunch","lunch","le déjeuner","обід","الغداء","🥪","Als middageten eet ik een broodje.","На обід я їм булочку."],
  ["course_ex11_11","het avondeten","dinner","le dîner","вечеря","العشاء","🍲","Het avondeten is om 18 uur.","Вечеря о 18:00."],
  ["course_ex11_12","lunchen","to have lunch","déjeuner","обідати","يتناول الغداء","🥗","’s Middags lunch ik op het werk.","Удень я обідаю на роботі."],
  ["course_ex11_13","de voeding","food, nutrition","l'alimentation","харчування","التغذية","🥦","Gezonde voeding is belangrijk.","Здорове харчування — це важливо."],
  ["course_ex11_14","het zoet beleg","sweet spread","la garniture sucrée","солодка начинка для бутерброда","الحشوة الحلوة","🍓","Ik eet ’s morgens een boterham met zoet beleg.","Уранці я їм бутерброд із солодкою начинкою."],
  ["course_ex11_15","het hartig beleg","savoury filling","la garniture salée","солона начинка для бутерброда","الحشوة المالحة","🧀","Ik eet ’s middags een boterham met hartig beleg.","Удень я їм бутерброд із солоною начинкою."],
  ["course_ex11_16","de confituur","jam","la confiture","варення, джем","المربى","🍓","Ik eet brood met confituur.","Я їм хліб із варенням."],
  ["course_ex11_17","de choco","chocolate spread","la pâte à tartiner","шоколадна паста","معجون الشوكولاتة","🍫","De kinderen eten graag choco.","Діти люблять шоколадну пасту."],
  ["course_ex11_18","de hesp","ham (BE)","le jambon","шинка","لحم الخنزير المدخن","🥓","Een broodje met kaas en hesp, alstublieft.","Булочку з сиром і шинкою, будь ласка."],
  ["course_ex11_19","de hummus","hummus","le houmous","хумус","الحمص","🫘","Ik eet graag hummus.","Я люблю хумус."],
  ["course_ex11_20","de salami","salami","le salami","салямі","السلامي","🍕","Ik vind salami niet lekker.","Мені не смакує салямі."],
  ["course_ex11_21","de melkproducten","dairy products","les produits laitiers","молочні продукти","منتجات الألبان","🥛","Kaas en yoghurt zijn melkproducten.","Сир і йогурт — молочні продукти."],
  ["course_ex11_22","de yoghurt","yoghurt","le yaourt","йогурт","الزبادي","🥛","Ik eet yoghurt met fruit.","Я їм йогурт із фруктами."],
  ["course_ex11_23","de boter","butter","le beurre","масло","الزبدة","🧈","Ik eet brood met boter.","Я їм хліб із маслом."],
  ["course_ex11_24","de margarine","margarine","la margarine","маргарин","المارجرين","🧈","Ik eet geen margarine.","Я не їм маргарину."],
  ["course_ex11_25","de cornflakes","cornflakes","les corn-flakes","кукурудзяні пластівці","رقائق الذرة","🥣","Mijn zoon eet cornflakes met melk.","Мій син їсть пластівці з молоком."],
  ["course_ex11_26","de havermout","oatmeal","les flocons d'avoine","вівсянка","الشوفان","🥣","Ik eet havermout als ontbijt.","На сніданок я їм вівсянку."],
  ["course_ex11_27","de muesli","muesli","le muesli","мюслі","الموسلي","🥣","Muesli met yoghurt is gezond.","Мюслі з йогуртом — корисні."],
  ["course_ex11_28","het volkorenbrood","wholemeal bread","le pain complet","цільнозерновий хліб","خبز القمح الكامل","🍞","Volkorenbrood is gezond.","Цільнозерновий хліб корисний."],
  ["course_ex11_29","het wit brood","white bread","le pain blanc","білий хліб","الخبز الأبيض","🍞","Ik vind wit brood lekker.","Мені смакує білий хліб."],
  ["course_ex11_30","de boterham – de boterhammen","slice of bread, sandwich","la tartine","скибка хліба, бутерброд","شريحة خبز","🥪","Ik neem twee boterhammen mee naar het werk.","Я беру на роботу два бутерброди."],
  ["course_ex11_31","het broodje – de broodjes","bread roll","le petit pain","булочка","الخبز الصغير","🥖","Mag ik een broodje met kaas?","Можна булочку з сиром?"],
  ["course_ex11_32","de drank – de dranken","drink","la boisson","напій","المشروب","🥤","Welke dranken zijn gezond?","Які напої корисні?"],
  ["course_ex11_33","de frisdrank","soft drink","la boisson gazeuse","газований напій","المشروب الغازي","🥤","Je moet minder frisdrank drinken.","Тобі треба пити менше газованих напоїв."],
  ["course_ex11_34","het ei – de eieren","egg","l'œuf","яйце","البيضة","🥚","Ik eet ’s morgens een ei.","Уранці я їм яйце."],
  ["course_ex11_35","de mayonaise","mayonnaise","la mayonnaise","майонез","المايونيز","🫙","Frieten met mayonaise zijn ongezond.","Картопля фрі з майонезом шкідлива."],
  ["course_ex11_36","het koekje – de koekjes","biscuit, cookie","le biscuit","печиво","البسكويت","🍪","Hij eet te veel koekjes.","Він їсть забагато печива."],
  ["course_ex11_37","de friet – de frieten","chip, fry","la frite","картопля фрі","البطاطس المقلية","🍟","Ik eet elke vrijdag frieten.","Щоп’ятниці я їм картоплю фрі."],
  ["course_ex11_38","het dessert – de desserts","dessert","le dessert","десерт","الحلوى","🍮","Als dessert eet ik fruit.","На десерт я їм фрукти."],
  ["course_ex11_39","minder ← weinig – veel → meer","less ← little – a lot → more","moins ← peu – beaucoup → plus","менше ← мало – багато → більше","أقل ← قليل – كثير → أكثر","🍪","Ik eet weinig groenten. Je moet meer groenten eten.","Я їм мало овочів. Тобі треба їсти більше овочів."],
  ["course_ex11_40","hartig","savoury","salé","солоний, пікантний","مالح","🧂","Ik eet graag hartig beleg.","Я люблю солону начинку."],
  ["course_ex11_41","met (+) – zonder (−)","with – without","avec – sans","з – без","مع – بدون","➕","Andrei drinkt koffie zonder melk.","Андрій п’є каву без молока."],
  ["course_ex11_42","nooit – soms – vaak – meestal – altijd","never – sometimes – often – usually – always","jamais – parfois – souvent – généralement – toujours","ніколи – іноді – часто – зазвичай – завжди","أبدًا – أحيانًا – غالبًا – عادةً – دائمًا","📊","Ik drink nooit cola. Ik eet meestal thuis.","Я ніколи не п’ю колу. Я зазвичай їм удома."],
  ["course_ex11_43","dikwijls","often","souvent","часто","كثيرًا","🔁","Ik eet dikwijls soep.","Я часто їм суп."],
  ["course_ex11_44","Voor mij een koffie, alstublieft.","A coffee for me, please.","Pour moi un café, s'il vous plaît.","Мені каву, будь ласка.","قهوة لي من فضلك.","☕","Voor mij een koffie, alstublieft. — Met melk?","Мені каву, будь ласка. — З молоком?"],
  ["course_ex11_45","iets lekker vinden","to like (food)","trouver bon","вважати смачним, смакувати","يجد الشيء لذيذًا","😋","Ik vind koffie lekker. Anna vindt koffie niet lekker.","Мені смакує кава. Анні кава не смакує."]
 ]),
 lichaammv:R([
  ["mv_1","de arm → de armen","arm → arms","le bras → les bras","рука → руки","الذراع ← الأذرع","💪","Ik heb pijn aan mijn armen.","У мене болять руки."],
  ["mv_2","de hand → de handen","hand → hands","la main → les mains","кисть → кисті","اليد ← الأيدي","✋","Was je handen!","Помий руки!"],
  ["mv_3","de voet → de voeten","foot → feet","le pied → les pieds","стопа → стопи","القدم ← الأقدام","🦶","Mijn voeten zijn koud.","У мене холодні ноги."],
  ["mv_4","de tand → de tanden","tooth → teeth","la dent → les dents","зуб → зуби","السن ← الأسنان","🦷","Ik poets mijn tanden.","Я чищу зуби."],
  ["mv_5","de knie → de knieën","knee → knees","le genou → les genoux","коліно → коліна","الركبة ← الركب","🦵","Mijn knieën doen pijn.","У мене болять коліна."],
  ["mv_6","de neus → de neuzen","nose → noses","le nez → les nez","ніс → носи","الأنف ← الأنوف","👃","Clowns hebben rode neuzen.","У клоунів червоні носи."],
  ["mv_7","de rug → de ruggen","back → backs","le dos → les dos","спина → спини","الظهر ← الظهور","🧍","Veel mensen hebben pijn in hun rug.","У багатьох людей болить спина."],
  ["mv_8","de teen → de tenen","toe → toes","l'orteil → les orteils","палець ноги → пальці ніг","إصبع القدم ← أصابع القدم","🦶","Ik heb tien tenen.","У мене десять пальців на ногах."],
  ["mv_9","de schouder → de schouders","shoulder → shoulders","l'épaule → les épaules","плече → плечі","الكتف ← الأكتاف","🤷","Mijn schouders zijn moe.","Мої плечі втомилися."],
  ["mv_10","de vinger → de vingers","finger → fingers","le doigt → les doigts","палець → пальці","الإصبع ← الأصابع","☝️","Ik tel op mijn vingers.","Я рахую на пальцях."],
  ["mv_11","de buik → de buiken","belly → bellies","le ventre → les ventres","живіт → животи","البطن ← البطون","🫃","De kinderen hebben volle buiken.","У дітей повні животики."],
  ["mv_12","het oog → de ogen","eye → eyes","l'œil → les yeux","око → очі","العين ← العيون","👁️","Ze heeft blauwe ogen.","У неї блакитні очі."],
  ["mv_13","het oor → de oren","ear → ears","l'oreille → les oreilles","вухо → вуха","الأذن ← الآذان","👂","Een konijn heeft lange oren.","У кролика довгі вуха."],
  ["mv_14","het been → de benen","leg → legs","la jambe → les jambes","нога → ноги","الساق ← السيقان","🦵","Na het fietsen doen mijn benen pijn.","Після велосипеда в мене болять ноги."],
  ["mv_15","het hoofd → de hoofden","head → heads","la tête → les têtes","голова → голови","الرأس ← الرؤوس","👤","Alle hoofden draaien om.","Усі голови повертаються."],
  ["mv_16","het lichaam → de lichamen","body → bodies","le corps → les corps","тіло → тіла","الجسم ← الأجسام","🧍","Sport is goed voor het lichaam.","Спорт корисний для тіла."],
  ["mv_17","de wang → de wangen","cheek → cheeks","la joue → les joues","щока → щоки","الخد ← الخدود","😊","Het kind heeft rode wangen.","У дитини червоні щоки."],
 ]),
 klachten:R([
  ["kl_1","Ik moet hoesten.","I have to cough.","Je dois tousser.","Я кашляю (мене бере кашель).","أحتاج أن أسعل.","😷","'s Nachts moet ik veel hoesten.","Уночі я сильно кашляю."],
  ["kl_2","Ik moet niezen.","I have to sneeze.","Je dois éternuer.","Я чхаю.","أحتاج أن أعطس.","🤧","In de lente moet ik vaak niezen.","Навесні я часто чхаю."],
  ["kl_3","Ik heb buikpijn.","I have a stomach ache.","J'ai mal au ventre.","У мене болить живіт.","لدي ألم في البطن.",KT_IMG.buikpijn,"Na het eten heb ik buikpijn.","Після їжі в мене болить живіт."],
  ["kl_4","Ik heb oorpijn.","I have an earache.","J'ai mal à l'oreille.","У мене болить вухо.","لدي ألم في الأذن.",KT_IMG.oorpijn,"Mijn zoon heeft oorpijn.","У мого сина болить вухо."],
  ["kl_5","Ik heb rugpijn.","I have back pain.","J'ai mal au dos.","У мене болить спина.","لدي ألم في الظهر.",KT_IMG.rug,"Van het werk heb ik rugpijn.","Від роботи в мене болить спина."],
  ["kl_6","Ik heb tandpijn.","I have toothache.","J'ai mal aux dents.","У мене болить зуб.","لدي ألم في الأسنان.","🦷","Ik heb tandpijn, ik bel de tandarts.","У мене болить зуб, я дзвоню стоматологу."],
  ["kl_7","Ik heb keelpijn.","I have a sore throat.","J'ai mal à la gorge.","У мене болить горло.","لدي ألم في الحلق.",KT_IMG.keelpijn,"Met keelpijn drink ik thee met honing.","Коли болить горло, я п’ю чай з медом."],
  ["kl_8","Ik heb hoofdpijn.","I have a headache.","J'ai mal à la tête.","У мене болить голова.","لدي صداع.",KT_IMG.hoofdpijn,"Ik heb hoofdpijn van de computer.","У мене болить голова від комп’ютера."],
  ["kl_9","Ik ben verkouden.","I have a cold.","Je suis enrhumé.","Я застудився.","أنا مصاب بالزكام.","🤧","Ik ben verkouden en ik blijf thuis.","Я застудився і лишаюся вдома."],
  ["kl_10","Ik heb koorts.","I have a fever.","J'ai de la fièvre.","У мене температура.","لدي حمى.","🌡️","Ik heb 38,5 graden koorts.","У мене температура 38,5."],
  ["kl_11","Ik heb pijn aan mijn schouder.","My shoulder hurts.","J'ai mal à l'épaule.","У мене болить плече.","كتفي يؤلمني.",KT_IMG.schouder,"Ik heb pijn aan mijn schouder van de tas.","У мене болить плече від сумки."],
  ["kl_12","Ik heb pijn aan mijn knie.","My knee hurts.","J'ai mal au genou.","У мене болить коліно.","ركبتي تؤلمني.",KT_IMG.knie,"Na het lopen heb ik pijn aan mijn knie.","Після бігу в мене болить коліно."],
  ["kl_13","Ik heb pijn aan mijn voet.","My foot hurts.","J'ai mal au pied.","У мене болить стопа.","قدمي تؤلمني.",KT_IMG.voet,"Mijn schoenen zijn te klein, ik heb pijn aan mijn voet.","Взуття замале, у мене болить стопа."],
  ["kl_14","Mijn been doet pijn.","My leg hurts.","Ma jambe me fait mal.","У мене болить нога.","ساقي تؤلمني.",KT_IMG.been,"Mijn been doet pijn na de voetbalmatch.","Після футбольного матчу в мене болить нога."],
  ["kl_15","Wat scheelt er?","What's wrong?","Qu'est-ce qui ne va pas ?","Що з тобою? Що болить?","ما المشكلة؟","❓","Je ziet er moe uit. Wat scheelt er?","Ти виглядаєш втомленим. Що з тобою?"],
  ["kl_16","Oei, veel beterschap!","Oh, get well soon!","Oh, bon rétablissement !","Ой, одужуй швидше!","أتمنى لك الشفاء العاجل!","💐","Je bent ziek? Oei, veel beterschap!","Ти хворієш? Ой, одужуй швидше!"],
  ["kl_17","Het gaat niet goed.","I'm not well.","Ça ne va pas bien.","Мені погано. Справи не дуже.","لست بخير.","😞","Vandaag gaat het niet goed.","Сьогодні мені не дуже."],
  ["kl_18","de klacht","complaint, symptom","la plainte, le symptôme","скарга, симптом","الشكوى","📋","Wat zijn uw klachten?","На що скаржитеся?"]
 ]),
 clothes:R([
  ["clo_1", "de jas", "coat / jacket", "le manteau", "куртка / пальто", "المعطف", "🧥", "Het is koud, trek je jas aan.", "Холодно, одягни куртку."],
  ["clo_2", "de broek", "trousers", "le pantalon", "штани", "السروال", "👖", "Mijn broek is blauw.", "Мої штани сині."],
  ["clo_3", "het shirt", "shirt / T-shirt", "le t-shirt", "футболка", "القميص", "👕", "Dit shirt is nieuw.", "Ця футболка нова."],
  ["clo_4", "de jurk", "dress", "la robe", "сукня", "الفستان", "👗", "De jurk is mooi.", "Сукня гарна."],
  ["clo_5", "de schoenen", "shoes", "les chaussures", "взуття", "الأحذية", "👟", "Mijn schoenen zijn nat.", "Моє взуття мокре."],
  ["clo_6", "de sokken", "socks", "les chaussettes", "шкарпетки", "الجوارب", "🧦", "Mijn sokken zijn warm.", "Мої шкарпетки теплі."],
  ["clo_7", "de handschoenen", "gloves", "les gants", "рукавички", "القفازات", "🧤", "Het is koud, doe je handschoenen aan.", "Холодно, одягни рукавички."],
  ["clo_8", "de sjaal", "scarf", "l'écharpe", "шарф", "الوشاح", "🧣", "De sjaal is warm.", "Шарф теплий."],
  ["clo_9", "de pet", "cap", "la casquette", "кепка", "القبعة", "🧢", "Hij draagt een pet.", "Він носить кепку."],
  ["clo_10", "de tas", "bag", "le sac", "сумка", "الحقيبة", "👜", "Mijn tas is zwaar.", "Моя сумка важка."],
  ["clo_11", "de bril", "glasses", "les lunettes", "окуляри", "النظارات", "👓", "Ik heb een bril nodig.", "Мені потрібні окуляри."]
 ]),
 animals:R([
  ["ani_1", "de hond", "dog", "le chien", "собака", "الكلب", "🐕", "De hond speelt in het park.", "Собака грає в парку."],
  ["ani_2", "de kat", "cat", "le chat", "кіт", "القطة", "🐈", "De kat slaapt.", "Кіт спить."],
  ["ani_3", "de vogel", "bird", "l'oiseau", "птах", "الطائر", "🐦", "De vogel zingt.", "Птах співає."],
  ["ani_4", "de vis", "fish", "le poisson", "риба", "السمكة", "🐟", "De vis zwemt.", "Риба плаває."],
  ["ani_5", "het paard", "horse", "le cheval", "кінь", "الحصان", "🐴", "Het paard is groot.", "Кінь великий."],
  ["ani_6", "de koe", "cow", "la vache", "корова", "البقرة", "🐄", "De koe geeft melk.", "Корова дає молоко."],
  ["ani_7", "het varken", "pig", "le cochon", "свиня", "الخنزير", "🐖", "Het varken is roze.", "Свиня рожева."],
  ["ani_8", "het konijn", "rabbit", "le lapin", "кролик", "الأرنب", "🐰", "Het konijn eet wortel.", "Кролик їсть моркву."]
 ]),
 city:R([
  ["cit_1", "de winkel", "shop", "le magasin", "магазин", "المتجر", "🏪", "De winkel is open.", "Магазин відчинений."],
  ["cit_2", "de supermarkt", "supermarket", "le supermarché", "супермаркет", "السوبرماركت", "🛒", "Ik ga naar de supermarkt.", "Я йду до супермаркету."],
  ["cit_3", "de bakkerij", "bakery", "la boulangerie", "пекарня", "المخبز", "🥖", "Het brood komt van de bakkerij.", "Хліб з пекарні."],
  ["cit_4", "het restaurant", "restaurant", "le restaurant", "ресторан", "المطعم", "🍽️", "Wij eten in een restaurant.", "Ми їмо в ресторані."],
  ["cit_5", "het ziekenhuis", "hospital", "l'hôpital", "лікарня", "المستشفى", "🏥", "Het ziekenhuis is dichtbij.", "Лікарня поруч."],
  ["cit_6", "de bibliotheek", "library", "la bibliothèque", "бібліотека", "المكتبة", "📚", "Ik leen een boek in de bibliotheek.", "Я беру книгу в бібліотеці."],
  ["cit_7", "het station", "train station", "la gare", "вокзал / станція", "المحطة", "🚉", "Het station is groot.", "Вокзал великий."],
  ["cit_8", "de straat", "street", "la rue", "вулиця", "الشارع", "🛣️", "Ik woon in deze straat.", "Я живу на цій вулиці."],
  ["cit_9", "het park", "park", "le parc", "парк", "الحديقة العامة", "🌳", "De kinderen spelen in het park.", "Діти грають у парку."],
  ["cit_10", "de bank", "bank", "la banque", "банк (установа)", "البنك", "🏦", "De bank sluit om vijf uur.", "Банк зачиняється о п’ятій."],
  ["cit_11", "het postkantoor", "post office", "la poste", "пошта", "مكتب البريد", "📮", "Ik breng een brief naar het postkantoor.", "Я несу листа на пошту."],
  ["cit_12", "het centrum", "town centre", "le centre-ville", "центр міста", "وسط المدينة", "🏙️", "Het centrum is druk.", "Центр міста людний."]
 ]),
 jobs:R([
  ["job_1", "de verpleegkundige", "nurse", "l'infirmier / l'infirmière", "медсестра / медбрат", "الممرض / الممرضة", "🧑‍⚕️", "De verpleegkundige helpt de patiënt.", "Медсестра допомагає пацієнту."],
  ["job_2", "de kapper", "hairdresser", "le coiffeur", "перукар", "الحلاق", "💇", "De kapper knipt mijn haar.", "Перукар стриже моє волосся."],
  ["job_3", "de kok", "cook / chef", "le cuisinier", "кухар", "الطباخ", "🧑‍🍳", "De kok kookt in het restaurant.", "Кухар готує в ресторані."],
  ["job_4", "de chauffeur", "driver", "le chauffeur", "водій", "السائق", "🚌", "De chauffeur rijdt de bus.", "Водій веде автобус."],
  ["job_5", "de schoonmaker", "cleaner", "l'agent d'entretien", "прибиральник", "عامل النظافة", "🧹", "De schoonmaker werkt in het ziekenhuis.", "Прибиральник працює в лікарні."],
  ["job_6", "de bouwvakker", "construction worker", "l'ouvrier du bâtiment", "будівельник", "عامل البناء", "👷", "De bouwvakker bouwt een huis.", "Будівельник будує будинок."],
  ["job_7", "de politieagent", "police officer", "le policier", "поліцейський", "الشرطي", "👮", "De politieagent helpt op straat.", "Поліцейський допомагає на вулиці."],
  ["job_8", "de student", "student", "l'étudiant", "студент", "الطالب", "🎓", "De student leest een boek.", "Студент читає книгу."],
  ["job_9", "de boer", "farmer", "l'agriculteur", "фермер", "المزارع", "🧑‍🌾", "De boer werkt buiten.", "Фермер працює надворі."]
 ])
,
werk:R([
  ["wk_1", "het kantoor", "office", "le bureau", "офіс", "المكتب", "🏢", "Ik werk in een kantoor.", "Я працюю в офісі."],
  ["wk_2", "de collega", "colleague", "le collègue", "колега", "الزميل", "👥", "Mijn collega is aardig.", "Мій колега добрий."],
  ["wk_3", "de baas / chef", "boss", "le patron", "бос / начальник", "المدير", "👔", "Mijn baas is streng.", "Мій бос суворий."],
  ["wk_4", "de vergadering", "meeting", "la réunion", "нарада / зустріч", "الاجتماع", "🗓️", "We hebben een vergadering om 10 uur.", "У нас нарада о 10."],
  ["wk_5", "de computer", "computer", "l'ordinateur", "комп’ютер", "الحاسوب", "💻", "Ik werk op de computer.", "Я працюю за комп’ютером."],
  ["wk_6", "de email", "email", "l'e-mail", "електронна пошта", "البريد الإلكتروني", "📧", "Ik stuur een email.", "Я надсилаю email."],
  ["wk_7", "het salaris / loon", "salary", "le salaire", "зарплата", "الراتب", "💰", "Ik krijg mijn salaris op het einde van de maand.", "Я отримую зарплату в кінці місяця."],
  ["wk_8", "de bank", "bank", "la banque", "банк", "البنك", "🏦", "Ik ga naar de bank.", "Я йду в банк."],
  ["wk_9", "de rekening", "account / bill", "le compte / la facture", "рахунок", "الحساب", "💳", "Wat is het nummer van je rekening?", "Який номер твого рахунку?"],
  ["wk_10", "het geld", "money", "l'argent", "гроші", "المال", "💵", "Ik heb geen geld bij me.", "У мене немає з собою грошей."],
  ["wk_11", "opnemen", "to withdraw", "retirer", "знімати (гроші)", "سحب", "🏧", "Ik wil geld opnemen.", "Я хочу зняти гроші."],
  ["wk_12", "storten", "to deposit", "déposer", "вносити (на рахунок)", "إيداع", "📥", "Ik stort geld op mijn rekening.", "Я вношу гроші на рахунок."],
  ["wk_13", "de pinpas / bankkaart", "debit card", "la carte bancaire", "банківська картка", "بطاقة البنك", "💳", "Betaal je met de pinpas?", "Ти платиш карткою?"],
  ["wk_14", "de automaat", "ATM", "le distributeur", "банкомат", "الصراف الآلي", "🏧", "Waar is de dichtstbijzijnde automaat?", "Де найближчий банкомат?"],
  ["wk_15", "het contract", "contract", "le contrat", "контракт / договір", "العقد", "📄", "Ik teken het contract morgen.", "Я підпишу контракт завтра."],
  ["wk_16", "de sollicitatie", "job application", "la candidature", "заява на роботу", "طلب التوظيف", "📝", "Ik doe een sollicitatie.", "Я подаю заяву на роботу."],
  ["wk_17", "het gesprek", "interview / conversation", "l'entretien", "співбесіда / розмова", "المقابلة", "🗣️", "Ik heb een gesprek bij een bedrijf.", "У мене співбесіда в компанії."],
  ["wk_18", "de pauzetijd", "break time", "le temps de pause", "час перерви", "وقت الاستراحة", "☕", "In de pauzetijd drink ik koffie.", "У перерві я п’ю каву."],
  ["wk_19", "overwerken", "to work overtime", "faire des heures supplémentaires", "працювати понаднормово", "العمل الإضافي", "⏰", "Ik moet vandaag overwerken.", "Сьогодні мені треба працювати понаднормово."],
  ["wk_20", "de vakantie", "holiday / vacation", "les vacances", "відпустка", "الإجازة", "🏖️", "In juli heb ik vakantie.", "У липні в мене відпустка."]
 ])

});

// exact analog clocks, number tiles and calendar tiles (emoji clocks only show whole/half hours and were wrong for quarters)
(function(){
 const tile=b=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" class="kt-img">'+b+'</svg>';
 const CLK={clk_1:[12,0],clk_2:[1,0],clk_3:[1,30],clk_4:[2,15],clk_5:[2,45],clk_6:[3,0],clk_7:[3,30],clk_8:[5,0],clk_9:[5,30],clk_10:[7,0],clk_11:[7,30],clk_12:[9,0],clk_13:[10,0],clk_14:[8,15],clk_15:[9,45]};
 const clock=(h,m)=>{const ha=((h%12)+m/60)*Math.PI/6,ma=m*Math.PI/30,c=50,P=(a,r)=>(c+Math.sin(a)*r).toFixed(1)+" "+(c-Math.cos(a)*r).toFixed(1);
  let t="";for(let i=0;i<12;i++){const a=i*Math.PI/6,r1=i%3?37:34;t+='<path d="M'+P(a,r1)+'L'+P(a,41)+'" stroke="#475569" stroke-width="'+(i%3?2:3.5)+'" stroke-linecap="round"/>'}
  return tile('<circle cx="50" cy="50" r="46" fill="#fff" stroke="#f97316" stroke-width="6"/>'+t+'<path d="M50 50L'+P(ha,24)+'" stroke="#0f172a" stroke-width="6" stroke-linecap="round"/><path d="M50 50L'+P(ma,35)+'" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="50" r="4.5" fill="#f97316"/>')};
 const num=(t,fs)=>tile('<rect x="6" y="6" width="88" height="88" rx="22" fill="#fff7ed" stroke="#fb923c" stroke-width="5"/><text x="50" y="'+(50+fs*.35)+'" text-anchor="middle" font-family="system-ui,Arial,sans-serif" font-weight="800" font-size="'+fs+'" fill="#c2410c">'+t+'</text>');
 const cal=(top,t,fs)=>tile('<rect x="8" y="14" width="84" height="78" rx="14" fill="#fff" stroke="#94a3b8" stroke-width="4"/><path d="M8 28a14 14 0 0 1 14-14h56a14 14 0 0 1 14 14v10H8z" fill="#f97316"/><rect x="28" y="6" width="7" height="16" rx="3" fill="#475569"/><rect x="65" y="6" width="7" height="16" rx="3" fill="#475569"/><text x="50" y="33" text-anchor="middle" font-family="system-ui,Arial,sans-serif" font-weight="700" font-size="11" fill="#fff">'+top+'</text><text x="50" y="'+(62+fs*.35)+'" text-anchor="middle" font-family="system-ui,Arial,sans-serif" font-weight="800" font-size="'+fs+'" fill="#334155">'+t+'</text>');
 const NUM={num_12:"11",num_13:"12",num_14:"15",num_15:"20",num_16:"30",num_17:"50",num_18:"100",num_11:"10"};
 for(const it of DATA.clock.items)if(CLK[it.id])it.icon=clock(...CLK[it.id]);
 for(const it of DATA.numbers.items)if(NUM[it.id])it.icon=num(NUM[it.id],NUM[it.id].length>2?34:NUM[it.id].length>1?44:52);
 for(const it of DATA.weather.items){const m=/^d_(\d)$/.exec(it.id);if(m)it.icon=cal("DAG",["MA","DI","WO","DO","VR","ZA","ZO"][m[1]-1],30)}
 const MON=["JAN","FEB","MRT","APR","MEI","JUN","JUL","AUG","SEP","OKT","NOV","DEC"];
 for(const it of DATA.months.items){const m=/^mon_(\d+)$/.exec(it.id);if(m)it.icon=cal(MON[m[1]-1],String(+m[1]),30)}
})();
DATA.verbs.items.push(...R([
  ["vx_1", "komen", "to come", "venir", "приходити", "يأتي", "👋", "Ik kom uit Oekraïne.", "Я з України."],
  ["vx_2", "gaan", "to go", "aller", "іти / їхати", "يذهب", "🚶", "Ik ga naar school.", "Я йду до школи."],
  ["vx_3", "doen", "to do", "faire", "робити (займатися)", "يفعل", "🔧", "Wat doe je?", "Що ти робиш?"],
  ["vx_4", "eten", "to eat", "manger", "їсти", "يأكل", "🍽️", "Wij eten brood.", "Ми їмо хліб."],
  ["vx_5", "drinken", "to drink", "boire", "пити", "يشرب", "🥤", "Ik drink water.", "Я п’ю воду."],
  ["vx_6", "slapen", "to sleep", "dormir", "спати", "ينام", "😴", "De baby slaapt.", "Немовля спить."],
  ["vx_7", "lezen", "to read", "lire", "читати", "يقرأ", "📖", "Ik lees een boek.", "Я читаю книгу."],
  ["vx_8", "schrijven", "to write", "écrire", "писати", "يكتب", "✍️", "Ik schrijf een brief.", "Я пишу листа."],
  ["vx_9", "luisteren", "to listen", "écouter", "слухати", "يستمع", "👂", "Luister goed!", "Слухай уважно!"],
  ["vx_10", "kijken", "to look / watch", "regarder", "дивитися", "ينظر / يشاهد", "👀", "Ik kijk naar de tv.", "Я дивлюся телевізор."],
  ["vx_11", "kopen", "to buy", "acheter", "купувати", "يشتري", "🛒", "Ik koop brood.", "Я купую хліб."],
  ["vx_12", "betalen", "to pay", "payer", "платити", "يدفع", "💳", "Ik betaal met kaart.", "Я плачу карткою."],
  ["vx_13", "leren", "to learn", "apprendre", "вчити / вчитися", "يتعلّم", "🧠", "Ik leer Nederlands.", "Я вчу нідерландську."],
  ["vx_14", "helpen", "to help", "aider", "допомагати", "يساعد", "🤝", "Kunt u mij helpen?", "Чи можете Ви мені допомогти?"],
  ["vx_15", "vragen", "to ask", "demander", "питати", "يسأل", "❓", "Mag ik iets vragen?", "Можна дещо запитати?"],
  ["vx_16", "antwoorden", "to answer", "répondre", "відповідати", "يجيب", "💬", "Ik antwoord op de vraag.", "Я відповідаю на питання."],
  ["vx_17", "maken", "to make", "fabriquer / préparer", "виготовляти / робити (щось)", "يصنع", "🛠️", "Ik maak koffie.", "Я роблю каву."],
  ["vx_18", "nemen", "to take", "prendre", "брати", "يأخذ", "✋", "Ik neem de bus.", "Я їду автобусом."],
  ["vx_19", "geven", "to give", "donner", "давати", "يعطي", "🎁", "Geef mij het boek, alstublieft.", "Дайте мені книгу, будь ласка."],
  ["vx_20", "bellen", "to call (phone)", "téléphoner", "телефонувати", "يتصل هاتفيًا", "📞", "Ik bel de dokter.", "Я телефоную лікарю."],
  ["vx_21", "koken", "to cook", "cuisiner", "готувати (їжу)", "يطبخ", "🍳", "Ik kook vanavond.", "Я готую сьогодні ввечері."],
  ["vx_22", "wachten", "to wait", "attendre", "чекати", "ينتظر", "⏳", "Ik wacht op de bus.", "Я чекаю автобус."],
  ["vx_23", "begrijpen", "to understand", "comprendre", "розуміти", "يفهم", "💡", "Ik begrijp het niet.", "Я цього не розумію."],
  ["vx_24", "willen", "to want", "vouloir", "хотіти", "يريد", "🎯", "Ik wil water.", "Я хочу води."],
  ["vx_25", "kunnen", "to be able to", "pouvoir", "могти / вміти", "يستطيع", "💪", "Ik kan zwemmen.", "Я вмію плавати."],
  ["vx_26", "moeten", "to have to", "devoir", "мусити / треба", "يجب عليه", "⚠️", "Ik moet naar de dokter.", "Мені треба до лікаря."],
  ["vx_27", "heten", "to be called", "s'appeler", "називатися", "اسمه / يُدعى", "🏷️", "Ik heet Anna.", "Мене звати Анна."]

  ["vx_28", "beginnen", "to begin / start", "commencer", "починати", "يبدأ", "▶️", "De les begint om negen uur.", "Урок починається о дев’ятій."],
  ["vx_29", "eindigen", "to end / finish", "finir", "закінчувати", "ينتهي", "🏁", "De film eindigt om tien uur.", "Фільм закінчується о десятій."],
  ["vx_30", "openen", "to open", "ouvrir", "відчиняти", "يفتح", "🔓", "Ik open de deur.", "Я відчиняю двері."],
  ["vx_31", "sluiten", "to close", "fermer", "зачиняти", "يغلق", "🔒", "Sluit het raam, alstublieft.", "Зачини вікно, будь ласка."],
  ["vx_32", "staan", "to stand", "être debout / se trouver", "стояти", "يقف", "🧍", "Ik sta bij de halte.", "Я стою на зупинці."],
  ["vx_33", "zitten", "to sit", "être assis", "сидіти", "يجلس", "🪑", "Mag ik hier zitten?", "Можна тут сісти?"],
  ["vx_34", "liggen", "to lie / be located", "être allongé / se trouver", "лежати / знаходитися", "يرقد / يقع", "🛏️", "Het boek ligt op tafel.", "Книга лежить на столі."],
  ["vx_35", "vinden", "to find", "trouver", "знаходити", "يجد", "🔍", "Ik kan mijn sleutel niet vinden.", "Я не можу знайти свій ключ."],
  ["vx_36", "zoeken", "to search / look for", "chercher", "шукати", "يبحث", "🔎", "Ik zoek de bushalte.", "Я шукаю автобусну зупинку."],
  ["vx_37", "brengen", "to bring", "apporter", "приносити", "يحضر", "📦", "Breng je de documenten mee?", "Ти принесеш документи?"],
  ["vx_38", "halen", "to fetch / get", "aller chercher", "забирати / діставати", "يجلب", "🏃", "Ik ga brood halen.", "Я йду за хлібом."],
  ["vx_39", "sturen", "to send", "envoyer", "надсилати", "يرسل", "📧", "Ik stuur je een bericht.", "Я надішлю тобі повідомлення."],
  ["vx_40", "ontvangen", "to receive", "recevoir", "отримувати", "يستلم", "📥", "Heb je de email ontvangen?", "Ти отримав лист?"],
  ["vx_41", "reserveren", "to reserve / book", "réserver", "бронювати", "يحجز", "📅", "Ik wil een tafel reserveren.", "Я хочу забронювати столик."],
  ["vx_42", "bestellen", "to order", "commander", "замовляти", "يطلب", "🛒", "Ik bestel een koffie.", "Я замовляю каву."],
  ["vx_43", "proberen", "to try", "essayer", "пробувати", "يحاول", "🤞", "Ik probeer Nederlands te spreken.", "Я намагаюся говорити нідерландською."],
  ["vx_44", "gebruiken", "to use", "utiliser", "використовувати", "يستخدم", "🛠️", "Mag ik je telefoon gebruiken?", "Можна скористатися твоїм телефоном?"],
  ["vx_45", "nodig hebben", "to need", "avoir besoin de", "потребувати", "يحتاج", "❗", "Ik heb hulp nodig.", "Мені потрібна допомога."],
  ["vx_46", "vergeten", "to forget", "oublier", "забувати", "ينسى", "🤦", "Ik ben mijn paspoort vergeten.", "Я забув свій паспорт."],
  ["vx_47", "onthouden", "to remember", "se souvenir", "пам’ятати", "يتذكر", "🧠", "Ik kan het niet onthouden.", "Я не можу це запам’ятати."],
  ["vx_48", "uitleggen", "to explain", "expliquer", "пояснювати", "يشرح", "💬", "Kunt u dat uitleggen?", "Чи можете це пояснити?"],
  ["vx_49", "vertellen", "to tell", "raconter / dire", "розповідати", "يروي", "🗣️", "Vertel me over je werk.", "Розкажи мені про свою роботу."],
  ["vx_50", "ontmoeten", "to meet", "rencontrer", "зустрічати", "يلتقي", "🤝", "Leuk je te ontmoeten!", "Приємно познайомитися!"],
  ["vx_51", "afspreken", "to make an appointment", "prendre rendez-vous", "домовлятися", "يتفق على موعد", "📅", "Kunnen we afspreken morgen?", "Можемо домовитися на завтра?"]


]).items);

// ===== KORT / LANG (vowel length) — as in class: 1 syllabe, 2 syllabes, verbum =====
// [word, kind (k=kort, l=lang), uk, en, fr, ar]
const KL_S1=[
 ["zes","k","шість","six","six","ستة"],["tram","k","трамвай","tram","tram","ترام"],["zwem","k","(ik) плаваю","(I) swim","(je) nage","أسبح"],
 ["was","k","(ik) мию","(I) wash","(je) lave","أغسل"],["heb","k","(ik) маю","(I) have","(j')ai","لديّ"],["acht","k","вісім","eight","huit","ثمانية"],
 ["pen","k","ручка","pen","stylo","قلم"],["kom","k","(ik) приходжу","(I) come","(je) viens","آتي"],["ben","k","(ik) є","(I) am","(je) suis","أكون"],
 ["jas","k","куртка","coat","manteau","معطف"],["mag","k","можна","may","(je) peux","يُسمح"],["op","k","на, вгору","on, up","sur","على"],
 ["bom","k","бомба","bomb","bombe","قنبلة"],["kat","k","кіт","cat","chat","قطة"],["bed","k","ліжко","bed","lit","سرير"],
 ["vis","k","риба","fish","poisson","سمك"],["bus","k","автобус","bus","bus","حافلة"],["zon","k","сонце","sun","soleil","شمس"],
 ["man","k","чоловік","man","homme","رجل"],["melk","k","молоко","milk","lait","حليب"],
 ["heet","l","(ik) звуся","(I am) called","(je) m'appelle","اسمي"],["spreek","l","(ik) розмовляю","(I) speak","(je) parle","أتكلم"],
 ["school","l","школа","school","école","مدرسة"],["graag","l","охоче","gladly","volontiers","بكل سرور"],["woon","l","(ik) живу","(I) live","(j')habite","أسكن"],
 ["taal","l","мова","language","langue","لغة"],["twee","l","два","two","deux","اثنان"],["vraag","l","питання","question","question","سؤال"],
 ["raam","l","вікно","window","fenêtre","نافذة"],["zoon","l","син","son","fils","ابن"],["naar","l","до, у (куди)","to","vers","إلى"],
 ["doos","l","коробка","box","boîte","صندوق"],["boom","l","дерево","tree","arbre","شجرة"],["maan","l","місяць","moon","lune","قمر"],
 ["boot","l","човен","boat","bateau","قارب"],["zee","l","море","sea","mer","بحر"],["been","l","нога","leg","jambe","ساق"],
 ["kaas","l","сир","cheese","fromage","جبن"],["uur","l","година","hour","heure","ساعة"]
];
const KL_S2=[
 ["letter","k","літера","letter","lettre","حرف"],["sokken","k","шкарпетки","socks","chaussettes","جوارب"],["wassen","k","мити","to wash","laver","يغسل"],
 ["zwemmen","k","плавати","to swim","nager","يسبح"],["hebben","k","мати","to have","avoir","يملك"],["bommen","k","бомби","bombs","bombes","قنابل"],
 ["mannen","k","чоловіки","men","hommes","رجال"],["katten","k","коти","cats","chats","قطط"],["bellen","k","дзвонити","to call","appeler","يتصل"],
 ["zitten","k","сидіти","to sit","être assis","يجلس"],["liggen","k","лежати","to lie","être couché","يستلقي"],["pakken","k","брати, пакувати","to take, to pack","prendre","يأخذ"],
 ["stoppen","k","зупинятися","to stop","arrêter","يتوقف"],["rennen","k","бігти","to run","courir","يركض"],["appel","k","яблуко","apple","pomme","تفاحة"],
 ["koffie","k","кава","coffee","café","قهوة"],["kussen","k","подушка","pillow","coussin","وسادة"],
 ["slapen","l","спати","to sleep","dormir","ينام"],["wonen","l","жити","to live","habiter","يسكن"],["talen","l","мови","languages","langues","لغات"],
 ["zeven","l","сім","seven","sept","سبعة"],["spreken","l","розмовляти","to speak","parler","يتكلم"],["zonen","l","сини","sons","fils","أبناء"],
 ["komen","l","приходити","to come","venir","يأتي"],["samen","l","разом","together","ensemble","معاً"],["vragen","l","питати","to ask","demander","يسأل"],
 ["bomen","l","дерева","trees","arbres","أشجار"],["lopen","l","ходити","to walk","marcher","يمشي"],["kopen","l","купувати","to buy","acheter","يشتري"],
 ["eten","l","їсти","to eat","manger","يأكل"],["leren","l","вчити(ся)","to learn","apprendre","يتعلم"],["nemen","l","брати","to take","prendre","يأخذ"],
 ["spelen","l","грати","to play","jouer","يلعب"],["maken","l","робити","to make","faire","يصنع"],["lezen","l","читати","to read","lire","يقرأ"]
];
// Verbs: [infinitive, ik-stem, kind, uk, en, fr, ar]
const KL_VERBS=[
 ["slapen","slaap","l","спати","to sleep","dormir","ينام"],["spreken","spreek","l","розмовляти","to speak","parler","يتكلم"],
 ["wonen","woon","l","жити","to live","habiter","يسكن"],["nemen","neem","l","брати","to take","prendre","يأخذ"],
 ["lopen","loop","l","ходити","to walk","marcher","يمشي"],["kopen","koop","l","купувати","to buy","acheter","يشتري"],
 ["eten","eet","l","їсти","to eat","manger","يأكل"],["leren","leer","l","вчити(ся)","to learn","apprendre","يتعلم"],
 ["spelen","speel","l","грати","to play","jouer","يلعب"],["maken","maak","l","робити","to make","faire","يصنع"],
 ["heten","heet","l","зватися","to be called","s'appeler","يُسمّى"],["praten","praat","l","говорити","to talk","parler","يتحدث"],
 ["halen","haal","l","забирати","to fetch","chercher","يجلب"],["vragen","vraag","l","питати","to ask","demander","يسأل"],
 ["zwemmen","zwem","k","плавати","to swim","nager","يسبح"],["wassen","was","k","мити","to wash","laver","يغسل"],
 ["hebben","heb","k","мати","to have","avoir","يملك"],["zitten","zit","k","сидіти","to sit","être assis","يجلس"],
 ["liggen","lig","k","лежати","to lie","être couché","يستلقي"],["bellen","bel","k","дзвонити","to call","appeler","يتصل"],
 ["pakken","pak","k","брати, пакувати","to take, to pack","prendre","يأخذ"],["stoppen","stop","k","зупинятися","to stop","arrêter","يتوقف"],
 ["rennen","ren","k","бігти","to run","courir","يركض"],["zetten","zet","k","ставити","to put","mettre","يضع"]
];
const klRow=(lvl,r)=>({id:"k"+lvl+"_"+r[0],nl:r[0],kind:r[1]==="l"?"lang":"kort",lvl,uk:r[2],en:r[3],fr:r[4],ar:r[5],icon:""});
DATA.klanken={items:[
 ...KL_S1.map(r=>klRow(1,r)),
 ...KL_S2.map(r=>klRow(2,r)),
 ...KL_VERBS.map(v=>({id:"k3_"+v[0],nl:v[0],stem:v[1],kind:v[2]==="l"?"lang":"kort",lvl:3,uk:v[3],en:v[4],fr:v[5],ar:v[6],icon:""}))
]};


// ===================== LEVEL A1.2 — vocabulary =====================
// [id, nl, en, fr, uk, ar, icon, ex_nl, ex_uk]
DATA.routine=R([
 ["b_wakker","wakker worden","to wake up","se réveiller","прокидатися","يستيقظ","⏰","Ik word om zes uur wakker.","Я прокидаюся о шостій."],
 ["b_douchen","douchen","to shower","se doucher","приймати душ","يستحم","🚿","Ik douche 's morgens.","Я приймаю душ уранці."],
 ["b_ontbijten","ontbijten","to have breakfast","prendre le petit-déjeuner","снідати","يتناول الفطور","🥐","We ontbijten om half acht.","Ми снідаємо о пів на восьму."],
 ["b_tanden","tanden poetsen","to brush your teeth","se brosser les dents","чистити зуби","ينظف أسنانه","🪥","Ik poets mijn tanden twee keer per dag.","Я чищу зуби двічі на день."],
 ["b_werkgaan","naar het werk gaan","to go to work","aller au travail","йти на роботу","يذهب إلى العمل","💼","Mijn man gaat met de fiets naar het werk.","Мій чоловік їде на роботу велосипедом."],
 ["b_brengen","de kinderen naar school brengen","to take the children to school","emmener les enfants à l'école","відводити дітей до школи","يأخذ الأطفال إلى المدرسة","🎒","Ik breng de kinderen om acht uur naar school.","Я відводжу дітей до школи о восьмій."],
 ["b_lunchen","lunchen","to have lunch","déjeuner","обідати","يتغدى","🥪","We lunchen om twaalf uur.","Ми обідаємо о дванадцятій."],
 ["b_koken","koken","to cook","cuisiner","готувати їжу","يطبخ","🍲","Vanavond kook ik soep.","Сьогодні ввечері я варю суп."],
 ["b_afwassen","afwassen","to do the dishes","faire la vaisselle","мити посуд","يغسل الصحون","🍽️","Na het eten was ik af.","Після їжі я мию посуд."],
 ["b_tv","tv kijken","to watch TV","regarder la télé","дивитися телевізор","يشاهد التلفاز","📺","'s Avonds kijken we tv.","Увечері ми дивимося телевізор."],
 ["b_slapengaan","gaan slapen","to go to bed","aller dormir","лягати спати","يذهب إلى النوم","🛏️","Ik ga om elf uur slapen.","Я лягаю спати об одинадцятій."],
 ["b_wandelen","gaan wandelen","to go for a walk","aller se promener","йти на прогулянку","يذهب للتنزه","🚶","Op zondag gaan we wandelen.","У неділю ми йдемо на прогулянку."]
]);
DATA.separable=R([
 ["b_opstaan","opstaan → ik sta op","to get up","se lever","вставати","ينهض","🌅","Ik sta om zeven uur op.","Я встаю о сьомій."],
 ["b_opbellen","opbellen → ik bel op","to phone","téléphoner","телефонувати","يتصل هاتفياً","📞","Ik bel de dokter op.","Я телефоную лікареві."],
 ["b_meenemen","meenemen → ik neem mee","to take along","emporter","брати з собою","يأخذ معه","☂️","Ik neem een paraplu mee.","Я беру з собою парасольку."],
 ["b_afspreken","afspreken → ik spreek af","to arrange to meet","se donner rendez-vous","домовлятися про зустріч","يتفق على موعد","🤝","Ik spreek af met een vriendin.","Я домовляюся про зустріч з подругою."],
 ["b_uitgaan","uitgaan → ik ga uit","to go out","sortir","йти розважатися","يخرج للسهر","🎉","Op zaterdag gaan we uit.","У суботу ми йдемо розважатися."],
 ["b_aankomen","aankomen → ik kom aan","to arrive","arriver","прибувати","يصل","🚉","De trein komt om negen uur aan.","Потяг прибуває о дев’ятій."],
 ["b_terugkomen","terugkomen → ik kom terug","to come back","revenir","повертатися","يعود","↩️","Ik kom morgen terug.","Я повернуся завтра."],
 ["b_opruimen","opruimen → ik ruim op","to tidy up","ranger","прибирати","يرتّب","🧹","De kinderen ruimen hun kamer op.","Діти прибирають свою кімнату."],
 ["b_invullen","invullen → ik vul in","to fill in","remplir","заповнювати","يملأ (استمارة)","📝","Ik vul het formulier in.","Я заповнюю формуляр."],
 ["b_ophalen","ophalen → ik haal op","to pick up","aller chercher","забирати (когось)","يُحضِر","🚸","Ik haal mijn zoon op.","Я забираю свого сина."],
 ["b_binnenkomen","binnenkomen → ik kom binnen","to come in","entrer","заходити","يدخل","🚪","Kom maar binnen!","Заходь!"],
 ["b_aankleden","zich aankleden → ik kleed me aan","to get dressed","s'habiller","одягатися","يرتدي ملابسه","👕","Ik kleed me snel aan.","Я швидко одягаюся."]
]);
DATA.modal=R([
 ["b_kunnen","kunnen → ik kan","can, to be able","pouvoir","могти, вміти","يستطيع","💪","Ik kan goed koken.","Я вмію добре готувати."],
 ["b_willen","willen → ik wil","to want","vouloir","хотіти","يريد","🙋","Ik wil Nederlands leren.","Я хочу вивчати нідерландську."],
 ["b_moeten","moeten → ik moet","must, to have to","devoir","мусити, треба","يجب عليه","❗","Ik moet om acht uur werken.","Я мушу працювати о восьмій."],
 ["b_mogen","mogen → ik mag","may, to be allowed","avoir le droit","можна, мати дозвіл","يُسمح له","✅","Hier mag je niet roken.","Тут не можна курити."],
 ["b_zullen","zullen → ik zal","shall, will","aller (futur)","буду (зроблю)","سوف","🔮","Ik zal je morgen bellen.","Я подзвоню тобі завтра."],
 ["b_kunje","Kun je …?","Can you …?","Tu peux … ?","Ти можеш …?","هل تستطيع …؟","🤔","Kun je me helpen?","Можеш мені допомогти?"],
 ["b_wilje","Wil je …?","Do you want …?","Tu veux … ?","Ти хочеш …?","هل تريد …؟","☕","Wil je koffie?","Хочеш кави?"],
 ["b_moetje","Moet je …?","Do you have to …?","Tu dois … ?","Тобі треба …?","هل يجب عليك …؟","⏳","Moet je vandaag werken?","Тобі сьогодні треба працювати?"],
 ["b_magik","Mag ik …?","May I …?","Puis-je … ?","Можна мені …?","هل يمكنني …؟","🙏","Mag ik een glas water?","Можна мені склянку води?"],
 ["b_kanniet","Ik kan niet.","I can't.","Je ne peux pas.","Я не можу.","لا أستطيع.","🚫","Sorry, ik kan vandaag niet.","Вибач, сьогодні я не можу."],
 ["b_kunnenwij","wij kunnen, jullie kunnen","we can, you (pl.) can","nous pouvons, vous pouvez","ми можемо, ви можете","نستطيع، تستطيعون","👥","Kunnen jullie morgen komen?","Ви можете прийти завтра?"]
]);
DATA.toekomst=R([
 ["b_tk_ik","ik ga + infinitief","I'm going to …","je vais + infinitif","я буду / я збираюся …","سوف + الفعل","🔜","Ik ga om elf uur slapen.","Я ляжу спати об одинадцятій."],
 ["b_tk_jij","jij gaat … / ga jij …?","you're going to …","tu vas …","ти будеш …","أنت سوف …","👉","Wat ga jij doen?","Що ти будеш робити?"],
 ["b_tk_hij","hij / zij gaat …","he / she is going to …","il / elle va …","він / вона буде …","هو / هي سوف …","🧑","Zij gaat lopen.","Вона піде бігати."],
 ["b_tk_wij","wij / jullie / zij gaan …","we / you / they are going to …","nous allons / vous allez / ils vont …","ми / ви / вони будуть …","نحن / أنتم / هم سوف …","👥","Wij gaan voetballen.","Ми підемо грати у футбол."],
 ["b_tk_eind","De infinitief staat achteraan.","The infinitive goes at the end.","L'infinitif va à la fin.","Інфінітив стоїть у кінці речення.","المصدر يأتي في آخر الجملة.","🔚","Ik ga morgen met de trein naar Gent rijden.","Завтра я поїду потягом до Гента."],
 ["b_tk_zwemt","Hij zwemt. ↔ Hij gaat zwemmen.","He's swimming. ↔ He's going to swim.","Il nage. ↔ Il va nager.","Він плаває (зараз). ↔ Він піде плавати.","هو يسبح. ↔ سوف يسبح.","🏊","Nu zwemt hij, morgen gaat hij fietsen.","Зараз він плаває, а завтра поїде кататися на велосипеді."],
 ["b_tk_watdoen","Wat ga je doen?","What are you going to do?","Qu'est-ce que tu vas faire ?","Що ти будеш робити?","ماذا ستفعل؟","❓","Wat ga je dit weekend doen?","Що ти робитимеш на цих вихідних?"],
 ["b_tk_bellen","Ik ga mijn vrouw bellen.","I'm going to call my wife.","Je vais appeler ma femme.","Я подзвоню дружині.","سأتصل بزوجتي.","📞"],
 ["b_tk_gamee","Ga je mee?","Are you coming along?","Tu viens avec moi ?","Підеш зі мною?","هل تأتي معي؟","🙋","Ik ga dinsdag zwemmen. Ga je mee?","У вівторок я йду плавати. Підеш зі мною?"],
 ["b_tk_morgen","Morgen ga ik werken.","Tomorrow I'm going to work.","Demain je vais travailler.","Завтра я буду працювати.","غداً سأعمل.","📆","Morgen ga ik niet werken.","Завтра я не працюватиму."],
 ["b_tk_geentijd","Ik heb geen tijd.","I don't have time.","Je n'ai pas le temps.","У мене немає часу.","ليس لدي وقت.","⏱️","Sorry, ik heb geen tijd.","Вибач, у мене немає часу."],
 ["b_tk_geenzin","Ik heb geen zin.","I don't feel like it.","Je n'ai pas envie.","Мені не хочеться.","ليست لدي رغبة.","🙅","Ik loop niet graag. Ik heb geen zin.","Я не люблю бігати. Мені не хочеться."],
 ["b_tk_anderekeer","Een andere keer misschien.","Maybe another time.","Une autre fois peut-être.","Може, іншим разом.","ربما مرة أخرى.","🔁"],
 ["b_tk_slapen","Ik ga om elf uur slapen.","I'm going to bed at eleven.","Je vais dormir à onze heures.","Я ляжу спати об одинадцятій.","سأنام في الساعة الحادية عشرة.","😴","Vandaag ga ik vroeg slapen.","Сьогодні я рано ляжу спати."],
 ["b_tk_lopen","Hij gaat lopen.","He's going for a run.","Il va courir.","Він піде бігати.","سيذهب للركض.","🏃","Na het werk gaat hij lopen in het park.","Після роботи він піде бігати в парк."],
 ["b_tk_voetbal","Zij gaan voetballen.","They're going to play football.","Ils vont jouer au foot.","Вони підуть грати у футбол.","سيلعبون كرة القدم.","⚽","Zaterdag gaan de kinderen voetbal spelen.","У суботу діти підуть грати у футбол."]
]);
DATA.afspraak=R([
 ["b_afspraakmaken","Ik wil graag een afspraak maken.","I'd like to make an appointment.","Je voudrais prendre rendez-vous.","Я хотів би записатися на прийом.","أود حجز موعد.","📅","Goedemorgen, ik wil graag een afspraak maken bij de dokter.","Доброго ранку, я хотів би записатися до лікаря."],
 ["b_wanneerpast","Wanneer past het?","When suits you?","Quand est-ce que ça vous convient ?","Коли вам зручно?","متى يناسبك؟","🗓️"],
 ["b_pastdinsdag","Past dinsdag?","Is Tuesday OK?","Mardi, ça vous va ?","Вівторок підходить?","هل يناسبك يوم الثلاثاء؟","✔️"],
 ["b_pastgoed","Dat past goed.","That suits me fine.","Ça me convient.","Мені це підходить.","هذا يناسبني.","👍"],
 ["b_pastniet","Dat past niet.","That doesn't suit me.","Ça ne me convient pas.","Мені це не підходить.","هذا لا يناسبني.","👎"],
 ["b_omhoelaat","Om hoe laat?","At what time?","À quelle heure ?","О котрій?","في أي ساعة؟","🕒"],
 ["b_totdan","Tot dan!","See you then!","À tout à l'heure !","До зустрічі!","إلى اللقاء حينها!","👋"],
 ["b_telaat","Sorry, ik ben te laat.","Sorry, I'm late.","Désolé, je suis en retard.","Вибачте, я спізнився.","آسف، لقد تأخرت.","🏃"],
 ["b_annuleren","Ik moet de afspraak annuleren.","I have to cancel the appointment.","Je dois annuler le rendez-vous.","Мені треба скасувати зустріч.","يجب أن ألغي الموعد.","❌"],
 ["b_verplaatsen","Kunnen we de afspraak verplaatsen?","Can we move the appointment?","Pouvons-nous déplacer le rendez-vous ?","Можемо перенести зустріч?","هل يمكننا تغيير موعد اللقاء؟","🔁"],
 ["b_tijd","Hebt u morgen tijd?","Do you have time tomorrow?","Avez-vous du temps demain ?","У вас є час завтра?","هل لديك وقت غداً؟","⌚"],
 ["b_afgesproken","Afgesproken!","Agreed!","C'est convenu !","Домовились!","اتفقنا!","🤝"],
 ["b_waarafspreken","Waar spreken we af?","Where shall we meet?","Où est-ce qu'on se retrouve ?","Де ми зустрінемося?","أين نلتقي؟","📍","Waar spreken we af? Aan de ingang van de school.","Де зустрінемося? Біля входу до школи."],
 ["b_ingang","de ingang","entrance","l'entrée","вхід","المدخل","🚪","Ik wacht aan de ingang van de school.","Я чекаю біля входу до школи."],
 ["b_uitgang","de uitgang","exit","la sortie","вихід","المخرج","🚶","De uitgang is links.","Вихід ліворуч."],
 ["b_bijmijthuis","bij mij thuis","at my place","chez moi","у мене вдома","في بيتي","🏠","We spreken af bij mij thuis.","Зустрінемося в мене вдома."],
 ["b_morgenvroeg","morgenvroeg","tomorrow morning","demain matin","завтра вранці","غدًا صباحًا","🌅","Ik bel je morgenvroeg.","Я подзвоню тобі завтра вранці."],
 ["b_nadeles","na de les","after class","après le cours","після заняття","بعد الدرس","📚","Drinken we koffie na de les?","Вип’ємо кави після заняття?"],
 ["b_misschien","misschien","maybe","peut-être","можливо","ربما","🤔","Misschien kom ik morgen.","Можливо, я прийду завтра."],
 ["b_ikgamee","Ik ga mee!","I'll come along!","Je viens avec toi !","Я піду з тобою!","سآتي معك!","🙋","Ga je zwemmen? Leuk, ik ga mee!","Ти йдеш плавати? Класно, я з тобою!"],
 ["b_spijtig","Spijtig!","What a pity!","Dommage !","Шкода! (так кажуть у Бельгії)","يا للأسف!","😔","Spijtig, ik kan niet komen.","Шкода, я не можу прийти."],
 ["b_maarmoe","Ik fiets graag, maar ik ben moe.","I like cycling, but I'm tired.","J'aime faire du vélo, mais je suis fatigué.","Я люблю їздити на велосипеді, але я втомився.","أحب ركوب الدراجة، لكنني متعب.","🚲"],
 ["b_uitnodiging","de uitnodiging","invitation","l'invitation","запрошення","الدعوة","✉️","Bedankt voor de uitnodiging!","Дякую за запрошення!"],
 ["b_uitnodigen","uitnodigen → ik nodig uit","to invite","inviter","запрошувати","يدعو","💌","Ik nodig jou uit voor mijn verjaardag.","Я запрошую тебе на свій день народження."],
 ["b_huwelijk","het huwelijk","wedding","le mariage","весілля","حفل الزفاف","💍","Het huwelijk is op zaterdag.","Весілля в суботу."],
 ["b_kerk","de kerk","church","l'église","церква","الكنيسة","⛪","Het huwelijk is in de kerk.","Вінчання в церкві."]
]);
DATA.perfectum=R([
 ["b_pf_werken","ik heb gewerkt","I worked","j'ai travaillé","я працював","عملتُ","💼","Gisteren heb ik acht uur gewerkt.","Учора я працював вісім годин."],
 ["b_pf_eten","ik heb gegeten","I ate","j'ai mangé","я поїв","أكلتُ","🍝","Ik heb al gegeten.","Я вже поїв."],
 ["b_pf_gaan","ik ben gegaan","I went","je suis allé","я пішов, поїхав","ذهبتُ","🚶","Ik ben naar de markt gegaan.","Я пішов на ринок."],
 ["b_pf_slapen","ik heb geslapen","I slept","j'ai dormi","я спав","نمتُ","😴","Ik heb goed geslapen.","Я добре спав."],
 ["b_pf_kopen","ik heb gekocht","I bought","j'ai acheté","я купив","اشتريتُ","🛍️","Ik heb brood gekocht.","Я купив хліб."],
 ["b_pf_doen","ik heb gedaan","I did","j'ai fait","я зробив","فعلتُ","✔️","Wat heb je gisteren gedaan?","Що ти робив учора?"],
 ["b_pf_zien","ik heb gezien","I saw","j'ai vu","я побачив","رأيتُ","👀","Ik heb een film gezien.","Я подивився фільм."],
 ["b_pf_komen","ik ben gekomen","I came","je suis venu","я прийшов, приїхав","جئتُ","🏁","Ik ben met de bus gekomen.","Я приїхав автобусом."],
 ["b_pf_spelen","ik heb gespeeld","I played","j'ai joué","я грався","لعبتُ","⚽","De kinderen hebben buiten gespeeld.","Діти гралися надворі."],
 ["b_pf_leren","ik heb geleerd","I learned","j'ai appris","я вивчив","تعلّمتُ","📚","Ik heb nieuwe woorden geleerd.","Я вивчив нові слова."],
 ["b_pf_maken","ik heb gemaakt","I made","j'ai préparé","я приготував","حضّرتُ","🍳","Ik heb soep gemaakt.","Я приготував суп."],
 ["b_pf_bellen","ik heb gebeld","I called","j'ai téléphoné","я подзвонив","اتصلتُ","📞","Ik heb de dokter gebeld.","Я подзвонив лікареві."],
 ["b_pf_blijven","ik ben gebleven","I stayed","je suis resté","я залишився","بقيتُ","🏠","Ik ben thuis gebleven.","Я залишився вдома."],
 ["b_pf_lezen","ik heb gelezen","I read (past)","j'ai lu","я прочитав","قرأتُ","📖","Ik heb een boek gelezen.","Я прочитав книжку."]
]);
DATA.verleden=R([
 ["b_gisteren","gisteren","yesterday","hier","учора","أمس","📆","Gisteren was ik moe.","Учора я був втомлений."],
 ["b_eergisteren","eergisteren","the day before yesterday","avant-hier","позавчора","أول أمس","⏮️"],
 ["b_vanmorgen","vanmorgen","this morning","ce matin","сьогодні вранці","هذا الصباح","🌄","Vanmorgen heb ik gesport.","Сьогодні вранці я займався спортом."],
 ["b_gisteravond","gisteravond","last night","hier soir","учора ввечері","مساء أمس","🌙","Gisteravond hebben we een film gezien.","Учора ввечері ми дивилися фільм."],
 ["b_vorigeweek","vorige week","last week","la semaine dernière","минулого тижня","الأسبوع الماضي","🗓️"],
 ["b_vorigemaand","vorige maand","last month","le mois dernier","минулого місяця","الشهر الماضي","📅"],
 ["b_vorigjaar","vorig jaar","last year","l'année dernière","торік","العام الماضي","🎆","Vorig jaar zijn we naar België gekomen.","Торік ми приїхали до Бельгії."],
 ["b_geleden","twee dagen geleden","two days ago","il y a deux jours","два дні тому","قبل يومين","⌛"],
 ["b_net","net","just (now)","à l'instant","щойно","للتو","⚡","Ik ben net thuisgekomen.","Я щойно прийшов додому."],
 ["b_al","al","already","déjà","вже","بالفعل","✅","Heb je al gegeten?","Ти вже поїв?"],
 ["b_nognniet","nog niet","not yet","pas encore","ще ні","ليس بعد","⏳","Ik heb het nog niet gedaan.","Я ще цього не зробив."],
 ["b_vroeger","vroeger","in the past","autrefois","раніше","في الماضي","🕰️","Vroeger woonde ik in Oekraïne.","Раніше я жив в Україні."]
]);
DATA.huren=R([
 ["b_appartement","het appartement","apartment","l'appartement","квартира","الشقة","🏢","We huren een appartement in Gent.","Ми орендуємо квартиру в Генті."],
 ["b_studio","de studio","studio flat","le studio","студія (однокімнатна)","الاستوديو","🛋️"],
 ["b_huur","de huur","rent","le loyer","орендна плата","الإيجار","💶","De huur is 800 euro per maand.","Оренда — 800 євро на місяць."],
 ["b_huren","huren","to rent","louer","орендувати","يستأجر","🔑","We willen een huis huren.","Ми хочемо орендувати будинок."],
 ["b_eigenaar","de eigenaar","owner, landlord","le propriétaire","власник","المالك","🧑‍💼","De eigenaar woont in Brussel.","Власник живе в Брюсселі."],
 ["b_waarborg","de huurwaarborg","rental deposit","la garantie locative","гарантійний депозит","تأمين الإيجار","🏦","De huurwaarborg is twee maanden huur.","Депозит — це оренда за два місяці."],
 ["b_contract","het huurcontract","rental contract","le bail","договір оренди","عقد الإيجار","📄"],
 ["b_verhuizen","verhuizen","to move house","déménager","переїжджати","ينتقل إلى سكن جديد","📦","Volgende maand verhuizen we.","Наступного місяця ми переїжджаємо."],
 ["b_buren","de buren","neighbours","les voisins","сусіди","الجيران","🏘️","Onze buren zijn vriendelijk.","Наші сусіди привітні."],
 ["b_verdieping","de verdieping","floor, storey","l'étage","поверх","الطابق","🔼","Ik woon op de derde verdieping.","Я живу на третьому поверсі."],
 ["b_lift","de lift","lift, elevator","l'ascenseur","ліфт","المصعد","🛗"],
 ["b_gemeubeld","gemeubeld","furnished","meublé","мебльований","مفروش","🪑","Het appartement is gemeubeld.","Квартира мебльована."],
 ["b_kosten","de kosten","utilities, charges","les charges","комунальні витрати","التكاليف","💡","De kosten zijn niet inbegrepen.","Комунальні не включені."],
 ["b_zoekertje","het zoekertje","classified ad","la petite annonce","оголошення","الإعلان المبوّب","📰","Ik zoek een huis via een zoekertje.","Я шукаю житло через оголошення."]
]);
DATA.telefoon=R([
 ["b_met","Met Anna.","Anna speaking.","Anna à l'appareil.","Анна слухає.","آنا تتحدث.","📱"],
 ["b_metwie","Met wie spreek ik?","Who am I speaking to?","Qui est à l'appareil ?","З ким я розмовляю?","مع من أتحدث؟","❓"],
 ["b_kanik","Kan ik … spreken?","Can I speak to …?","Puis-je parler à … ?","Можна поговорити з …?","هل يمكنني التحدث مع …؟","🗣️"],
 ["b_ogenblik","Een ogenblikje, alstublieft.","One moment, please.","Un instant, s'il vous plaît.","Хвилинку, будь ласка.","لحظة من فضلك.","⏸️"],
 ["b_herhalen","Kunt u dat herhalen?","Could you repeat that?","Pouvez-vous répéter ?","Можете повторити?","هل يمكنك تكرار ذلك؟","🔂"],
 ["b_trager","Kunt u wat trager spreken?","Could you speak more slowly?","Pouvez-vous parler plus lentement ?","Можете говорити повільніше?","هل يمكنك التحدث ببطء أكثر؟","🐢"],
 ["b_terugbellen","Ik bel terug.","I'll call back.","Je rappelle.","Я передзвоню.","سأعاود الاتصال.","🔄"],
 ["b_verstaniet","Ik versta u niet goed.","I can't understand you well.","Je ne vous comprends pas bien.","Я вас погано розумію.","لا أفهمك جيداً.","🔇"],
 ["b_nummer","Wat is uw telefoonnummer?","What is your phone number?","Quel est votre numéro de téléphone ?","Який ваш номер телефону?","ما رقم هاتفك؟","🔢"],
 ["b_ziek","Ik ben ziek. Ik kan niet komen.","I'm ill. I can't come.","Je suis malade. Je ne peux pas venir.","Я хворий. Я не можу прийти.","أنا مريض. لا أستطيع المجيء.","🤒"],
 ["b_voicemail","de voicemail","voicemail","la messagerie vocale","голосова пошта","البريد الصوتي","📼"],
 ["b_bericht","een bericht sturen","to send a message","envoyer un message","надіслати повідомлення","يرسل رسالة","💬","Ik stuur je straks een bericht.","Я пізніше надішлю тобі повідомлення."]
]);
DATA.mail=R([
 ["b_proficiat","Proficiat!","Congratulations!","Félicitations !","Вітаю!","مبروك!","🎉","Proficiat met je nieuwe job!","Вітаю з новою роботою!"],
 ["b_spijt","Het spijt me.","I'm sorry.","Je suis désolé.","Мені шкода. Вибач.","أنا آسف.","😔","Het spijt me, ik kan niet komen.","Вибач, я не можу прийти."],
 ["b_beste","Beste Jan,","Dear Jan,","Cher Jan,","Привіт, Яне! (на початку листа)","عزيزي يان،","✉️"],
 ["b_geachte","Geachte heer, mevrouw,","Dear Sir or Madam,","Madame, Monsieur,","Шановні пане / пані,","السيد / السيدة المحترم(ة)،","🎩"],
 ["b_bedankt","Bedankt voor je mail.","Thanks for your e-mail.","Merci pour ton e-mail.","Дякую за твій лист.","شكراً على رسالتك.","🙏"],
 ["b_omdat","Ik schrijf je omdat …","I'm writing to you because …","Je t'écris parce que …","Я пишу тобі, тому що …","أكتب إليك لأن …","✍️"],
 ["b_bijlage","In de bijlage vindt u …","Please find attached …","Vous trouverez en pièce jointe …","У вкладенні ви знайдете …","ستجد في المرفق …","📎"],
 ["b_groetjes","Groetjes,","Love, / Bye,","Bisous,","Обіймаю, (неформально)","تحياتي،","😊"],
 ["b_mvg","Met vriendelijke groeten,","Kind regards,","Cordialement,","З повагою,","مع أطيب التحيات،","🤝"],
 ["b_totsnel","Tot snel!","See you soon!","À bientôt !","До скорого!","إلى اللقاء قريباً!","👋"],
 ["b_email","de e-mail","e-mail","l'e-mail","електронний лист","البريد الإلكتروني","📧"],
 ["b_onderwerp","het onderwerp","subject (of an e-mail)","l'objet","тема листа","الموضوع","🏷️"],
 ["b_afzender","de afzender","sender","l'expéditeur","відправник","المُرسِل","📤"],
 ["b_antwoorden","antwoorden","to reply","répondre","відповідати","يرد","↪️","Ik antwoord morgen op je mail.","Я відповім на твій лист завтра."]
]);
DATA.bezit=R([
 ["b_mijn","mijn","my","mon, ma","мій, моя","ـي (لي)","🙋","Mijn naam is Anna.","Мене звати Анна."],
 ["b_jouw","jouw, je","your","ton, ta","твій, твоя","ـكَ (لك)","👉","Is dat jouw fiets?","Це твій велосипед?"],
 ["b_uw","uw","your (formal)","votre","ваш (ввічливо)","ـكم (رسمي)","🎩","Wat is uw adres?","Яка ваша адреса?"],
 ["b_zijn","zijn","his","son, sa (à lui)","його","ـه (له)","👨","Zijn auto is rood.","Його машина червона."],
 ["b_haar","haar","her","son, sa (à elle)","її","ـها (لها)","👩","Haar dochter heet Mila.","Її доньку звати Міла."],
 ["b_ons","ons (+ het-woord)","our (het-words)","notre (mot en het)","наш (з het-словами)","ـنا (مع het)","🏠","Ons huis is klein.","Наш будинок маленький."],
 ["b_onze","onze (+ de-woord)","our (de-words)","notre (mot en de)","наш, наша (з de-словами)","ـنا (مع de)","👨‍👩‍👧","Onze kinderen gaan naar school.","Наші діти ходять до школи."],
 ["b_jullie","jullie","your (plural)","votre (pluriel)","ваш (множина)","ـكم (للجمع)","👥","Is dat jullie auto?","Це ваша машина?"],
 ["b_hun","hun","their","leur","їхній","ـهم (لهم)","👪","Hun kinderen spelen buiten.","Їхні діти граються надворі."]
]);
DATA.niet=R([
 ["b_niet","niet","not","ne … pas","не","لا (نفي الفعل)","🙅","Ik werk vandaag niet.","Я сьогодні не працюю."],
 ["b_geen","geen","no, not a","pas de","нема (з іменником)","لا يوجد","🚫","Ik heb geen auto.","У мене немає машини."],
 ["b_nooit","nooit","never","jamais","ніколи","أبداً","⛔","Ik rook nooit.","Я ніколи не курю."],
 ["b_niemand","niemand","nobody","personne","ніхто","لا أحد","👻","Er is niemand thuis.","Вдома нікого немає."],
 ["b_niets","niets","nothing","rien","нічого","لا شيء","🫙","Ik heb niets gekocht.","Я нічого не купив."],
 ["b_ookniet","ook niet","not … either","non plus","теж ні","ولا … أيضاً","🤷","Ik ook niet.","Я теж ні."],
 ["b_geenmeer","geen … meer","no more (of something)","plus de","більше нема (чогось)","لم يعد هناك","🍞","Ik heb geen brood meer.","У мене більше нема хліба."],
 ["b_nietmeer","niet meer","not anymore","ne … plus","більше не (робити)","لم يعد يفعل","🔚","Ik woon niet meer in Kyiv.","Я більше не живу в Києві."]
]);
DATA.objpron=R([
 ["b_o_mij","mij, me","me","moi, me","мене, мені","ني، لي","🙋","Kun je mij helpen?","Можеш мені допомогти?"],
 ["b_o_jou","jou, je","you","toi, te","тебе, тобі","كَ، لكَ","👉","Ik bel je morgen.","Я подзвоню тобі завтра."],
 ["b_o_u","u","you (formal)","vous","вас, вам (ввічливо)","حضرتك","🎩","Kan ik u helpen?","Чим можу вам допомогти?"],
 ["b_o_hem","hem","him","le, lui","його, йому","ـه (هو)","👨","Ik zie hem morgen.","Я побачу його завтра."],
 ["b_o_haar","haar (wie?)","her (object)","la, lui","її, їй","ـها (هي)","👩","Ik bel haar vanavond.","Я подзвоню їй сьогодні ввечері."],
 ["b_o_ons","ons (wie?)","us","nous","нас, нам","نا (نحن)","👥","Ze bezoeken ons op zondag.","Вони відвідують нас у неділю."],
 ["b_o_jullie","jullie (wie?)","you (plural, object)","vous (pluriel)","вас (множина)","كم (أنتم)","🧑‍🤝‍🧑","Ik zie jullie morgen.","Побачимося завтра."],
 ["b_o_ze","hen, ze","them","les, leur","їх, їм","ـهم","👪","Ik help ze met hun huiswerk.","Я допомагаю їм з домашнім завданням."]
]);

LerenCurriculum.apply({DATA,CATEGORIES,UI,R,LEVELS});
if(typeof LerenCardArt!=="undefined")LerenCardArt.apply(DATA); // one matching drawing per card (modules/card-art)
// Keep course icons as emoji triggers so the bundled custom PNG set provides
// the artwork consistently across browsers and devices.

function validStored(key,allowed,fallback){try{const v=localStorage.getItem(key);return allowed.includes(v)?v:fallback}catch(e){return fallback}}
function loadNumber(key,fallback){try{const n=Number(localStorage.getItem(key));return Number.isFinite(n)&&n>=0?n:fallback}catch(e){return fallback}}
function loadStore(){try{const v=JSON.parse(localStorage.getItem("poly_progress")||"{}");return v&&typeof v==="object"&&!Array.isArray(v)?v:{}}catch(e){return {}}}

let targetLang=validStored("poly_target",LANGS,"nl"),uiLang=validStored("poly_ui",UI_LANGS,"uk");
if(targetLang===uiLang)uiLang="uk";

let currentCat=validStored("poly_cat",CATEGORIES.map(c=>c.id),"comm");
let tab=validStored("poly_tab",["all",...CATEGORIES.flatMap(c=>c.tabs)],"questions");
// Follow a saved lesson to its new chapter without resetting its progress.
if(tab!=="all")currentCat=(CATEGORIES.find(c=>c.tabs.includes(tab))||CATEGORIES[0]).id;
const activeCatObj=CATEGORIES.find(c=>c.id===currentCat)||CATEGORIES[0];
if(tab!=="all"&&!activeCatObj.tabs.includes(tab)||!tabVisible(tab)){currentCat=CATEGORIES[0].id;tab=CATEGORIES[0].tabs[0];}

let mode="quiz",deck=[],q=0,right=0,round=1,roundTotal=0,roundBase=0,locked=false,item=null;
let autoNextTimer=0,requeued=new Set(); // TEST-052 lesson flow (lessonFlow)
let score=loadNumber("poly_score",0),roundPoints=0,sessionIds=[],store=loadStore();
// This browser's own id for per-device counters (modules/sync/merge.js). Never synced, never in backups.
const DEVICE_ID=(()=>{let id=null;try{id=localStorage.getItem("leren_device_id")}catch(e){}if(!id||!/^d[a-z0-9]{4,30}$/.test(id)){id=LerenMerge.newDeviceId();try{localStorage.setItem("leren_device_id",id)}catch(e){}}return id})();
// 281 A-01: each open tab adds unkeyed XP to its own ledger part (Web Lock; part 0 = DEVICE_ID). docs/RELEASE-281.md
let xpPart=LerenMerge.newDeviceId();
(function claimXpPart(){const L=globalThis.navigator?.locks;if(!L||typeof L.request!=="function")return;
 const claim=n=>{if(n>15)return;L.request("leren-xp-part-"+n,{ifAvailable:true},lock=>{if(!lock){claim(n+1);return}xpPart=n?DEVICE_ID+"-"+n:DEVICE_ID;return new Promise(()=>{})}).catch(()=>{})};
 claim(0)})();
// Points = ledger leren_xp_v2: base (pre-v175 / older apps) + keyed record grants (once on all devices) + per-device days;
// poly_score keeps the total for older versions and is never absorbed at runtime next to a ledger (281, docs/RELEASE-281.md).
const xpLedger=raw=>!!raw&&typeof raw==="object"&&!Array.isArray(raw)&&raw.v===2;
const xpFrom=(raw,legacyScore)=>xpLedger(raw)?LerenMerge.cleanXp(raw):LerenMerge.xpAbsorb(raw,legacyScore);
function xpInit(){let raw=null,text=null;try{text=localStorage.getItem("leren_xp_v2");raw=JSON.parse(text)}catch(e){}const x=LerenMerge.xpAbsorb(raw,loadNumber("poly_score",0));score=LerenMerge.xpTotal(x);
 // Written only when it changed: an unchanged copy written back could overwrite another tab's newer ledger.
 try{if(JSON.stringify(x)!==text)localStorage.setItem("leren_xp_v2",JSON.stringify(x));if(localStorage.getItem("poly_score")!==String(score))localStorage.setItem("poly_score",String(score))}catch(e){}}
// 281: this tab's own writes (grants, its part's days): addXP builds on them, progressRepair puts them back. docs/RELEASE-281.md
let xpMine={v:2,base:0,g:{},d:{}};
function xpMineNote(x,key){const g=key&&Object.hasOwn(x.g,key);if(g){xpMine.g[key]=x.g[key];return}const day=dayStr(),v=x.d[xpPart]?.[day];if(v)(xpMine.d[xpPart]||(xpMine.d[xpPart]={}))[day]=v}
// Points as stored (the ledger; poly_score only while there is no ledger, see xpFrom). Never this tab's memory:
// memory can hold points whose write was refused, and absorbing them would turn them into unkeyed «base» points.
const xpStored=()=>xpFrom(lsGet("leren_xp_v2",null),loadNumber("poly_score",0));
xpInit();
let curLevel=validStored("poly_level",LEVELS.map(l=>l.id),"a11");
if(tab!=="all"&&levelUnlocked(catLevel(currentCat)))curLevel=catLevel(currentCat);
if(!levelUnlocked(curLevel))curLevel="a11";
if(catLevel(currentCat)!==curLevel){const c=levelCats(curLevel)[0];currentCat=c.id;tab=c.tabs.find(tabVisible)||"all"}

const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
const tgt=e=>{e.lang=targetLang;e.dir="ltr";return e};
const iconBox=ic=>{const d=el("div","icon-box"+(ic.includes("kt-img")||ic.includes("card-3d")?" kt":""));d.setAttribute("aria-hidden","true");if(ic.startsWith("<"))d.innerHTML=ic;else d.textContent=ic;return d};
function questionPicture(it,context={}){
 const label=String(it?.nl||it?.sentence||it?.q?.uk||it?.q?.en||"Ілюстрація до питання");
 const sceneFile=globalThis.LerenScenes?.[String(it?.id||"")];
 if(sceneFile){const box=el("div","question-picture scene-3d");box.setAttribute("role","img");box.setAttribute("aria-label",label);const img=el("img");img.src=`./img/scenes/${sceneFile}`;img.alt=label;box.appendChild(img);return box}
 // Our own drawing first (the card's SVG, or the drawing for this emoji), then the bundled emoji pack.
 const drawn=ic=>{
  if(typeof ic!=="string"||!ic)return null;
  const own=globalThis.LerenCard3D?.[ic],svg=ic.startsWith("<")?ic:own?`<img class="card-3d" src="./img/emoji/${own}.png" alt="">`:(globalThis.LerenCardArt?.A?.[ic]||"");
  if(svg){const box=el("div","question-picture");box.setAttribute("role","img");box.setAttribute("aria-label",label);box.innerHTML=svg;return box}
  if(!globalThis.LerenEmoji)return null;
  const img=globalThis.LerenEmoji.make(ic,"question-picture");img.alt=label;img.removeAttribute("aria-hidden");return img;
 };
 const picture=source=>drawn(typeof source?.icon==="string"?source.icon:"");
 // TEST-052: a card whose picture shows another thing (LerenPictureCheck, data/picture-audit.json) shows no picture —
 // not the picture of a word with similar text. Better no picture than a wrong one.
 const none=()=>{const n=el("span","question-picture-none");n.hidden=true;return n};
 const id=String(it?.id||"");
 if(id)for(const topic of Object.values(DATA)){
  const byId=(topic.items||[]).find(word=>String(word.id||"")===id);
  if(byId){if(byId.picture==="none")return none();const found=picture(byId);if(found)return found}
 }
 if(it?.picture==="none")return none();
 const own=picture(it);if(own)return own;

 // Exam questions often contain no icon field. Match their prompt and sentence
 // against the course vocabulary so they reuse the closest existing artwork.
 const textOf=value=>Array.isArray(value)?value.join(" "):value&&typeof value==="object"?Object.values(value).filter(x=>typeof x==="string").join(" "):String(value||"");
 const correct=Array.isArray(it?.opts)?it.opts[Number.isInteger(it?.ok)?it.ok:0]:null;
 const source=[it?.sentence,it?.text,it?.nl,it?.g?.v,it?.g?.s,it?.sep?.s,it?.s?.q,textOf(it?.q),textOf(correct)].filter(Boolean).join(" ").toLocaleLowerCase();
 const clean=s=>String(s||"").toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\p{L}\p{N}]+/gu," ").trim();
 const noise=new Set(["de","het","een","van","voor","naar","met","dan","dat","dit","wat","waar","wie","hoe","the","and","from","with","when","what","where","which","that","this","pour","dans","avec","quoi","comment","الذي","التي"]);
 const normalized=clean(source),sourceTokens=new Set(normalized.split(" "));
 let best=null,bestScore=0;const checkedPictures=!!globalThis.LerenPictureCheck;
 for(const topic of Object.values(DATA))for(const word of topic.items||[]){
  if(!word.icon&&!word.nl)continue;
  if(checkedPictures&&word.picture!=="ok")continue; // another word's picture only when it is verified (exact meaning)
  let score=0;
  for(const value of [word.nl,word.en,word.fr,word.uk,word.ar,word.art_nl,word.art_fr]){
   const phrase=clean(value);if(phrase.length<4)continue;
   if(normalized.includes(phrase))score=Math.max(score,100+phrase.length);
   else for(const token of phrase.split(" "))if(token.length>=4&&!noise.has(token)&&sourceTokens.has(token))score=Math.max(score,5+token.length);
  }
  if(score>bestScore){best=word;bestScore=score}
 }
 const match=bestScore>=9?picture(best):null;if(match)return match;

  const text=normalized;
 const ordinals=[
  [/(eerste|first|перший)/,"1"],[/(tweede|second|другий)/,"2"],[/(derde|third|третій)/,"3"],
  [/(vierde|fourth|четвертий)/,"4"],[/(vijfde|fifth|п’ятий)/,"5"],[/(zesde|sixth|шостий)/,"6"],
  [/(zevende|seventh|сьомий)/,"7"],[/(achtste|eighth|восьмий)/,"8"],[/(negende|ninth|дев’ятий)/,"9"],
  [/(tiende|tenth|десятий)/,"10"],[/(elfde|eleventh|одинадцятий)/,"11"],[/(twaalfde|twelfth|дванадцятий)/,"12"]
 ];
 const ordinal=ordinals.find(([pattern])=>pattern.test(normalized))?.[1];
 const themes=[
  [/(time|clock|uur|klok|half|kwart|minute|hour|tijd|годин|час|хвилин)/,"⏰"],
  [/(number|how many|hoeveel|cijfer|vijftien|twintig|euro|price|cost|kost|geld|числ|скільки|ціна|грош)/,"🔢"],
  [/(train|trein|station|bus|tram|ticket|reis|travel|поїзд|станці|подорож|транспорт)/,"🚆"],
  [/(shop|winkel|supermarket|supermarkt|buy|koop|kassa|brood|melk|food|магазин|куп|хліб|молок|продукт)/,"🛒"],
  [/(bank|банк)/,"🏦"],[/(office|kantoor|work|werk|job|vergadering|офіс|робот|нарад|зарплат)/,"💼"],
  [/(home|house|huis|room|kamer|bedroom|slaapkamer|rent|huur|дім|житл|кімнат|оренд)/,"🏠"],
  [/(weather|weer|rain|regen|sun|zon|wind|snow|sneeuw|погод|дощ|сонц|вітер|сніг)/,"🌤️"],
  [/(doctor|dokter|health|ziek|pijn|body|lichaam|hospital|ziekenhuis|лікар|здоров|аптек|таблет|болить|лікарн)/,"🏥"],
  [/(birthday|verjaardag|dertig jaar|twintig jaar|thirty years|twenty years|тридцять років|двадцять років|день народжен|народжен)/,"🎉"],
  [/(day|date|maandag|dinsdag|woensdag|calendar|week|день|дата|понеділ|вівтор|серед|тижд)/,"📅"],
  [/(read|reading|lezen|book|boek|letter|write|schrijf|formulier|читан|книг|лист|пиш|анкет|заповн)/,"📖"],
  [/(person|people|naam|name|persoon|особ|люд|ім.?я|звати|хто такий)/,"🧑"],
  [/(hello|hallo|good morning|goedemorgen|greeting|groet|say|zeg|привіт|вранці|доброго ранку|вітат|знайом|communicat|спілкуван)/,"💬"]
 ];
 const themeText=clean([source,...(context.test?[context.title]:[])].filter(Boolean).join(" "));
 const isGap=it?.type==="gap"||it?.gap||typeof it?.sentence==="string"&&it.sentence.includes("___");
 const emoji=ordinal||themes.find(([pattern])=>pattern.test(themeText))?.[1]||(isGap?"✍️":"📝");
 const art=drawn(emoji);if(art)return art;
 const box=iconBox(emoji);box.classList.add("question-picture");return box;
}

// LerenBe 273 (Codex P1-01): before saving word progress, merge what another tab wrote since our last read (LerenMerge.wordsMerge).
let storeSeen=null,storeBaseText="{}";try{storeSeen=localStorage.getItem("poly_progress");storeBaseText=JSON.stringify(store)}catch(e){}
function storeAbsorb(){
 let raw;try{raw=localStorage.getItem("poly_progress")}catch(e){return}if(raw===storeSeen)return;
 let disk=null,base={};try{disk=JSON.parse(raw||"{}");base=JSON.parse(storeBaseText)}catch(e){}if(!disk||typeof disk!=="object"||Array.isArray(disk))return;
 for(const [id,w] of Object.entries(LerenMerge.wordsMerge(base,store,disk))){if(store[id]&&typeof store[id]==="object")Object.assign(store[id],w);else store[id]=w}
}
function saveStore(){
 try{
  try{storeAbsorb()}catch(e){} // merging must never stop the save itself
  const words=JSON.stringify(store);
  localStorage.setItem("poly_progress",words);storeSeen=words;storeBaseText=words;
  localStorage.setItem("poly_score",String(score));
  localStorage.setItem("poly_target",targetLang);
  localStorage.setItem("poly_ui",uiLang);
  localStorage.setItem("poly_cat",currentCat);
  localStorage.setItem("poly_tab",tab);
  localStorage.setItem("poly_level",curLevel);
  localStorage.setItem("poly_buildLevel",String(buildLevel));
 }catch(e){storageFails++}
}
const getUI=()=>UI[uiLang]||UI.uk;
const rewardStorage={getItem:k=>localStorage.getItem(k),setItem:(k,v)=>localStorage.setItem(k,v)};
const rewards=LerenRewards.create(rewardStorage);
let rewardTimer=0,rewardPending=[];
function rewardFacts(){
 const path=lsGet("leren_path_v1",{}),done=path&&typeof path.completed==="object"?path.completed:{};
 const course=LerenLearningPath.catalog(DATA,LerenCurriculum),best=lsGet("poly_toetsbest",{});
 const full=level=>{const ch=course.chapters.filter(c=>c.level===level&&c.lessons.length);return ch.length>0&&ch.every(c=>c.lessons.every(l=>Object.hasOwn(done||{},l.id)))};
 return {xp:score,lessons:Object.keys(done||{}).filter(id=>course.lessons.some(l=>l.id===id)).length,
  chapters:course.chapters.filter(c=>c.lessons.length&&c.lessons.every(l=>Object.hasOwn(done||{},l.id))).length,
  perfect:TOETS.filter(t=>best[t.id]===t.questions.length&&t.questions.length>0).length,streak:Math.max(streakState().n,streakState().best),
  // Words learned (2 right answers in a row), final exams passed (mock exam 60% or more), whole courses completed.
  words:learnedCount(),exams:["leren_exam11","leren_exam12"].filter(k=>{const e=lsGet(k,{});return !!(e&&e.best&&e.best.proef>=LerenRewards.EXAM_BADGE_PCT)}).length,
  a11:full("A1.1")?1:0,a12:full("A1.2")?1:0};
}
function rewardCheck(celebrate=false){
 const added=rewards.observe(rewardFacts());if(!celebrate||!added.length)return;
 rewardPending.push(...added);clearTimeout(rewardTimer);rewardTimer=setTimeout(()=>{
  if(!rewardPending.length)return;const b=rewardPending.at(-1);rewardPending=[];
  if(document.querySelector('dialog[open],.sheet:not([hidden]),[role="dialog"]'))return;
  LerenRewards.celebrate(b,uiLang,rewards.state.earned[b.id]);
 },450);
}
function renderRewards(){
 const host=$("pvToets");if(!host)return;document.getElementById("rewardsPanel")?.remove();rewardCheck();
 const panel=LerenRewards.panel(rewards,{lang:uiLang,score,user:acct.user,
  synced:syncStatus()==="synced"?lsGet("leren_sync_at",0):0,syncText:acct.user?syncLine():"",syncState:syncStatus()||"",
  onLogin:acctSignIn,onBackup:()=>$("exportProgBtn").click()});panel.id="rewardsPanel";host.before(panel);
}
function queueProgressSync(){if(!acct.user)return;clearTimeout(acct.saveTimer);acct.saveTimer=setTimeout(()=>syncPush().catch(()=>{}),1500)}


function itemsFor(k=tab){
 if(k==="all"){
  const catObj=CATEGORIES.find(c=>c.id===currentCat);
  const subTabs=catObj?catObj.tabs:[];
  return subTabs.filter(t=>tabVisible(t)&&t!=="klanken").flatMap(t=>DATA[t]?(DATA[t].items||[]):[]);
 }
 return (DATA[k]&&DATA[k].items)||[];
}

const labelFor=(it,lang=targetLang)=>String(it[lang]??it.nl??"");
const meaningFor=it=>String(it[uiLang]??it.uk??it.nl??"");
const artOf=it=>tab!=="dehet"?"":targetLang==="nl"?(it.art_nl||""):targetLang==="fr"?(it.art_fr||""):"";
const shown=it=>(artOf(it)?artOf(it)+" ":"")+labelFor(it);

function stateFor(id){if(!store[id])store[id]={seen:0,correct:0,wrong:0,streak:0,due:0,known:false};if(typeof store[id].streak!=="number")store[id].streak=0;return store[id]}
// TEST-057A Smart Engine 2.0 (modules/smart/engine.js): the old schedule runs first; the engine records the answer time,
// hints, lapses and long recalls on the same card state and can only bring the next review EARLIER. No XP here.
// The learner's typical answer time changes slowly: a median over every card, recomputed at most once a minute.
let smartTypical={at:0,ms:0};
function srsUpdate(s,ok,id){const prevT=+s.t||0,prevStreak=+s.streak||0;LerenSRS.update(s,ok);const S=globalThis.LerenSmart;if(!S||id==null)return s;
 try{const now=Date.now(),ms=S.elapsed(id,now),h=S.takeHint(id);S.observe(s,{ok,ms,hint:h,prevT,prevStreak,now});S.adjust(s,{ok,ms,hint:h,typicalMs:(now-smartTypical.at>6e4?(smartTypical={at:now,ms:S.typicalMs(store)}):smartTypical).ms,now})}catch(e){}return s}
// One card can sit in two topics (book words refer to existing cards): count it once.
const allItems=()=>{const seen=new Set();return Object.values(DATA).flatMap(d=>d.items||[]).filter(x=>x&&!seen.has(x.id)&&seen.add(x.id))};
// Words of one course (its topics); a word card belongs to the course of its topic.
const levelItems=lv=>{const seen=new Set();return levelCats(lv).flatMap(c=>c.tabs).flatMap(t=>DATA[t]?.items||[]).filter(x=>x&&x.id&&!seen.has(x.id)&&seen.add(x.id))};
// Words to review, most urgent first (forgotten words before words that only reached their date): modules/review/srs.js.
function dueItems(lv){return LerenSRS.due(lv?levelItems(lv):allItems(),stateFor)}
const learnedCount=lv=>(lv?levelItems(lv):allItems()).filter(x=>stateFor(x.id).known).length;

function updateStats(){
 const u=getUI();
 if(typeof renderShellText==="function"&&$("settingsBtn").firstChild)renderShellText();
 $("learnedCount").textContent=learnedCount();
 renderProgressPanel();
}


// ========== PROGRESSION: levels, XP bar, daily goal, streak ==========
const PG_UI={
 uk:{xpTo:n=>"ще "+n+" балів до",unlockedBy:"відкрито",soon:"скоро",streak:n=>n+" "+(n%10===1&&n%100!==11?"день":(n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?"дні":"днів"))+" поспіль",streak0:"Почни серію сьогодні",goal:"Ціль дня",goalDone:"Ціль дня виконано! 🔥",goalTitle:"Ціль на день",goalHint:"Скільки балів набирати щодня? Виконана ціль продовжує серію днів 🔥.",goals:[[30,"Легко","≈ 3 хв"],[50,"Нормально","≈ 5 хв"],[100,"Серйозно","≈ 10 хв"],[200,"Інтенсив","≈ 20 хв"]],close:"Готово",lockedTitle:l=>"Рівень "+l+" ще закритий",lockedText:(n,l)=>"Набери ще "+n+" балів — або, якщо вже знаєш матеріал, склади тест на рівень і відкрий "+l+" одразу.",takeTest:"Пройти тест на рівень",backTo:l=>"Вчитися далі ("+l+")",levelUp:l=>"🎉 Відкрито рівень "+l+"!",soonText:"Курс A2.1 вже в розробці. Збирай бали — вони збережуться.",learned:"Вивчено",review:"до повторення",bestOnly:b=>"Бали дає лише новий рекорд (було "+b+")",newBest:n=>"Новий рекорд! +"+n+" балів",passedLT:l=>"Склав! Рівень "+l+" відкрито 🎉",ltNeed:p=>"Для відкриття рівня треба "+p+"% правильних",easyXp:"+2 · це слово ти вже знаєш",levelLabel:"Рівень",xp:"балів"},
 en:{xpTo:n=>n+" more points to",unlockedBy:"unlocked",soon:"soon",streak:n=>n+"-day streak",streak0:"Start a streak today",goal:"Daily goal",goalDone:"Daily goal reached! 🔥",goalTitle:"Daily goal",goalHint:"How many points per day? Reaching the goal keeps your streak 🔥 going.",goals:[[30,"Easy","≈ 3 min"],[50,"Regular","≈ 5 min"],[100,"Serious","≈ 10 min"],[200,"Intense","≈ 20 min"]],close:"Done",lockedTitle:l=>"Level "+l+" is still locked",lockedText:(n,l)=>"Earn "+n+" more points — or, if you already know this, pass the level test and unlock "+l+" right away.",takeTest:"Take the level test",backTo:l=>"Keep learning ("+l+")",levelUp:l=>"🎉 Level "+l+" unlocked!",soonText:"Course A2.1 is in the works. Keep collecting points — they're saved.",learned:"Learned",review:"Review",bestOnly:b=>"Points only for a new best (was "+b+")",newBest:n=>"New best! +"+n+" points",passedLT:l=>"Passed! Level "+l+" unlocked 🎉",ltNeed:p=>"You need "+p+"% correct to unlock the level",easyXp:"+2 · you already know this word",levelLabel:"Level",xp:"points"},
 fr:{xpTo:n=>"encore "+n+" points pour",unlockedBy:"débloqué",soon:"bientôt",streak:n=>n+" jours d'affilée",streak0:"Commence une série aujourd'hui",goal:"Objectif du jour",goalDone:"Objectif du jour atteint ! 🔥",goalTitle:"Objectif quotidien",goalHint:"Combien de points par jour ? Atteindre l'objectif prolonge ta série 🔥.",goals:[[30,"Facile","≈ 3 min"],[50,"Normal","≈ 5 min"],[100,"Sérieux","≈ 10 min"],[200,"Intensif","≈ 20 min"]],close:"OK",lockedTitle:l=>"Le niveau "+l+" est encore verrouillé",lockedText:(n,l)=>"Gagne encore "+n+" points — ou, si tu connais déjà, réussis le test de niveau pour débloquer "+l+" tout de suite.",takeTest:"Passer le test de niveau",backTo:l=>"Continuer ("+l+")",levelUp:l=>"🎉 Niveau "+l+" débloqué !",soonText:"Le cours A2.1 est en préparation. Continue à gagner des points, ils sont gardés.",learned:"Appris",review:"À réviser",bestOnly:b=>"Points seulement pour un nouveau record (avant "+b+")",newBest:n=>"Nouveau record ! +"+n+" points",passedLT:l=>"Réussi ! Niveau "+l+" débloqué 🎉",ltNeed:p=>"Il faut "+p+"% de bonnes réponses pour débloquer le niveau",easyXp:"+2 · tu connais déjà ce mot",levelLabel:"Niveau",xp:"points"},
 ar:{xpTo:n=>"بقي "+n+" نقطة حتى",unlockedBy:"مفتوح",soon:"قريباً",streak:n=>n+" أيام متتالية",streak0:"ابدأ سلسلة اليوم",goal:"هدف اليوم",goalDone:"تحقق هدف اليوم! 🔥",goalTitle:"الهدف اليومي",goalHint:"كم نقطة في اليوم؟ تحقيق الهدف يحافظ على سلسلتك 🔥.",goals:[[30,"سهل","≈ 3 د"],[50,"عادي","≈ 5 د"],[100,"جاد","≈ 10 د"],[200,"مكثف","≈ 20 د"]],close:"تم",lockedTitle:l=>"المستوى "+l+" ما زال مغلقاً",lockedText:(n,l)=>"اجمع "+n+" نقطة أخرى — أو إذا كنت تعرف المادة، اجتز اختبار المستوى وافتح "+l+" فوراً.",takeTest:"خذ اختبار المستوى",backTo:l=>"تابع التعلم ("+l+")",levelUp:l=>"🎉 تم فتح المستوى "+l+"!",soonText:"المستوى A2.1 قيد الإعداد. استمر في جمع النقاط، فهي محفوظة.",learned:"تم تعلمها",review:"للمراجعة",bestOnly:b=>"النقاط فقط لرقم قياسي جديد (كان "+b+")",newBest:n=>"رقم قياسي جديد! +"+n+" نقطة",passedLT:l=>"نجحت! تم فتح المستوى "+l+" 🎉",ltNeed:p=>"تحتاج "+p+"% إجابات صحيحة لفتح المستوى",easyXp:"+2 · أنت تعرف هذه الكلمة",levelLabel:"المستوى",xp:"نقاط"}
};
const pgU=()=>PG_UI[uiLang]||PG_UI.uk;
function lsGet(k,fb){try{const v=JSON.parse(localStorage.getItem(k));return v==null?fb:v}catch(e){return fb}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){storageFails++;return false}}
const dayStr=(d=new Date())=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const yesterdayStr=()=>{const d=new Date();d.setDate(d.getDate()-1);return dayStr(d)};
function levelById(id){return LEVELS.find(l=>l.id===id)}
function levelUnlocked(id){const L=levelById(id);if(!L||L.soon)return false;if(id==="a11"||id==="a12"||id==="a21")return true; // A1.1, A1.2 and A2 are independent courses, no lock
 return score>=L.need||lsGet("poly_unlocked",[]).includes(id)}
function levelCats(lv){lv=lv||curLevel;return CATEGORIES.filter(c=>c.lvl===lv)}
function catLevel(id){return (CATEGORIES.find(c=>c.id===id)||{}).lvl||"a11"}
// highest open level and the next goal
function rankInfo(){
 let cur=LEVELS[0];for(const L of LEVELS){if(levelUnlocked(L.id))cur=L}
 const next=LEVELS[LEVELS.indexOf(cur)+1]||null;
 return {cur,next};
}
function dailyState(){const d=lsGet("poly_daily",{});return d.d===dayStr()?d:{d:dayStr(),xp:0,done:false}}
// Streak of study days (poly_streak {n,last,best}): a day counts when the daily goal in minutes is reached; see modules/insights/core.js.
function streakState(){return LerenInsights.streakView(lsGet("poly_streak",{}),dayStr())}
// Daily goal in minutes of active study (leren_goal_min: 5/10/15/20/30, default 10). The old points goal (poly_goal) is no longer used.
const goalMin=()=>LerenInsights.goal(lsGet("leren_goal_min",LerenInsights.GOAL_DEFAULT));
// Minutes, skills and grammar slips are counted per device (v2 keys); data of v174 (the v1 keys, possibly still written
// by an older app on another device) is read as one extra part. See modules/sync/merge.js.
const minutesStore=()=>LerenMerge.minutesMerge(lsGet("leren_minutes_v2",{}),LerenMerge.minutesFromV1(lsGet("leren_minutes_v1",{})));
const skillsStore=()=>LerenMerge.skillsMerge(lsGet("leren_skills_v2",{}),LerenMerge.skillsFromV1(lsGet("leren_skills_v1",{})));
const slipsStore=()=>LerenMerge.slipsMerge(lsGet("leren_slips_v2",{}),LerenMerge.slipsFromV1(lsGet("leren_slips_v1",{})));
const minutesToday=()=>LerenInsights.minutesOn(LerenMerge.minutesView(minutesStore()),dayStr());
// Every XP gain goes through here. key: a record grant (lesson, test, exam part, weekly bonus) counted once on all devices.
// 276: points only when the ledger was written; a refused write returns false (progressTx rolls the commit back).
function addXP(n,key,record){
 if(!Number.isFinite(n)||!(n>0))return false;
 const before=rankInfo().cur.id;
 const ledger=LerenMerge.xpMerge(xpStored(),xpMine);
 // Another tab can pay for this result after the caller reads the previous best.
 if(record){
  n=record.gain=Math.max(0,Math.min(n,record.limit-(ledger.g[key]||0)));
  if(n<=0)return true;
 }
 const x=LerenMerge.xpAdd(ledger,xpPart,dayStr(),n,key);
 if(!lsSet("leren_xp_v2",x)){score=LerenMerge.xpTotal(xpStored());return false}
 xpMineNote(x,key);score=LerenMerge.xpTotal(x);
 try{localStorage.setItem("poly_score",String(score))}catch(e){storageFails++}
 const d=dailyState();d.xp+=n;lsSet("poly_daily",d); // points of the day; the daily goal and the streak count study minutes now
 progressAfter(()=>{
  if(typeof pushSync==="function")pushSync();
  const after=rankInfo().cur;
  if(after.id!==before)toast(pgU().levelUp(after.name),true);
  rewardCheck(true);queueProgressSync();
 });
 return true;
}
// ---- LerenBe 276: one commit for a finished lesson (route, best result, XP ledger + poly_score, points of the day, today step).
// progressTx keeps the stored values; any refused write puts all of them back (memory follows), so a reload shows the same.
const TX_KEYS=["leren_path_v1","leren_path_rewards_v1","leren_xp_v2","poly_score","poly_daily","leren_today_v1"];
let txAfter=null;
function progressAfter(fn){if(txAfter)txAfter.push(fn);else fn()}
function progressTx(extra=[]){
 if(txAfter)return {commit:()=>true,abort(){}}; // nested: the outer commit decides
 const keys=[...TX_KEYS,...extra],before={},fails0=storageFails,rewards0={...pathSessionRewards},course0={...courseSessionRewards},known0=JSON.stringify(rewardsKnown),mine0=JSON.stringify(xpMine);
 for(const k of keys){try{before[k]=localStorage.getItem(k)}catch(e){before[k]=null}}
 txAfter=[];
 const restore=()=>{
  for(const k of Object.keys(courseSessionRewards))delete courseSessionRewards[k];Object.assign(courseSessionRewards,course0);
  for(const k of keys){try{const now=localStorage.getItem(k);if(now===before[k])continue;if(before[k]===null)localStorage.removeItem(k);else localStorage.setItem(k,before[k])}catch(e){}}
  for(const k of Object.keys(pathSessionRewards))delete pathSessionRewards[k];Object.assign(pathSessionRewards,rewards0);
  rewardsKnown=JSON.parse(known0);
  xpMine=JSON.parse(mine0);score=LerenMerge.xpTotal(xpStored()); // the rolled-back grants are not this tab's any more
 };
 return {
  // extra(): false when a part written by a module (the route, today's plan) was refused.
  commit(extraOk=true){const fns=txAfter;txAfter=null;if(storageFails===fails0&&extraOk){fns.forEach(f=>{try{f()}catch(e){}});return true}restore();updateStats();return false},
  abort(){txAfter=null;restore()}
 };
}
// LerenBe 276: another tab wrote the ledger or best results from an older copy; both only grow, so the merge is written back
// once. Not after the whole progress was replaced in another tab (account switch: progressEpochOk).
const PROGRESS_EPOCH_KEY="leren_epoch_v1";
let progressEpoch=null;try{progressEpoch=localStorage.getItem(PROGRESS_EPOCH_KEY)}catch(e){}
function progressEpochOk(){try{return localStorage.getItem(PROGRESS_EPOCH_KEY)===progressEpoch}catch(e){return false}}
// Called before this tab replaces the whole progress: other tabs reload instead of writing their copy back.
function progressEpochBump(){try{const v=Date.now().toString(36)+Math.random().toString(36).slice(2,8);localStorage.setItem(PROGRESS_EPOCH_KEY,v);progressEpoch=v}catch(e){}}
let rewardsKnown={};
function progressRepair(){
 if(!progressEpochOk())return false;let wrote=false;
 const disk=LerenMerge.cleanXp(lsGet("leren_xp_v2",null)),merged=LerenMerge.xpMerge(disk,xpMine);
 // Only this tab's own writes are repaired: another tab's rolled-back finish must stay gone.
 if(LerenMerge.xpTotal(merged)>LerenMerge.xpTotal(disk)){if(lsSet("leren_xp_v2",merged)){wrote=true;try{localStorage.setItem("poly_score",String(LerenMerge.xpTotal(xpStored())))}catch(e){}}}
 for(const [k,mine] of Object.entries(rewardsKnown)){
  let best=lsGet(k,{});if(!best||typeof best!=="object"||Array.isArray(best))best={};let miss=false;
  for(const [id,v] of Object.entries(mine))if(Number.isInteger(v)&&!(best[id]>=v)){best[id]=v;miss=true}
  if(miss&&lsSet(k,best))wrote=true;
 }
 // LerenBe 281 (B1): this tab's finished steps of today's plan, erased by another tab's write (modules/guided/core.js).
 try{if(window.LerenGuided?.repair?.(localStorage))wrote=true}catch(e){}
 const s=LerenMerge.xpTotal(xpStored());if(s!==score){score=s;updateStats()}
 return wrote;
}
globalThis.addEventListener?.("storage",e=>{
 if(e.storageArea&&e.storageArea!==localStorage)return;
 if(e.key===PROGRESS_EPOCH_KEY&&e.newValue!==progressEpoch){location.reload();return} // the whole progress was replaced elsewhere
 // A removed key or a cleared storage is deliberate: nothing is written back.
 if(e.key===null||e.newValue===null)return;
 if(e.key==="leren_xp_v2"||e.key==="poly_score"||e.key==="leren_today_v1"||/^leren_path_rewards_v1(@[a-z]{2})?$/.test(e.key))progressRepair();
});
// A tab that was frozen or in the back/forward cache missed storage events: check once when it is shown again.
globalThis.addEventListener?.("pageshow",e=>{if(e.persisted)progressRepair()});
globalThis.document?.addEventListener?.("visibilitychange",()=>{if(document.visibilityState==="visible")progressRepair()});
// ========== INSIGHTS: skills, active study minutes, daily goal, streak, Peter's advice (logic: modules/insights/core.js) ==========
// Progress by skill is kept per course (A1.1 / A1.2): the course of the exam, otherwise the course being studied.
const examCourse=key=>key==="leren_exam12"?"a12":"a11";
function skillLog(skill,ok,lv=curLevel){lsSet("leren_skills_v2",LerenMerge.skillAdd(lsGet("leren_skills_v2",{}),DEVICE_ID,lv,skill,ok))}
function skillSpoke(lv=curLevel){lsSet("leren_skills_v2",LerenMerge.skillAdd(lsGet("leren_skills_v2",{}),DEVICE_ID,lv,"spreken"))}
function slipLog(tag,ok,lv=curLevel){lsSet("leren_slips_v2",LerenMerge.slipAdd(lsGet("leren_slips_v2",{}),DEVICE_ID,lv,tag,ok))}
// Called by the exam engine (modules/exam/exam-core.js) for every checked answer, writing tip and spoken answer.
function examLog(key,it,ok){const lv=examCourse(key);if(!it)return;
 if(it.src==="lezen"||it.src==="luisteren")skillLog(it.src,ok,lv);
 else if(it.src==="omdat"||it.src==="meervoud")slipLog(it.src,ok,lv);
 else if(it.src==="gram")slipLog(LerenInsights.tagGram(it),ok,lv);
 else if(it.src==="tip")slipLog(LerenInsights.tipTag(it.re),false,lv)}
function examSpoke(key){skillSpoke(examCourse(key))}
// Active study time: counted every 5 s only on a learning screen that is visible, and only while the learner
// tapped, typed or scrolled in the last 90 s (LerenInsights.credit). A hidden tab, an idle page or a sleeping
// computer adds nothing.
const LEARN_VIEWS=["lesson","games","toets","path"];
let actInput=0,actTick=Date.now();
const actMark=()=>{actInput=Date.now()};
["pointerdown","keydown","wheel","touchstart","scroll"].forEach(e=>addEventListener(e,actMark,{passive:true,capture:true}));
document.addEventListener("visibilitychange",()=>{actTick=Date.now()});
function actStep(now=Date.now()){
 const on=document.visibilityState==="visible"&&LEARN_VIEWS.includes(view),ms=LerenInsights.credit(actTick,now,actInput,on);actTick=now;if(!ms)return 0;
 const before=minutesToday();lsSet("leren_minutes_v2",LerenMerge.minutesAdd(lsGet("leren_minutes_v2",{}),DEVICE_ID,dayStr(),ms));
 if(minutesToday()!==before){goalCheck();updateStats()}return ms;
}
setInterval(()=>actStep(),5000);
// Goal reached today → one more day in the streak (once a day). Nothing is ever taken away for a missed day.
function goalCheck(){
 if(minutesToday()<goalMin())return false;const s0=lsGet("poly_streak",{});if(LerenInsights.streakView(s0,dayStr()).today)return false;
 const s=LerenInsights.streakAdvance(s0,dayStr());lsSet("poly_streak",s);toast(pgU().goalDone+" · "+pgU().streak(s.n));
 if(s.n>=3&&typeof maybeAskRating==="function")maybeAskRating();
 rewardCheck(true);queueProgressSync();if(typeof pushSync==="function")pushSync();updateStats();return true;
}
// Facts for Peter's advice, from results already saved on this device.
// TEST-027: the exam of a course (A1.1, A1.2). A2 has no exam: before, it showed and advised the A1.1 exam.
function examOf(lv){return lv==="a12"?{E:window.EXAM12,key:"leren_exam12"}:lv==="a11"?{E:window.EXAM11,key:"leren_exam11"}:{E:null,key:null}}
function adviceFor(lv=curLevel){
 const {E,key:ek}=examOf(lv),exam=ek?lsGet(ek,{}):{},best=lsGet("poly_toetsbest",{});
 const tests=TOETS.filter(t=>t.kind!=="leveltest"&&(t.lvl||"a11")===lv&&Number.isFinite(best[t.id])).map(t=>({id:t.id,title:t.title[uiLang]||t.title.en||t.id,best:best[t.id],total:t.questions.length}));
 const wt=E?E.tasks().find(w=>!(E.writeBest(w.id)>=80)):null,L=levelById(lv);
 return LerenInsights.recommend({lv,skills:LerenInsights.summary(LerenMerge.skillsView(skillsStore()),lv,exam),slips:LerenInsights.cleanSlips(LerenMerge.slipsView(slipsStore()))[lv],
  due:dueItems(lv).map(x=>x.id),tests,lessonsDone:learningPath&&L?learningPath.model.courseStats(L.name).done:0,writeTask:wt?wt.id:null,
  tabs:levelCats(lv).flatMap(c=>c.tabs).filter(tabVisible),canSpeak:!!(window.SpeechRecognition||window.webkitSpeechRecognition)});
}
// Every piece of advice opens the exercise itself.
function runAdvice(a){
 if(!a)return;
 if(a.t==="review"){if(targetLang==="nl"&&learningPath){setView("path");if(learningPath.review(a.ids))return}lessonMode="review";mode="review";setView("lesson");newRound();return}
 if(a.t==="game"){setView("games");const f={om:()=>omPlay("one"),dc:dcStart,sp:spStart}[a.id];if(f)f();return}
 if(a.t==="exam"||a.t==="write"){const E=examOf(a.lv).E;if(!E)return;setView("toets");if(a.t==="exam")E.practice(a.part);else E.writeTask(a.id);return}
 if(a.t==="test"){const test=TOETS.find(t=>t.id===a.id);if(!test)return;setView("toets");toetsId=test.id;toetsQ=0;toetsRight=0;toetsLocked=false;nextToetsQuestion();return}
 if(a.t==="tab"){const c=levelCats().find(c=>c.tabs.includes(a.tab));if(c){currentCat=c.id;tab=a.tab}}
 if(a.t==="tab"||a.t==="mode"){lessonMode=a.mode;mode=a.mode;try{localStorage.setItem("leren_lesson_mode",a.mode)}catch(e){}saveStore();setView("lesson");buildNav();newRound()}
}
// Progress screen: the four skills of the current course and Peter's advice.
function renderInsights(host){
 const lv=curLevel,L=levelById(lv).name,iu=LerenInsights.ui(uiLang),pt=LerenInsights.tr(uiLang);
 const ek=examOf(lv).key,exam=ek?lsGet(ek,{}):{},sk=LerenInsights.summary(LerenMerge.skillsView(skillsStore()),lv,exam);
 const box=el("section","ins-skills");box.id="insSkills";box.appendChild(el("h3","",iu.skills(L)));
 const row=(key,lines,pct)=>{const r=el("div","ins-row");r.dataset.skill=key;const head=el("div","ins-head");head.append(el("strong","",iu.sk[key]));if(pct!=null)head.append(el("span","ins-pct",pct+"%"));r.appendChild(head);
  if(pct!=null){const m=el("div","ins-meter");m.setAttribute("role","img");m.setAttribute("aria-label",iu.sk[key]+" "+pct+"%");const i=el("i");i.style.width=pct+"%";m.appendChild(i);r.appendChild(m)}
  lines.filter(Boolean).forEach(t=>r.appendChild(el("span","ins-line",t)));box.appendChild(r)};
 for(const k of ["lezen","luisteren"]){const x=sk[k];row(k,[x.pct!=null?iu.right(x.pct,x.n):x.n?iu.few(x.n):iu.none,x.exam!=null?iu.exam(L,x.exam):""],x.pct)}
 {const x=sk.schrijven,dpct=x.n>=5?Math.round(x.ok/x.n*100):null;row("schrijven",[dpct!=null?iu.dict(dpct,x.n):x.n?iu.dictFew(x.n):"",x.tasks?iu.tasks(x.tasks,x.avg):iu.noTasks],null)}
 row("spreken",[iu.spoken(sk.spreken.n),iu.spExam(sk.spreken.exam)],null);
 box.appendChild(el("p","ins-note",iu.note));
 const adv=adviceFor(lv),peter=el("section","ins-peter");peter.id="insPeter";
 const face=el("img","ins-face");face.src="./img/lexi/lexi.webp";face.alt="Lexi";face.width=56;face.height=56;
 const head=el("div","ins-peter-head");head.append(face,el("h3","",pt.title));peter.appendChild(head);
 if(!adv.items.length){peter.appendChild(el("p","",pt.none));const b=el("button","btn primary",pt.noneBtn);b.type="button";b.onclick=()=>setView(targetLang==="nl"?"path":"lesson");peter.appendChild(b)}
 adv.items.forEach((r,i)=>{const it=el("div","ins-tip");it.dataset.kind=r.kind;if(r.tag)it.dataset.tag=r.tag;it.appendChild(el("p","",LerenInsights.say(r,uiLang,i===0?adv.strong:null)));
  const b=el("button","btn"+(i===0?" primary":""),LerenInsights.label(r,uiLang));b.type="button";b.onclick=()=>runAdvice(r.action);it.appendChild(b);peter.appendChild(it)});
 const reminder=backupReminder();host.replaceChildren(...(reminder?[reminder]:[]),peter,box);
}
// ========== BACKUP of learning progress (v3) ==========
// The file / clipboard holds what the account sync holds (syncSnapshot); restoring merges (syncMerge), never erases newer progress.
const BACKUP_UI={
 uk:{saved:f=>"Резервну копію збережено: "+f+". Копія також у буфері обміну.",savedClip:"Резервну копію скопійовано в буфер обміну. Встав її в нотатки чи лист собі.",paste:"Встав резервну копію (текст):",restored:"Прогрес відновлено. Нові результати на цьому пристрої збережено.",bad:"Цю резервну копію не відновлено: файл пошкоджений або це не копія lerenbe.com. Прогрес не змінено.",
  warn:"Прогрес зберігається лише в цьому браузері. Очищення кешу його не видаляє, але «видалення даних сайту» видалить. Збережи резервну копію або увійди в акаунт — тоді копія буде в хмарі.",save:"💾 Зберегти копію",login:"Увійти"},
 en:{saved:f=>"Backup saved: "+f+". It is also in the clipboard.",savedClip:"Backup copied to the clipboard. Paste it into a note or an e-mail to yourself.",paste:"Paste your backup (text):",restored:"Progress restored. Newer results on this device were kept.",bad:"This backup was not restored: the file is damaged or not a lerenbe.com backup. Your progress was not changed.",
  warn:"Your progress is stored only in this browser. Clearing the cache does not remove it, but “delete site data” does. Save a backup or sign in to keep a cloud copy.",save:"💾 Save a backup",login:"Sign in"},
 fr:{saved:f=>"Sauvegarde enregistrée : "+f+". Elle est aussi dans le presse-papiers.",savedClip:"Sauvegarde copiée dans le presse-papiers. Colle-la dans une note ou un e-mail.",paste:"Colle ta sauvegarde (texte) :",restored:"Progression restaurée. Les résultats plus récents de cet appareil sont gardés.",bad:"Sauvegarde non restaurée : fichier endommagé ou pas une sauvegarde lerenbe.com. Ta progression n’a pas changé.",
  warn:"Ta progression est enregistrée seulement dans ce navigateur. Vider le cache ne l’efface pas, mais « supprimer les données du site » oui. Fais une sauvegarde ou connecte-toi pour une copie dans le cloud.",save:"💾 Sauvegarder",login:"Se connecter"},
 ar:{saved:f=>"تم حفظ النسخة الاحتياطية: "+f+". وهي أيضاً في الحافظة.",savedClip:"تم نسخ النسخة الاحتياطية إلى الحافظة. الصقها في ملاحظة أو رسالة لنفسك.",paste:"الصق نسختك الاحتياطية (نص):",restored:"تمت استعادة التقدّم. احتفظنا بالنتائج الأحدث على هذا الجهاز.",bad:"لم تتم الاستعادة: الملف تالف أو ليس نسخة من lerenbe.com. لم يتغيّر تقدّمك.",
  warn:"تقدّمك محفوظ في هذا المتصفح فقط. مسح ذاكرة التخزين المؤقت لا يحذفه، لكن «حذف بيانات الموقع» يحذفه. احفظ نسخة احتياطية أو سجّل الدخول لنسخة سحابية.",save:"💾 احفظ نسخة",login:"تسجيل الدخول"}};
const backupU=()=>BACKUP_UI[uiLang]||BACKUP_UI.uk;
// Export (v4): every synced key + a SHA-256 digest, so a damaged or edited file is recognised before anything changes.
async function backupData(){saveStore();await xpSettle();return LerenMerge.buildBackup(syncSnapshot())}
async function backupExport(){
 const txt=JSON.stringify(await backupData()),name="leren-progress-"+dayStr()+".json",bu=backupU();
 try{const url=URL.createObjectURL(new Blob([txt],{type:"application/json"})),a=document.createElement("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)}catch(e){}
 const done=msg=>{try{localStorage.setItem("leren_backup_at",String(Date.now()))}catch(e){}toast(msg,true);if(view==="progress")renderProgressView()};
 try{navigator.clipboard.writeText(txt).then(()=>done(bu.saved(name))).catch(()=>done(bu.saved(name)))}catch(e){done(bu.saved(name))}
 return txt;
}
// Restore a backup (v4/v3/v2): check the whole file, merge by the account sync rules, write all values or none. Returns {ok, error}.
async function backupRestore(txt){
 const r=await LerenMerge.readBackup(txt,syncable);if(!r.ok)return r;
 const local=syncSnapshot(),merged=syncMerge({},local,{...local,...r.keys}),writes={};
 Object.entries(merged).forEach(([k,v])=>{if(local[k]!==v)writes[k]=v});
 if(!LerenMerge.applyAll(localStorage,writes))return {ok:false,error:"storage"};
 queueProgressSync();return {ok:true,changed:Object.keys(writes).length};
}
function backupDone(r){const bu=backupU();if(!r||!r.ok){alert(bu.bad+(r&&r.error?" ("+r.error+")":""));return}alert(bu.restored);location.reload()}
// Pick a backup file; closing the picker without a file offers pasting the text (older backups were clipboard text).
function backupImportPick(){
 const inp=document.createElement("input");inp.type="file";inp.accept=".json,.txt,application/json,text/plain";let used=false;
 const paste=()=>{if(used)return;used=true;const txt=prompt(backupU().paste);if(txt)backupRestore(txt).then(backupDone)};
 inp.onchange=()=>{const f=inp.files&&inp.files[0];if(!f){paste();return}used=true;f.text().then(backupRestore).then(backupDone).catch(()=>backupDone(null))};
 inp.addEventListener("cancel",paste);inp.click();
}
// Ask the browser to keep this site's storage under storage pressure (no effect on a manual "delete site data").
function askPersist(){try{if(lsGet("leren_persist_asked",false)||!(score>0)||!navigator.storage||!navigator.storage.persist)return;lsSet("leren_persist_asked",true);navigator.storage.persisted().then(p=>p||navigator.storage.persist()).catch(()=>{})}catch(e){}}
// Progress screen: a reminder for guests with progress and no backup in the last 14 days.
function backupReminder(){
 if(acct.user||!(score>0))return null;const at=Number(lsGet("leren_backup_at",0));if(Date.now()-at<14*864e5)return null;
 const bu=backupU(),box=el("div","ins-backup");box.id="insBackup";box.appendChild(el("p","",bu.warn));const row=el("div","row");
 const s=el("button","btn primary",bu.save);s.type="button";s.onclick=backupExport;const l=el("button","btn",bu.login);l.type="button";l.onclick=()=>acctSignIn();row.append(s,l);box.appendChild(row);return box;
}
// XP for a correct answer: full for new/due words, small for words already mastered and not due
function xpForCorrect(s){return (s.known&&s.due>Date.now())?2:10}
let toastTimer=null;
function toast(msg,big){
 let t=$("toast");if(!t){t=el("div","toast");t.id="toast";t.setAttribute("role","status");document.body.appendChild(t)}
 t.textContent=msg;t.classList.toggle("big",!!big);t.classList.add("show");
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),big?3600:2600);
}
function renderProgressPanel(){
 const u=getUI(),p=pgU(),box=$("progressPanel");if(!box)return;
 const st=streakState(),g=goalMin(),mins=minutesToday(),iu=LerenInsights.ui(uiLang);
 box.replaceChildren();
 // row 1: streak + daily goal
 const r1=el("div","pp-row");
 const sk=el("div","pp-streak"+(st.n?"":" off"));sk.append(el("span","pp-fire","🔥"),el("strong","",String(st.n)));sk.title=st.n?p.streak(st.n):p.streak0;
 const gb=el("button","pp-goal");gb.type="button";gb.title=p.goalTitle;gb.onclick=openGoalModal;
 const gl=el("span","pp-goal-l",p.goal);const gv=el("span","pp-goal-v",Math.min(mins,g)+" / "+g+" "+iu.min);gb.setAttribute("aria-label",p.goal+" · "+iu.today(Math.min(mins,g),g));
 const gt=el("span","pp-mini");const gi=el("i");gi.style.width=Math.min(100,Math.round(mins/g*100))+"%";gt.appendChild(gi);
 if(mins>=g)gb.classList.add("done");
 gb.append(gl,gt,gv);r1.append(sk,gb);box.appendChild(r1);
 // row 2: the course being studied (A1.1 or A1.2) and how much of its route is done; the next level on the right.
 // (The old bar followed the highest open level, so a beginner in A1.1 saw "A1.2 → A2.1".)
 const r2=el("div","pp-level"),L=levelById(curLevel)||LEVELS[0],nextL=LEVELS[LEVELS.indexOf(L)+1]||null;
 const from=el("span","pp-badge",L.name);
 const track=el("div","pp-track");const fill=el("i");
 const st2=learningPath?learningPath.model.courseStats(L.name):{done:0,total:0},pct=st2.total?Math.round(st2.done/st2.total*100):0;fill.style.width=pct+"%";
 const label=({uk:st2.done+" з "+st2.total+" уроків "+L.name+" пройдено",en:st2.done+" of "+st2.total+" "+L.name+" lessons done",fr:st2.done+" leçons "+L.name+" sur "+st2.total+" terminées",ar:st2.done+" من "+st2.total+" دروس "+L.name+" مكتملة"})[uiLang]||st2.done+" / "+st2.total;
 track.setAttribute("role","progressbar");track.setAttribute("aria-label",label);track.setAttribute("aria-valuemin","0");track.setAttribute("aria-valuemax","100");track.setAttribute("aria-valuenow",String(pct));track.appendChild(fill);
 const to=el("span","pp-badge next"+(nextL&&nextL.soon?" soon":""),nextL?nextL.name:"🏆");
 r2.append(from,track,to);box.appendChild(r2);
 const cap=el("div","pp-cap");cap.append(el("span","",label));
 const stats=el("span","pp-stats");stats.append(p.learned+" ",el("strong","",String(learnedCount(curLevel)))," · "+p.review+" ",el("strong","",String(dueItems(curLevel).length)));
 cap.appendChild(stats);box.appendChild(cap);
}
function renderLevelNav(){
 const nav=$("levelNav");if(!nav)return;nav.replaceChildren();const p=pgU();
 LEVELS.forEach(L=>{
  const open=levelUnlocked(L.id),b=el("button","lv-btn");b.type="button";
  b.setAttribute("aria-pressed",String(L.id===curLevel));
  b.append(el("span","lv-name",L.name));
  if(L.soon)b.append(el("span","lv-tag",p.soon)),b.classList.add("soon");
  else if(!open)b.append(el("span","lv-tag","🔒 "+Math.max(0,L.need-score))),b.classList.add("locked");
  b.onclick=()=>{
   if(L.soon){closeSheet("topicsSheet");if(view!=="lesson")setView("lesson");showLevelSoon();return}
   if(!open){closeSheet("topicsSheet");if(view!=="lesson")setView("lesson");showLevelLocked(L);return}
   if(curLevel!==L.id){switchCourse(L.id);updateModeButtons();buildNav();newRound()}
  };
  nav.appendChild(b);
 });
}
// The selected course (A1.1 / A1.2) is shared by lessons, games, tests, the learning path and the AI tutor.
function switchCourse(id){
 const L=levelById(id);if(!L||!levelUnlocked(id))return false;if(curLevel===id)return true;
 curLevel=id;const c=levelCats()[0];currentCat=c.id;tab=c.tabs.find(tabVisible)||"all";if(mode==="toets")mode=lessonMode;saveStore();
 if(typeof learningPath!=="undefined"&&learningPath&&view!=="path")learningPath.refresh();return true;
}
function showLevelLocked(L){
 const p=pgU(),card=$("card");$("prog").textContent="";$("rnd").textContent="";
 card.replaceChildren();const box=el("div","end lock-card");
 box.append(el("div","lock-ic","🔒"),el("h2","",p.lockedTitle(L.name)),el("p","",p.lockedText(Math.max(0,L.need-score),L.name)));
 const row=el("div","row");
 const lt=TOETS.find(t=>t.kind==="leveltest"&&t.unlocks===L.id);
 if(lt){const b=el("button","btn primary",p.takeTest);b.type="button";b.onclick=()=>{mode="toets";updateModeButtons();toetsId=lt.id;toetsQ=0;toetsRight=0;toetsLocked=false;nextToetsQuestion()};row.appendChild(b)}
 const back=el("button","btn",p.backTo(levelById(curLevel).name));back.type="button";back.onclick=()=>{buildNav();newRound()};row.appendChild(back);
 box.appendChild(row);card.appendChild(box);
}
function showLevelSoon(){
 const p=pgU(),card=$("card");card.replaceChildren();const box=el("div","end lock-card");
 box.append(el("div","lock-ic","🛠️"),el("h2","","A2"),el("p","",p.soonText));
 const back=el("button","btn primary",p.backTo(levelById(curLevel).name));back.type="button";back.onclick=()=>{buildNav();newRound()};
 const row=el("div","row");row.appendChild(back);box.appendChild(row);card.appendChild(box);
}
function openGoalModal(){
 const p=pgU();let m=$("goalModal");
 if(!m){m=el("div","search-modal");m.id="goalModal";m.addEventListener("click",e=>{if(e.target===m)m.hidden=true});document.body.appendChild(m)}
 m.replaceChildren();m.hidden=false;
 const panel=el("div","search-panel goal-panel");panel.setAttribute("role","dialog");panel.setAttribute("aria-modal","true");
 const iu=LerenInsights.ui(uiLang);panel.append(el("h2","goal-title",iu.goalTitle),el("p","goal-hint",iu.goalHint));
 const list=el("div","goal-list");
 LerenInsights.GOALS.forEach(v=>{const b=el("button","opt goal-opt"+(goalMin()===v?" correct":""));b.type="button";b.dataset.goal=v;
  b.append(el("strong","",v+" "+iu.min),el("span","",iu.goals[v]));
  b.onclick=()=>{lsSet("leren_goal_min",v);goalCheck();openGoalModal();updateStats()};list.appendChild(b)});
 panel.appendChild(list);panel.appendChild(el("p","goal-hint",iu.today(minutesToday(),goalMin())));
 const st=streakState();panel.appendChild(el("p","goal-hint",(st.n?"🔥 "+p.streak(st.n):p.streak0)+(st.best?" · "+iu.best(st.best):"")));panel.appendChild(el("p","goal-hint goal-noloss",iu.noLoss));
 const c=el("button","btn primary",p.close);c.type="button";c.onclick=()=>{m.hidden=true};panel.appendChild(c);
 m.appendChild(panel);c.focus();
}

function shuffle(a){const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}

const FLAG_OF={nl:"be",uk:"ua",en:"gb",fr:"fr",ar:"sa"};
function syncFlagFaces(){[["targetLangPicker","targetFace"],["uiLangPicker","uiFace"]].forEach(([s,f])=>{const sel=$(s),face=$(f);if(!sel||!face)return;const o=sel.options[sel.selectedIndex];face.dataset.flag=FLAG_OF[sel.value]||"";face.textContent=o?o.textContent.replace(/^\S+\s*/,""):"";face.parentNode.title=sel.getAttribute("aria-label")||""})}
function updateHeader(){
 if(window.LerenDesktop)LerenDesktop.refresh();
 const u=getUI();
 const autoBtn=$("autoSpeechToggle");if(autoBtn){autoBtn.setAttribute("aria-checked",String(autoSpeech));autoBtn.title=autoSpeech?(u.autoOn||"Auto: on"):(u.autoOff||"Auto: off")}
 const voiceTitle=$("voiceDialogTitle"),voiceLabel=$("voiceSelectLabel"),voiceHint=$("voiceHint"),voicePreview=$("voicePreviewBtn"),voiceClose=$("voiceCloseBtn");
 if(voiceTitle)voiceTitle.textContent=u.voiceTitle||"Voice settings";
 if(voiceLabel)voiceLabel.textContent=u.voiceLabel||"Speech voice";
 if(voiceHint)voiceHint.textContent=u.voiceHint||"Available voices depend on this device and browser.";
 if(voicePreview)voicePreview.textContent=u.voiceSample||"▶ Play sample";
 if(voiceClose)voiceClose.textContent=u.voiceClose||"Done";
 if($("voiceDialog")?.open)populateVoicePicker();
 $("tagline").textContent=u.tagline;
 $("progressLabel").textContent=u.learned;
 $("footText").textContent=u.footer;$("footRights").textContent=u.rights||"All rights reserved";$("footPrivacy").textContent=u.privacy||"Privacy";
  // S-2 (post-281 QA): the settings footer links were Ukrainian in every interface language
  {const f={uk:["Історії","Посібники"],en:["Stories","Guides"],fr:["Histoires","Guides"],ar:["قصص","أدلة"]}[uiLang]||["Stories","Guides"];const s=$("footStories"),g=$("footGuides");if(s)s.textContent=f[0];if(g)g.textContent=f[1]}
 // Telegram channel: daily word, quiz, tips and facts about Belgium (tools/tg-bot).
 const tg=$("tgChannelLink");if(tg)tg.textContent={uk:"✈️ Наш канал у Telegram",en:"✈️ Our Telegram channel",fr:"✈️ Notre chaîne Telegram",ar:"✈️ قناتنا على Telegram"}[uiLang]||"✈️ Telegram";
 const rbtn=$("reportBugBtn");
 if(rbtn){
  rbtn.textContent=u.reportBug||"⚠ Report a bug";
  rbtn.onclick=()=>{
   const subj=encodeURIComponent("lerenbe.com — bug report");
   const body=encodeURIComponent("Describe the bug / Опишіть помилку:\n\n1. What happened? / Що сталося?\n\n2. Mode? (Study / Quiz / Toets A1 / ...)\n\n3. Extra details:\n");
   const href="mailto:gembarsky.d@gmail.com?subject="+subj+"&body="+body;
   const a=document.createElement("a");
   a.href=href;a.target="_blank";a.rel="noopener";
   document.body.appendChild(a);a.click();a.remove();
  };
 }
 const exp=$("exportProgBtn"), imp=$("importProgBtn");
 if(exp){exp.textContent=u.exportProg||"💾 Save progress";exp.onclick=backupExport}
 if(imp){imp.textContent=u.importProg||"📥 Restore progress";imp.onclick=backupImportPick}
 $("lblCat").textContent=u.lCat;
 $("lblSub").textContent=u.lSub;
 $("lblMode").textContent=u.lMode;
 $("targetLangPicker").value=targetLang;
 $("uiLangPicker").value=uiLang;
 const headerUiPicker=$("headerUiLangPicker");
 if(headerUiPicker)headerUiPicker.value=uiLang;
 const headerFlag=$("headerLangFlag"),headerCode=$("headerLangCode"); // TEST-044: flag drawn in CSS + two-letter code (emoji flags are replaced by bundled art, and SA has none)
 if(headerFlag)headerFlag.dataset.flag=FLAG_OF[uiLang]||"ua";
 if(headerCode)headerCode.textContent=uiLang.toUpperCase();
 const headerUiLabel=$("headerUiLangLabel");
 if(headerUiLabel)headerUiLabel.textContent=({uk:"Мова",en:"Language",fr:"Langue",ar:"اللغة"})[uiLang]||"Мова";
 syncFlagFaces();
 if(typeof updateHelpBtn==="function")updateHelpBtn();
 document.documentElement.lang=uiLang;
 if(uiLang==="ar")document.documentElement.setAttribute("dir","rtl");else document.documentElement.removeAttribute("dir");
 const th=document.documentElement.dataset.theme==="dark"?"dark":"light";
 $("themeToggle").setAttribute("aria-checked",String(th==="dark"));
 const tc=document.querySelector('meta[name="theme-color"]');if(tc)tc.setAttribute("content",th==="dark"?"#1A1411":"#EB6A00");
 const themeLabel=th==="dark"?(u.light||"Light"):(u.dark||"Dark"); // label = what the button switches to
 $("themeToggle").title=themeLabel;
 updateStats();renderShellText();
 if(learningPath)learningPath.refresh();
 updateModeButtons();
}

function topicPickerUI(){
 const labels={
  uk:{title:"Обери тему",intro:"Вчи мову через знайомі ситуації. Обери тему, а потім заняття всередині.",topics:"Теми курсу",lessons:"Що будемо вчити",back:"Усі теми курсу",topic:"Тема",extra:"Додаткова практика",all:"Вчити весь розділ"},
  en:{title:"Choose a topic",intro:"Learn through familiar situations. Pick a topic, then choose a lesson inside.",topics:"Course topics",lessons:"What you will learn",back:"All course topics",topic:"Topic",extra:"Extra practice",all:"Study the whole topic"},
  fr:{title:"Choisis un thème",intro:"Apprends avec des situations familières. Choisis un thème, puis une leçon.",topics:"Thèmes du cours",lessons:"Ce que tu vas apprendre",back:"Tous les thèmes",topic:"Thème",extra:"Entraînement supplémentaire",all:"Étudier tout le thème"},
  ar:{title:"اختر موضوعاً",intro:"تعلّم من خلال مواقف مألوفة. اختر موضوعاً ثم درساً بداخله.",topics:"مواضيع الدورة",lessons:"ما ستتعلمه",back:"جميع المواضيع",topic:"الموضوع",extra:"تدريبات إضافية",all:"دراسة الموضوع كاملاً"}
 };
 return labels[uiLang]||labels.uk;
}
// Descriptions of pictures for screen readers (and when images do not load), in the interface language.
const ALT_UI={uk:{peter:"Пітер, персонаж курсу",dafna:"Дафна, персонаж курсу",cat:"Кіт-маскот lerenbe.com",topic:t=>"Ілюстрація до теми «"+t+"»",game:t=>"Ілюстрація до гри «"+t+"»"},
 en:{peter:"Peter, a course character",dafna:"Dafna, a course character",cat:"lerenbe.com cat mascot",topic:t=>"Illustration for the topic “"+t+"”",game:t=>"Illustration for the game “"+t+"”"},
 fr:{peter:"Peter, personnage du cours",dafna:"Dafna, personnage du cours",cat:"Le chat mascotte de lerenbe.com",topic:t=>"Illustration du thème « "+t+" »",game:t=>"Illustration du jeu « "+t+" »"},
 ar:{peter:"بيتر، شخصية في الدورة",dafna:"دافنا، شخصية في الدورة",cat:"القط تميمة lerenbe.com",topic:t=>"رسم توضيحي لموضوع «"+t+"»",game:t=>"رسم توضيحي للعبة «"+t+"»"}};
const altU=()=>ALT_UI[uiLang]||ALT_UI.uk;
function topicArt(info){
 const img=el("img","topic-art");LerenFocus.setTopicArt(img,info.image);img.alt=info.title?altU().topic(info.title):"";return img;
}
function topicStep(detail,focus=false){
 const sheet=$("topicsSheet"),panel=sheet.querySelector(".sheet-panel");
 if(detail&&sheet.dataset.step!=="detail")sheet.dataset.catalogScroll=String(panel.scrollTop);
 $("topicCatalog").hidden=detail;$("topicDetail").hidden=!detail;
 sheet.dataset.step=detail?"detail":"catalog";
 panel.scrollTop=!detail&&focus?Number(sheet.dataset.catalogScroll)||0:0;
 if(focus){const target=detail?$("topicDetailTitle"):$("catNav").querySelector('[aria-selected="true"]');if(target)target.focus({preventScroll:true})}
}
function renderTopicDetail(){
 const p=topicPickerUI(),info=LerenCurriculum.topicInfo(currentCat,uiLang),hero=$("topicHero");
 $("topicsTitle").textContent=p.title;$("topicsIntro").textContent=p.intro;
 $("lblCat").textContent=p.topics;$("lblSub").textContent=p.lessons;
 $("catNav").setAttribute("aria-label",p.topics);$("subNav").setAttribute("aria-label",p.lessons);
 const back=$("topicBack");back.replaceChildren(ico("chevron"),el("span","",p.back));back.onclick=()=>topicStep(false,true);
 hero.replaceChildren();
 if(info){
  const text=el("div");text.appendChild(el("span","topic-number",info.number?p.topic+" "+String(info.number).padStart(2,"0"):p.extra));
  const heading=el("h3","",info.title);heading.id="topicDetailTitle";heading.tabIndex=-1;
  const dutch=el("div","topic-dutch",info.dutch);dutch.lang="nl";dutch.dir="ltr";
  text.append(heading,dutch);hero.append(topicArt(info),text,el("p","",info.description));
 }
}
function buildNav(){
 const u=getUI();
 const picker=topicPickerUI();
 renderLevelNav();
 const catNav=$("catNav");catNav.replaceChildren();
 levelCats().forEach(c=>{
  const info=LerenCurriculum.topicInfo(c.id,uiLang),b=el("button","topic-card");
  b.type="button";
  const isSelected=(c.id===currentCat);
  b.setAttribute("aria-selected",String(isSelected));
  b.setAttribute("aria-pressed",String(isSelected));
  if(info){
   const top=el("span","topic-card-top");top.appendChild(el("span","topic-number",info.number?picker.topic+" "+String(info.number).padStart(2,"0"):picker.extra));
   if(isSelected){const check=el("span","topic-current","✓");check.setAttribute("aria-hidden","true");top.appendChild(check)}
   const dutch=el("span","topic-dutch",info.dutch);dutch.lang="nl";dutch.dir="ltr";
   b.append(top,topicArt(info),el("strong","topic-name",info.title),dutch);
   if(!info.number)b.dataset.extra="true";
  }else b.textContent=u.cats[c.id]||c.id;
  b.onclick=()=>{
   currentCat=c.id;
   tab=c.tabs.find(tabVisible)||"all";
   saveStore();
   buildNav();
   newRound();
   topicStep(true,true);
  };
  catNav.appendChild(b);
 });

 const subNav=$("subNav");subNav.replaceChildren();
 const catObj=CATEGORIES.find(c=>c.id===currentCat)||CATEGORIES[0];
 
 const allBtn=el("button","topic-all");allBtn.append(el("span","",picker.all),ico("chevron"));
 allBtn.type="button";
 allBtn.setAttribute("aria-selected",String(tab==="all"));
 allBtn.onclick=()=>{
  tab="all";
  if(mode==="toets"||view==="games"){mode=lessonMode;view="lesson";cardOwner="lesson"}
  saveStore();
  buildNav();updateModeButtons();
  newRound();closeSheet("topicsSheet");
 };
 subNav.appendChild(allBtn);

 catObj.tabs.forEach((k,i)=>{
  if(!tabVisible(k))return;
  const b=el("button");
  const num=el("span","topic-lesson-number",String(i+1).padStart(2,"0"));num.setAttribute("aria-hidden","true");
  b.append(num,el("span","",(u.tabs[k]||k).replace(/^\d+\.\s*/,"")));
  b.type="button";
  const isSelected=(k===tab);
  b.setAttribute("aria-selected",String(isSelected));
  b.onclick=()=>{
   tab=k;
   if(mode==="toets"||view==="games"){mode=lessonMode;view="lesson";cardOwner="lesson"}
   saveStore();
   buildNav();updateModeButtons();
   newRound();closeSheet("topicsSheet");
  };
  subNav.appendChild(b);
 });

 renderTopicDetail();
 if(typeof renderTopicBar==="function")renderTopicBar();
}

function bindNavSlider(navId,sliderId,labelKey){
 const nav=$(navId),slider=$(sliderId),thumb=slider?.querySelector(".nav-scroll-thumb");
 if(!nav||!slider||!thumb)return;
 const labels={uk:{cats:"Прокрутка розділів",subs:"Прокрутка тем"},en:{cats:"Scroll categories",subs:"Scroll topics"},fr:{cats:"Faire défiler les catégories",subs:"Faire défiler les thèmes"},ar:{cats:"تمرير الفئات",subs:"تمرير المواضيع"}};
 let dragging=false,startX=0,startRatio=0,frame=0;
 const sync=()=>{
  const max=nav.scrollWidth-nav.clientWidth;
  if(max<=2){slider.hidden=true;return}
  slider.hidden=false;
  const width=slider.clientWidth,thumbWidth=Math.min(width,Math.max(36,width*nav.clientWidth/nav.scrollWidth));
  const maxThumb=width-thumbWidth,rtl=getComputedStyle(nav).direction==="rtl",pct=max?Math.max(0,Math.min(1,rtl?1+nav.scrollLeft/max:nav.scrollLeft/max)):0;
  thumb.style.width=thumbWidth+"px";thumb.style.transform="translateX("+(pct*maxThumb)+"px)";
  slider.setAttribute("aria-label",(labels[uiLang]||labels.uk)[labelKey]);
  slider.setAttribute("aria-valuenow",String(Math.round(pct*100)));
  slider.setAttribute("aria-valuetext",Math.round(pct*100)+"%");
 };
 const queueSync=()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;sync()})};
 nav.addEventListener("scroll",queueSync,{passive:true});
 window.addEventListener("resize",queueSync);
 new MutationObserver(queueSync).observe(nav,{childList:true});
 slider.addEventListener("pointerdown",e=>{
  if(e.pointerType==="mouse"&&e.button!==0)return;
  e.preventDefault();sync();
  const r=slider.getBoundingClientRect(),tr=thumb.getBoundingClientRect(),max=nav.scrollWidth-nav.clientWidth,travel=r.width-tr.width,rtl=getComputedStyle(nav).direction==="rtl";
  if(max<=0||travel<=0)return;
  slider.setPointerCapture(e.pointerId);dragging=true;startX=e.clientX;startRatio=max?Math.max(0,Math.min(1,rtl?1+nav.scrollLeft/max:nav.scrollLeft/max)):0;
  if(!thumb.contains(e.target)){
   const pct=Math.max(0,Math.min(1,(e.clientX-r.left-tr.width/2)/travel));
   nav.scrollLeft=rtl?(pct-1)*max:pct*max;startRatio=pct;
  }
 });
 slider.addEventListener("pointermove",e=>{
  if(!dragging)return;
  const travel=slider.clientWidth-thumb.offsetWidth,max=nav.scrollWidth-nav.clientWidth,rtl=getComputedStyle(nav).direction==="rtl";
  if(travel>0){const pct=Math.max(0,Math.min(1,startRatio+(e.clientX-startX)/travel));nav.scrollLeft=rtl?(pct-1)*max:pct*max}
 });
 const stopDrag=()=>{dragging=false};
 slider.addEventListener("pointerup",stopDrag);slider.addEventListener("pointercancel",stopDrag);
 slider.addEventListener("keydown",e=>{
  const step=Math.max(100,nav.clientWidth*.35);let left=null;
  if(e.key==="ArrowRight"||e.key==="PageDown")left=step;
  else if(e.key==="ArrowLeft"||e.key==="PageUp")left=-step;
  else if(e.key==="Home")left=-Infinity;
  else if(e.key==="End")left=Infinity;
  if(left===null)return;e.preventDefault();
  const max=nav.scrollWidth-nav.clientWidth,rtl=getComputedStyle(nav).direction==="rtl";
  const pct=max?Math.max(0,Math.min(1,rtl?1+nav.scrollLeft/max:nav.scrollLeft/max)):0;
  const target=left===-Infinity?(rtl?1:0):left===Infinity?(rtl?0:1):Math.max(0,Math.min(1,pct+left/Math.max(1,max)));
  nav.scrollTo({left:rtl?(target-1)*max:target*max,behavior:"smooth"});
 });
 sync();
}

function afterLangChange(){
 if(view==="path"&&targetLang!=="nl")view="lesson";
 if(mode==="build"&&targetLang!=="nl")mode="quiz";
 if(lessonMode==="build"&&targetLang!=="nl")lessonMode="quiz";
 if(tab!=="all"&&!tabVisible(tab)){const cat=CATEGORIES.find(c=>c.tabs.includes(tab))||CATEGORIES[0];currentCat=cat.id;tab=cat.tabs.find(tabVisible)||"all";}
 const catObj=CATEGORIES.find(c=>c.id===currentCat);
 if(!catObj||!catObj.tabs.includes(tab)&&tab!=="all"){
  const c0=levelCats()[0];currentCat=c0.id;tab=c0.tabs.find(tabVisible)||"all";
 }
 saveStore();updateHeader();buildNav();newRound();
 if(typeof acctRender==="function")acctRender();if(typeof renderPushRow==="function")renderPushRow(); // blocks built once at start
}
function changeTargetLang(l){if(!LANGS.includes(l))return;targetLang=l;if(targetLang===uiLang)uiLang=targetLang==="en"?"uk":"en";afterLangChange()}
function changeUiLang(l){if(!UI_LANGS.includes(l))return;uiLang=l;if(targetLang===uiLang)targetLang=uiLang==="en"?"nl":"en";afterLangChange()}

let autoSpeech=lsGet("leren_auto_speech",true);
function updateSpeechState(active,button){document.querySelectorAll(".listen.is-speaking").forEach(b=>{b.classList.remove("is-speaking");b.setAttribute("aria-busy","false")});if(active&&button){button.classList.add("is-speaking");button.setAttribute("aria-busy","true")}const status=$("speechStatus");if(status){status.hidden=!active;status.textContent=active?(getUI().speechPlaying||"Speaking now"):""}}
const SPEECH_STUCK={uk:"Голос пристрою не відповідає. Повністю закрий браузер або застосунок і відкрий знову. Якщо не допоможе, перезавантаж телефон чи комп’ютер.",
 en:"The device voice isn't responding. Close the browser or app completely and open it again. If that doesn't help, restart your phone or computer.",
 fr:"La voix de l’appareil ne répond pas. Ferme complètement le navigateur ou l’application et rouvre-le. Si ça ne suffit pas, redémarre ton téléphone ou ton ordinateur.",
 ar:"صوت الجهاز لا يستجيب. أغلق المتصفح أو التطبيق تمامًا ثم افتحه من جديد. إذا لم ينجح ذلك، أعد تشغيل الهاتف أو الحاسوب."};
function showSpeechNote(stuck){
 const c=$("card");if(!c||$("speechNote"))return;
 const u=getUI(),box=el("div","speech-help");box.id="speechNote";
 box.appendChild(el("p","",stuck?(SPEECH_STUCK[uiLang]||SPEECH_STUCK.uk):(u.speechHelp||u.noSpeech)));
 const how=el("a","",u.speechAndroidHelp||"Android help");how.href="https://support.google.com/accessibility/android/answer/6006983";how.target="_blank";how.rel="noopener noreferrer";
 const store=el("a","",u.speechStore||"Speech Services");store.href="https://play.google.com/store/apps/details?id=com.google.android.tts";store.target="_blank";store.rel="noopener noreferrer";
 box.append(how,store);c.appendChild(box)
}
let speechVoices=[];
function refreshSpeechVoices(){try{speechVoices=window.speechSynthesis.getVoices()||[]}catch(e){speechVoices=[]}}
function speechVoiceKey(v){return [v.voiceURI,v.name,v.lang].join("|")}
function speechLang(){return {nl:"nl-BE",en:"en-GB",fr:"fr-BE"}[targetLang]||"nl-BE"}
function speechSampleText(){return {nl:"Hallo! Dit is een voorbeeld van de Nederlandse uitspraak.",en:"Hello! This is a sample of the English voice.",fr:"Bonjour ! Voici un exemple de voix française."}[targetLang]||"Hallo! Dit is een voorbeeld van de Nederlandse uitspraak."}
function populateVoicePicker(){
 const picker=$("voicePicker");if(!picker)return;
 refreshSpeechVoices();const u=getUI(),prefix=speechLang().toLowerCase().split("-")[0];
 const voices=speechVoices.filter(v=>String(v.lang||"").toLowerCase().startsWith(prefix));
 picker.replaceChildren();
 const rec=recordedAvailable();
 if(rec){const o=document.createElement("option");o.value=REC_VOICE;o.textContent=u.voiceRecorded||"Recorded voice";picker.appendChild(o)}
 if(rec&&audioSets.f.size){const o=document.createElement("option");o.value=REC_VOICE_F;o.textContent=u.voiceRecordedF||"Recorded female voice";picker.appendChild(o)}
 const fallback=document.createElement("option");fallback.value="";fallback.textContent=u.voiceDefault||"Device default voice";picker.appendChild(fallback);
 voices.forEach(v=>{const option=document.createElement("option");option.value=speechVoiceKey(v);option.textContent=`${v.name} (${v.lang})`;picker.appendChild(option)});
 const saved=lsGet("leren_voice_"+targetLang,"");picker.value=rec&&useRecorded()?(recVoice()==="f"?REC_VOICE_F:REC_VOICE):voices.some(v=>speechVoiceKey(v)===saved)?saved:"";picker.disabled=!voices.length&&!rec;
 const hint=$("voiceHint");if(hint)hint.textContent=(rec?u.voiceRecHint||u.voiceHint:u.voiceHint||"Available voices depend on this device and browser.")+(voices.length?"":" "+(u.voiceMissing||"No voices for this language were found on this device."));
}
if("speechSynthesis" in window){refreshSpeechVoices();window.speechSynthesis.addEventListener?.("voiceschanged",()=>{refreshSpeechVoices();if($("voiceDialog")?.open)populateVoicePicker()})}
let speechToken=0;
// Recorded audio audio/nl[-f]/<hash>.m4a (manifest.json, tools/make-audio-azure.sh); voice follows the character, else device TTS.
const audioNorm=t=>String(t||"").trim().replace(/\s+/g," ").toLowerCase();
function audioHash(t){let h=0x811c9dc5;const s=audioNorm(t);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0}return h.toString(16).padStart(8,"0")}
const AUDIO_DIRS={m:"audio/nl/",f:"audio/nl-f/"};
// Versioned repairs bypass cached clips, retaining each teacher and text hash.
const AUDIO_PRONUNCIATION_FIXES=new Set(["7dc692a9","c79493aa"]);
function recordedAudioUrl(k,h){return AUDIO_DIRS[k]+(AUDIO_PRONUNCIATION_FIXES.has(h)?"pronunciation-v105/":"")+h+".m4a";}
let audioSets={m:new Set(),f:new Set()};
// TEST-053: the list of recordings arrives a moment after the page; a word said before it would use the device voice even though
// a recording exists. say() waits for the list (at most 1.5 s) the first time.
let audioManifestP=null,audioManifestDone=false;
function loadAudioManifest(){if(audioManifestP)return audioManifestP;const all=[];for(const k in AUDIO_DIRS){try{all.push(fetch(AUDIO_DIRS[k]+"manifest.json",{cache:"no-cache"}).then(r=>r.ok?r.json():[]).then(a=>{if(Array.isArray(a))audioSets[k]=new Set(a)}).catch(()=>{}))}catch(e){}}
 audioManifestP=Promise.all(all).then(()=>{audioManifestDone=true});return audioManifestP}
const REC_VOICE="__recorded",REC_VOICE_F="__recorded_f";
const REC_RATE=.85; // (the audio manager's recRate) recordings are made at -10%; played at 0.85 they are about 0.77 of normal speed (device voices use rate .75)
// v264: Lexi is the only AI teacher. The old Peter/Dafna "teacher" choice only picked the recorded voice:
// carry it over once into the voice setting, after that the voice is chosen only in the voice settings.
function migrateCharVoice(){if(lsGet("leren_voice_migrated",false))return;const v=lsGet("leren_rec_voice","");if(v!=="m"&&v!=="f"){const c=lsGet("leren_char","");if(c==="dafna"||c==="lotte")lsSet("leren_rec_voice","f")}lsSet("leren_voice_migrated",true)}
migrateCharVoice();
function recVoice(){const v=lsGet("leren_rec_voice","");return v==="f"?"f":"m"}
function recordedAvailable(){return targetLang==="nl"&&(audioSets.m.size>0||audioSets.f.size>0)}
function useRecorded(){return targetLang==="nl"&&!lsGet("leren_voice_force_tts",false)}
// TEST-051: every lesson sound goes through the shared audio manager (modules/audio-manager/audio.js): one sound at a
// time, one reused <audio> element (iOS), «autoplay blocked» → an «enable sound» button, speeds, microphone lock.
// app.js only says which clip a text has and which device voice to use.
function recordedClip(text){
 if(!useRecorded())return null;const h=audioHash(text),pref=recVoice(),alt=pref==="f"?"m":"f";
 const k=audioSets[pref].has(h)?pref:audioSets[alt].has(h)?alt:null;return k?recordedAudioUrl(k,h):null;
}
function playRecorded(text,button,onDone){if(!recordedClip(text))return false;say(text,button,onDone);return true}
let sayRate=1; // release 292: speed of one call (guided conversation: 0.7 / 0.85 / 1), 1 everywhere else
function say(text,button,onDone,rate,auto=false,kind="word"){
 const go=()=>LerenAudio.play(text,{lang:targetLang,button,onDone:onDone?()=>onDone():null,rate:[0.7,0.85,1].includes(rate)?rate:1,auto,kind});
 if(targetLang==="nl"&&useRecorded()&&audioManifestP&&!audioManifestDone)return Promise.race([audioManifestP,new Promise(r=>setTimeout(r,1500))]).then(go);
 return go();
}
// Device speech for the multi-line dialogue readers (several utterances in a row). Plain words use say().
const TTS={tok:0,keep:null};
const ttsAllowed=()=>LerenAudio.unlocked;
function ttsSpeak(list,retried){
 const s=window.speechSynthesis;if(!s||!list.length||!ttsAllowed())return false;
 if(!retried)LerenAudio.stop(); // one sound at a time, whoever started it
 const tok=++TTS.tok;
 const go=()=>{if(tok!==TTS.tok)return;let started=false;TTS.keep=list;
  list[0].addEventListener("start",()=>{started=true});
  try{s.resume()}catch(e){}
  list.forEach(u=>s.speak(u));
  setTimeout(()=>{if(started||tok!==TTS.tok)return;try{s.cancel()}catch(e){}
   if(retried){showSpeechNote(true);return}
   ttsSpeak(list.map(u=>{const n=new SpeechSynthesisUtterance(u.text);n.lang=u.lang;n.rate=u.rate;n.pitch=u.pitch;
    n.onstart=u.onstart;n.onend=u.onend;n.onerror=u.onerror;return n}),true)},2500)};
 if(s.speaking||s.pending){try{s.cancel()}catch(e){}setTimeout(go,120)}else go();
 return true;
}
const TTS_FEMALE_RX=/\b(female|vrouw|ellen|claire|colette|fenna|dena|laura|lotte|saskia|nora|marijke|lize|google nederlands)\b/i,TTS_MALE_RX=/\b(male|man|xander|maarten|arnaud|frank|ruben|jasper|bart)\b/i;
// The device voice for an utterance: the saved one, else the teacher's gender for Dutch, else any voice of the language.
// false = the device lists voices but none speaks this language (the learner gets the install help instead).
const ttsLangOf=l=>(window.LerenCourses&&LerenCourses.VOICE&&LerenCourses.VOICE[l])||({nl:"nl-BE",en:"en-GB",fr:"fr-BE"})[l]||speechLang();
function pickVoice(u,lang){
 const L=lang||targetLang,voices=speechVoices.length?speechVoices:(refreshSpeechVoices(),speechVoices);u.lang=ttsLangOf(L);const pre=u.lang.toLowerCase().split("-")[0];
 const saved=lsGet("leren_voice_"+L,"");
 const byLang=voices.filter(x=>x.lang.toLowerCase().startsWith(pre)),exact=byLang.filter(x=>x.lang.toLowerCase()===u.lang.toLowerCase());
 const wantF=L==="nl"&&recVoice()==="f",gOf=x=>TTS_FEMALE_RX.test(x.name)?"f":TTS_MALE_RX.test(x.name)?"m":"";
 const pickG=list=>list.find(x=>gOf(x)===(wantF?"f":"m"));
 const chosen=voices.find(x=>speechVoiceKey(x)===saved);
 const v=chosen||(L==="nl"&&(pickG(exact)||pickG(byLang)))||exact[0]||byLang[0];
 if(voices.length&&!v)return false;
 if(v){u.voice=v;u.lang=v.lang}
 // The teacher's voice must differ even on devices with one Dutch voice: nudge the pitch unless a voice of the right gender was found.
 if(L==="nl"&&!chosen&&(!v||gOf(v)!==(wantF?"f":"m")))u.pitch=wantF?1.25:.8;
 return true;
}
function sayTTS(text,button,onDone){say(text,button,onDone)} // kept for old callers: the manager picks clip or voice
LerenAudio.configure({recorded:(text,lang)=>lang==="nl"?recordedClip(text):null,voice:(u,l)=>pickVoice(u,l),ttsLang:l=>ttsLangOf(l),noVoice:stuck=>showSpeechNote(stuck),
 clipFailed:url=>{const m=/\/([0-9a-f]{8})\.m4a$/.exec(url);if(m)for(const k in audioSets)audioSets[k].delete(m[1])}});
LerenAudio.subscribe(st=>{updateSpeechState(st.status==="playing",st.button);autoSpeech=LerenAudio.prefs.autoAudio});
// Automatic sounds (a new card, the answer): they follow «Автоматична вимова», wait while the microphone listens and are
// said once even when two screens ask for the same word (TEST-053).
function autoSay(text,kind="word"){if(autoSpeech&&text)say(text,null,null,1,true,kind)}
// TEST-053 · «Увімкнути звук» on every lesson screen (the learning path has its own): shown while the browser holds a sound
// back until a tap; a tap on it (or anywhere) plays the waiting sound.
const SOUND_GATE_T={uk:["🔊 Увімкнути звук","Браузер вимкнув автоматичний звук. Торкнися, щоб чути слова."],en:["🔊 Turn on sound","The browser blocked automatic sound. Tap to hear the words."],fr:["🔊 Activer le son","Le navigateur a bloqué le son automatique. Touche pour entendre les mots."],ar:["🔊 تشغيل الصوت","أوقف المتصفح الصوت التلقائي. المس لسماع الكلمات."]};
function soundGate(st){const old=$("soundGate"),card=$("card");
 if(!st||st.status!=="blocked"||view==="path"||document.querySelector(".lp-sound-gate,.lexi-host")||!card||!card.isConnected){old&&old.remove();return}
 if(old)return;const [label,hint]=SOUND_GATE_T[uiLang]||SOUND_GATE_T.uk,g=el("div","sound-gate");g.id="soundGate";g.setAttribute("role","status");
 const b=el("button","btn primary",label);b.type="button";b.onclick=()=>{LerenAudio.unlock();g.remove()};g.append(el("p","",hint),b);card.before(g)}
LerenAudio.subscribe(soundGate);
$("autoSpeechToggle").addEventListener("click",()=>{autoSpeech=!autoSpeech;LerenAudio.set("autoAudio",autoSpeech);updateHeader()});
// TEST-051: the lesson sound settings next to the voice (saved on the device by the audio manager, shared by every lesson).
const AUDIO_PREFS_T={uk:{autoAudio:"Автоматична вимова",autoAdvance:"Після правильної відповіді",speeds:{fast:"Швидко · 2 с",normal:"Нормально · 3 с",slow:"Повільно · 5 с",manual:"Вручну · кнопка «Далі»"},speedHint:"Скільки часу правильна відповідь лишається на екрані перед наступним завданням. Після помилки — завжди кнопка «Далі».",answerSounds:"Звуки правильної й неправильної відповіді",lexiVoice:"Голос Lexi в розмові",rate:"Швидкість вимови"},
 en:{autoAudio:"Automatic pronunciation",autoAdvance:"After a right answer",speeds:{fast:"Fast · 2 s",normal:"Normal · 3 s",slow:"Slow · 5 s",manual:"Manual · «Next» button"},speedHint:"How long the right answer stays on screen before the next task. After a mistake you always tap «Next».",answerSounds:"Right / wrong sounds",lexiVoice:"Lexi’s voice in conversations",rate:"Speech speed"},
 fr:{autoAudio:"Prononciation automatique",autoAdvance:"Après une bonne réponse",speeds:{fast:"Rapide · 2 s",normal:"Normal · 3 s",slow:"Lent · 5 s",manual:"Manuel · bouton « Suivant »"},speedHint:"Combien de temps la bonne réponse reste à l’écran avant la tâche suivante. Après une erreur, tu touches toujours « Suivant ».",answerSounds:"Sons bonne / mauvaise réponse",lexiVoice:"Voix de Lexi dans les discussions",rate:"Vitesse de la voix"},
 ar:{autoAudio:"النطق التلقائي",autoAdvance:"بعد الإجابة الصحيحة",speeds:{fast:"سريع · 2 ث",normal:"عادي · 3 ث",slow:"بطيء · 5 ث",manual:"يدوي · زر «التالي»"},speedHint:"كم تبقى الإجابة الصحيحة على الشاشة قبل المهمة التالية. بعد الخطأ تضغط دائمًا «التالي».",answerSounds:"أصوات الإجابة الصحيحة والخاطئة",lexiVoice:"صوت ليكسي في المحادثات",rate:"سرعة النطق"}};
function renderAudioPrefs(){
 const box=$("voiceDialog")?.querySelector(".voice-dialog-content");if(!box)return;$("audioPrefs")?.remove();
 const T=AUDIO_PREFS_T[uiLang]||AUDIO_PREFS_T.uk,p=LerenAudio.prefs,wrap=el("div","audio-prefs");wrap.id="audioPrefs";
 for(const k of ["autoAudio","answerSounds","lexiVoice"]){const lab=el("label","audio-pref"),c=document.createElement("input");c.type="checkbox";c.setAttribute("role","switch");c.checked=!!p[k];c.dataset.pref=k;
  c.onchange=()=>{LerenAudio.set(k,c.checked);if(k==="autoAudio"){autoSpeech=c.checked;updateHeader()}};lab.append(c,el("span","",T[k]));wrap.appendChild(lab)}
 // TEST-053: how long the right answer stays (Fast 2 s / Normal 3 s / Slow 5 s / Manual), one choice for every lesson.
 const adv=el("fieldset","audio-pref audio-advance");adv.appendChild(el("legend","",T.autoAdvance));
 for(const k of LerenAudio.SPEEDS){const lab=el("label","audio-speed"),r=document.createElement("input");r.type="radio";r.name="audioAdvance";r.value=k;r.checked=p.advance===k;r.dataset.pref="advance";
  r.onchange=()=>{if(r.checked)LerenAudio.set("advance",k)};lab.append(r,el("span","",T.speeds[k]));adv.appendChild(lab)}
 adv.appendChild(el("p","audio-hint",T.speedHint));wrap.appendChild(adv);
 const sp=el("div","audio-pref audio-rate");sp.appendChild(el("span","",T.rate));
 for(const r of LerenAudio.RATES){const b=el("button","btn"+(p.rate===r?" primary":""),r+"×");b.type="button";b.setAttribute("aria-pressed",String(p.rate===r));b.onclick=()=>{LerenAudio.set("rate",r);renderAudioPrefs();say(speechSampleText())};sp.appendChild(b)}
 wrap.appendChild(sp);box.insertBefore(wrap,box.querySelector(".row"));
}
$("voiceSettingsBtn").addEventListener("click",()=>{updateHeader();populateVoicePicker();renderAudioPrefs();$("voiceDialog").showModal()});
$("voicePicker").addEventListener("change",e=>{const v=e.target.value;
 if(v===REC_VOICE||v===REC_VOICE_F){lsSet("leren_voice_force_tts",false);lsSet("leren_rec_voice",v===REC_VOICE_F?"f":"m")}else{if(recordedAvailable())lsSet("leren_voice_force_tts",true);lsSet("leren_voice_"+targetLang,v)}
 say(speechSampleText())});
$("voicePreviewBtn").addEventListener("click",()=>say(speechSampleText()));
$("voiceCloseBtn").addEventListener("click",()=>$("voiceDialog").close());

const spoken=()=>item&&item.gap&&mode!=="audio"?item.ex_nl:(tab==="dehet"&&mode!=="study"&&!locked)?labelFor(item):shown(item);

function updateProgress(){
 const pct=roundTotal?Math.round(Math.min(q,roundTotal)/roundTotal*100):0;
 $("barfill").style.width=pct+"%";$("barfill").parentElement.setAttribute("aria-valuenow",String(pct));
}

// Diphthongs widget is a self-contained lesson, not a DATA quiz deck.
window.LerenLessonWidgets={
 getLanguage:()=>uiLang,
 speak:(text,automatic=false,button,onDone,rate,kind)=>{if(targetLang==="nl"&&(!automatic||autoSpeech))say(text,button,onDone,rate,automatic,kind)},
 audio:()=>window.LerenAudio, // TEST-051: lesson screens read the shared audio state (blocked / playing / settings)
 completeDiphthongs:(kind,correct,total)=>recordDiphthongsResult(kind,correct,total),
 stop:()=>{++speechToken;++TTS.tok;LerenAudio.cancelAdvance();LerenAudio.stop();try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch(e){}updateSpeechState(false)}
};
// Personal-best rewards are shared with the host's daily goal and protected across reloads.
const diphthongsSessionBest={};
function recordDiphthongsResult(kind,correct,total){
 const limits={battle:6,dict:8,quiz:10};
 if(!Object.hasOwn(limits,kind)||total!==limits[kind]||!Number.isInteger(correct)||correct<0||correct>total)return 0;
 let ledger=lsGet("leren_diphthongs_xp_v2",{});if(!ledger||typeof ledger!=="object"||Array.isArray(ledger))ledger={};
 const old=ledger[kind],stored=Number.isInteger(old)&&old>=0&&old<=total?old:0;
 const previous=Math.max(stored,diphthongsSessionBest[kind]||0),gain=Math.max(0,correct-previous)*5;
 if(!gain)return 0;
 diphthongsSessionBest[kind]=correct;ledger[kind]=correct;lsSet("leren_diphthongs_xp_v2",ledger);
 addXP(gain,"dp:"+kind);saveStore();updateStats();return gain;
}
function renderDiphthongsProgress(container){
 const labels=({uk:["Дифтонги · мініурок","Батл слів","Впізнай звук","Перевір себе","Відкрити мініурок"],en:["Diphthongs · mini-lesson","Word battle","Identify the sound","Test yourself","Open mini-lesson"],fr:["Diphtongues · mini-leçon","Bataille de mots","Reconnais le son","Teste-toi","Ouvrir la mini-leçon"],ar:["الأصوات المزدوجة · درس مصغّر","تحدّي الكلمات","تعرّف على الصوت","اختبر نفسك","افتح الدرس"]})[uiLang]||["Diphthongs","Battle","Sounds","Quiz","Open"];
 const data=lsGet("leren_diphthongs_v2",{}),list=el("div","pv-list");
 Object.entries({battle:6,dict:8,quiz:10}).forEach(([kind,total],i)=>{
  const best=data?.best?.[kind],attempted=data?.rounds?.[kind]?.index>0;
  const valid=Number.isInteger(best)&&best>=0&&best<=total;
  const row=el("div","pv-row");row.append(el("span","",labels[i+1]),el("strong","",valid&&(best>0||attempted)?best+" / "+total:"—"));list.appendChild(row);
 });
 const open=el("button","btn",labels[4]);open.type="button";open.onclick=()=>{curLevel="a11";currentCat="grammar";tab="diphthongs";if(mode==="toets")mode=lessonMode;saveStore();buildNav();setView("lesson");newRound()};
 container.append(el("h3","",labels[0]),list,open);
}
function syncDiphthongsLesson(){
 const active=view==="lesson"&&tab==="diphthongs"&&targetLang==="nl";
 const mainEl=document.querySelector("main");if(mainEl)mainEl.dataset.diph=active?"1":""; // own widget: the card header stands alone
 if(window.LerenbeDiphthongs)window.LerenbeDiphthongs.setLanguage(uiLang);
 const section=$("lerenbe-diphthongs-section"),card=$("card");
 if(section)section.hidden=!active;
 if(card)card.hidden=active||!card.dataset.views.split(" ").includes(view);
 const modes=$("lessonModes");if(modes)modes.hidden=active||(tab==="clock"&&targetLang==="nl")||view!=="lesson";
 document.querySelectorAll('.meta[data-views],.bar[data-views]').forEach(e=>{
  if(active)e.hidden=true;
  else e.hidden=!e.dataset.views.split(" ").includes(view);
 });
 return active;
}
window.addEventListener('message',event=>{
 if(event.origin!==window.location.origin||!event.data||event.data.type!=='lerenbe-clock-height')return;
 const frame=[document.querySelector('#card iframe[data-clock]'),document.querySelector('#learningPath iframe[data-home-clock]')].find(f=>f&&event.source===f.contentWindow);
 if(frame){
  const height=Number(event.data.height);
  if(Number.isFinite(height)&&height>250&&height<2000)frame.style.height=`${height+12}px`;
 }
});
function showInteractiveClock(){
 const card=$("card");
 if(!card)return;
 card.hidden=false;
 card.replaceChildren();
 const frame=document.createElement("iframe");
 frame.src="./modules/clock/widget.html";
 frame.dataset.clock="1";
 frame.title=(UI[uiLang]||UI.en).tabs.clock;
 frame.loading="eager";
 frame.style.cssText="width:100%;height:610px;border:0;border-radius:16px;background:transparent;display:block;";
 card.appendChild(frame);
 const progress=$("prog"),roundLabel=$("rnd"),bar=$("barfill");
 if(progress)progress.textContent=(UI[uiLang]||UI.en).tabs.clock;
 if(roundLabel)roundLabel.textContent="";
 if(bar){bar.style.width="0%";bar.parentElement.setAttribute("aria-valuenow","0")}
}
function newRound(){
 if(mode!=="toets"){$("card").classList.remove("test-library");$("card").removeAttribute("dir");}
 if(syncDiphthongsLesson())return;
 if(view==="lesson"&&tab==="clock"&&targetLang==="nl"){showInteractiveClock();return;}
 q=0;right=0;roundPoints=0;locked=false;sessionIds=[];requeued=new Set();clearTimeout(autoNextTimer);
 if(mode==="toets"){startToets();return;}
 if(isKl()){klNewRound();return}
 if(isVh()){vhNewRound();return}
 if(mode==="build"){SENT.forEach(x=>{x.again=false});const maxLevel=buildLevel;const pool=SENT.filter(x=>x.cat===currentCat&&x.level<=maxLevel);const count=buildLevel===1?10:12;deck=shuffle(pool).slice(0,Math.min(count,pool.length)).sort((a,b)=>b.q.length-a.q.length);roundBase=roundTotal=deck.length;nextQuestion();return}
 let list=itemsFor();
 if(mode==="review"){const ids=new Set(list.map(x=>x.id));list=dueItems().filter(x=>ids.has(x.id))}
 if(!list.length){renderEmpty();return}
 deck=shuffle(list).slice(0,PER_ROUND);roundTotal=deck.length;
 nextQuestion();
}

function makeOptions(cur){
 if(tab==="dehet"&&artOf(cur)){
  const arts=["de","het"];
  return shuffle(arts.map(l=>({label:l,ok:l===artOf(cur),t:true})));
 }
 // gap cards: hand-picked distractors, else answers from the same group first
 if(cur.gap&&mode!=="audio"){
  const pool=DATA.kaartjes.items,byG=g=>shuffle(pool.filter(x=>x.grp===g).map(x=>x.nl));
  const cand=Array.isArray(cur.grp)?cur.grp:[...byG(cur.grp),...shuffle(pool.map(x=>x.nl))];
  const out=[...new Set(cand.filter(v=>v!==cur.nl))].slice(0,3).map(label=>({label,ok:false,t:true}));
  out.push({label:cur.nl,ok:true,t:true});
  return shuffle(out);
 }
 const rev=mode==="audio"||mode==="review",f=rev?meaningFor:labelFor,g=rev?labelFor:meaningFor,t=!rev,correct=f(cur),seen=new Set([correct]),out=[];
 // Skip distractors that would also be a correct answer (same prompt text)
 // and ones sharing a meaning part with it ("добрий / хороший" vs "добрий / привітний", "рука (кисть)" vs "рука (від плеча)")
 const parts=v=>String(v).toLowerCase().replace(/\([^)]*\)/g,"").split(/[\/,;]|\s[–-]\s/).map(z=>z.trim()).filter(Boolean);
 // TEST-052: synonyms and Belgian/Netherlands variants (de vestiaire = de garderobe, de boete = de bekeuring = de bon)
 // are never offered as a wrong answer: they are linked (book words «=id») or mean the same once «(BE)», «(NL)» … are dropped.
 const bare=v=>String(v||"").toLowerCase().replace(/\([^)]*\)/g,"").replace(/\s+/g," ").trim();
 const same=(a,b)=>a.pair===b.id||b.pair===a.id||(a.pair&&a.pair===b.pair)||bare(meaningFor(a))===bare(meaningFor(b))||bare(labelFor(a))===bare(labelFor(b));
 const cp=new Set(parts(correct)),clash=v=>parts(v).some(z=>cp.has(z)),pool=shuffle(itemsFor().filter(x=>x.id!==cur.id&&!x.gap&&g(x)!==g(cur)&&!same(x,cur)));
 for(const pass of [0,1])for(const x of pool){
  if(out.length>=3)break;
  const v=f(x);
  if(!seen.has(v)&&(pass||!clash(v))){seen.add(v);out.push({label:v,ok:false,c:x.c,t})}
 }
 out.push({label:correct,ok:true,c:cur.c,t});
 return shuffle(out);
}

function renderClockFace(nlText){
 const wrap=el("div","clock-visual");
 wrap.appendChild(el("div","clock-center"));
 let hAngle=0, mAngle=0;
 const t = String(nlText).toLowerCase();
 if(t.includes("twaalf uur")){hAngle=0;mAngle=0;}
 else if(t.includes("een uur")){hAngle=30;mAngle=0;}
 else if(t.includes("drie uur")){hAngle=90;mAngle=0;}
 else if(t.includes("vijf uur")){hAngle=150;mAngle=0;}
 else if(t.includes("zeven uur")){hAngle=210;mAngle=0;}
 else if(t.includes("negen uur")){hAngle=270;mAngle=0;}
 else if(t.includes("tien uur")){hAngle=300;mAngle=0;}
 else if(t.includes("half twee")){hAngle=45;mAngle=180;}
 else if(t.includes("half vier")){hAngle=105;mAngle=180;}
 else if(t.includes("half zes")){hAngle=165;mAngle=180;}
 else if(t.includes("half acht")){hAngle=225;mAngle=180;}
 else if(t.includes("kwart over twee")){hAngle=67.5;mAngle=90;}
 else if(t.includes("kwart over acht")){hAngle=247.5;mAngle=90;}
 else if(t.includes("kwart voor drie")){hAngle=82.5;mAngle=270;}
 else if(t.includes("kwart voor tien")){hAngle=292.5;mAngle=270;}
 else{hAngle=0;mAngle=0;}

 const handH=el("div","clock-hand-h");handH.style.transform=`rotate(${hAngle}deg)`;
 const handM=el("div","clock-hand-m");handM.style.transform=`rotate(${mAngle}deg)`;
 wrap.append(handH,handM);
 return wrap;
}

// After an answer: scroll just enough that the feedback and "Next" sit above the bottom dock (nothing overlaps).
function revealNext(){setTimeout(()=>{const nx=$("nx");if(!nx||nx.closest("[hidden]"))return;const dock=$("modeButtons"),limit=(dock&&getComputedStyle(dock).position==="fixed"?dock.getBoundingClientRect().top:innerHeight)-14,r=nx.getBoundingClientRect();if(r.bottom>limit)window.scrollBy({top:r.bottom-limit,behavior:"smooth"})},120)}
function cardToTop(){const c=$("card");if(c&&c.getBoundingClientRect().top<0)c.scrollIntoView({block:"start",behavior:"smooth"})}
function nextQuestion(){
 if(window.LerenAudio)LerenAudio.cancelAdvance(); // TEST-053: a manual «Далі» cancels the automatic move (no double move)
 cardToTop();
 if(!deck.length){endRound();return}
 if(isKl()){klNext();return}
 if(isVh()){vhNext();return}
 if(isSep()){sepNext();return}
 if(mode==="build"){nextBuild();return}
 locked=false;item=deck.pop();q++;sessionIds.push(item.id);globalThis.LerenSmart?.shown(item.id);
 const u=getUI();
 $("prog").textContent=u.lessonProgress+" "+q+" / "+roundTotal;
 $("rnd").textContent=u.round+" "+round+" · "+u.modes[mode];
 updateProgress();

 const card=$("card");card.replaceChildren();
 const top=el("div","q");
 const subLabel=tab==="all"?u.all:(u.subs[tab]||"");
 top.appendChild(el("small","",mode==="audio"?u.audioSub:mode==="study"?u.studySub:mode==="review"&&!item.gap?(u.reviewSub||subLabel):subLabel));
 
 if(mode==="audio"){
  top.appendChild(afterAnswer(questionPicture(item)));
 }else{
  if(tab==="clock" && mode!=="study"){
   top.appendChild(renderClockFace(item.nl));
   top.appendChild(el("p","",meaningFor(item)));
  } else {
   const qp=questionPicture(item);top.appendChild(mode==="review"&&!item.gap?afterAnswer(qp):qp);
   if(item.gap&&mode!=="study"){
    const [a,b]=item.gap.replace(/(.) — /g,"$1\n— ").split("___"),h=el("h2","vh-sent kt-sent");tgt(h);
    h.append(a,el("span","vh-gap active","…"),b);top.appendChild(h);
   }else if(mode==="quiz"&&tab!=="dehet"){
    top.appendChild(el("p","",meaningFor(item)));
   }else{
    top.appendChild(tgt(el("h2","",mode==="study"?shown(item):labelFor(item))));
    if(mode==="quiz")top.appendChild(el("p","",meaningFor(item)));
   }
  }
 }
 const hear=el("button","listen",u.repeat||u.listen);hear.type="button";hear.onclick=()=>say(spoken(),hear);
 if(!(item.gap&&mode!=="study"&&mode!=="audio"))top.appendChild(hear); // would give the answer away
 card.appendChild(top);

 if(mode==="study"){renderStudyControls(card);if(globalThis.LerenEmoji)globalThis.LerenEmoji.enhance(card);autoSay(spoken());return} // TEST-053: the first card is said too (it was silent until «Далі»)

 const opts=el("div","opts");card.appendChild(opts);
 const fb=el("div","feedback");fb.id="feedback";card.appendChild(fb);
 const row=el("div","row");
 const nx=el("button","btn primary",u.next);nx.type="button";nx.disabled=true;nx.id="nx";nx.onclick=nextQuestion;
 row.appendChild(nx);card.appendChild(row);

 makeOptions(item).forEach(o=>{
  const b=el("button","opt");b.type="button";b.dataset.ok=o.ok?"1":"";
  if(o.c){const sw=el("span","swatch");sw.style.background=o.c;b.appendChild(sw)}
  const t=el("span","",o.label);if(o.t)tgt(t);b.appendChild(t);
  b.onclick=()=>answer(o.ok,b);opts.appendChild(b);
 });
 if(globalThis.LerenEmoji)globalThis.LerenEmoji.enhance(card);
 if(mode==="audio")autoSay(spoken());
 else if(mode==="review"&&!item.gap)autoSay(spoken()); // TEST-053: review shows the Dutch word, so saying it gives nothing away (a sentence with a gap stays silent)
}

// Book words (modules/book-words): «Belgian word · standard Dutch: …» under the meaning (Dutch course only).
function wordNote(fb){const t=targetLang==="nl"&&window.LerenBookWords?LerenBookWords.note(item,uiLang):"";if(t)fb.appendChild(el("p","word-note",t));
 // TEST-057A: Belgian Dutch register and usage note (modules/smart/rules.js).
 const be=targetLang==="nl"&&window.LerenSmartRules?LerenSmartRules.belgian(item&&item.nl,uiLang):"";if(be)fb.appendChild(el("p","word-note be-note",be))}
// Study: speak the new word immediately after rendering it.
function studyNext(){
 try{if(LerenAudio.state.status!=="idle"){++speechToken;LerenAudio.stop()}const s=window.speechSynthesis;if(s&&(s.speaking||s.pending)){++speechToken;s.cancel();updateSpeechState(false)}}catch(e){}
 nextQuestion(); // the next card says its word itself (nextQuestion)
}
function renderStudyControls(card){
 const u=getUI(),fb=el("div","feedback");fb.id="feedback";
 fb.appendChild(el("strong","",u.meaning+": "+meaningFor(item)));
 wordNote(fb);
 if(item["ex_"+targetLang])fb.appendChild(tgt(el("p","example",item["ex_"+targetLang])));
 if(item["ex_"+uiLang])fb.appendChild(el("p","",item["ex_"+uiLang]));
 card.appendChild(fb);
 const row=el("div","row study-row");
 const hear=el("button","btn listen",u.repeat||u.listen);hear.type="button";hear.onclick=()=>say(spoken(),hear);row.appendChild(hear);
 const known=el("button","btn primary",u.markKnown);known.type="button";known.onclick=()=>{
  const s=stateFor(item.id);s.seen++;s.due=Date.now()+864e5;s.t=Date.now();
  saveStore();updateStats();
  studyNext();
 };row.appendChild(known);
 const again=el("button","btn",u.markAgain);again.type="button";again.onclick=()=>{
  const s=stateFor(item.id);s.seen++;s.wrong++;s.streak=0;s.known=false;s.due=Date.now();s.t=Date.now();
  saveStore();updateStats();studyNext();
 };row.appendChild(again);card.appendChild(row);
}

// TEST-052: when the answers are meanings (listening, review), the word's picture would give the answer away:
// it appears with the feedback, after the answer.
function afterAnswer(pic){if(pic&&pic.style){pic.dataset.afterAnswer="1";pic.style.display="none"}return pic}
function showAfterAnswer(){document.querySelectorAll("#card [data-after-answer]").forEach(x=>{x.style.display=""})}
function answer(ok,btn){
 if(locked)return;locked=true;showAfterAnswer();
 const u=getUI(),s=stateFor(item.id);s.seen++;let gain=0;skillLog(mode==="audio"?"luisteren":"lezen",ok);
 if(ok){gain=xpForCorrect(s);right++;roundPoints+=gain;addXP(gain);srsUpdate(s,true,item.id)}
 else{srsUpdate(s,false,item.id);logMistake(shown(item),meaningFor(item),{id:item.id,src:mode==="audio"?"listen":"quiz",ex:item.ex_nl,chosen:btn&&btn.textContent})}
 saveStore();updateStats();
 document.querySelectorAll(".opt").forEach(b=>{b.disabled=true;if(b.dataset.ok==="1")b.classList.add("correct")});
 if(!ok)btn.classList.add("incorrect");
 const gp=item.gap&&document.querySelector("#card .kt-sent .vh-gap");if(gp){gp.textContent=item.nl;gp.className="vh-gap filled"}
 const fb=$("feedback");fb.replaceChildren();
 fb.appendChild(LerenCompanion.feedback(ok,uiLang,q));
 fb.appendChild(el("strong","",ok?u.correct:u.incorrect));
 fb.appendChild(tgt(el("p","",shown(item))));
 fb.appendChild(el("p","",meaningFor(item)));
 wordNote(fb);
 const exK="ex_"+targetLang,trK="ex_"+uiLang;
 if(item[exK])fb.appendChild(tgt(el("p","example",item[exK])));
 if(item[trK])fb.appendChild(el("p","",item[trK]));
 if(gain===2)fb.appendChild(el("p","xp-note",pgU().easyXp));
 const nx=$("nx");
 nx.disabled=false;
 revealNext();
 autoSay(item.gap?item.ex_nl:shown(item),"answer");
 lessonFlow(ok);
}
// TEST-052 · the learning flow of the topic lessons (quiz, listening, review), as in the learning path:
// · a right answer: praise and the word are heard, then the next question opens by itself;
// · a wrong answer: the right answer is shown and said, «Далі» waits for the learner, and the word comes back once,
//   two questions later in the same round.
// TEST-053: the move is planned by the audio manager (LerenAudio.advance): the answer stays at least 2 / 3 / 5 s (Fast /
// Normal / Slow, more for long sentences), never while the word is still loading or playing, with reading time after it;
// Manual = only «Далі». A tap in the answer (🔊 again, Lexi), leaving the lesson, a newer card or a hidden tab stop it.
function lessonFlow(ok){
 clearTimeout(autoNextTimer);if(window.LerenAudio)LerenAudio.cancelAdvance();
 if(!ok){if(mode!=="study"&&item&&!requeued.has(item.id)){requeued.add(item.id);deck.splice(Math.max(0,deck.length-2),0,item);roundTotal++;$("prog").textContent=getUI().lessonProgress+" "+q+" / "+roundTotal}return}
 if(!window.LerenAudio)return;
 const asked=item,fb=$("feedback"),nx=$("nx");
 const plan=LerenAudio.advance({text:item.gap?item.ex_nl:shown(item),
  valid:()=>item===asked&&locked&&!!nx&&nx.isConnected&&!nx.disabled&&!document.querySelector(".lexi-host"), // leaving the lesson: setView() cancels the plan
  go:()=>nextQuestion()});
 if(plan&&fb){const stay=()=>plan.cancel();fb.addEventListener("pointerdown",stay,{capture:true});fb.addEventListener("keydown",stay,{capture:true})}
}

function renderEmpty(){
 const u=getUI();$("prog").textContent="";$("rnd").textContent="";roundTotal=0;q=0;updateProgress();
 const card=$("card");card.replaceChildren();
 card.appendChild(el("div","empty",mode==="review"?u.emptyReview:u.noItems));
 const row=el("div","row"),btn=el("button","btn primary",u.quiz);btn.type="button";
 btn.onclick=()=>{mode="quiz";updateModeButtons();newRound()};row.appendChild(btn);card.appendChild(row);
}

function endRound(){
 const u=getUI();$("barfill").style.width="100%";$("barfill").parentElement.setAttribute("aria-valuenow","100");
 const total=mode==="build"?roundBase:sessionIds.length,pct=total?Math.round(right/total*100):0,study=mode==="study";
 const card=$("card");card.replaceChildren();const end=el("div","end");
 end.appendChild(el("h2","",study?u.finished:right+" / "+total));
 end.appendChild(el("p","",study?"":pct+"% "+u.accuracy));
 const grid=el("div","summary-grid");
 [[u.right,study?"—":right],[u.points,roundPoints],[u.learned,learnedCount()]].forEach(([l,v])=>{const d=el("div");d.append(el("strong","",v),el("span","",l));grid.appendChild(d)});
 end.appendChild(grid);
 const row=el("div","row");
 const again=el("button","btn",u.again);again.type="button";again.onclick=newRound;row.appendChild(again);
 const rev=el("button","btn",u.reviewMode);rev.type="button";rev.onclick=()=>{mode="review";updateModeButtons();newRound()};row.appendChild(rev);
 const nt=el("button","btn primary",u.nextTopic);nt.type="button";nt.onclick=()=>{
  const catObj=CATEGORIES.find(c=>c.id===currentCat)||CATEGORIES[0];
  const allSubs=["all", ...catObj.tabs.filter(tabVisible)];
  const nextIdx=(allSubs.indexOf(tab)+1)%allSubs.length;
  tab=allSubs[nextIdx];
  saveStore();buildNav();newRound();
 };if(mode!=="build")row.appendChild(nt);
 if(isKl()&&klLevel<3&&(klBoard.kort.length||klBoard.lang.length)){const cols=el("div","kl-cols");["kort","lang"].forEach(kind=>{const col=el("div","kl-col "+kind+" static");col.appendChild(el("h3","",kind.toUpperCase()));const list=el("div","kl-list");klBoard[kind].forEach(x=>list.appendChild(klCard(x.w,{cls:x.ok?"":"miss"})));col.appendChild(list);cols.appendChild(col)});end.appendChild(cols)}
 if(isVh()&&Object.keys(vhAns).length){const box=el("div","vh-end");box.appendChild(el("strong","",vhU().whole+": "+vhCur().title));const t=vhText(vhCur(),0);t.classList.add("full");box.appendChild(t);end.appendChild(box)}
 end.appendChild(row);card.appendChild(end);round++;
}



// ========== KORT / LANG game (two columns, as on the class board) ==========
const KL_UI={
 uk:{explain:"Dat is {N}! Дивись, як на дошці: чуємо коротко чи довго — і так пишемо.",levels:["1 склад","2 склади","Дієслово"],sortSub:"Послухай і постав слово в правильну колонку",verbSub:"Обери правильне написання",kortSub:"коротка голосна",langSub:"довга голосна",rule:"📋 Правило",hear:"чуємо",write:"пишемо",r1k:"1 голосна",r1l:"2 голосні",r2k:"1 голосна + 2 приголосні",r2l:"1 голосна + 1 приголосна",syl1:"1 склад",syl2:"2 склади",tap:"Натисни на слово, щоб почути",verbRule:"Це правило діє і для дієслів!",why1k:"1 склад, коротка → 1 голосна",why1l:"1 склад, довга → 2 голосні",why2k:"2 склади, коротка → 1 голосна + 2 приголосні",why2l:"2 склади, довга → 1 голосна + 1 приголосна"},
 en:{explain:"Dat is {N}! Like on the whiteboard: hear short or long — and write it that way.",levels:["1 syllable","2 syllables","Verbs"],sortSub:"Listen and put the word in the right column",verbSub:"Choose the correct spelling",kortSub:"short vowel",langSub:"long vowel",rule:"📋 Rule",hear:"we hear",write:"we write",r1k:"1 vowel",r1l:"2 vowels",r2k:"1 vowel + 2 consonants",r2l:"1 vowel + 1 consonant",syl1:"1 syllable",syl2:"2 syllables",tap:"Tap a word to hear it",verbRule:"This rule also works for verbs!",why1k:"1 syllable, short → 1 vowel",why1l:"1 syllable, long → 2 vowels",why2k:"2 syllables, short → 1 vowel + 2 consonants",why2l:"2 syllables, long → 1 vowel + 1 consonant"},
 fr:{explain:"Dat is {N} ! Comme au tableau : on entend court ou long, et on écrit ainsi.",levels:["1 syllabe","2 syllabes","Verbes"],sortSub:"Écoute et place le mot dans la bonne colonne",verbSub:"Choisis la bonne orthographe",kortSub:"voyelle courte",langSub:"voyelle longue",rule:"📋 Règle",hear:"on entend",write:"on écrit",r1k:"1 voyelle",r1l:"2 voyelles",r2k:"1 voyelle + 2 consonnes",r2l:"1 voyelle + 1 consonne",syl1:"1 syllabe",syl2:"2 syllabes",tap:"Touche un mot pour l'entendre",verbRule:"Cette règle vaut aussi pour les verbes !",why1k:"1 syllabe, courte → 1 voyelle",why1l:"1 syllabe, longue → 2 voyelles",why2k:"2 syllabes, courte → 1 voyelle + 2 consonnes",why2l:"2 syllabes, longue → 1 voyelle + 1 consonne"},
 ar:{explain:"Dat is {N}! كما على السبورة: نسمع قصيرًا أو طويلًا ونكتب هكذا.",levels:["مقطع واحد","مقطعان","الأفعال"],sortSub:"استمع وضع الكلمة في العمود الصحيح",verbSub:"اختر الكتابة الصحيحة",kortSub:"حرف علة قصير",langSub:"حرف علة طويل",rule:"📋 القاعدة",hear:"نسمع",write:"نكتب",r1k:"حرف علة واحد",r1l:"حرفا علة",r2k:"حرف علة + حرفان ساكنان",r2l:"حرف علة + حرف ساكن",syl1:"مقطع واحد",syl2:"مقطعان",tap:"اضغط على الكلمة لسماعها",verbRule:"هذه القاعدة تنطبق على الأفعال أيضاً!",why1k:"مقطع واحد، قصير ← حرف علة واحد",why1l:"مقطع واحد، طويل ← حرفا علة",why2k:"مقطعان، قصير ← حرف علة + حرفان ساكنان",why2l:"مقطعان، طويل ← حرف علة + حرف ساكن"}
};
const klU=()=>KL_UI[uiLang]||KL_UI.uk;
let klLevel=Number(validStored("poly_klLevel",["1","2","3"],"1"))||1,klBoard={kort:[],lang:[]},klShowRule=false,klQ=null;
const KL_MODES=["study","quiz","audio","review"];
const isKl=()=>tab==="klanken"&&KL_MODES.includes(mode);
const klPool=()=>DATA.klanken.items.filter(x=>x.lvl===klLevel);

// word as a white "magnet" card with red vowels
function klCard(word,{vowels=true,cls=""}={}){
 const c=el("span","kl-mag"+(cls?" "+cls:""));tgt(c);
 String(word).split("").forEach(ch=>{const s=el("span",vowels&&/[aeiouy]/i.test(ch)?"v":"",ch);c.appendChild(s)});
 return c;
}
function klRulePanel(){
 const k=klU(),box=el("div","kl-rule");
 const who=el("div","st-head kl-who");const av=el("div","st-av sm");av.innerHTML=charSvg("happy");who.append(av,el("div","st-say",cx(k.explain)));box.appendChild(who);
 const table=(title,kk,lk,ex1,ex2)=>{const t=el("div","kl-rt");t.appendChild(el("div","kl-rt-h",title));
  const g=el("div","kl-rt-g");
  g.append(el("div","kl-rt-c","👂 kort"),el("div","kl-rt-c","👂 lang"));
  g.append(el("div","kl-rt-c","✏️ "+kk),el("div","kl-rt-c","✏️ "+lk));
  const e1=el("div","kl-rt-c ex");e1.appendChild(klCard(ex1,{vowels:true}));const e2=el("div","kl-rt-c ex");e2.appendChild(klCard(ex2,{vowels:true}));
  e1.onclick=()=>say(ex1);e2.onclick=()=>say(ex2);g.append(e1,e2);t.appendChild(g);return t};
 box.append(table(k.syl1,k.r1k,k.r1l,"bom","boom"),table(k.syl2,k.r2k,k.r2l,"bommen","bomen"));
 const v=el("p","kl-rule-note","⚠ "+k.verbRule+"  ik was — wij wassen · ik slaap — wij slapen");tgt(v);box.appendChild(v);
 return box;
}
function klLevelBar(){
 const k=klU(),bar=el("div","row build-levels");bar.style.justifyContent="center";bar.style.marginBottom="10px";
 [1,2,3].forEach(lv=>{const b=el("button","btn"+(klLevel===lv?" primary":""),k.levels[lv-1]);b.type="button";b.setAttribute("aria-pressed",String(klLevel===lv));
  b.onclick=()=>{if(klLevel!==lv){klLevel=lv;try{localStorage.setItem("poly_klLevel",String(lv))}catch(e){}newRound()}};bar.appendChild(b)});
 return bar;
}
function klNewRound(){
 klBoard={kort:[],lang:[]};klQ=null;
 if(mode==="study"){klRenderBoard();return}
 let list=klPool();
 if(mode==="review"){const now=Date.now();list=list.filter(x=>{const s=stateFor(x.id);return s.seen>0&&s.due<=now})}
 if(!list.length){renderEmpty();const c=$("card");c.insertBefore(klLevelBar(),c.firstChild);return}
 deck=shuffle(list).slice(0,12);roundTotal=deck.length;
 nextQuestion();
}
// Study: the whole board for this level
function klRenderBoard(){
 const u=getUI(),k=klU();$("prog").textContent=k.levels[klLevel-1];$("rnd").textContent=u.modes.study;roundTotal=0;q=0;updateProgress();
 const card=$("card");card.replaceChildren(klLevelBar());
 card.appendChild(klRulePanel());
 card.appendChild(el("p","kl-hint",k.tap));
 const cols=el("div","kl-cols");
 ["kort","lang"].forEach(kind=>{
  const col=el("div","kl-col "+kind+" static");col.appendChild(el("h3","",kind.toUpperCase()));col.appendChild(el("small","",kind==="kort"?k.kortSub:k.langSub));
  const list=el("div","kl-list");
  klPool().filter(x=>x.kind===kind).forEach(x=>{
   const txt=klLevel===3?"ik "+x.stem+" · wij "+x.nl:x.nl;
   const b=el("button","kl-chipbtn");b.type="button";b.title=meaningFor(x);
   if(klLevel===3){b.append(klCard("ik "+x.stem),klCard("wij "+x.nl))}else b.appendChild(klCard(x.nl));
   b.onclick=()=>say(klLevel===3?"ik "+x.stem+". wij "+x.nl:x.nl);list.appendChild(b)});
  col.appendChild(list);cols.appendChild(col)});
 card.appendChild(cols);
}
// Level 3 question for a verb item
function klVerbQuestion(it){
 const long=it.kind==="lang",plural=Math.random()<.5;
 if(!plural){
  const subs=it.nl==="hebben"?["ik","jij"]:["ik","jij","hij","Ana","mijn zoon"]; // hebben: hij/zij heeft (irregular)
  const subj=subs[Math.floor(Math.random()*subs.length)];
  const t=(subj!=="ik"&&!it.stem.endsWith("t"))?"t":"";
  const wrongStem=long?it.stem.replace(/(aa|ee|oo|uu)/,m=>m[0]):it.stem+it.stem.slice(-1);
  return {prompt:it.nl+" → "+subj+" ___",subj,ok:it.stem+t,bad:wrongStem+t};
 }
 const subj=["wij","jullie","mijn kinderen","Ana en Julia"][Math.floor(Math.random()*4)];
 const bad=long?it.nl.replace(/([^aeiou])en$/,"$1$1en"):it.nl.replace(/([^aeiou])\1en$/,"$1en");
 return {prompt:"ik "+it.stem+" → "+subj+" ___",subj,ok:it.nl,bad};
}
function klNext(){
 locked=false;item=deck.pop();q++;sessionIds.push(item.id);globalThis.LerenSmart?.shown(item.id);
 klQ=klLevel===3?klVerbQuestion(item):null;
 if(klQ)klQ.opts=shuffle([{l:klQ.ok,ok:true},{l:klQ.bad,ok:false}]);
 klRender();
 if((klLevel<3||mode==="audio")&&autoSpeech)say(item.nl);
}
function klRender(){
 const u=getUI(),k=klU();
 $("prog").textContent=u.lessonProgress+" "+q+" / "+roundTotal;$("rnd").textContent=k.levels[klLevel-1]+" · "+u.modes[mode];updateProgress();
 const card=$("card");card.replaceChildren(klLevelBar());
 const top=el("div","q");top.appendChild(el("small","",klLevel===3?k.verbSub:k.sortSub));
 if(klLevel<3){
  top.appendChild(questionPicture(item));
  if(mode!=="audio"||locked){const w=el("div","kl-word");w.appendChild(klCard(item.nl,{vowels:locked}));top.appendChild(w)}
 }else{
  top.appendChild(questionPicture(item));
  const p=el("h2","kl-verbq",klQ.prompt);tgt(p);top.appendChild(p);
  top.appendChild(el("p","",meaningFor(item)));
 }
 const tools=el("div","row");tools.style.justifyContent="center";
 const hear=el("button","listen",u.repeat||u.listen);hear.type="button";hear.onclick=()=>say(klLevel===3?(locked?klQ.subj+" "+klQ.ok:item.nl):item.nl,hear);
 const rb=el("button","listen",(klShowRule?"✓ ":"")+k.rule);rb.type="button";rb.onclick=()=>{klShowRule=!klShowRule;klRender()};
 tools.append(hear,rb);top.appendChild(tools);
 if(klShowRule)top.appendChild(klRulePanel());
 card.appendChild(top);
 const fb=el("div","feedback");fb.id="feedback";
 if(klLevel<3){
  const cols=el("div","kl-cols");
  ["kort","lang"].forEach(kind=>{
   const col=el("button","kl-col "+kind);col.type="button";col.disabled=locked;
   col.appendChild(el("h3","",kind.toUpperCase()));col.appendChild(el("small","",kind==="kort"?k.kortSub:k.langSub));
   const list=el("div","kl-list");klBoard[kind].forEach(x=>list.appendChild(klCard(x.w,{cls:x.ok?"":"miss"})));col.appendChild(list);
   col.onclick=()=>klAnswer(kind===item.kind);cols.appendChild(col)});
  card.appendChild(cols);
 }else{
  const opts=el("div","opts");
  klQ.opts.forEach(o=>{
   const b=el("button","opt");b.type="button";b.dataset.ok=o.ok?"1":"";const t=el("span","",klQ.subj+" "+o.l);tgt(t);b.appendChild(t);
   b.disabled=locked;b.onclick=()=>klAnswer(o.ok,b);opts.appendChild(b)});
  card.appendChild(opts);
 }
 card.appendChild(fb);
 const row=el("div","row"),nx=el("button","btn primary",u.next);nx.type="button";nx.id="nx";nx.disabled=!locked;nx.onclick=nextQuestion;row.appendChild(nx);card.appendChild(row);
 if(globalThis.LerenEmoji)globalThis.LerenEmoji.enhance(card);
}
function klAnswer(ok,btn){
 if(locked)return;locked=true;
 const u=getUI(),k=klU(),s=stateFor(item.id);s.seen++;slipLog("klinkers",ok);
 if(ok){const g=xpForCorrect(s);right++;roundPoints+=g;addXP(g);srsUpdate(s,true,item.id)}
 else srsUpdate(s,false,item.id);
 saveStore();updateStats();
 if(klLevel<3)klBoard[item.kind].push({w:item.nl,ok});
 klRender();
 if(klLevel===3){document.querySelectorAll(".opt").forEach(b=>{if(b.dataset.ok==="1")b.classList.add("correct");else if(!ok)b.classList.add("incorrect")})}
 const fb=$("feedback");
 fb.appendChild(el("strong","",ok?u.correct:u.incorrect));
 const why=klLevel===3?(item.kind==="kort"?k.why1k+" · "+k.why2k:k.why1l+" · "+k.why2l):k["why"+klLevel+(item.kind==="kort"?"k":"l")];
 if(klLevel<3){const w=el("p","");w.appendChild(klCard(item.nl));w.append(" → "+item.kind.toUpperCase());fb.appendChild(w)}
 else{const w=el("p","");w.append(klCard("ik "+item.stem)," · ",klCard("wij "+item.nl));fb.appendChild(w)}
 fb.appendChild(el("p","",why));
 fb.appendChild(el("p","example",meaningFor(item)));
 const nx=$("nx");if(nx)revealNext();
 autoSay(klLevel===3?klQ.subj+" "+klQ.ok:item.nl);
}


// ========== VERBS IN A STORY ("Een dag van …" worksheet style) ==========
// One continuous text. Items are either plain text {t} or a gap {v,s,ok,bad,r}. Gaps are numbered like on the class worksheet.
const VH_STORIES=[
 {id:"taras",title:"Een dag van Taras",items:[
  {v:"slapen",s:"Het is 6:00 u. Taras ___ nog.",ok:"slaapt",bad:["slapt","slapen","slaap"],r:["t","vowel"],uk:"Зараз 6:00. Тарас ще спить.",en:"It's 6:00. Taras is still sleeping."},
  {t:"Om 6:30 u staat hij op.",uk:"О 6:30 він встає.",en:"At 6:30 he gets up."},
  {v:"slapen",s:"Zijn kinderen ___ nog tot 7:00 u.",ok:"slapen",bad:["slaapt","slappen","slaap"],r:["en"],uk:"Його діти сплять ще до 7:00.",en:"His children sleep until 7:00."},
  {v:"hebben",s:"Taras ___ twee kinderen: een zoon en een dochter.",ok:"heeft",bad:["hebt","heb","hebben"],r:["irr"],uk:"Тарас має двох дітей: сина й доньку.",en:"Taras has two children: a son and a daughter."},
  {v:"heten",s:"Zijn zoon ___ Ostap en zijn dochter heet Solomiia.",ok:"heet",bad:["heett","heten","het"],r:["tt","vowel"],uk:"Його сина звати Остап, а доньку — Соломія.",en:"His son is called Ostap and his daughter Solomiia."},
  {v:"nemen",s:"Taras ___ een douche om 6:45 u.",ok:"neemt",bad:["nemt","nemen","neem"],r:["t","vowel"],uk:"Тарас приймає душ о 6:45.",en:"Taras takes a shower at 6:45."},
  {v:"eten",s:"Na de douche ___ hij brood met kaas en hij drinkt koffie.",ok:"eet",bad:["eett","eten","et"],r:["tt","vowel"],uk:"Після душу він їсть хліб із сиром і п’є каву.",en:"After the shower he eats bread with cheese and drinks coffee."},
  {v:"eten",s:"De kinderen ___ cornflakes en ze drinken melk.",ok:"eten",bad:["eet","etten","eeten"],r:["en"],uk:"Діти їдять пластівці й п’ють молоко.",en:"The children eat cornflakes and drink milk."},
  {v:"vertrekken",s:"Om 7:45 u ___ Taras naar zijn werk en de kinderen vertrekken naar school.",ok:"vertrekt",bad:["vertrekkt","vertrekken","vertrek"],r:["t","dbl"],uk:"О 7:45 Тарас вирушає на роботу, а діти — до школи.",en:"At 7:45 Taras leaves for work and the children leave for school."},
  {v:"nemen",s:"Ostap en Solomiia ___ de bus.",ok:"nemen",bad:["neemt","nemmen","neem"],r:["en"],uk:"Остап і Соломія їдуть автобусом.",en:"Ostap and Solomiia take the bus."},
  {v:"zwemmen",s:"Vandaag doen de kinderen sport op school. Ze ___.",ok:"zwemmen",bad:["zwemt","zwemen","zwemmt"],r:["en"],uk:"Сьогодні в дітей спорт у школі. Вони плавають.",en:"Today the children do sport at school. They swim."},
  {v:"zwemmen",s:"Taras ___ niet graag.",ok:"zwemt",bad:["zwemmt","zwemmen","zweemt"],r:["t","dbl"],uk:"Тарас не любить плавати.",en:"Taras doesn't like swimming."},
  {v:"lopen",s:"Hij ___ wel graag.",ok:"loopt",bad:["lopt","lopen","loop"],r:["t","vowel"],uk:"А от бігати він любить.",en:"He does like running."},
  {v:"lezen",s:"De kinderen ___ en schrijven in de klas.",ok:"lezen",bad:["leest","lezzen","lesen"],r:["en"],uk:"Діти читають і пишуть у класі.",en:"The children read and write in class."},
  {v:"spreken",s:"Ze ___ al goed Nederlands.",ok:"spreken",bad:["spreekt","sprekken","spreek"],r:["en"],uk:"Вони вже добре розмовляють нідерландською.",en:"They already speak Dutch well."},
  {v:"spreken",s:"Taras ___ een beetje Nederlands.",ok:"spreekt",bad:["sprekt","spreken","spreek"],r:["t","vowel"],uk:"Тарас трохи розмовляє нідерландською.",en:"Taras speaks a little Dutch."},
  {v:"leren",s:"Hij ___ Nederlands in de talenschool CVO.",ok:"leert",bad:["leezt","leest","leren"],r:["t","vowel"],uk:"Він вивчає нідерландську в мовній школі CVO.",en:"He learns Dutch at the CVO language school."},
  {v:"komen",s:"Om 16:00 u stopt de school. De kinderen ___ thuis om 16:20 u.",ok:"komen",bad:["komt","kommen","koomen"],r:["en"],uk:"О 16:00 уроки закінчуються. Діти приходять додому о 16:20.",en:"School ends at 16:00. The children come home at 16:20."},
  {v:"spelen",s:"Ze ___ samen: Ostap speelt met Lego en Solomiia speelt met haar pop.",ok:"spelen",bad:["speelt","spellen","speel"],r:["en"],uk:"Вони граються разом: Остап — з Lego, а Соломія — з лялькою.",en:"They play together: Ostap with Lego and Solomiia with her doll."},
  {v:"verjaren",s:"Vandaag is een speciale dag: Solomiia ___!",ok:"verjaart",bad:["verjart","verjaren","verjaard"],r:["t","vowel"],uk:"Сьогодні особливий день: у Соломії день народження!",en:"Today is a special day: it's Solomiia's birthday!"},
  {t:"Ze is negen jaar. Taras en de kinderen doen een verjaardagsfeest.",uk:"Їй дев’ять років. Тарас і діти влаштовують свято.",en:"She is nine. Taras and the children have a birthday party."},
  {v:"drinken",s:"Ze eten taart en ze ___ cola.",ok:"drinken",bad:["drinkt","drink","drinkken"],r:["en"],uk:"Вони їдять торт і п’ють колу.",en:"They eat cake and drink cola."},
  {v:"geven",s:"Taras ___ een cadeau aan zijn dochter.",ok:"geeft",bad:["geevt","geft","geven"],r:["t","vf"],uk:"Тарас дарує доньці подарунок.",en:"Taras gives his daughter a present."},
  {t:"Na het feest poetst Taras het huis. De kinderen gaan slapen.",uk:"Після свята Тарас прибирає. Діти йдуть спати.",en:"After the party Taras cleans the house. The children go to bed."},
  {v:"lezen",s:"Taras ___ de krant tot 22:30 u.",ok:"leest",bad:["leezt","lezt","lezen"],r:["t","zs"],uk:"Тарас читає газету до 22:30.",en:"Taras reads the paper until 22:30."},
  {t:"Om 22:45 u gaat hij slapen. Welterusten!",uk:"О 22:45 він іде спати. На добраніч!",en:"At 22:45 he goes to bed. Good night!"}
 ]},
 {id:"oksana",title:"Het weekend van Oksana",items:[
  {v:"zijn",s:"Het is zaterdag. Oksana ___ vrij.",ok:"is",bad:["zijn","ben","bent"],r:["irr"],uk:"Субота. Оксана вільна.",en:"It's Saturday. Oksana is free."},
  {t:"Ze slaapt lang en ontbijt om 9:00 u.",uk:"Вона довго спить і снідає о 9:00.",en:"She sleeps in and has breakfast at 9:00."},
  {v:"gaan",s:"Daarna ___ ze naar de markt in Brussel.",ok:"gaat",bad:["gaan","gat","gaatt"],r:["t","irr"],uk:"Потім вона йде на ринок у Брюсселі.",en:"Then she goes to the market in Brussels."},
  {v:"kopen",s:"Ze ___ appels, brood en kaas.",ok:"koopt",bad:["kopt","kopen","koopd"],r:["t","vowel"],uk:"Вона купує яблука, хліб і сир.",en:"She buys apples, bread and cheese."},
  {v:"betalen",s:"Ze ___ met haar bankkaart.",ok:"betaalt",bad:["betalt","betalen","betaal"],r:["t","vowel"],uk:"Вона платить банківською карткою.",en:"She pays with her bank card."},
  {v:"wonen",s:"Oksana komt uit Oekraïne. Haar ouders ___ in Lviv.",ok:"wonen",bad:["woont","wonnen","woonen"],r:["en"],uk:"Оксана з України. Її батьки живуть у Львові.",en:"Oksana is from Ukraine. Her parents live in Lviv."},
  {v:"bellen",s:"Elke zaterdag ___ Oksana haar moeder.",ok:"belt",bad:["bellt","bellen","beld"],r:["t","dbl"],uk:"Щосуботи Оксана телефонує мамі.",en:"Every Saturday Oksana calls her mother."},
  {v:"praten",s:"Ze ___ een uur met haar moeder.",ok:"praat",bad:["praatt","praten","prat"],r:["tt","vowel"],uk:"Вона годину розмовляє з мамою.",en:"She talks to her mother for an hour."},
  {v:"zijn",s:"Haar ouders ___ blij.",ok:"zijn",bad:["is","ben","zijnt"],r:["irr","en"],uk:"Її батьки радіють.",en:"Her parents are happy."},
  {v:"koken",s:"'s Middags ___ Oksana borsjt.",ok:"kookt",bad:["kokt","koken","kookd"],r:["t","vowel"],uk:"Удень Оксана варить борщ.",en:"In the afternoon Oksana cooks borscht."},
  {t:"Om 18:00 u komt haar vriend Bohdan.",uk:"О 18:00 приходить її друг Богдан.",en:"At 18:00 her friend Bohdan arrives."},
  {v:"hebben",s:"Oksana vraagt: \"Bohdan, ___ jij honger?\"",ok:"heb",bad:["hebt","heeft","hebben"],r:["inv"],uk:"Оксана питає: «Богдане, ти голодний?»",en:"Oksana asks: \"Bohdan, are you hungry?\""},
  {v:"eten",s:"Oksana en Bohdan ___ samen borsjt met brood.",ok:"eten",bad:["eet","etten","eeten"],r:["en"],uk:"Оксана й Богдан разом їдять борщ із хлібом.",en:"Oksana and Bohdan eat borscht with bread together."},
  {v:"kijken",s:"Daarna ___ ze een film.",ok:"kijken",bad:["kijkt","kijkken","kijk"],r:["en"],uk:"Потім вони дивляться фільм.",en:"Then they watch a film."},
  {v:"vinden",s:"Bohdan ___ de film heel goed.",ok:"vindt",bad:["vind","vint","vinden"],r:["dt"],uk:"Богданові фільм дуже подобається.",en:"Bohdan thinks the film is very good."},
  {t:"Om 22:30 u gaat Bohdan naar huis.",uk:"О 22:30 Богдан іде додому.",en:"At 22:30 Bohdan goes home."},
  {v:"worden",s:"Oksana ___ moe.",ok:"wordt",bad:["word","wort","worden"],r:["dt"],uk:"Оксана втомлюється.",en:"Oksana gets tired."},
  {v:"gaan",s:"Ze ___ slapen. Goedenacht!",ok:"gaat",bad:["gaan","gat","gaatt"],r:["t","irr"],uk:"Вона йде спати. На добраніч!",en:"She goes to bed. Good night!"}
 ]},
 {id:"mykola",title:"Een dag van Mykola",items:[
  {v:"slapen",s:"Het is 6:00 u. Mykola ___ nog.",ok:"slaapt",bad:["slapt","slapen","slaap"],r:["t","vowel"],uk:"Зараз 6:00. Микола ще спить.",en:"It's 6:00. Mykola is still sleeping."},
  {t:"Hij staat op om 6:30 u.",uk:"Він встає о 6:30.",en:"He gets up at 6:30."},
  {v:"slapen",s:"De kinderen van Mykola ___ tot 7:00 u.",ok:"slapen",bad:["slaapt","slappen","slaap"],r:["en"],uk:"Діти Миколи сплять до 7:00.",en:"Mykola's children sleep until 7:00."},
  {v:"hebben",s:"Mykola ___ twee kinderen: een jongen en een meisje.",ok:"heeft",bad:["hebt","heb","hebben"],r:["irr"],uk:"Микола має двох дітей: хлопчика й дівчинку.",en:"Mykola has two children: a boy and a girl."},
  {v:"heten",s:"Zijn zoon ___ Marko en zijn dochter heet Iryna.",ok:"heet",bad:["heett","heten","het"],r:["tt","vowel"],uk:"Його сина звати Марко, а доньку — Ірина.",en:"His son is called Marko and his daughter Iryna."},
  {v:"nemen",s:"Mykola ___ een douche om 6:45 u.",ok:"neemt",bad:["nemt","nemen","neem"],r:["t","vowel"],uk:"Микола приймає душ о 6:45.",en:"Mykola takes a shower at 6:45."},
  {v:"eten",s:"Na de douche ___ Mykola brood en hij drinkt koffie.",ok:"eet",bad:["eett","eten","et"],r:["tt","vowel"],uk:"Після душу Микола їсть хліб і п’є каву.",en:"After the shower Mykola eats bread and drinks coffee."},
  {v:"eten",s:"De kinderen ___ cornflakes en ze drinken water.",ok:"eten",bad:["eet","etten","eeten"],r:["en"],uk:"Діти їдять пластівці й п’ють воду.",en:"The children eat cornflakes and drink water."},
  {v:"vertrekken",s:"Om 7:45 u ___ Mykola naar zijn werk.",ok:"vertrekt",bad:["vertrekkt","vertrekken","vertrek"],r:["t","dbl"],uk:"О 7:45 Микола вирушає на роботу.",en:"At 7:45 Mykola leaves for work."},
  {v:"nemen",s:"Marko en Iryna ___ de bus naar school.",ok:"nemen",bad:["neemt","nemmen","neem"],r:["en"],uk:"Марко й Ірина їдуть автобусом до школи.",en:"Marko and Iryna take the bus to school."},
  {v:"zwemmen",s:"Vandaag doen de kinderen sport op school. Ze ___.",ok:"zwemmen",bad:["zwemt","zwemen","zwemmt"],r:["en"],uk:"Сьогодні в дітей спорт у школі. Вони плавають.",en:"Today the children do sport at school. They swim."},
  {v:"zwemmen",s:"Mykola ___ niet graag.",ok:"zwemt",bad:["zwemmt","zwemmen","zwem"],r:["t","dbl"],uk:"Микола не любить плавати.",en:"Mykola doesn't like swimming."},
  {v:"lopen",s:"Hij ___ wel graag.",ok:"loopt",bad:["lopt","lopen","loop"],r:["t","vowel"],uk:"Зате він любить бігати.",en:"But he likes running."},
  {v:"lezen",s:"De kinderen ___ en schrijven in de klas.",ok:"lezen",bad:["leest","lezzen","lees"],r:["en"],uk:"Діти читають і пишуть у класі.",en:"The children read and write in class."},
  {v:"spreken",s:"Mykola ___ een beetje Nederlands.",ok:"spreekt",bad:["sprekt","spreken","spreek"],r:["t","vowel"],uk:"Микола трохи розмовляє нідерландською.",en:"Mykola speaks a little Dutch."},
  {v:"leren",s:"Hij ___ Nederlands in de talenschool CVO.",ok:"leert",bad:["lert","leren","leer"],r:["t","vowel"],uk:"Він вчить нідерландську в мовній школі CVO.",en:"He learns Dutch at the CVO language school."},
  {v:"komen",s:"Om 16:20 u ___ de kinderen thuis.",ok:"komen",bad:["komt","kommen","koom"],r:["en"],uk:"О 16:20 діти приходять додому.",en:"At 16:20 the children come home."},
  {v:"spelen",s:"Marko ___ met Lego en Iryna speelt met haar pop.",ok:"speelt",bad:["spelt","spelen","speel"],r:["t","vowel"],uk:"Марко грається з Lego, а Ірина — зі своєю лялькою.",en:"Marko plays with Lego and Iryna plays with her doll."},
  {v:"verjaren",s:"Vandaag is een speciale dag: Iryna ___!",ok:"verjaart",bad:["verjart","verjaren","verjaar"],r:["t","vowel"],uk:"Сьогодні особливий день: в Ірини день народження!",en:"Today is a special day: it's Iryna's birthday!"},
  {v:"geven",s:"Mykola ___ een cadeau aan zijn dochter.",ok:"geeft",bad:["geevt","geven","geef"],r:["t","vf"],uk:"Микола дарує доньці подарунок.",en:"Mykola gives his daughter a present."},
  {v:"lezen",s:"Na het feest ___ Mykola de krant tot 23:30 u.",ok:"leest",bad:["leezt","lezen","lees"],r:["t","zs"],uk:"Після свята Микола читає газету до 23:30.",en:"After the party Mykola reads the newspaper until 23:30."},
  {t:"Om 23:45 u gaat hij slapen.",uk:"О 23:45 він лягає спати.",en:"At 23:45 he goes to bed."}
 ]}
];
VH_STORIES.forEach(st=>{let n=0;st.items.forEach((it,i)=>{it.i=i;if(it.v)it.n=++n});st.gaps=st.items.filter(it=>it.v)});
const VH_RULES={
 uk:{t:"hij / zij / ім’я → основа + t (Taras slaapt)",en:"вони, ми, ze (мн.), двоє людей → інфінітив на -en (de kinderen slapen)",vowel:"довга голосна в основі пишеться двома літерами: slapen → slaap, nemen → neem",dbl:"подвійна приголосна в основі стає однією: zwemmen → zwem, vertrekken → vertrek",zs:"z в кінці основи стає s: lezen → lees → hij leest",vf:"v в кінці основи стає f: geven → geef → hij geeft",tt:"основа вже закінчується на t — друге t не додаємо: hij eet, hij heet",dt:"основа на d + t = dt: vinden → hij vindt, worden → hij wordt",irr:"неправильне дієслово: hebben → hij heeft, zijn → hij is, gaan → hij gaat",inv:"jij після дієслова (питання) — без t: Heb jij …? Woon jij …?"},
 en:{t:"he / she / a name → stem + t (Taras slaapt)",en:"they, we, ze (pl.), two people → infinitive in -en (de kinderen slapen)",vowel:"a long vowel in the stem is written double: slapen → slaap, nemen → neem",dbl:"a double consonant becomes single in the stem: zwemmen → zwem",zs:"z at the end of the stem becomes s: lezen → lees → hij leest",vf:"v at the end of the stem becomes f: geven → geef → hij geeft",tt:"the stem already ends in t — no extra t: hij eet, hij heet",dt:"stem in d + t = dt: vinden → hij vindt, worden → hij wordt",irr:"irregular verb: hebben → hij heeft, zijn → hij is, gaan → hij gaat",inv:"jij after the verb (question) — no t: Heb jij …? Woon jij …?"},
 fr:{t:"il / elle / un prénom → radical + t (Taras slaapt)",en:"ils, nous, ze (pl.), deux personnes → infinitif en -en (de kinderen slapen)",vowel:"une voyelle longue dans le radical s'écrit double : slapen → slaap, nemen → neem",dbl:"une consonne double devient simple dans le radical : zwemmen → zwem",zs:"z à la fin du radical devient s : lezen → lees → hij leest",vf:"v à la fin du radical devient f : geven → geef → hij geeft",tt:"le radical finit déjà par t — pas de t en plus : hij eet, hij heet",dt:"radical en d + t = dt : vinden → hij vindt, worden → hij wordt",irr:"verbe irrégulier : hebben → hij heeft, zijn → hij is, gaan → hij gaat",inv:"jij après le verbe (question) — sans t : Heb jij …? Woon jij …?"},
 ar:{t:"هو / هي / اسم ← الجذر + t (Taras slaapt)",en:"هم، نحن، ze (جمع)، شخصان ← المصدر بـ -en (de kinderen slapen)",vowel:"حرف العلة الطويل في الجذر يُكتب مضاعفاً: slapen ← slaap",dbl:"الحرف الساكن المضاعف يصبح مفرداً في الجذر: zwemmen ← zwem",zs:"z في آخر الجذر تصبح s: lezen ← lees ← hij leest",vf:"v في آخر الجذر تصبح f: geven ← geef ← hij geeft",tt:"الجذر ينتهي بـ t — لا نضيف t أخرى: hij eet",dt:"جذر بـ d + t = dt: vinden ← hij vindt",irr:"فعل شاذ: hebben ← hij heeft، zijn ← hij is",inv:"jij بعد الفعل (سؤال) — بدون t: Heb jij …؟"}
};
const VH_UI={uk:{sub:"Обери правильну форму дієслова в тексті",read:"Прочитай історію. Натисни на речення, щоб послухати",whole:"Уся історія",tr:"Переклад"},
 en:{sub:"Choose the right form of the verb in the text",read:"Read the story. Tap a sentence to hear it",whole:"The whole story",tr:"Translation"},
 fr:{sub:"Choisis la bonne forme du verbe dans le texte",read:"Lis l'histoire. Touche une phrase pour l'écouter",whole:"Toute l'histoire",tr:"Traduction"},
 ar:{sub:"اختر الصيغة الصحيحة للفعل في النص",read:"اقرأ القصة. اضغط على جملة لسماعها",whole:"القصة كاملة",tr:"الترجمة"}};
const vhU=()=>VH_UI[uiLang]||VH_UI.uk;
let vhStory=validStored("poly_story",VH_STORIES.map(x=>x.id),"taras"),vhAns={};
const isVh=()=>tab==="vervoegen"&&KL_MODES.includes(mode);
const vhCur=()=>VH_STORIES.find(x=>x.id===vhStory)||VH_STORIES[0];
const vhId=(st,g)=>"vh_"+st.id+"_"+g.n;
const vhFill=g=>g.v?g.s.replace("___",g.ok):g.t;
const vhTr=g=>g[uiLang]||g.en;
function vhBar(){
 const bar=el("div","row build-levels");bar.style.justifyContent="center";bar.style.marginBottom="10px";
 VH_STORIES.forEach(st=>{const b=el("button","btn"+(st.id===vhStory?" primary":""),st.title.replace(/^(Een dag van|Het weekend van) /,""));b.type="button";b.title=st.title;
  b.setAttribute("aria-pressed",String(st.id===vhStory));b.onclick=()=>{if(vhStory!==st.id){vhStory=st.id;try{localStorage.setItem("poly_story",st.id)}catch(e){}newRound()}};bar.appendChild(b)});
 return bar;
}
function vhNewRound(){
 vhAns={};const st=vhCur();
 if(mode==="study"){vhRenderStudy();return}
 let list=st.gaps.map(g=>({g,id:vhId(st,g)}));
 if(mode==="review"){const now=Date.now();list=list.filter(x=>{const s=stateFor(x.id);return s.seen>0&&s.due<=now})}
 if(!list.length){renderEmpty();const c=$("card");c.insertBefore(vhBar(),c.firstChild);return}
 // gaps that are not asked this round are shown already filled
 const asked=new Set(list.map(x=>x.g.n));st.gaps.forEach(g=>{if(!asked.has(g.n))vhAns[g.n]={w:g.ok,ok:true,pre:true}});
 deck=list.slice().reverse();roundTotal=deck.length; // keep story order (deck.pop takes from the end)
 nextQuestion();
}
// the whole story as one text; cur = number of the active gap
function vhText(st,cur){
 const box=el("div","vh-text");tgt(box);
 st.items.forEach(it=>{
  if(!it.v){box.append(el("span","vh-plain",it.t+" "));return}
  const [a,b]=it.s.split("___");const sent=el("span","vh-s"+(it.n===cur?" now":""));
  sent.append(a);
  const ans=vhAns[it.n];
  const gap=el("span","vh-gap"+(it.n===cur?" active":"")+(ans?(ans.ok?" filled":" wrong"):""));
  gap.append(el("sup","vh-n",String(it.n)));
  if(ans){if(ans.ok)gap.append(ans.w);else gap.append(el("del","",ans.w)," ",el("ins","",it.ok))}
  else gap.append(el("span","vh-inf","("+it.v+")"),"…");
  sent.append(gap,b+" ");box.appendChild(sent);
 });
 return box;
}
function vhRenderStudy(){
 const u=getUI(),v=vhU(),st=vhCur();$("prog").textContent=st.title;$("rnd").textContent=u.modes.study;roundTotal=0;q=0;updateProgress();
 const card=$("card");card.replaceChildren(vhBar());
 const top=el("div","q");const h=el("h2","vh-title",st.title);tgt(h);top.append(el("small","",v.read),h);top.appendChild(questionPicture(item));card.appendChild(top);
 const box=el("div","vh-text study");tgt(box);
 st.items.forEach(it=>{const sp=el("span","vh-line");sp.setAttribute("role","button");sp.tabIndex=0;sp.title=vhTr(it);sp.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();sp.click()}};
  if(it.v){const [a,b]=it.s.split("___");sp.append(a,el("mark","",it.ok),b)}else sp.append(it.t);
  sp.onclick=()=>{say(vhFill(it));const tr=$("vhTr");if(tr)tr.textContent=vhTr(it)};box.append(sp," ")});
 card.appendChild(box);
 const tr=el("p","vh-trline","");tr.id="vhTr";card.appendChild(tr);
}
function vhNext(){
 locked=false;item=deck.pop();q++;sessionIds.push(item.id);globalThis.LerenSmart?.shown(item.id);
 item.opts=shuffle([{l:item.g.ok,ok:true},...item.g.bad.slice(0,3).map(l=>({l,ok:false}))]);
 vhRender();
 if(mode==="audio")autoSay(item.g.v);
}
function vhRender(){
 const u=getUI(),v=vhU(),st=vhCur(),g=item.g;
 $("prog").textContent=u.lessonProgress+" "+q+" / "+roundTotal;$("rnd").textContent=st.title+" · "+u.modes[mode];updateProgress();
 const card=$("card");card.replaceChildren(vhBar());
 const top=el("div","q");const h=el("h2","vh-title",st.title);tgt(h);top.append(el("small","",v.sub),h);top.appendChild(questionPicture(item));
 const text=vhText(st,g.n);top.appendChild(text);
 const now=el("p","vh-ask");now.append(el("span","vh-n big",String(g.n)),el("span","vh-inf2",g.v));tgt(now);top.appendChild(now);
 const hear=el("button","listen",u.repeat||u.listen);hear.type="button";hear.onclick=()=>say(locked?vhFill(g):g.v,hear);top.appendChild(hear);
 card.appendChild(top);
 const opts=el("div","opts");
 item.opts.forEach(o=>{const bt=el("button","opt");bt.type="button";bt.dataset.ok=o.ok?"1":"";const t=el("span","",o.l);tgt(t);bt.appendChild(t);bt.disabled=locked;bt.onclick=()=>vhAnswer(o.ok,bt);opts.appendChild(bt)});
 card.appendChild(opts);
 const fb=el("div","feedback");fb.id="feedback";card.appendChild(fb);
 const row=el("div","row"),nx=el("button","btn primary",u.next);nx.type="button";nx.id="nx";nx.disabled=!locked;nx.onclick=nextQuestion;row.appendChild(nx);card.appendChild(row);
 if(globalThis.LerenEmoji)globalThis.LerenEmoji.enhance(card);
 // keep the active gap visible inside the scrolling text
 requestAnimationFrame(()=>{const a=text.querySelector(".vh-s.now");if(a)text.scrollTop=Math.max(0,a.offsetTop-text.offsetTop-text.clientHeight/2+a.offsetHeight/2)});
}
function vhAnswer(ok,btn){
 if(locked)return;locked=true;
 const u=getUI(),g=item.g,s=stateFor(item.id);s.seen++;slipLog("werkwoorden",ok);
 if(ok){const x=xpForCorrect(s);right++;roundPoints+=x;addXP(x);srsUpdate(s,true,item.id)}
 else srsUpdate(s,false,item.id);
 saveStore();updateStats();
 const chosen=btn.textContent;vhAns[g.n]={w:chosen,ok};
 vhRender();
 document.querySelectorAll("#card .opt").forEach(b=>{if(b.dataset.ok==="1")b.classList.add("correct");else if(!ok&&b.textContent===chosen)b.classList.add("incorrect")});
 const fb=$("feedback");fb.appendChild(el("strong","",ok?u.correct:u.incorrect));
 const full=el("p","example",g.n+". "+vhFill(g));tgt(full);fb.appendChild(full);fb.appendChild(el("p","",vhTr(g)));
 const R=VH_RULES[uiLang]||VH_RULES.uk;const ul=el("ul","vh-rules");g.r.forEach(k=>ul.appendChild(el("li","",R[k])));fb.appendChild(ul);
 const nx=$("nx");if(nx)revealNext();
 autoSay(vhFill(g));
}


// ========== SEPARABLE VERBS: sentence with two gaps (verb on place 2, particle at the end) ==========
// id → sentence with two ___, finite verb v, particle p, wrong conjugation w, translations
const SEP={
 b_opstaan:{s:"Ik ___ om zeven uur ___.",v:"sta",p:"op",w:"staat",uk:"Я встаю о сьомій.",en:"I get up at seven."},
 b_opbellen:{s:"Ik ___ de dokter ___.",v:"bel",p:"op",w:"belt",uk:"Я телефоную лікареві.",en:"I call the doctor."},
 b_meenemen:{s:"Ik ___ een paraplu ___.",v:"neem",p:"mee",w:"neemt",uk:"Я беру з собою парасольку.",en:"I take an umbrella along."},
 b_afspreken:{s:"Ik ___ met een vriendin ___.",v:"spreek",p:"af",w:"spreekt",uk:"Я домовляюся про зустріч з подругою.",en:"I arrange to meet a friend."},
 b_uitgaan:{s:"Op zaterdag ___ we ___.",v:"gaan",p:"uit",w:"gaat",uk:"У суботу ми йдемо гуляти.",en:"On Saturday we go out."},
 b_aankomen:{s:"De trein ___ om negen uur ___.",v:"komt",p:"aan",w:"kom",uk:"Потяг прибуває о дев’ятій.",en:"The train arrives at nine."},
 b_terugkomen:{s:"Ik ___ morgen ___.",v:"kom",p:"terug",w:"komt",uk:"Я повернуся завтра.",en:"I'll come back tomorrow."},
 b_opruimen:{s:"De kinderen ___ hun kamer ___.",v:"ruimen",p:"op",w:"ruimt",uk:"Діти прибирають свою кімнату.",en:"The children tidy their room."},
 b_invullen:{s:"Ik ___ het formulier ___.",v:"vul",p:"in",w:"vult",uk:"Я заповнюю формуляр.",en:"I fill in the form."},
 b_ophalen:{s:"Ik ___ mijn zoon om drie uur ___.",v:"haal",p:"op",w:"haalt",uk:"Я забираю сина о третій.",en:"I pick up my son at three."},
 b_binnenkomen:{s:"Anna ___ de klas ___.",v:"komt",p:"binnen",w:"kom",uk:"Анна заходить до класу.",en:"Anna comes into the classroom."},
 b_aankleden:{s:"Ik ___ me snel ___.",v:"kleed",p:"aan",w:"kleedt",uk:"Я швидко одягаюся.",en:"I get dressed quickly."}
};
const SEP_UI={
 uk:{sub:"Розділи дієслово: перша частина на 2-му місці, частка в кінці",rule:"Дієслово, що розділяється: змінна частина стоїть на 2-му місці, а частка (op, mee, af, uit, aan, in, terug, binnen) іде в самий кінець речення.",none:"—"},
 en:{sub:"Split the verb: first part in 2nd place, particle at the end",rule:"Separable verb: the conjugated part goes in 2nd place and the particle (op, mee, af, uit, aan, in, terug, binnen) goes to the very end.",none:"—"},
 fr:{sub:"Sépare le verbe : la 1re partie en 2e position, la particule à la fin",rule:"Verbe séparable : la partie conjuguée est en 2e position et la particule (op, mee, af, uit, aan, in, terug, binnen) va tout à la fin.",none:"—"},
 ar:{sub:"افصل الفعل: الجزء الأول في المكان الثاني والأداة في النهاية",rule:"الفعل المنفصل: الجزء المصرَّف في المكان الثاني، والأداة (op, mee, af, uit…) في آخر الجملة.",none:"—"}
};
const sepU=()=>SEP_UI[uiLang]||SEP_UI.uk;
const isSep=()=>tab==="separable"&&targetLang==="nl"&&["quiz","audio","review"].includes(mode);
const sepFill=d=>{const [a,b,c]=d.s.split("___");return a+d.v+b+d.p+c};
function sepNext(){
 locked=false;item=deck.pop();q++;sessionIds.push(item.id);globalThis.LerenSmart?.shown(item.id);
 const d=SEP[item.id];if(!d){nextQuestion();return}
 const n=sepU().none;
 item.sep=d;
 item.opts=shuffle([
  {a:d.v,b:d.p,ok:true},
  {a:d.p+d.v,b:n,ok:false},          // not split: "opsta"
  {a:(()=>{const inf=item.nl.split("→")[0].trim();return inf===d.p+d.v?d.p+d.w:inf})(),b:n,ok:false}, // infinitive (or "opruimt" when it equals the unsplit form)
  {a:d.w,b:d.p,ok:false}             // wrong ending
 ]);
 sepRender();
 if(mode==="audio")autoSay(item.nl.split("→")[0].trim());
}
function sepRender(){
 const u=getUI(),d=item.sep;
 $("prog").textContent=u.lessonProgress+" "+q+" / "+roundTotal;$("rnd").textContent=u.round+" "+round+" · "+u.modes[mode];updateProgress();
 const card=$("card");card.replaceChildren();
 const top=el("div","q");top.appendChild(el("small","",sepU().sub));
 top.appendChild(questionPicture(item));
 const [a,b,c]=d.s.split("___");
 const h=el("h2","vh-sent sep-sent");tgt(h);
 h.append(a,el("span","vh-gap"+(locked?" filled":" active"),locked?d.v:"1"),b,el("span","vh-gap"+(locked?" filled":" active"),locked?d.p:"2"),c);
 top.appendChild(h);
 const inf=el("span","vh-inf2 sep-inf","("+item.nl.split("→")[0].trim()+")");tgt(inf);top.appendChild(inf);
 const hear=el("button","listen",u.repeat||u.listen);hear.type="button";hear.onclick=()=>say(locked?sepFill(d):item.nl.split("→")[0].trim(),hear);top.appendChild(hear);
 card.appendChild(top);
 const opts=el("div","opts sep-opts");
 item.opts.forEach(o=>{const bt=el("button","opt");bt.type="button";bt.dataset.ok=o.ok?"1":"";
  const t=el("span","sep-pair");tgt(t);t.append(el("b","",o.a),el("i",""," … "),el("b","",o.b));bt.appendChild(t);
  bt.disabled=locked;bt.onclick=()=>sepAnswer(o.ok,bt);opts.appendChild(bt)});
 card.appendChild(opts);
 const fb=el("div","feedback");fb.id="feedback";card.appendChild(fb);
 const row=el("div","row"),nx=el("button","btn primary",u.next);nx.type="button";nx.id="nx";nx.disabled=!locked;nx.onclick=nextQuestion;row.appendChild(nx);card.appendChild(row);
 if(globalThis.LerenEmoji)globalThis.LerenEmoji.enhance(card);
}
function sepAnswer(ok,btn){
 if(locked)return;locked=true;
 const u=getUI(),d=item.sep,s=stateFor(item.id);s.seen++;slipLog("scheidbaar",ok);
 if(ok){const x=xpForCorrect(s);right++;roundPoints+=x;addXP(x);srsUpdate(s,true,item.id)}
 else srsUpdate(s,false,item.id);
 saveStore();updateStats();
 const idx=[...btn.parentNode.children].indexOf(btn);
 sepRender();
 document.querySelectorAll("#card .opt").forEach((b,i)=>{if(b.dataset.ok==="1")b.classList.add("correct");else if(!ok&&i===idx)b.classList.add("incorrect")});
 const fb=$("feedback");fb.appendChild(el("strong","",ok?u.correct:u.incorrect));
 const full=el("p","example",sepFill(d));tgt(full);fb.appendChild(full);
 fb.appendChild(el("p","",d[uiLang]||d.en));
 fb.appendChild(el("p","xp-note",sepU().rule));
 revealNext();autoSay(sepFill(d));
}

// ========== TOETS A1 (mini exams in CVO / inburgering style) ==========
// Dutch pronunciation: integrated with Toets, its best scores and XP.
const DIPH_UI = {
 uk: ["Дифтонги: Звукова гірка", "Дифтонг — плавний перехід між голосними в одному складі. Послухай приклади, а потім обери, чи є у слові дифтонг.", "Так, дифтонг", "Ні, не дифтонг", "Почати тест · 10 слів", "Послухати", "Це дифтонг: звук змінюється в межах одного складу.", "Це один голосний звук, а не дифтонг. Вимова може залежати від регіону.", "Trema позначає окремий склад: сусідні голосні не утворюють дифтонга.", "ooi та eeuw також вивчаємо як ковзні сполучення; у eeuw звук w можна розглядати як окремий приголосний."],
 en: ["Diphthongs: Sound slide", "A diphthong glides between vowels within one syllable. Listen to the examples, then decide whether each word contains a diphthong.", "Yes, a diphthong", "No diphthong", "Start quiz · 10 words", "Listen", "This is a diphthong: the sound changes within one syllable.", "This represents one vowel, not a diphthong. Pronunciation may vary by region.", "The diaeresis marks a separate syllable: these adjacent vowels do not form a diphthong.", "We also practise ooi and eeuw as gliding combinations; the w in eeuw can be treated as a separate consonant."],
 fr: ["Diphtongues : la glissade sonore", "Une diphtongue glisse entre deux voyelles dans une seule syllabe. Écoutez les exemples, puis indiquez si le mot contient une diphtongue.", "Oui, une diphtongue", "Pas de diphtongue", "Commencer · 10 mots", "Écouter", "C’est une diphtongue : le son change dans une seule syllabe.", "Ces lettres représentent une seule voyelle, pas une diphtongue. La prononciation peut varier selon la région.", "Le tréma marque une syllabe séparée : ces voyelles ne forment pas de diphtongue.", "Nous étudions aussi ooi et eeuw comme combinaisons glissantes ; le w de eeuw peut être considéré comme une consonne séparée."],
 ar: ["الأصوات المزدوجة: الانزلاق الصوتي", "الصوت المزدوج انتقال بين صوتين متحركين في مقطع واحد. استمع إلى الأمثلة ثم حدد هل تحتوي الكلمة على صوت مزدوج.", "نعم، صوت مزدوج", "ليس صوتًا مزدوجًا", "ابدأ الاختبار · 10 كلمات", "استمع", "هذا صوت مزدوج: يتغير الصوت داخل مقطع واحد.", "تمثل هذه الحروف صوتًا متحركًا واحدًا وليس صوتًا مزدوجًا. قد يختلف النطق حسب المنطقة.", "تشير النقطتان إلى مقطع منفصل: لا يشكل هذان الحرفان صوتًا مزدوجًا.", "نتدرب أيضًا على ooi و eeuw كتراكيب انزلاقية؛ ويمكن اعتبار w في eeuw حرفًا ساكنًا منفصلًا."]
};
const DIPH_WORDS = [
 ["huis","ui",1,"будинок","house","maison","منزل"],
 ["trein","ei",1,"поїзд","train","train","قطار"],
 ["kijk","ij",1,"дивись","look","regarde","انظر"],
 ["koud","ou",1,"холодний","cold","froid","بارد"],
 ["blauw","au",1,"синій","blue","bleu","أزرق"],
 ["tuin","ui",1,"сад","garden","jardin","حديقة"],
 ["vrouw","ou",1,"жінка","woman","femme","امرأة"],
 ["blij","ij",1,"радісний","happy","joyeux","سعيد"],
 ["saus","au",1,"соус","sauce","sauce","صلصة"],
 ["mooi","ooi",1,"красивий","beautiful","beau","جميل"],
 ["leeuw","eeuw",1,"лев","lion","lion","أسد"],
 ["boek","oe",0,"книга","book","livre","كتاب"],
 ["fiets","ie",0,"велосипед","bicycle","vélo","دراجة"],
 ["neus","eu",0,"ніс","nose","nez","أنف"],
 ["stoel","oe",0,"стілець","chair","chaise","كرسي"],
 ["bier","ie",0,"пиво","beer","bière","بيرة"],
 ["leuk","eu",0,"класний","nice","sympa","لطيف"],
 ["brood","oo",0,"хліб","bread","pain","خبز"],
 ["groen","oe",0,"зелений","green","vert","أخضر"],
 ["Oekraïne","Oe-kra-ï-ne",2,"Україна","Ukraine","Ukraine","أوكرانيا"],
 ["ruïne","ru-ï-ne",2,"руїна","ruin","ruine","أطلال"],
 ["poëzie","po-ë-zie",2,"поезія","poetry","poésie","شعر"]
];
function diphU(){return DIPH_UI[uiLang]||DIPH_UI.en}
function diphQuestions(){
 return shuffle([...DIPH_WORDS]).slice(0,10).map(w=>({type:"diph",word:w[0],
  q:Object.fromEntries(Object.entries(DIPH_UI).map(([l,u])=>[l,w[0]+" · "+w[{uk:3,en:4,fr:5,ar:6}[l]]])),
  opts:[Object.fromEntries(Object.entries(DIPH_UI).map(([l,u])=>[l,u[2]])),Object.fromEntries(Object.entries(DIPH_UI).map(([l,u])=>[l,u[3]]))],
  ok:w[2]===1?0:1,
  explanation:Object.fromEntries(Object.entries(DIPH_UI).map(([l,u])=>[l,w[1]+" — "+u[w[2]===1?6:w[2]===2?8:7]+(["ooi","eeuw"].includes(w[1])?" "+u[9]:"")]))}));
}
function diphTheory(){
 const card=$("card"),u=diphU();card.replaceChildren();
 card.append(el("h2","",u[0]),el("p","toets-text",u[1]));
 const row=el("div","row");
 [["ui","huis"],["ij / ei","trein"],["ou / au","koud"],["ooi","mooi"],["eeuw","leeuw"]].forEach(([label,word])=>{
  const b=el("button","btn", "🔊 "+label+" · "+word);b.type="button";b.onclick=()=>sayIn(word,"nl");row.appendChild(b);
 });card.append(row,el("p","toets-text",u[9]),el("p","toets-text","oe · ie · eu · oo — "+u[7]),el("p","toets-text","Oekraïne · ruïne · poëzie — "+u[8]));
 const go=el("button","btn primary",u[4]);go.type="button";go.onclick=()=>{TOETS.find(t=>t.id==="diphthongs").questions=diphQuestions();nextToetsQuestion()};
 const back=el("button","btn",getUI().toetsBack);back.type="button";back.onclick=startToets;card.append(go,back);
}

const TOETS = [
 {id:"diphthongs",lvl:"a11",kind:"pronunciation",title:Object.fromEntries(Object.entries(DIPH_UI).map(([l,u])=>[l,u[0]])),questions:diphQuestions()},
  {
    id: "t1",
    title: {uk:"Тест 1 · Базове спілкування", en:"Test 1 · Basic communication", fr:"Test 1 · Communication de base", ar:"اختبار 1 · التواصل الأساسي"},
    questions: [
      {type:"mc", q:{uk:"Як привітатися вранці?", en:"How do you say good morning?", fr:"Comment dit-on bonjour le matin ?", ar:"كيف تقول صباح الخير؟"},
        opts:["Goedemorgen","Goedenavond","Tot ziens","Dank u wel"], ok:0},
      {type:"mc", q:{uk:"Що означає «Hoe gaat het?»", en:"What does «Hoe gaat het?» mean?", fr:"Que signifie «Hoe gaat het?» ?", ar:"ماذا يعني «Hoe gaat het?»"},
        opts:[
          {uk:"Як справи?",en:"How are you?",fr:"Comment ça va ?",ar:"كيف الحال؟"},
          {uk:"Як тебе звати?",en:"What is your name?",fr:"Comment t'appelles-tu ?",ar:"ما اسمك؟"},
          {uk:"Де ти живеш?",en:"Where do you live?",fr:"Où habites-tu ?",ar:"أين تسكن؟"},
          {uk:"Скільки тобі років?",en:"How old are you?",fr:"Quel âge as-tu ?",ar:"كم عمرك؟"}
        ], ok:0},
      {type:"gap", sentence:"Ik ___ Anna.", opts:["heet","heet ik","heten","heeten"], ok:0,
        q:{uk:"Заповни пропуск", en:"Fill the gap", fr:"Complète", ar:"أكمل الفراغ"}},
      {type:"mc", q:{uk:"Обери правильний артикль: ___ boek", en:"Choose the correct article: ___ boek", fr:"Choisis l'article : ___ boek", ar:"اختر أداة التعريف: ___ boek"},
        opts:["de","het","een","—"], ok:1},
      {type:"mc", q:{uk:"«Waar woon je?» означає:", en:"«Waar woon je?» means:", fr:"«Waar woon je?» signifie :", ar:"«Waar woon je?» تعني:"},
        opts:[
          {uk:"Де ти живеш?",en:"Where do you live?",fr:"Où habites-tu ?",ar:"أين تسكن؟"},
          {uk:"Чим ти займаєшся?",en:"What do you do?",fr:"Que fais-tu ?",ar:"ماذا تعمل؟"},
          {uk:"Скільки тобі років?",en:"How old are you?",fr:"Quel âge as-tu ?",ar:"كم عمرك؟"},
          {uk:"Як тебе звати?",en:"What is your name?",fr:"Comment t'appelles-tu ?",ar:"ما اسمك؟"}
        ], ok:0},
      {type:"gap", sentence:"___ is de bushalte?", opts:["Waar","Wat","Wie","Hoe"], ok:0,
        q:{uk:"Обери питальне слово", en:"Choose the question word", fr:"Choisis le mot interrogatif", ar:"اختر كلمة الاستفهام"}},
      {type:"mc", q:{uk:"Як сказати «Дякую» (ввічливо)?", en:"How to say «Thank you» (formal)?", fr:"Comment dire «Merci» (formel) ?", ar:"كيف تقول «شكراً» (رسمي)؟"},
        opts:["Dank u wel","Alsjeblieft","Sorry","Graag gedaan"], ok:0},
      {type:"mc", q:{uk:"Обери правильну відповідь на «Hoe laat is het?»", en:"Correct reply to «Hoe laat is het?»", fr:"Bonne réponse à «Hoe laat is het?»", ar:"الرد الصحيح على «Hoe laat is het?»"},
        opts:["Het is drie uur","Ik ben Anna","Ik woon in België","Tot ziens"], ok:0},
      {type:"gap", sentence:"Ik spreek een beetje ___.", opts:["Nederlands","nederland","Nederlander","nederlandse"], ok:0,
        q:{uk:"Заповни", en:"Fill in", fr:"Complète", ar:"أكمل"}},
      {type:"mc", q:{uk:"«Tot ziens» означає:", en:"«Tot ziens» means:", fr:"«Tot ziens» signifie :", ar:"«Tot ziens» تعني:"},
        opts:[
          {uk:"До побачення",en:"Goodbye",fr:"Au revoir",ar:"وداعاً"},
          {uk:"Привіт",en:"Hello",fr:"Bonjour",ar:"مرحبا"},
          {uk:"Будь ласка",en:"Please",fr:"S'il vous plaît",ar:"من فضلك"},
          {uk:"Вибачте",en:"Sorry",fr:"Désolé",ar:"آسف"}
        ], ok:0},
      {type:"mc", q:{uk:"Обери правильне: Ik ___ uit Oekraïne.", en:"Correct: Ik ___ uit Oekraïne.", fr:"Correct : Ik ___ uit Oekraïne.", ar:"صحيح: Ik ___ uit Oekraïne."},
        opts:["kom","komt","komen","kwam"], ok:0},
      {type:"read", text:"Hallo! Ik heet Sara. Ik woon in Antwerpen. Ik leer Nederlands bij CVO.",
        q:{uk:"Де живе Сара?", en:"Where does Sara live?", fr:"Où habite Sara ?", ar:"أين تسكن سارة؟"},
        opts:["In Antwerpen","In Brussel","In Gent","In Leuven"], ok:0}
    ]
  },
  {
    id: "t2",
    title: {uk:"Тест 2 · Час, числа, магазин", en:"Test 2 · Time, numbers, shop", fr:"Test 2 · Temps, nombres, magasin", ar:"اختبار 2 · الوقت والأرقام والمتجر"},
    questions: [
      {type:"mc", q:{uk:"Котра година: half twee?", en:"What time is half twee?", fr:"Quelle heure est half twee ?", ar:"كم الساعة half twee؟"},
        opts:["1:30","2:30","12:30","2:00"], ok:0},
      {type:"gap", sentence:"Het is ___ over drie.", opts:["kwart","half","uur","minuut"], ok:0,
        q:{uk:"Заповни (15 хвилин)", en:"Fill (15 minutes)", fr:"Complète (15 min)", ar:"أكمل (15 دقيقة)"}},
      {type:"mc", q:{uk:"Скільки це: vijftien?", en:"How much is vijftien?", fr:"Combien font vijftien ?", ar:"كم يساوي vijftien؟"},
        opts:["15","50","5","25"], ok:0},
      {type:"mc", q:{uk:"Обери правильне: ___ melk", en:"Correct article: ___ melk", fr:"Article correct : ___ melk", ar:"أداة التعريف: ___ melk"},
        opts:["de","het","een","—"], ok:0},
      {type:"gap", sentence:"Ik koop ___ brood.", opts:["een","de","het","—"], ok:0,
        q:{uk:"Заповни неозначений артикль («якийсь хліб»)", en:"Fill in the indefinite article (“some bread”)", fr:"Complète avec l'article indéfini (« un pain »)", ar:"أكمل بأداة التنكير («خبز ما»)"}},
      {type:"mc", q:{uk:"Де платять у магазині?", en:"Where do you pay in a shop?", fr:"Où paie-t-on dans un magasin ?", ar:"أين تدفع في المتجر؟"},
        opts:["Aan de kassa","In de keuken","Op het perron","Bij de dokter"], ok:0},
      {type:"mc", q:{uk:"«Hoeveel kost dit?» означає:", en:"«Hoeveel kost dit?» means:", fr:"«Hoeveel kost dit?» signifie :", ar:"«Hoeveel kost dit?» تعني:"},
        opts:[
          {uk:"Скільки це коштує?",en:"How much does this cost?",fr:"Combien ça coûte ?",ar:"كم ثمن هذا؟"},
          {uk:"Де це?",en:"Where is this?",fr:"Où est-ce ?",ar:"أين هذا؟"},
          {uk:"Що це?",en:"What is this?",fr:"Qu'est-ce que c'est ?",ar:"ما هذا؟"},
          {uk:"Тобі це подобається?",en:"Do you like this?",fr:"Est-ce que tu aimes ça ?",ar:"هل تحب هذا؟"}
        ], ok:0},
      {type:"gap", sentence:"De winkel is ___.", opts:["open","opent","openen","opende"], ok:0,
        q:{uk:"Заповни", en:"Fill in", fr:"Complète", ar:"أكمل"}},
      {type:"mc", q:{uk:"Обери правильне число: 20", en:"Correct word for 20", fr:"Mot correct pour 20", ar:"الكلمة الصحيحة لـ 20"},
        opts:["twintig","twaalf","dertig","tien"], ok:0},
      {type:"read", text:"Goedemorgen. Een kilo appels en een liter melk, alstublieft. Dat is vijf euro.",
        q:{uk:"Скільки коштує покупка?", en:"How much is the purchase?", fr:"Combien coûte l'achat ?", ar:"كم ثمن المشتريات؟"},
        opts:["Vijf euro","Tien euro","Twee euro","Vijftien euro"], ok:0},
      {type:"mc", q:{uk:"«Morgen» означає:", en:"«Morgen» means:", fr:"«Morgen» signifie :", ar:"«Morgen» تعني:"},
        opts:[
          {uk:"Завтра",en:"Tomorrow",fr:"Demain",ar:"غداً"},
          {uk:"Вчора",en:"Yesterday",fr:"Hier",ar:"أمس"},
          {uk:"Сьогодні",en:"Today",fr:"Aujourd'hui",ar:"اليوم"},
          {uk:"Тільки ранок",en:"Morning only",fr:"Seulement le matin",ar:"الصباح فقط"}
        ], ok:0},
      {type:"gap", sentence:"Ik ga ___ de supermarkt.", opts:["naar","in","op","bij"], ok:0,
        q:{uk:"Заповни прийменник", en:"Fill the preposition", fr:"Complète la préposition", ar:"أكمل حرف الجر"}}
    ]
  },
  {
    id: "t3",
    title: {uk:"Тест 3 · Робота, банк, місто", en:"Test 3 · Work, bank, city", fr:"Test 3 · Travail, banque, ville", ar:"اختبار 3 · العمل والبنك والمدينة"},
    questions: [
      {type:"mc", q:{uk:"Де працюють у офісі?", en:"Where do people work in an office?", fr:"Où travaille-t-on dans un bureau ?", ar:"أين يعمل الناس في المكتب؟"},
        opts:["In het kantoor","In de keuken","Op het perron","In de tuin"], ok:0},
      {type:"gap", sentence:"Ik wil geld ___.", opts:["opnemen","opneem","opgenomen","opneemt"], ok:0,
        q:{uk:"Заповни (зняти гроші)", en:"Fill (withdraw money)", fr:"Complète (retirer de l'argent)", ar:"أكمل (سحب المال)"}},
      {type:"mc", q:{uk:"«De vergadering» означає:", en:"«De vergadering» means:", fr:"«De vergadering» signifie :", ar:"«De vergadering» تعني:"},
        opts:[
          {uk:"Нарада / зустріч",en:"The meeting",fr:"La réunion",ar:"الاجتماع"},
          {uk:"Відпустка",en:"The holiday",fr:"Les vacances",ar:"الإجازة"},
          {uk:"Зарплата",en:"The salary",fr:"Le salaire",ar:"الراتب"},
          {uk:"Контракт",en:"The contract",fr:"Le contrat",ar:"العقد"}
        ], ok:0},
      {type:"mc", q:{uk:"Обери правильне: Ik ___ in een kantoor.", en:"Correct: Ik ___ in een kantoor.", fr:"Correct : Ik ___ in een kantoor.", ar:"صحيح: Ik ___ in een kantoor."},
        opts:["werk","werkt","werken","werkte"], ok:0},
      {type:"gap", sentence:"Waar is ___ bank?", opts:["de","het","een","—"], ok:0,
        q:{uk:"Артикль", en:"Article", fr:"Article", ar:"أداة التعريف"}},
      {type:"mc", q:{uk:"Що таке «de pinpas»?", en:"What is «de pinpas»?", fr:"Qu'est-ce que «de pinpas» ?", ar:"ما هو «de pinpas»؟"},
        opts:[
          {uk:"Банківська картка",en:"A debit card",fr:"Une carte bancaire",ar:"بطاقة بنكية"},
          {uk:"Квиток на автобус",en:"A bus ticket",fr:"Un ticket de bus",ar:"تذكرة حافلة"},
          {uk:"Паспорт",en:"A passport",fr:"Un passeport",ar:"جواز سفر"},
          {uk:"Рецепт",en:"A recipe",fr:"Une recette",ar:"وصفة"}
        ], ok:0},
      {type:"mc", q:{uk:"«Links» означає:", en:"«Links» means:", fr:"«Links» signifie :", ar:"«Links» تعني:"},
        opts:[
          {uk:"Ліворуч",en:"Left",fr:"À gauche",ar:"يسار"},
          {uk:"Праворуч",en:"Right",fr:"À droite",ar:"يمين"},
          {uk:"Прямо",en:"Straight",fr:"Tout droit",ar:"مباشرة"},
          {uk:"Назад",en:"Back",fr:"En arrière",ar:"رجوع"}
        ], ok:0},
      {type:"gap", sentence:"Neem de ___ naar Brussel.", opts:["trein","treinen","treintje","treint"], ok:0,
        q:{uk:"Заповни", en:"Fill in", fr:"Complète", ar:"أكمل"}},
      {type:"read", text:"Ik werk bij de bank. Elke dag ga ik met de tram. Om negen uur begint de vergadering.",
        q:{uk:"Як людина їде на роботу?", en:"How does the person go to work?", fr:"Comment la personne va-t-elle au travail ?", ar:"كيف يذهب الشخص إلى العمل؟"},
        opts:["Met de tram","Met de fiets","Te voet","Met de auto"], ok:0},
      {type:"mc", q:{uk:"Обери правильне питання: ___ kost het ticket?", en:"Correct question: ___ kost het ticket?", fr:"Question correcte : ___ kost het ticket ?", ar:"السؤال الصحيح: ___ kost het ticket؟"},
        opts:["Hoeveel","Waar","Wie","Wanneer"], ok:0},
      {type:"mc", q:{uk:"«Het salaris» означає:", en:"«Het salaris» means:", fr:"«Het salaris» signifie :", ar:"«Het salaris» تعني:"},
        opts:[
          {uk:"Зарплата",en:"The salary",fr:"Le salaire",ar:"الراتب"},
          {uk:"Нарада",en:"The meeting",fr:"La réunion",ar:"الاجتماع"},
          {uk:"Офіс",en:"The office",fr:"Le bureau",ar:"المكتب"},
          {uk:"Відпустка",en:"The holiday",fr:"Les vacances",ar:"الإجازة"}
        ], ok:0},
      {type:"gap", sentence:"Mag ik ___ parkeren?", opts:["hier","dit","deze","die"], ok:0,
        q:{uk:"Заповни", en:"Fill in", fr:"Complète", ar:"أكمل"}}
    ]
  },
  {
    id: "t4",
    title: {uk:"Тест 4 · Wie is dat? (особа)", en:"Test 4 · Wie is dat? (person)", fr:"Test 4 · Wie is dat? (personne)", ar:"اختبار 4 · من هذا؟ (شخص)"},
    questions: [
      {type:"read", text:"👤 Jacques Houwez\nLand: Frankrijk · Woonplaats: Brussel\nTaal: Frans en een beetje Nederlands\nGetrouwd: ja · Kinderen: nee\nLeeftijd: 32 · Verjaardag: 14 januari",
        q:{uk:"З якої країни Жак?", en:"Which country is Jacques from?", fr:"De quel pays est Jacques ?", ar:"من أي بلد جاك؟"},
        opts:["Frankrijk","België","Nederland","Duitsland"], ok:0},
      {type:"mc", q:{uk:"Де живе Jacques?", en:"Where does Jacques live?", fr:"Où habite Jacques ?", ar:"أين يسكن جاك؟"},
        opts:["In Brussel","In Parijs","In Antwerpen","In Amsterdam"], ok:0},
      {type:"gap", sentence:"Jacques is ___ jaar.", opts:["32","23","42","30"], ok:0,
        q:{uk:"Скільки йому років?", en:"How old is he?", fr:"Quel âge a-t-il ?", ar:"كم عمره؟"}},
      {type:"mc", q:{uk:"Чи одружений Jacques?", en:"Is Jacques married?", fr:"Jacques est-il marié ?", ar:"هل جاك متزوج؟"},
        opts:["Ja","Nee","Ik weet het niet","Misschien"], ok:0},
      {type:"mc", q:{uk:"Чи є у нього діти?", en:"Does he have children?", fr:"A-t-il des enfants ?", ar:"هل لديه أطفال؟"},
        opts:["Nee","Ja","Twee","Drie"], ok:0},
      {type:"gap", sentence:"Zijn verjaardag is ___ januari.", opts:["14","4","24","12"], ok:0,
        q:{uk:"Коли день народження?", en:"When is his birthday?", fr:"C'est quand son anniversaire ?", ar:"متى عيد ميلاده؟"}},
      {type:"mc", q:{uk:"Які мови він говорить?", en:"Which languages does he speak?", fr:"Quelles langues parle-t-il ?", ar:"ما اللغات التي يتحدثها؟"},
        opts:["Frans en een beetje Nederlands","Alleen Nederlands","Engels en Duits","Spaans"], ok:0},
      {type:"read", text:"👤 Maria Costa\nLand: Portugal · Woonplaats: Antwerpen\nTaal: Portugees en Nederlands\nGetrouwd: nee · Kinderen: nee\nLeeftijd: 28 · Verjaardag: 3 maart\nTelefoon: 0476 12 34 56",
        q:{uk:"Де живе Maria?", en:"Where does Maria live?", fr:"Où habite Maria ?", ar:"أين تسكن ماريا؟"},
        opts:["In Antwerpen","In Brussel","In Lissabon","In Gent"], ok:0},
      {type:"mc", q:{uk:"Звідки Maria?", en:"Where is Maria from?", fr:"D'où vient Maria ?", ar:"من أين ماريا؟"},
        opts:["Portugal","Spanje","Italië","Brazilië"], ok:0},
      {type:"gap", sentence:"Maria is ___ getrouwd.", opts:["niet","wel","al","nog"], ok:0,
        q:{uk:"Заповни (вона не заміжня)", en:"Fill in (she is not married)", fr:"Complète (elle n'est pas mariée)", ar:"أكمل (هي غير متزوجة)"}},
      {type:"mc", q:{uk:"Коли день народження Maria?", en:"When is Maria's birthday?", fr:"C'est quand l'anniversaire de Maria ?", ar:"متى عيد ميلاد ماريا؟"},
        opts:["3 maart","14 januari","12 mei","1 april"], ok:0},
      {type:"mc", q:{uk:"Як запитати «Як його/її звати?»", en:"How to ask «What is his/her name?»", fr:"Comment demander le nom ?", ar:"كيف تسأل عن الاسم؟"},
        opts:["Hoe heet hij/zij?","Waar woont hij?","Hoe oud is zij?","Is hij getrouwd?"], ok:0}
    ]
  }
];

const TOETS_UI={
 uk:{chapters:"📚 Тести за розділами",chaptersH:"Розділи йдуть по порядку, як у курсі. Пройшов розділ — склади його тест.",summary:"🏁 Підсумкові тести",summaryH:"Великі тести на кілька розділів одразу.",sum:"Підсумок",extra:"🎧 Вимова",level:"🔓 Перехід на наступний рівень",levelH:"Склади на 80% — і відкриється наступний рівень.",qn:n=>n+" "+(n%10===1&&n%100!==11?"питання":n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?"питання":"питань")},
 en:{chapters:"📚 Chapter tests",chaptersH:"Chapters follow the course order. Finished a chapter? Take its test.",summary:"🏁 Review tests",summaryH:"Bigger tests covering several chapters.",sum:"Review",extra:"🎧 Pronunciation",level:"🔓 Next level",levelH:"Score 80% to unlock the next level.",qn:n=>n+" questions"},
 fr:{chapters:"📚 Tests par chapitre",chaptersH:"Les chapitres suivent l'ordre du cours. Chapitre fini ? Passe son test.",summary:"🏁 Tests de révision",summaryH:"De plus grands tests sur plusieurs chapitres.",sum:"Révision",extra:"🎧 Prononciation",level:"🔓 Niveau suivant",levelH:"Obtiens 80 % pour débloquer le niveau suivant.",qn:n=>n+" questions"},
 ar:{chapters:"📚 اختبارات الفصول",chaptersH:"الفصول مرتبة كما في الدورة. أنهيت فصلًا؟ أجرِ اختباره.",summary:"🏁 اختبارات المراجعة",summaryH:"اختبارات أكبر تشمل عدة فصول.",sum:"مراجعة",extra:"🎧 النطق",level:"🔓 المستوى التالي",levelH:"احصل على 80% لفتح المستوى التالي.",qn:n=>n+" أسئلة"}
};
let toetsId = null, toetsQ = 0, toetsRight = 0, toetsLocked = false;

function startToets(){
  document.querySelectorAll("#catNav button, #subNav button").forEach(b=>b.setAttribute("aria-selected","false"));
  $("prog").textContent="";$("rnd").textContent=levelById(curLevel).name;
  $("barfill").style.width="0%";$("barfill").parentElement.setAttribute("aria-valuenow","0");
  LerenTestLibrary.render({card:$("card"),el,tests:TOETS,level:curLevel,lang:uiLang,best:lsGet("poly_toetsbest",{}),
    topicInfo:(id,lang)=>LerenCurriculum.topicInfo(id,lang),unlocked:levelUnlocked,
    exam:curLevel==="a11"&&window.EXAM11?()=>EXAM11.open():curLevel==="a12"&&window.EXAM12?()=>EXAM12.open():null,
    changeLevel:id=>{if(!levelUnlocked(id)){$("card").classList.remove("test-library");showLevelLocked(levelById(id));return}curLevel=id;const c=levelCats()[0];currentCat=c.id;tab=c.tabs.find(tabVisible)||"all";saveStore();buildNav();startToets()},
    open:t=>{toetsId=t.id;toetsQ=0;toetsRight=0;toetsLocked=false;if(t.id==="diphthongs")diphTheory();else nextToetsQuestion()}
  });
}

function nextToetsQuestion(){
  $("card").classList.remove("test-library");$("card").removeAttribute("dir");
  cardToTop();
  const test = TOETS.find(t => t.id === toetsId);
  if(!test){ startToets(); return; }
  if(toetsQ >= test.questions.length){ endToets(); return; }
  toetsLocked = false;
  const item = test.questions[toetsQ];
  const u = getUI();
  $("prog").textContent = (u.toetsQ||"Питання") + " " + (toetsQ+1) + " " + (u.toetsOf||"з") + " " + test.questions.length;
  $("rnd").textContent = (test.title[uiLang] || test.title.en);
  const pct = Math.round(toetsQ / test.questions.length * 100);
  $("barfill").style.width = pct + "%";
  $("barfill").parentElement.setAttribute("aria-valuenow", String(pct));

  const card = $("card");
  card.replaceChildren();
  const top = el("div","q");
  top.appendChild(questionPicture(item,{test:true,title:Object.values(test.title||{}).join(" ")}));

  if(item.type === "read" && item.text){
    const txt = el("p","toets-text", item.text); tgt(txt);
    top.appendChild(txt);
  }

  const qText = item.q[uiLang] || item.q.en || item.q.uk || "";
  top.appendChild(el("small","", qText));

  if(item.type === "gap" && item.sentence){
    const sent = el("h2","", item.sentence.replace("___","______"));
    sent.style.marginTop = "8px";
    top.appendChild(tgt(sent));
  }

  if(item.type === "diph"){
    const audio=el("button","btn","🔊 "+diphU()[5]);audio.type="button";
    audio.onclick=()=>sayIn(item.word,"nl");top.appendChild(audio);
  }
  card.appendChild(top);

  const opts = el("div","opts");
  card.appendChild(opts);
  const fb = el("div","feedback");
  fb.id = "feedback";
  fb.setAttribute("role","status");
  card.appendChild(fb);
  const row = el("div","row");
  const nx = el("button","btn primary", u.toetsNext || u.next || "Далі");
  nx.type = "button";
  nx.disabled = true;
  nx.id = "nx";
  nx.onclick = () => { toetsQ++; nextToetsQuestion(); };
  row.appendChild(nx);
  card.appendChild(row);

  const optLabel = (opt) => {
    if (opt && typeof opt === "object") return opt[uiLang] || opt.en || opt.uk || Object.values(opt)[0] || "";
    return String(opt ?? "");
  };
  shuffle((item.opts || []).map((opt, i) => ({opt, i}))).forEach(({opt, i}) => {
    const b = el("button","opt");
    b.type = "button";
    b.dataset.ok = (i === item.ok) ? "1" : "";
    const label = optLabel(opt);
    const t = el("span","", label);
    if(item.type === "gap") tgt(t); // Dutch gap words only
    b.appendChild(t);
    b.onclick = () => answerToets(i === item.ok, b, item);
    opts.appendChild(b);
  });
  if(globalThis.LerenEmoji)globalThis.LerenEmoji.enhance(card);
}

// Dutch text to read aloud after a Toets answer: the full sentence with the gap filled,
// the Dutch phrase quoted in the question, or the Dutch answer itself.
function toetsSpoken(item){
  if(!item || !item.opts) return "";
  const ans = item.opts[item.ok];
  if(item.type === "gap" && item.sentence && typeof ans === "string") return item.sentence.replace("___", ans);
  const qen = (item.q && (item.q.en || item.q.uk)) || "";
  if(ans && typeof ans === "object"){ const m = qen.match(/«([^»]+)»/); return m ? m[1] : ""; }
  const a = String(ans ?? "").trim(); if(!a || a === "—" || /^[\d:.,\s]+$/.test(a)) return "";
  if(qen.includes("___")){ const part = qen.slice(qen.lastIndexOf(":") + 1).trim(); return part.replace("___", a); }
  return a;
}
function answerToets(ok, btn, item){
  if(toetsLocked) return;
  toetsLocked = true;
  const u = getUI();
  if(ok) toetsRight++;
  document.querySelectorAll(".opt").forEach(b => {
    b.disabled = true;
    if(b.dataset.ok === "1") b.classList.add("correct");
  });
  if(!ok) btn.classList.add("incorrect");
  const fb = $("feedback");
  fb.replaceChildren();
  fb.appendChild(el("strong","", ok ? (u.correct||"Правильно!") : (u.incorrect||"Неправильно.")));
  if(!ok && item.opts){
    const ans = item.opts[item.ok];
    const label = (ans && typeof ans === "object") ? (ans[uiLang]||ans.en||ans.uk||"") : String(ans??"");
    fb.appendChild(el("p","example", label));
  }
  if(item.explanation) fb.appendChild(el("p","example",item.explanation[uiLang]||item.explanation.en));
  fb.setAttribute("role","status");
  const nx = $("nx");
  if(nx) nx.disabled = false;
  revealNext();
  const sp = toetsSpoken(item); if(sp && item.type!=="diph") autoSay(sp);
}

function endToets(){
  const test = TOETS.find(t => t.id === toetsId);
  const total = test ? test.questions.length : 0;
  const pct = total ? Math.round(toetsRight / total * 100) : 0;
  const u = getUI();
  $("barfill").style.width = "100%";
  $("barfill").parentElement.setAttribute("aria-valuenow", "100");
  const card = $("card");
  card.replaceChildren();
  const end = el("div","end");
  const pg = pgU(), passMark = (test && test.pass) || 70, passed = pct >= passMark;
  const bestMap = lsGet("poly_toetsbest",{}), prev = test ? (bestMap[test.id]||0) : 0;
  const gain = Math.max(0, toetsRight - prev) * 10;
  if(test && toetsRight > prev){ bestMap[test.id] = toetsRight; lsSet("poly_toetsbest", bestMap); }
  let unlockedNow = null;
  if(test && test.kind === "leveltest" && passed){
    const un = lsGet("poly_unlocked",[]); if(!un.includes(test.unlocks)){ un.push(test.unlocks); lsSet("poly_unlocked", un); }
    unlockedNow = levelById(test.unlocks);
  }
  addXP(gain,test?"t:"+test.id:undefined); saveStore(); updateStats();
  if(unlockedNow) toast(pg.passedLT(unlockedNow.name), true);
  end.appendChild(el("h2","", toetsRight + " / " + total));
  end.appendChild(el("p","", pct + "% · " + (passed ? (u.toetsPassed||"Склав!") : (u.toetsFailed||"Ще практика"))));
  end.appendChild(el("p","xp-note", unlockedNow ? pg.passedLT(unlockedNow.name) : (test && test.kind==="leveltest" && !passed) ? pg.ltNeed(passMark) : gain > 0 ? pg.newBest(gain) : pg.bestOnly(prev + "/" + total)));
  const grid = el("div","summary-grid");
  [[u.right||"Правильні", toetsRight],[u.points||"Балів", "+"+gain],[u.toetsScore||"Результат", pct+"%"]].forEach(([l,v])=>{
    const d = el("div"); d.append(el("strong","",v), el("span","",l)); grid.appendChild(d);
  });
  end.appendChild(grid);
  if(test){const tt=test.title[uiLang]||test.title.en||test.id;const sh=el("button","btn share-btn");sh.type="button";sh.append(ico("share"),el("span","",growU().share));sh.onclick=()=>shareResult(tt,pct,passed);end.appendChild(sh)}
  if(passed)maybeAskRating();
  const row = el("div","row");
  const again = el("button","btn", u.toetsAgain || "Ще раз");
  again.type = "button";
  again.onclick = () => { toetsQ=0; toetsRight=0; if(test && test.id==="diphthongs") test.questions=diphQuestions(); nextToetsQuestion(); };
  row.appendChild(again);
  const back = el("button","btn primary", unlockedNow ? "→ " + unlockedNow.name : (u.toetsBack || "До тестів"));
  back.type = "button";
  back.onclick = unlockedNow ? () => { curLevel = unlockedNow.id; const c = levelCats()[0]; currentCat = c.id; tab = c.tabs.find(tabVisible)||"all"; mode = "quiz"; saveStore(); updateModeButtons(); buildNav(); newRound(); } : startToets;
  row.appendChild(back);
  end.appendChild(row);
  card.appendChild(end);
}


const BUILD_BANK={
 comm:[
  [1, "lees|jij|graag", "VSR", "Ти любиш читати?", "Do you like reading?", "Aimes-tu lire ?", "هل تحب القراءة؟"],
  [1, "zwem|jij|graag", "VSR", "Ти любиш плавати?", "Do you like swimming?", "Aimes-tu nager ?", "هل تحب السباحة؟"],
  [1, "fiets|jij|graag", "VSR", "Ти любиш їздити на велосипеді?", "Do you like cycling?", "Aimes-tu faire du vélo ?", "هل تحب ركوب الدراجة؟"],
  [2, "kook|jij|elke|dag", "VSRR", "Ти готуєш щодня?", "Do you cook every day?", "Cuisines-tu tous les jours ?", "هل تطبخ كل يوم؟"],
  [2, "wat|doe|jij|graag", "QVSR", "Що ти любиш робити?", "What do you like to do?", "Qu'est-ce que tu aimes faire ?", "ماذا تحب أن تفعل؟"],
  [2, "doe|jij|graag|boodschappen", "VSRR", "Ти любиш ходити по продукти?", "Do you like doing the shopping?", "Aimes-tu faire les courses ?", "هل تحب شراء البقالة؟"],
  [2, "wat|doe|jij|elke|dag", "QVSRR", "Що ти робиш щодня?", "What do you do every day?", "Que fais-tu chaque jour ?", "ماذا تفعل كل يوم؟"],
  [2, "ga|jij|graag|op|restaurant", "VSRRR", "Ти любиш ходити в ресторан?", "Do you like going to a restaurant?", "Aimes-tu aller au restaurant ?", "هل تحب الذهاب إلى مطعم؟"],
  [2, "werk|jij|graag|in|de|tuin", "VSRRRR", "Ти любиш працювати в саду?", "Do you like working in the garden?", "Aimes-tu jardiner ?", "هل تحب العمل في الحديقة؟"],
  [2, "luister|jij|elke|dag|naar|muziek", "VSRRRR", "Ти слухаєш музику щодня?", "Do you listen to music every day?", "Écoutes-tu de la musique tous les jours ?", "هل تستمع إلى الموسيقى كل يوم؟"],
  [2, "wat|doe|jij|in|het|weekend", "QVSRRR", "Що ти робиш у вихідні?", "What do you do at the weekend?", "Que fais-tu le week-end ?", "ماذا تفعل في عطلة نهاية الأسبوع؟"],
  [1,"hoe|heet|je","QVS","Як тебе звати?","What is your name?","Comment tu t'appelles ?","ما اسمك؟"],
  [1,"waar|woon|je","QVS","Де ти живеш?","Where do you live?","Où habites-tu ?","أين تسكن؟"],
  [1,"hoe|gaat|het","QVS","Як справи?","How are you?","Comment ça va ?","كيف الحال؟"],
  [1,"waar|ben|je","QVS","Де ти?","Where are you?","Où es-tu ?","أين أنت؟"],
  [2,"wat|doe|je|vandaag","QVSR","Що ти сьогодні робиш?","What are you doing today?","Que fais-tu aujourd'hui ?","ماذا تفعل اليوم؟"],
  [1,"waar|kom|je|vandaan","QVSR","Звідки ти?","Where do you come from?","D\'où viens-tu ?","من أين أنت؟"],
  [2,"wanneer|begint|de film","QVS","Коли починається фільм?","When does the film start?","Quand commence le film ?","متى يبدأ الفيلم؟"],
  [2,"wil|je|koffie|drinken","VSRR","Хочеш випити кави?","Would you like to drink coffee?","Veux-tu boire un café ?","هل تريد شرب القهوة؟"],
  [2,"waarom|leer|je|Nederlands","QVSR","Чому ти вчиш нідерландську?","Why are you learning Dutch?","Pourquoi apprends-tu le néerlandais ?","لماذا تتعلم الهولندية؟"],
  [2,"hoe laat|spreken|we|morgen af","QVSR","О котрій ми домовляємося завтра?","What time shall we meet tomorrow?","À quelle heure se retrouve-t-on demain ?","في أي ساعة نلتقي غداً؟"],
  [2,"met wie|ga|je|naar het feest","QVSR","З ким ти йдеш на вечірку?","Who are you going to the party with?","Avec qui vas-tu à la fête ?","مع من ستذهب إلى الحفلة؟"],
  [2,"kun|je|dat|herhalen","VSRR","Можеш повторити це?","Can you repeat that?","Peux-tu répéter cela ?","هل يمكنك إعادة ذلك؟"],
  [1,"hoe|heet|jij","QVS","Як тебе звати?","What is your name?","Comment t\'appelles-tu ?","ما اسمك؟"],
  [1,"spreek|je|Nederlands","VSR","Ти говориш нідерландською?","Do you speak Dutch?","Parles-tu néerlandais ?","هل تتحدث الهولندية؟"],
  [1,"wat|is|jouw telefoonnummer","QVS","Який у тебе номер телефону?","What is your phone number?","Quel est ton numéro ?","ما رقم هاتفك؟"],
  [1,"ben|je|getrouwd","VSR","Ти одружений/заміжня?","Are you married?","Es-tu marié(e) ?","هل أنت متزوج؟"],
  [1,"heb|je|kinderen","VSR","У тебе є діти?","Do you have children?","As-tu des enfants ?","هل لديك أطفال؟"],
  [1,"waar|werk|je","QVS","Де ти працюєш?","Where do you work?","Où travailles-tu ?","أين تعمل؟"],
  [1,"hoe|gaat|het|met jou","QVSR","Як у тебе справи?","How are you doing?","Comment ça va pour toi ?","كيف حالك؟"],
  [2,"hoe lang|woon|je|al hier","QVSR","Як довго ти тут живеш?","How long have you lived here?","Depuis combien de temps habites-tu ici ?","منذ متى تسكن هنا؟"],
  [2,"welke talen|spreek|je","QVS","Якими мовами ти говориш?","Which languages do you speak?","Quelles langues parles-tu ?","أي لغات تتحدث؟"],
  [2,"mag|ik|je iets vragen","VSR","Можу я тебе дещо запитати?","May I ask you something?","Puis-je te demander quelque chose ?","هل يمكنني سؤالك شيئاً؟"],
  [2,"wanneer|heb|je|tijd","QVSR","Коли у тебе є час?","When do you have time?","Quand as-tu le temps ?","متى لديك وقت؟"],
  [2,"wat|doe|je|in het weekend","QVSR","Що ти робиш на вихідних?","What do you do on the weekend?","Que fais-tu le week-end ?","ماذا تفعل في عطلة نهاية الأسبوع؟"],
  [2,"wat|betekent|dit woord","QVS","Що означає це слово?","What does this word mean?","Que signifie ce mot ?","ماذا تعني هذه الكلمة؟"]
 ],
 grammar:[
  [1,"waar|woon|je","QVS","Де ти живеш?","Where do you live?","Où habites-tu ?","أين تسكن؟"],
  [1,"heb|je|een vraag","VSR","У тебе є запитання?","Do you have a question?","As-tu une question ?","هل لديك سؤال؟"],
  [1,"spreek|je|Nederlands","VSR","Ти розмовляєш нідерландською?","Do you speak Dutch?","Parles-tu néerlandais ?","هل تتحدث الهولندية؟"],
  [1,"is|dit|jouw boek","VSR","Це твоя книжка?","Is this your book?","Est-ce ton livre ?","هل هذا كتابك؟"],
  [2,"waarom|ben|je|te laat","QVSR","Чому ти запізнився?","Why are you late?","Pourquoi es-tu en retard ?","لماذا تأخرت؟"],
  [2,"wat|doet|hij|op maandag","QVSR","Що він робить у понеділок?","What does he do on Monday?","Que fait-il le lundi ?","ماذا يفعل يوم الاثنين؟"],
  [2,"hoeveel|kinderen|heb|je","QRVS","Скільки в тебе дітей?","How many children do you have?","Combien d'enfants as-tu ?","كم طفلاً لديك؟"],
  [2,"waar|staat|de auto","QVS","Де стоїть автомобіль?","Where is the car parked?","Où est garée la voiture ?","أين السيارة؟"],
  [2,"waarom|heeft|zij|vandaag geen tijd","QVSR","Чому в неї сьогодні немає часу?","Why doesn't she have time today?","Pourquoi n'a-t-elle pas le temps aujourd'hui ?","لماذا ليس لديها وقت اليوم؟"],
  [2,"hoe laat|moet|ik|bij de dokter zijn","QVSR","О котрій мені треба бути в лікаря?","What time do I need to be at the doctor?","À quelle heure dois-je être chez le médecin ?","في أي ساعة يجب أن أكون عند الطبيب؟"],
  [2,"waarom|wil|je|in België wonen","QVSR","Чому ти хочеш жити в Бельгії?","Why do you want to live in Belgium?","Pourquoi veux-tu vivre en Belgique ?","لماذا تريد العيش في بلجيكا؟"],
  [2,"met welke bus|kun|ik|naar het station","QVSR","Яким автобусом я можу дістатися до вокзалу?","Which bus can I take to the station?","Quel bus puis-je prendre pour aller à la gare ?","أي حافلة يمكنني أن أستقل إلى المحطة؟"]
 ],
 nums:[
  [1,"hoe laat|is|het","QVS","Котра година?","What time is it?","Quelle heure est-il ?","كم الساعة؟"],
  [1,"hoe laat|begint|de les","QVS","О котрій починається урок?","What time does the lesson start?","À quelle heure commence le cours ?","في أي ساعة يبدأ الدرس؟"],
  [1,"is|het|half twee","VSR","Зараз пів на другу?","Is it half past one?","Est-il une heure et demie ?","هل الساعة الواحدة والنصف؟"],
  [2,"hoe laat|vertrekt|de bus","QVS","О котрій відправляється автобус?","What time does the bus leave?","À quelle heure part le bus ?","في أي ساعة تنطلق الحافلة؟"],
  [2,"wanneer|is|de pauze","QVS","Коли перерва?","When is the break?","Quand est la pause ?","متى الاستراحة؟"],
  [2,"hoe laat|moet|ik|opstaan","QVSR","О котрій мені треба вставати?","What time do I need to get up?","À quelle heure dois-je me lever ?","في أي ساعة يجب أن أستيقظ؟"],
  [1,"welke dag|is|het|vandaag","QVSR","Який сьогодні день?","What day is it today?","Quel jour sommes-nous aujourd'hui ?","ما اليوم؟"],
  [1,"hoeveel|is|twee plus drie","QVS","Скільки буде два плюс три?","What is two plus three?","Combien font deux plus trois ?","كم يساوي اثنان زائد ثلاثة؟"],
  [1,"wanneer|is|je verjaardag","QVS","Коли твій день народження?","When is your birthday?","Quand est ton anniversaire ?","متى عيد ميلادك؟"],
  [2,"hoe laat|sluit|de winkel","QVS","О котрій зачиняється магазин?","What time does the shop close?","À quelle heure ferme le magasin ?","في أي ساعة يُغلق المتجر؟"],
  [2,"hoeveel|kost|dit kaartje","QVS","Скільки коштує цей квиток?","How much is this ticket?","Combien coûte ce billet ?","كم ثمن هذه التذكرة؟"],
  [2,"welke maand|komt|na april","QVR","Який місяць іде після квітня?","Which month comes after April?","Quel mois vient après avril ?","أي شهر يأتي بعد أبريل؟"],
  [2,"hoeveel graden|is|het|buiten","QVSR","Скільки градусів надворі?","How many degrees is it outside?","Combien de degrés fait-il dehors ?","كم درجة الحرارة في الخارج؟"],
  [2,"hoe laat|vertrekt|de trein naar Brussel","QVS","О котрій відправляється потяг до Брюсселя?","What time does the train to Brussels leave?","À quelle heure part le train pour Bruxelles ?","في أي ساعة ينطلق القطار إلى بروكسل؟"],
  [2,"op welke datum|begint|de vakantie","QVS","Якого числа починаються канікули?","On what date does the holiday start?","À quelle date commencent les vacances ?","في أي تاريخ تبدأ العطلة؟"],
  [2,"hoeveel minuten|duurt|de pauze","QVS","Скільки хвилин триває перерва?","How many minutes does the break last?","Combien de minutes dure la pause ?","كم دقيقة تستمر الاستراحة؟"],
  [2,"hoe laat|moeten|we|vertrekken","QVSR","О котрій нам потрібно вирушати?","What time do we need to leave?","À quelle heure devons-nous partir ?","في أي ساعة يجب أن نغادر؟"]
 ],
 people:[
  [1,"hoe|heet|je moeder","QVS","Як звати твою маму?","What is your mother's name?","Comment s'appelle ta mère ?","ما اسم أمك؟"],
  [1,"heb|je|koorts","VSR","У тебе температура?","Do you have a fever?","As-tu de la fièvre ?","هل لديك حمى؟"],
  [1,"waar|doet|het pijn","QVS","Де болить?","Where does it hurt?","Où as-tu mal ?","أين يؤلمك؟"],
  [2,"wanneer|is|de afspraak|bij de dokter","QVSR","Коли прийом у лікаря?","When is the doctor's appointment?","Quand est le rendez-vous chez le médecin ?","متى موعد الطبيب؟"],
  [2,"heb|je|een recept|nodig","VSRR","Тобі потрібен рецепт?","Do you need a prescription?","As-tu besoin d'une ordonnance ?","هل تحتاج إلى وصفة طبية؟"],
  [2,"hoe lang|heb|je|al last van de hoest","QVSR","Як довго в тебе вже кашель?","How long have you had the cough?","Depuis combien de temps as-tu la toux ?","منذ متى تعاني من السعال؟"],
  [1,"hoe oud|is|je broer","QVS","Скільки років твоєму братові?","How old is your brother?","Quel âge a ton frère ?","كم عمر أخيك؟"],
  [1,"waar|werkt|de dokter","QVS","Де працює лікар?","Where does the doctor work?","Où travaille le médecin ?","أين يعمل الطبيب؟"],
  [1,"heb|je|pijn","VSR","У тебе щось болить?","Are you in pain?","As-tu mal ?","هل تشعر بالألم؟"],
  [2,"hoeveel|kinderen|heeft|je zus","QRVS","Скільки дітей у твоєї сестри?","How many children does your sister have?","Combien d'enfants ta sœur a-t-elle ?","كم طفلاً لدى أختك؟"],
  [2,"wanneer|is|de afspraak","QVS","Коли прийом?","When is the appointment?","Quand est le rendez-vous ?","متى الموعد؟"],
  [2,"waar|kan|ik|medicijnen kopen","QVSR","Де я можу купити ліки?","Where can I buy medicine?","Où puis-je acheter des médicaments ?","أين يمكنني شراء الدواء؟"],
  [2,"hoe|voel|je|je vandaag","QVSR","Як ти сьогодні почуваєшся?","How are you feeling today?","Comment te sens-tu aujourd'hui ?","كيف تشعر اليوم؟"],
  [2,"welke medicijnen|moet|ik|innemen","QVSR","Які ліки мені потрібно приймати?","Which medicines should I take?","Quels médicaments dois-je prendre ?","ما الأدوية التي يجب أن أتناولها؟"],
  [2,"hoe laat|kan|ik|de dokter spreken","QVSR","О котрій я можу поговорити з лікарем?","What time can I speak to the doctor?","À quelle heure puis-je parler au médecin ?","في أي ساعة يمكنني التحدث إلى الطبيب؟"],
  [2,"waarom|moet|hij|naar het ziekenhuis","QVSR","Чому йому потрібно до лікарні?","Why does he need to go to hospital?","Pourquoi doit-il aller à l'hôpital ?","لماذا يجب أن يذهب إلى المستشفى؟"],
  [2,"hoe lang|heeft|zij|al koorts","QVSR","Як довго в неї вже температура?","How long has she had a fever?","Depuis combien de temps a-t-elle de la fièvre ?","منذ متى تعاني من الحمى؟"]
 ],
 home:[
  [1,"waar|is|de keuken","QVS","Де кухня?","Where is the kitchen?","Où est la cuisine ?","أين المطبخ؟"],
  [1,"is|het raam|open","VSR","Вікно відчинене?","Is the window open?","La fenêtre est-elle ouverte ?","هل النافذة مفتوحة؟"],
  [1,"waar|ligt|de sleutel","QVS","Де лежить ключ?","Where is the key?","Où est la clé ?","أين المفتاح؟"],
  [1,"welke kleur|heeft|de stoel","QVS","Якого кольору стілець?","What colour is the chair?","De quelle couleur est la chaise ?","ما لون الكرسي؟"],
  [2,"hoeveel kamers|heeft|jouw huis","QVS","Скільки кімнат у твоєму будинку?","How many rooms does your house have?","Combien de pièces a ta maison ?","كم غرفة في منزلك؟"],
  [2,"waarom|staat|de koelkast|open","QVSR","Чому холодильник відчинений?","Why is the fridge open?","Pourquoi le réfrigérateur est-il ouvert ?","لماذا الثلاجة مفتوحة؟"],
  [2,"waar|kan|ik|mijn jas ophangen","QVSR","Де я можу повісити куртку?","Where can I hang my coat?","Où puis-je accrocher mon manteau ?","أين يمكنني تعليق معطفي؟"],
  [2,"hoeveel|kosten|deze schoenen","QVS","Скільки коштують ці черевики?","How much do these shoes cost?","Combien coûtent ces chaussures ?","كم ثمن هذه الأحذية؟"],
  [2,"waarom|moet|ik|de deur sluiten","QVSR","Чому я маю зачинити двері?","Why do I have to close the door?","Pourquoi dois-je fermer la porte ?","لماذا يجب أن أغلق الباب؟"],
  [2,"welke maat|heb|je|van dit shirt nodig","QVSR","Який розмір цієї футболки тобі потрібен?","What size of this shirt do you need?","Quelle taille de ce t-shirt te faut-il ?","ما المقاس الذي تحتاجه من هذا القميص؟"],
  [2,"waar|kan|ik|de boodschappen bewaren","QVSR","Де я можу зберігати продукти?","Where can I store the groceries?","Où puis-je ranger les courses ?","أين يمكنني حفظ المشتريات؟"],
  [2,"hoeveel|water|moet|ik|aan de plant geven","QRVSR","Скільки води потрібно дати рослині?","How much water should I give the plant?","Combien d'eau dois-je donner à la plante ?","كمية الماء التي يجب أن أعطيها للنبتة؟"]
 ],
 city:[
  [1,"waar|is|de bushalte","QVS","Де автобусна зупинка?","Where is the bus stop?","Où est l'arrêt de bus ?","أين موقف الحافلة؟"],
  [1,"neem|je|de bus|of de tram","VSRR","Ти їдеш автобусом чи трамваєм?","Do you take the bus or the tram?","Prends-tu le bus ou le tram ?","هل تأخذ الحافلة أم الترام؟"],
  [1,"waar|is|het station","QVS","Де вокзал?","Where is the station?","Où est la gare ?","أين المحطة؟"],
  [1,"waar|is|de bank","QVS","Де банк?","Where is the bank?","Où est la banque ?","أين البنك؟"],
  [2,"hoe|kom|ik|bij het perron","QVSR","Як мені дістатися до платформи?","How do I get to the platform?","Comment aller au quai ?","كيف أصل إلى الرصيف؟"],
  [2,"is|er|een vertraging","VSR","Є затримка?","Is there a delay?","Y a-t-il un retard ?","هل هناك تأخير؟"],
  [2,"werk|je|in een kantoor","VSR","Ти працюєш в офісі?","Do you work in an office?","Travailles-tu dans un bureau ?","هل تعمل في مكتب؟"],
  [2,"mag|ik|geld opnemen","VSR","Можна зняти гроші?","Can I withdraw money?","Puis-je retirer de l'argent ?","هل يمكنني سحب المال؟"],
  [2,"met welke tram|kan|ik|naar het centrum","QVSR","Яким трамваєм я можу до центру?","Which tram can I take to the centre?","Quel tram puis-je prendre pour le centre ?","أي ترام يمكنني أن آخذ إلى المركز؟"],
  [2,"wanneer|is|de vergadering|morgen","QVSR","Коли нарада завтра?","When is the meeting tomorrow?","Quand est la réunion demain ?","متى الاجتماع غداً؟"],
  [2,"hoe|kan|ik|een rekening openen","QVSR","Як я можу відкрити рахунок?","How can I open an account?","Comment puis-je ouvrir un compte ?","كيف يمكنني فتح حساب؟"],
  [1,"hoe|kom|ik|bij het station","QVSR","Як мені дістатися до вокзалу?","How do I get to the station?","Comment aller à la gare ?","كيف أصل إلى المحطة؟"],
  [1,"waar|is|het gemeentehuis","QVS","Де муніципалітет?","Where is the town hall?","Où est la mairie ?","أين مبنى البلدية؟"],
  [1,"hoe laat|begint|de Nederlandse les","QVS","О котрій починається урок нідерландської?","What time does the Dutch lesson start?","À quelle heure commence le cours de néerlandais ?","في أي ساعة يبدأ درس الهولندية؟"],
  [2,"welke bus|gaat|naar Brussel","QVR","Який автобус їде до Брюсселя?","Which bus goes to Brussels?","Quel bus va à Bruxelles ?","أي حافلة تذهب إلى بروكسل؟"],
  [2,"waar|kan|ik|een formulier ophalen","QVSR","Де я можу отримати бланк?","Where can I pick up a form?","Où puis-je retirer un formulaire ?","أين يمكنني الحصول على استمارة؟"],
  [2,"hoeveel|kost|een ticket|naar Antwerpen","QVSR","Скільки коштує квиток до Антверпена?","How much is a ticket to Antwerp?","Combien coûte un billet pour Anvers ?","كم ثمن تذكرة إلى أنتويرب؟"],
  [2,"waar|moet|ik|mij inschrijven","QVSR","Де мені потрібно зареєструватися?","Where do I need to register?","Où dois-je m'inscrire ?","أين يجب أن أسجل؟"],
  [2,"welke documenten|heb|ik|nodig voor de gemeente","Q VSR","Які документи потрібні для муніципалітету?","Which documents do I need for the municipality?","Quels documents me faut-il pour la commune ?","ما المستندات التي أحتاجها للبلدية؟"],
  [2,"hoe laat|vertrekt|de laatste bus","QVS","О котрій відправляється останній автобус?","What time does the last bus leave?","À quelle heure part le dernier bus ?","في أي ساعة تنطلق الحافلة الأخيرة؟"],
  [2,"waarom|is|de trein|vandaag vertraagd","QVSR","Чому потяг сьогодні затримується?","Why is the train delayed today?","Pourquoi le train est-il en retard aujourd'hui ?","لماذا القطار متأخر اليوم؟"],
  [2,"hoe|maak|ik|een afspraak bij de gemeente","QVSR","Як записатися на прийом до муніципалітету?","How do I make an appointment at the municipality?","Comment prendre rendez-vous à la commune ?","كيف أحجز موعداً في البلدية؟"],
   [1,"waar|is|de winkel","QVS","Де магазин?","Where is the shop?","Où est le magasin ?","أين المتجر؟"],
  [1,"hoe laat|is|het","QVS","Котра година?","What time is it?","Quelle heure est-il ?","كم الساعة؟"],
  [1,"gaat|deze bus|naar het centrum","VSR","Цей автобус їде до центру?","Does this bus go to the centre?","Ce bus va-t-il au centre ?","هل تذهب هذه الحافلة إلى المركز؟"],
  [1,"kost|dit|veel","VSR","Це дорого коштує?","Does this cost a lot?","Est-ce que ça coûte cher ?","هل هذا غالي؟"],
  [2,"waar|kan|ik|een ticket kopen","QVSR","Де я можу купити квиток?","Where can I buy a ticket?","Où puis-je acheter un billet ?","أين يمكنني شراء تذكرة؟"],
  [2,"hoe|kom|ik|bij de markt","QVSR","Як мені дістатися до ринку?","How do I get to the market?","Comment aller au marché ?","كيف أصل إلى السوق؟"],
  [2,"is|er|wifi|hier","VSRR","Тут є вайфай?","Is there wifi here?","Y a-t-il du wifi ici ?","هل يوجد واي فاي هنا؟"],
  [2,"wanneer|opent|de bank","QVS","Коли відкривається банк?","When does the bank open?","Quand la banque ouvre-t-elle ?","متى يفتح البنك؟"],
  [2,"mag|ik|hier|parkeren","VSRR","Можна тут паркуватися?","May I park here?","Puis-je me garer ici ?","هل يمكنني ركن السيارة هنا؟"],
  [2,"welke perron|is|het|voor Brussel","QRVS","Яка платформа до Брюсселя?","Which platform is it for Brussels?","Quel quai pour Bruxelles ?","أي رصيف إلى بروكسل؟"],
]
};
// ===================== LEVEL A1.2 — build-a-question bank =====================
Object.assign(BUILD_BANK,{
 dag:[
  [1,"wanneer|sta|je|op","QVSR","Коли ти встаєш?","When do you get up?","Quand te lèves-tu ?","متى تستيقظ؟"],
  [1,"hoe laat|ga|je|slapen","QVSR","О котрій ти лягаєш спати?","What time do you go to bed?","À quelle heure vas-tu dormir ?","في أي ساعة تذهب إلى النوم؟"],
  [1,"ontbijt|je|elke dag","VSR","Ти снідаєш щодня?","Do you have breakfast every day?","Prends-tu le petit-déjeuner tous les jours ?","هل تتناول الفطور كل يوم؟"],
  [2,"wie|haalt|de kinderen|op","QVRR","Хто забирає дітей?","Who picks up the children?","Qui va chercher les enfants ?","من يُحضِر الأطفال؟"],
  [2,"neem|je|een paraplu|mee","VSRR","Ти береш із собою парасольку?","Are you taking an umbrella?","Prends-tu un parapluie ?","هل تأخذ مظلة معك؟"],
  [2,"wanneer|kom|je|terug","QVSR","Коли ти повернешся?","When are you coming back?","Quand reviens-tu ?","متى تعود؟"],
  [2,"wat|doe|je|'s avonds","QVSR","Що ти робиш увечері?","What do you do in the evening?","Que fais-tu le soir ?","ماذا تفعل في المساء؟"]
 ],
 plans:[
  [1,"kun|je|morgen|komen","VSRR","Ти можеш прийти завтра?","Can you come tomorrow?","Peux-tu venir demain ?","هل تستطيع المجيء غداً؟"],
  [1,"wil|je|koffie","VSR","Хочеш кави?","Do you want coffee?","Veux-tu du café ?","هل تريد قهوة؟"],
  [1,"mag|ik|binnenkomen","VSR","Можна увійти?","May I come in?","Puis-je entrer ?","هل يمكنني الدخول؟"],
  [2,"moet|je|vandaag|werken","VSRR","Тобі сьогодні треба працювати?","Do you have to work today?","Dois-tu travailler aujourd'hui ?","هل يجب أن تعمل اليوم؟"],
  [2,"wanneer|past|het|voor jou","QVSR","Коли тобі зручно?","When suits you?","Quand est-ce que ça te convient ?","متى يناسبك؟"],
  [2,"kunnen|we|de afspraak|verplaatsen","VSRR","Можемо перенести зустріч?","Can we move the appointment?","Pouvons-nous déplacer le rendez-vous ?","هل يمكننا تغيير الموعد؟"],
  [2,"om hoe laat|spreken|we|af","QVSR","О котрій ми зустрічаємося?","What time are we meeting?","À quelle heure on se voit ?","في أي ساعة نلتقي؟"],
  [1,"wat|ga|je|doen","QVSR","Що ти будеш робити?","What are you going to do?","Qu'est-ce que tu vas faire ?","ماذا ستفعل؟"],
  [1,"ga|je|mee","VSR","Підеш зі мною?","Are you coming along?","Tu viens ?","هل تأتي معي؟"],
  [2,"wanneer|ga|je|zwemmen","QVSR","Коли ти підеш плавати?","When are you going swimming?","Quand vas-tu nager ?","متى ستذهب للسباحة؟"],
  [2,"hoe laat|ga|je|slapen","QVSR","О котрій ти ляжеш спати?","What time are you going to bed?","À quelle heure vas-tu dormir ?","في أي ساعة ستنام؟"],
  [1,"waar|spreken|we|af","QVSR","Де ми зустрінемося?","Where shall we meet?","Où est-ce qu'on se retrouve ?","أين نلتقي؟"],
  [2,"wat|ga|jij|vandaag|doen","QVSRR","Що ти сьогодні робитимеш?","What are you going to do today?","Qu'est-ce que tu vas faire aujourd'hui ?","ماذا ستفعل اليوم؟"],
  [2,"spreken|we|na de les|af","VSRR","Зустрінемося після заняття?","Shall we meet after class?","On se retrouve après le cours ?","هل نلتقي بعد الدرس؟"],
  [2,"gaan|jullie|zaterdag|voetballen","VSRR","Ви в суботу підете грати у футбол?","Are you going to play football on Saturday?","Vous allez jouer au foot samedi ?","هل ستلعبون كرة القدم يوم السبت؟"]
 ],
 past:[
  [1,"wat|heb|je|gedaan","QVSR","Що ти робив?","What did you do?","Qu'as-tu fait ?","ماذا فعلت؟"],
  [1,"heb|je|al|gegeten","VSRR","Ти вже поїв?","Have you eaten yet?","As-tu déjà mangé ?","هل أكلت بالفعل؟"],
  [1,"waar|ben|je|geweest","QVSR","Де ти був?","Where have you been?","Où étais-tu ?","أين كنت؟"],
  [2,"wat|heb|je|gisteren gekocht","QVSR","Що ти вчора купив?","What did you buy yesterday?","Qu'as-tu acheté hier ?","ماذا اشتريت أمس؟"],
  [2,"hoe laat|ben|je|thuisgekomen","QVSR","О котрій ти прийшов додому?","What time did you get home?","À quelle heure es-tu rentré ?","في أي ساعة عدت إلى البيت؟"],
  [2,"heb|je|goed|geslapen","VSRR","Ти добре спав?","Did you sleep well?","As-tu bien dormi ?","هل نمت جيداً؟"],
  [2,"wie|heb|je|gebeld","QVSR","Кому ти телефонував?","Who did you call?","Qui as-tu appelé ?","بمن اتصلت؟"]
 ],
 wonen:[
  [1,"hoeveel|is|de huur","QVS","Скільки коштує оренда?","How much is the rent?","Combien coûte le loyer ?","كم الإيجار؟"],
  [1,"is|het appartement|gemeubeld","VSR","Квартира мебльована?","Is the apartment furnished?","L'appartement est-il meublé ?","هل الشقة مفروشة؟"],
  [1,"is|er|een lift","VSR","Тут є ліфт?","Is there a lift?","Y a-t-il un ascenseur ?","هل يوجد مصعد؟"],
  [2,"op welke verdieping|woon|je","QVS","На якому поверсі ти живеш?","Which floor do you live on?","À quel étage habites-tu ?","في أي طابق تسكن؟"],
  [2,"wanneer|verhuizen|jullie","QVS","Коли ви переїжджаєте?","When are you moving?","Quand déménagez-vous ?","متى تنتقلون؟"],
  [2,"hoeveel|is|de huurwaarborg","QVS","Який гарантійний депозит?","How much is the deposit?","Combien est la garantie locative ?","كم تأمين الإيجار؟"],
  [2,"zijn|de kosten|inbegrepen","VSR","Комунальні включені?","Are the utilities included?","Les charges sont-elles comprises ?","هل التكاليف مشمولة؟"]
 ],
 contact:[
  [1,"met wie|spreek|ik","QVS","З ким я розмовляю?","Who am I speaking to?","Qui est à l'appareil ?","مع من أتحدث؟"],
  [1,"kunt|u|dat herhalen","VSR","Можете повторити?","Could you repeat that?","Pouvez-vous répéter ?","هل يمكنك تكرار ذلك؟"],
  [1,"wat|is|uw telefoonnummer","QVS","Який ваш номер телефону?","What is your phone number?","Quel est votre numéro de téléphone ?","ما رقم هاتفك؟"],
  [2,"kan|ik|mevrouw Peeters|spreken","VSRR","Можна поговорити з пані Петерс?","Can I speak to Mrs Peeters?","Puis-je parler à Madame Peeters ?","هل يمكنني التحدث مع السيدة بيترز؟"],
  [2,"kunt|u|wat trager|spreken","VSRR","Можете говорити трохи повільніше?","Could you speak a bit more slowly?","Pouvez-vous parler un peu plus lentement ?","هل يمكنك التحدث ببطء أكثر قليلاً؟"],
  [2,"hebt|u|mijn mail|gekregen","VSRR","Ви отримали мій лист?","Did you get my e-mail?","Avez-vous reçu mon e-mail ?","هل استلمت رسالتي؟"],
  [2,"wanneer|bel|je|terug","QVSR","Коли ти передзвониш?","When will you call back?","Quand rappelles-tu ?","متى ستعاود الاتصال؟"]
 ],
 grammar2:[
  [1,"is|dat|jouw fiets","VSR","Це твій велосипед?","Is that your bike?","C'est ton vélo ?","هل هذه دراجتك؟"],
  [1,"waar|is|mijn sleutel","QVS","Де мій ключ?","Where is my key?","Où est ma clé ?","أين مفتاحي؟"],
  [1,"heb|je|geen tijd","VSR","У тебе немає часу?","Don't you have time?","Tu n'as pas le temps ?","أليس لديك وقت؟"],
  [2,"kun|je|mij|helpen","VSRR","Можеш мені допомогти?","Can you help me?","Peux-tu m'aider ?","هل يمكنك مساعدتي؟"],
  [2,"waarom|werk|je|vandaag niet","QVSR","Чому ти сьогодні не працюєш?","Why aren't you working today?","Pourquoi ne travailles-tu pas aujourd'hui ?","لماذا لا تعمل اليوم؟"],
  [2,"is|dat|hun huis","VSR","Це їхній будинок?","Is that their house?","C'est leur maison ?","هل هذا بيتهم؟"],
  [2,"wanneer|zie|je|hem","QVSR","Коли ти його побачиш?","When will you see him?","Quand le vois-tu ?","متى ستراه؟"]
 ]
});

// ===================== LEVEL A1.2 — tests (+ level test that unlocks A1.2) =====================
const Q=(uk,en,fr,ar)=>({uk,en,fr,ar});
const GAP=Q("Заповни пропуск","Fill the gap","Complète","أكمل الفراغ");
TOETS.forEach(t=>{if(!t.lvl)t.lvl="a11"});
TOETS.push(
 {id:"lt_a12",lvl:"a11",kind:"leveltest",unlocks:"a12",pass:80,
  title:Q("🔓 Тест на рівень A1.2","🔓 Level test A1.2","🔓 Test de niveau A1.2","🔓 اختبار المستوى A1.2"),
  questions:[
   {type:"mc",q:Q("Як сказати «Мене звати Анна»?","How do you say «My name is Anna»?","Comment dire « Je m'appelle Anna » ?","كيف تقول «اسمي آنا»؟"),opts:["Ik heet Anna.","Ik ben heet Anna.","Mijn heet Anna.","Ik heten Anna."],ok:0},
   {type:"gap",sentence:"___ woon je? — In Gent.",q:GAP,opts:["Waar","Wat","Wie","Wanneer"],ok:0},
   {type:"mc",q:Q("Обери артикль: ___ huis","Choose the article: ___ huis","Choisis l'article : ___ huis","اختر أداة التعريف: ___ huis"),opts:["het","de","des","der"],ok:0},
   {type:"gap",sentence:"Het is ___. (9:30)",q:GAP,opts:["half tien","half negen","negen uur","kwart over negen"],ok:0},
   {type:"mc",q:Q("Правильна форма:","Correct form:","Forme correcte :","الصيغة الصحيحة:"),opts:["jij woont","jij woon","jij wonen","jij woonen"],ok:0},
   {type:"mc",q:Q("Що означає «de rekening»?","What does «de rekening» mean?","Que signifie « de rekening » ?","ماذا تعني «de rekening»؟"),opts:[Q("рахунок","the bill","l'addition","الفاتورة"),Q("кімната","the room","la chambre","الغرفة"),Q("годинник","the clock","l'horloge","الساعة"),Q("листок","the leaf","la feuille","الورقة")],ok:0},
   {type:"gap",sentence:"Ik ___ twee kinderen.",q:GAP,opts:["heb","ben","hebben","heeft"],ok:0},
   {type:"mc",q:Q("Число 17:","Number 17:","Le nombre 17 :","العدد 17:"),opts:["zeventien","zeventig","zevenentien","zeven"],ok:0},
   {type:"read",text:"Mijn naam is Olga. Ik kom uit Oekraïne. Ik woon nu in Leuven met mijn man en mijn dochter. Ik werk in een bakkerij.",q:Q("Де працює Ольга?","Where does Olga work?","Où travaille Olga ?","أين تعمل أولغا؟"),opts:["In een bakkerij","In een school","In een ziekenhuis","In een winkel"],ok:0},
   {type:"read",text:"Mijn naam is Olga. Ik kom uit Oekraïne. Ik woon nu in Leuven met mijn man en mijn dochter. Ik werk in een bakkerij.",q:Q("З ким живе Ольга?","Who does Olga live with?","Avec qui habite Olga ?","مع من تسكن أولغا؟"),opts:[Q("З чоловіком і донькою","With her husband and daughter","Avec son mari et sa fille","مع زوجها وابنتها"),Q("З батьками","With her parents","Avec ses parents","مع والديها"),Q("Сама","Alone","Seule","وحدها"),Q("З сином","With her son","Avec son fils","مع ابنها")],ok:0},
   {type:"gap",sentence:"Wat ___ je graag? — Ik lees graag.",q:GAP,opts:["doe","doet","doen","dat"],ok:0},
   {type:"mc",q:Q("«Hoeveel kost het?» означає:","«Hoeveel kost het?» means:","« Hoeveel kost het? » signifie :","«Hoeveel kost het?» تعني:"),opts:[Q("Скільки це коштує?","How much is it?","Combien ça coûte ?","كم سعره؟"),Q("Котра година?","What time is it?","Quelle heure est-il ?","كم الساعة؟"),Q("Скільки тобі років?","How old are you?","Quel âge as-tu ?","كم عمرك؟"),Q("Як справи?","How are you?","Comment ça va ?","كيف حالك؟")],ok:0},
   {type:"gap",sentence:"De winkel is ___ maandag tot zaterdag open.",q:GAP,opts:["van","op","in","om"],ok:0},
   {type:"mc",q:Q("Множина: één boek → twee …","Plural: één boek → twee …","Pluriel : één boek → twee …","الجمع: één boek → twee …"),opts:["boeken","boeks","boekken","boekes"],ok:0},
   {type:"gap",sentence:"Ik ga ___ de bus naar het werk.",q:GAP,opts:["met","op","in","van"],ok:0}
  ]},
 {id:"t5",lvl:"a12",
  title:Q("Тест A1.2 · Мій день і плани","Test A1.2 · My day and plans","Test A1.2 · Ma journée et mes projets","اختبار A1.2 · يومي وخططي"),
  questions:[
   {type:"gap",sentence:"Ik ___ om zeven uur op.",q:GAP,opts:["sta","staan","opstaan","stop"],ok:0},
   {type:"gap",sentence:"Wanneer ___ je terug?",q:GAP,opts:["kom","komt","komen","kwam"],ok:0},
   {type:"mc",q:Q("Що означає «Ik moet werken»?","What does «Ik moet werken» mean?","Que signifie « Ik moet werken » ?","ماذا تعني «Ik moet werken»؟"),opts:[Q("Я мушу працювати","I have to work","Je dois travailler","يجب أن أعمل"),Q("Я хочу працювати","I want to work","Je veux travailler","أريد أن أعمل"),Q("Я можу працювати","I can work","Je peux travailler","أستطيع أن أعمل"),Q("Я люблю працювати","I like working","J'aime travailler","أحب العمل")],ok:0},
   {type:"gap",sentence:"___ ik binnenkomen?",q:GAP,opts:["Mag","Mogen","Magt","Mogt"],ok:0},
   {type:"gap",sentence:"Kun je ___ helpen?",q:GAP,opts:["me","mijn","ik","mijne"],ok:0},
   {type:"mc",q:Q("Як сказати «Домовились!»?","How do you say «Agreed!»?","Comment dire « C'est convenu ! » ?","كيف تقول «اتفقنا!»؟"),opts:["Afgesproken!","Tot ziens!","Pas op!","Goedenavond!"],ok:0},
   {type:"read",text:"Hoi Tom,\nKun je morgen om 10 uur komen? Ik moet om 9 uur naar de dokter.\nGroetjes, Lisa",q:Q("О котрій Ліза йде до лікаря?","What time is Lisa going to the doctor?","À quelle heure Lisa va-t-elle chez le médecin ?","في أي ساعة تذهب ليزا إلى الطبيب؟"),opts:["Om 9 uur","Om 10 uur","Om 8 uur","Om 11 uur"],ok:0},
   {type:"read",text:"Hoi Tom,\nKun je morgen om 10 uur komen? Ik moet om 9 uur naar de dokter.\nGroetjes, Lisa",q:Q("Про що Ліза просить Тома?","What does Lisa ask Tom?","Que demande Lisa à Tom ?","ماذا تطلب ليزا من توم؟"),opts:[Q("Прийти завтра о 10","To come tomorrow at 10","Venir demain à 10 h","أن يأتي غداً الساعة 10"),Q("Подзвонити лікарю","To call the doctor","Appeler le médecin","أن يتصل بالطبيب"),Q("Прийти сьогодні о 9","To come today at 9","Venir aujourd'hui à 9 h","أن يأتي اليوم الساعة 9"),Q("Написати лист","To write an e-mail","Écrire un e-mail","أن يكتب رسالة")],ok:0},
   {type:"gap",sentence:"Ik ___ de dokter op.",q:GAP,opts:["bel","bellen","opbel","belt"],ok:0},
   {type:"mc",q:Q("Яке речення правильне?","Which sentence is correct?","Quelle phrase est correcte ?","أي جملة صحيحة؟"),opts:["Ik neem een paraplu mee.","Ik meeneem een paraplu.","Ik neem mee een paraplu.","Ik mee neem een paraplu."],ok:0},
   {type:"gap",sentence:"Wij ___ morgen niet komen.",q:GAP,opts:["kunnen","kan","kunt","kunnt"],ok:0},
   {type:"mc",q:Q("«Past dinsdag?» означає:","«Past dinsdag?» means:","« Past dinsdag? » signifie :","«Past dinsdag?» تعني:"),opts:[Q("Вівторок підходить?","Is Tuesday OK?","Mardi, ça va ?","هل يناسبك الثلاثاء؟"),Q("Вівторок минув?","Is Tuesday over?","Mardi est passé ?","هل انتهى الثلاثاء؟"),Q("Що у вівторок?","What's on Tuesday?","Quoi mardi ?","ماذا يوم الثلاثاء؟"),Q("Ти був у вівторок?","Were you there on Tuesday?","Tu étais là mardi ?","هل كنت هناك الثلاثاء؟")],ok:0}
  ]},
 {id:"t10",lvl:"a12",
  title:Q("Тест A1.2 · Тіло, здоров’я, gaan + інфінітив","Test A1.2 · Body, health, gaan + infinitive","Test A1.2 · Corps, santé, gaan + infinitif","اختبار A1.2 · الجسم، الصحة، gaan + المصدر"),
  questions:[
   {type:"mc",q:Q("Обери правильний артикль: ___ been (нога)","Choose the article: ___ been (leg)","Choisis l'article : ___ been (jambe)","اختر الأداة: ___ been (الساق)"),opts:["het","de","een","—"],ok:0},
   {type:"mc",q:Q("Обери правильний артикль: ___ knie","Choose the article: ___ knie","Choisis l'article : ___ knie","اختر الأداة: ___ knie"),opts:["de","het","een","—"],ok:0},
   {type:"mc",q:Q("Множина від «het oog»:","Plural of «het oog»:","Pluriel de « het oog » :","جمع «het oog»:"),opts:["de ogen","de oogen","de oogs","de oog"],ok:0},
   {type:"mc",q:Q("«de teen» — це:","«de teen» is:","« de teen » c'est :","«de teen» هو:"),opts:[Q("палець на нозі","toe","l'orteil","إصبع القدم"),Q("палець на руці","finger","le doigt","إصبع اليد"),Q("коліно","knee","le genou","الركبة"),Q("зуб","tooth","la dent","السن")],ok:0},
   {type:"mc",q:Q("Лікар питає «Wat scheelt er?». Що він хоче знати?","The doctor asks «Wat scheelt er?». What does he want to know?","Le médecin demande « Wat scheelt er? ». Que veut-il savoir ?","يسأل الطبيب «Wat scheelt er?». ماذا يريد أن يعرف؟"),opts:[Q("Що з тобою, що болить","What's wrong with you","Ce qui ne va pas","ما مشكلتك"),Q("Як тебе звати","Your name","Ton nom","اسمك"),Q("Скільки тобі років","Your age","Ton âge","عمرك"),Q("Де ти живеш","Where you live","Où tu habites","أين تسكن")],ok:0},
   {type:"gap",sentence:"Ik ben ___. Ik heb keelpijn en ik hoest.",q:GAP,opts:["verkouden","koorts","keel","moe gaan"],ok:0},
   {type:"gap",sentence:"Wat ___ jij morgen doen?",q:GAP,opts:["ga","gaat","gaan","gegaan"],ok:0},
   {type:"gap",sentence:"Wij ___ zaterdag voetballen.",q:GAP,opts:["gaan","ga","gaat","gaand"],ok:0},
   {type:"gap",sentence:"Zij gaat morgen ___.",q:GAP,opts:["lopen","loopt","loop","gelopen"],ok:0},
   {type:"gap",sentence:"Ik heb pijn ___ mijn knie.",q:GAP,opts:["aan","op","met","van"],ok:0},
   {type:"mc",q:Q("Множина від «het been»:","Plural of «het been»:","Pluriel de « het been » :","جمع «het been»:"),opts:["de benen","de beenen","het benen","de beens"],ok:0},
   {type:"mc",q:Q("Твій друг хворий. Що ти кажеш?","Your friend is ill. What do you say?","Ton ami est malade. Que dis-tu ?","صديقك مريض. ماذا تقول؟"),opts:["Veel beterschap!","Proficiat!","Smakelijk!","Goede reis!"],ok:0},
   {type:"mc",q:Q("Яке речення правильне?","Which sentence is correct?","Quelle phrase est correcte ?","أي جملة صحيحة؟"),opts:["Ik ga om elf uur slapen.","Ik ga slapen om elf uur.","Ik slapen ga om elf uur.","Ik om elf uur ga slapen."],ok:0},
   {type:"mc",q:Q("Що відбувається ЗАРАЗ?","What is happening NOW?","Qu'est-ce qui se passe MAINTENANT ?","ماذا يحدث الآن؟"),opts:["Hij fietst.","Hij gaat fietsen.","Hij gaat morgen fietsen.","Hij gaat straks fietsen."],ok:0},
   {type:"mc",q:Q("Як ввічливо відмовитись?","How do you politely say no?","Comment refuser poliment ?","كيف ترفض بأدب؟"),opts:["Het spijt me, ik heb geen tijd.","Proficiat!","Ik ga mee!","Graag gedaan."],ok:0},
   {type:"read",text:"Beste Victor en Marie,\nProficiat met jullie nieuwe huis! Het spijt me, zaterdag kan ik niet komen. Ik moet werken.\nGroetjes, Anna",q:Q("Чому Анна не прийде в суботу?","Why can't Anna come on Saturday?","Pourquoi Anna ne peut-elle pas venir samedi ?","لماذا لا تستطيع آنا المجيء يوم السبت؟"),opts:[Q("Їй треба працювати","She has to work","Elle doit travailler","يجب أن تعمل"),Q("Вона хвора","She's ill","Elle est malade","هي مريضة"),Q("Вона переїжджає","She's moving","Elle déménage","ستنتقل"),Q("У неї немає машини","She has no car","Elle n'a pas de voiture","ليست لديها سيارة")],ok:0},
   {type:"read",text:"Beste Victor en Marie,\nProficiat met jullie nieuwe huis! Het spijt me, zaterdag kan ik niet komen. Ik moet werken.\nGroetjes, Anna",q:Q("Що означає «Proficiat»?","What does «Proficiat» mean?","Que signifie « Proficiat » ?","ماذا تعني «Proficiat»؟"),opts:[Q("Вітаю!","Congratulations!","Félicitations !","مبروك!"),Q("Вибач!","Sorry!","Pardon !","آسف!"),Q("Дякую!","Thanks!","Merci !","شكراً!"),Q("До побачення!","Goodbye!","Au revoir !","وداعاً!")],ok:0}
  ]},
 {id:"t6",lvl:"a12",
  title:Q("Тест A1.2 · Минулий час і житло","Test A1.2 · Past tense and housing","Test A1.2 · Passé et logement","اختبار A1.2 · الماضي والسكن"),
  questions:[
   {type:"gap",sentence:"Gisteren ___ ik gewerkt.",q:GAP,opts:["heb","ben","hebt","is"],ok:0},
   {type:"gap",sentence:"Ik ___ naar de markt gegaan.",q:GAP,opts:["ben","heb","is","zijn"],ok:0},
   {type:"gap",sentence:"Wat heb je gisteren ___?",q:GAP,opts:["gedaan","gedoen","doen","gedoet"],ok:0},
   {type:"mc",q:Q("Минула форма від «kopen»:","Past participle of «kopen»:","Participe passé de « kopen » :","التصريف الماضي لـ «kopen»:"),opts:["gekocht","gekoopt","gekopen","kocht"],ok:0},
   {type:"mc",q:Q("«Vorige week» означає:","«Vorige week» means:","« Vorige week » signifie :","«Vorige week» تعني:"),opts:[Q("минулого тижня","last week","la semaine dernière","الأسبوع الماضي"),Q("наступного тижня","next week","la semaine prochaine","الأسبوع القادم"),Q("цього тижня","this week","cette semaine","هذا الأسبوع"),Q("щотижня","every week","chaque semaine","كل أسبوع")],ok:0},
   {type:"gap",sentence:"Heb je ___ gegeten? — Ja, om zes uur.",q:GAP,opts:["al","nog","geen","niets"],ok:0},
   {type:"read",text:"Te huur: appartement in Mechelen.\n2 slaapkamers, 2de verdieping, lift.\nHuur: 750 euro per maand. Kosten: 100 euro.",q:Q("Яка орендна плата за місяць?","How much is the rent per month?","Quel est le loyer par mois ?","كم الإيجار في الشهر؟"),opts:["750 euro","100 euro","2 euro","75 euro"],ok:0},
   {type:"read",text:"Te huur: appartement in Mechelen.\n2 slaapkamers, 2de verdieping, lift.\nHuur: 750 euro per maand. Kosten: 100 euro.",q:Q("Скільки в квартирі спалень?","How many bedrooms are there?","Combien y a-t-il de chambres ?","كم عدد غرف النوم؟"),opts:["Twee","Een","Drie","Vier"],ok:0},
   {type:"gap",sentence:"Dat is ___ fiets.",q:Q("Заповни: «Це мій велосипед.»","Fill in: «That is my bike.»","Complète : « C'est mon vélo. »","أكمل: «هذه دراجتي.»"),opts:["mijn","me","mij","ik"],ok:0},
   {type:"gap",sentence:"Ik heb ___ auto.",q:Q("Заповни: «У мене немає машини.»","Fill in: «I don't have a car.»","Complète : « Je n'ai pas de voiture. »","أكمل: «ليس لدي سيارة.»"),opts:["geen","niet","nee","nooit"],ok:0},
   {type:"mc",q:Q("«Наш дім» (het huis):","«Our house» (het huis):","« Notre maison » (het huis) :","«بيتنا» (het huis):"),opts:["ons huis","onze huis","onzes huis","wij huis"],ok:0},
   {type:"gap",sentence:"Ik zie ___ morgen.",q:Q("Заповни: «Я побачу його завтра.»","Fill in: «I'll see him tomorrow.»","Complète : « Je le vois demain. »","أكمل: «سأراه غداً.»"),opts:["hem","zijn","hij","haar"],ok:0}
  ]}
);

LerenCurriculum.buildBank(BUILD_BANK);
LerenCurriculum.assessments(TOETS,DATA);
LerenTestLibrary.ensureCombined(TOETS);

const SENT=Object.entries(BUILD_BANK).flatMap(([cat,rows])=>(rows||[]).filter(r=>Array.isArray(r)&&typeof r[1]==="string").map(r=>({cat,level:r[0],q:r[1].split("|"),roles:String(r[2]||"").replace(/\s/g,""),uk:r[3],en:r[4],fr:r[5],ar:r[6],x:r[7],p:r[8]||"?",again:false}))); 
let bAudio=false,bs=null,buildLevel=Number(validStored("poly_buildLevel",["1","2"],"1"))||1;
if(![1,2].includes(buildLevel))buildLevel=1;
const sentence=s=>{const t=s.q.join(" "),i=/^['’]s /.test(t)?3:0;return t.slice(0,i)+t[i].toUpperCase()+t.slice(i+1)+(s.p||"?")};

function nextBuild(){
 locked=false;const s=deck.pop();q++;sessionIds.push("b"+q);
 // Richer decoys for higher levels: fixed + random words from other sentences
 const fixedDecoys=buildLevel===1?[]:["misschien","graag","altijd","vandaag"];
 let extraPool=[];
 if(buildLevel>=2){
  SENT.filter(x=>x.cat===currentCat&&x!==s).forEach(x=>x.q.forEach(w=>{if(!s.q.includes(w)&&!fixedDecoys.includes(w))extraPool.push(w)}));
  extraPool=shuffle([...new Set(extraPool)]).slice(0,2);
 }
 const decoys=fixedDecoys.concat(extraPool);
 const extras=(s.x?[s.x]:[]).concat(decoys).filter((w,i,a)=>!s.q.includes(w)&&a.indexOf(w)===i);
 const tiles=shuffle(s.q.map(w=>({w})).concat(extras.map(w=>({w}))));
 bs={s,tiles,slots:s.q.map(()=>null),stars:3,lock:false,done:false,bad:[]};
 renderBuild();if(bAudio)say(sentence(s));
}
function placeTile(t){
 if(bs.done||bs.lock)return;
 const k=bs.slots.indexOf(null);if(k<0)return;
 bs.slots[k]=t;afterPlace();
}
function clearSlot(k){if(bs.done||bs.lock||!bs.slots[k])return;bs.slots[k]=null;bs.bad=[];renderBuild()}
function afterPlace(){if(bs.slots.every(Boolean))checkBuild();else renderBuild()}
function checkBuild(){
 const cur=bs,bad=cur.s.q.map((w,k)=>cur.slots[k].w===w?-1:k).filter(k=>k>=0);
 if(!bad.length){finishBuild();return}
 cur.stars=Math.max(1,cur.stars-1);cur.bad=bad;cur.lock=true;renderBuild();
 setTimeout(()=>{if(bs!==cur||cur.done)return;bad.forEach(k=>{cur.slots[k]=null});cur.bad=[];cur.lock=false;renderBuild()},850);
}
function hintBuild(){
 if(bs.done||bs.lock)return;
 const {s,slots,tiles}=bs,k=s.q.findIndex((w,i)=>!slots[i]||slots[i].w!==w);if(k<0)return;
 const t=tiles.find(x=>x.w===s.q[k]),j=slots.indexOf(t);if(j>=0)slots[j]=null;
 slots[k]=t;bs.stars=Math.max(1,bs.stars-1);bs.bad=[];afterPlace();
}
function finishBuild(){
 const cur=bs,s=cur.s;cur.done=true;locked=true;
 if(!s.again){
  const pts=cur.stars===3?10:cur.stars===2?7:4;addXP(pts);roundPoints+=pts;
  if(cur.stars===3)right++;else{s.again=true;deck.unshift(s);roundTotal++}
  saveStore();updateStats();
 }
 renderBuild();
 say(sentence(s));
 revealNext(); // scrolls "Next" above the bottom dock, like the other modes
}
function renderBuild(){
 const u=getUI(),s=bs.s;
 $("prog").textContent=u.lessonProgress+" "+q+" / "+roundTotal;$("rnd").textContent=u.round+" "+round+" · "+u.build;updateProgress();
 const card=$("card");card.replaceChildren();
 const levelBar=el("div","row build-levels");levelBar.style.justifyContent="center";levelBar.style.marginBottom="10px";levelBar.setAttribute("aria-label",u.buildLevel);[1,2].forEach(lv=>{const lb=el("button","btn"+(buildLevel===lv?" primary":""),u.buildLevel+" "+lv);lb.type="button";lb.setAttribute("aria-pressed",String(buildLevel===lv));lb.onclick=()=>{if(buildLevel!==lv){buildLevel=lv;newRound()}};levelBar.appendChild(lb)});card.replaceChildren(levelBar);
 const top=el("div","q");top.appendChild(el("small","",u.buildSub));
 top.appendChild(questionPicture(s));
 if(bAudio&&!bs.done)top.appendChild(el("h2","sm","🔊"));else top.appendChild(el("h2","sm",s[uiLang]||s.en));
 const tools=el("div","row");tools.style.justifyContent="center";
 const hear=el("button","listen",u.repeat||u.listen);hear.type="button";hear.onclick=()=>say(sentence(s));
 const ear=el("button","listen",(bAudio?"✓ ":"")+u.byEar);ear.type="button";
 ear.onclick=()=>{bAudio=!bAudio;renderBuild();if(bAudio&&!bs.done)say(sentence(s))};
 tools.append(hear,ear);top.appendChild(tools);card.appendChild(top);
 const slots=el("div","slots");
 s.roles.split("").forEach((r,k)=>{
  const w=el("div","sw2 r"+r);w.appendChild(el("span","role",u.roles[r]));
  const t=bs.slots[k],b=el("button","slot"+(t?" filled":"")+(bs.bad.includes(k)?" bad":"")+(bs.done?" good":""),t?t.w:"");
  b.type="button";if(t)tgt(b);else b.setAttribute("aria-label",u.roles[r]||"");b.onclick=()=>clearSlot(k);w.appendChild(b);slots.appendChild(w);
 });
 card.appendChild(slots);
 const bank=el("div","bank");
 if(!bs.done)bs.tiles.filter(t=>!bs.slots.includes(t)).forEach(t=>{const b=el("button","opt tile",t.w);tgt(b);b.type="button";b.onclick=()=>placeTile(t);bank.appendChild(b)});
 card.appendChild(bank);
 const fb=el("div","feedback");fb.id="feedback";
 if(bs.done){fb.appendChild(el("strong","","⭐".repeat(bs.stars)+" "+u.correct));fb.appendChild(tgt(el("p","example",sentence(s))));fb.appendChild(el("p","",s[uiLang]||s.en))}
 card.appendChild(fb);
 const row=el("div","row");
 if(bs.done){const nx=el("button","btn primary",u.next);nx.type="button";nx.id="nx";nx.onclick=nextQuestion;row.appendChild(nx)}
 else{const h=el("button","btn",u.hint);h.type="button";h.disabled=bs.lock;h.onclick=hintBuild;row.appendChild(h)}
 card.appendChild(row);if(globalThis.LerenEmoji)globalThis.LerenEmoji.enhance(card);
}

// Short labels for the bottom dock (full name stays in aria-label/title)
const DOCK_IC={study:"📖",quiz:"✅",audio:"🎧",build:"🧩",toets:"📝",review:"🔁"};
const DOCK={uk:{study:"Вчити",quiz:"Тест",audio:"Слухати",build:"Речення",toets:"Toets",review:"Повтор"},
 en:{study:"Study",quiz:"Quiz",audio:"Listen",build:"Build",toets:"Toets",review:"Review"},
 fr:{study:"Étude",quiz:"Quiz",audio:"Écoute",build:"Phrases",toets:"Toets",review:"Révision"},
 ar:{study:"دراسة",quiz:"اختبار",audio:"استماع",build:"تركيب",toets:"Toets",review:"مراجعة"}};
function updateModeButtons(){
 if(mode==="toets"&&view==="lesson")view="toets";
 if(mode!=="toets"&&view==="toets")view="lesson";
 if(view==="games"&&mode==="toets")view="toets";
 if(mode!=="toets"&&LESSON_MODES().includes(mode))lessonMode=mode;
 renderDock();renderLessonModes();renderTopicBar();applyView();
}

$("targetLangPicker").addEventListener("change",e=>changeTargetLang(e.target.value));
$("uiLangPicker").addEventListener("change",e=>changeUiLang(e.target.value));
$("headerUiLangPicker").addEventListener("change",e=>changeUiLang(e.target.value));

// --- Mini translator / word search ---
function allVocab(){
  const out=[],seen=new Set();
  Object.keys(DATA).forEach(k=>{
    const block=DATA[k];
    if(block&&Array.isArray(block.items)){
      block.items.forEach(it=>{
        if(it&&it.nl&&!seen.has(it)){seen.add(it);out.push(it)}
      });
    }
  });
  return out;
}
function openSearch(){setView("dict")}
function closeSearch(){}
// ========== DICTIONARY ENGINE (source: tools/dict-engine.js) ==========
const DX={};
// irregular / strong verbs: base -> [past sg, past pl, participle, aux(h|z|hz), present ik, present jij/hij]
DX.IRR={zijn:["was","waren","geweest","z","ben","is","bent"],hebben:["had","hadden","gehad","h","heb","heeft","hebt"],
kunnen:["kon","konden","gekund","h","kan","kan","kunt"],mogen:["mocht","mochten","gemogen","h","mag","mag","mag"],willen:["wilde","wilden","gewild","h","wil","wil","wilt"],
zullen:["zou","zouden","","h","zal","zal","zult"],moeten:["moest","moesten","gemoeten","h"],gaan:["ging","gingen","gegaan","z","ga","gaat","gaat"],
staan:["stond","stonden","gestaan","h","sta","staat","staat"],slaan:["sloeg","sloegen","geslagen","h","sla","slaat","slaat"],doen:["deed","deden","gedaan","h","doe","doet","doet"],
zien:["zag","zagen","gezien","h","zie","ziet","ziet"],komen:["kwam","kwamen","gekomen","z","kom","komt","komt"],worden:["werd","werden","geworden","z"],weten:["wist","wisten","geweten","h"],
bakken:["bakte","bakten","gebakken","h"],beginnen:["begon","begonnen","begonnen","z"],bedriegen:["bedroog","bedrogen","bedrogen","h"],bieden:["bood","boden","geboden","h"],
bijten:["beet","beten","gebeten","h"],binden:["bond","bonden","gebonden","h"],blazen:["blies","bliezen","geblazen","h"],blijken:["bleek","bleken","gebleken","z"],
blijven:["bleef","bleven","gebleven","z"],breken:["brak","braken","gebroken","hz"],brengen:["bracht","brachten","gebracht","h"],buigen:["boog","bogen","gebogen","h"],
denken:["dacht","dachten","gedacht","h"],dragen:["droeg","droegen","gedragen","h"],drinken:["dronk","dronken","gedronken","h"],eten:["at","aten","gegeten","h"],
gelden:["gold","golden","gegolden","h"],genezen:["genas","genazen","genezen","hz","genees","geneest","geneest"],genieten:["genoot","genoten","genoten","h"],geven:["gaf","gaven","gegeven","h"],
gieten:["goot","goten","gegoten","h"],grijpen:["greep","grepen","gegrepen","h"],hangen:["hing","hingen","gehangen","h"],helpen:["hielp","hielpen","geholpen","h"],
heten:["heette","heetten","geheten","h"],houden:["hield","hielden","gehouden","h"],kiezen:["koos","kozen","gekozen","h"],kijken:["keek","keken","gekeken","h"],
klimmen:["klom","klommen","geklommen","hz"],kopen:["kocht","kochten","gekocht","h"],krijgen:["kreeg","kregen","gekregen","h"],lachen:["lachte","lachten","gelachen","h"],
laten:["liet","lieten","gelaten","h"],lezen:["las","lazen","gelezen","h"],liegen:["loog","logen","gelogen","h"],liggen:["lag","lagen","gelegen","h"],lijden:["leed","leden","geleden","h"],
lijken:["leek","leken","geleken","h"],lopen:["liep","liepen","gelopen","hz"],meten:["mat","maten","gemeten","h"],nemen:["nam","namen","genomen","h"],
raden:["raadde","raadden","geraden","h"],rijden:["reed","reden","gereden","hz"],roepen:["riep","riepen","geroepen","h"],ruiken:["rook","roken","geroken","h"],
scheiden:["scheidde","scheidden","gescheiden","hz"],schenken:["schonk","schonken","geschonken","h"],schieten:["schoot","schoten","geschoten","h"],schijnen:["scheen","schenen","geschenen","h"],
schrijven:["schreef","schreven","geschreven","h"],schrikken:["schrok","schrokken","geschrokken","z"],slapen:["sliep","sliepen","geslapen","h"],sluiten:["sloot","sloten","gesloten","h"],
snijden:["sneed","sneden","gesneden","h"],spreken:["sprak","spraken","gesproken","h"],springen:["sprong","sprongen","gesprongen","hz"],stelen:["stal","stalen","gestolen","h"],
sterven:["stierf","stierven","gestorven","z"],stijgen:["steeg","stegen","gestegen","z"],trekken:["trok","trokken","getrokken","h"],vallen:["viel","vielen","gevallen","z"],
vangen:["ving","vingen","gevangen","h"],vergeten:["vergat","vergaten","vergeten","hz","vergeet","vergeet","vergeet"],verliezen:["verloor","verloren","verloren","h"],verdwijnen:["verdween","verdwenen","verdwenen","z"],
vinden:["vond","vonden","gevonden","h"],vliegen:["vloog","vlogen","gevlogen","hz"],vragen:["vroeg","vroegen","gevraagd","h"],vriezen:["vroor","vroren","gevroren","h"],
wassen:["waste","wasten","gewassen","h"],wegen:["woog","wogen","gewogen","h"],werpen:["wierp","wierpen","geworpen","h"],winnen:["won","wonnen","gewonnen","h"],
zeggen:["zei","zeiden","gezegd","h"],zingen:["zong","zongen","gezongen","h"],zitten:["zat","zaten","gezeten","h"],zoeken:["zocht","zochten","gezocht","h"],
zwemmen:["zwom","zwommen","gezwommen","hz"],zwijgen:["zweeg","zwegen","gezwegen","h"],bewegen:["bewoog","bewogen","bewogen","h","beweeg","beweegt","beweegt"],mijden:["meed","meden","gemeden","h"],wijzen:["wees","wezen","gewezen","h"],overlijden:["overleed","overleden","overleden","z"],
verbieden:["verbood","verboden","verboden","h"],vergelijken:["vergeleek","vergeleken","vergeleken","h"],skiën:["skiede","skieden","geskied","h","ski","skiet","skiet"],
leggen:["legde","legden","gelegd","h"],schuiven:["schoof","schoven","geschoven","h"],steken:["stak","staken","gestoken","h"],strijken:["streek","streken","gestreken","h"],bidden:["bad","baden","gebeden","h"],zeggen_:null};
DX.INSEP=["be","ge","ver","ont","her","over","onder","achter","mis"];
DX.NOIRR=new Set(["ontmoeten"]);
DX.NATIVE_EREN=new Set(["luisteren","veranderen","verbeteren","herinneren","verzekeren","ergeren","hinderen","verhinderen","bewonderen","leveren","afleveren","opleveren","verminderen","vergaderen","schitteren","timmeren","slenteren","bevorderen","veroveren","wapperen","fladderen","plunderen","overleveren","uitleveren","bibberen","inneren","beteren","zekeren","gaderen","minderen","vorderen","wonderen","kletteren","ploeteren","mopperen","sputteren","zwerven_"]);
DX.NOPREFIX=new Set(["bellen","beven","verven","bergen","geven","gelden","gieten","genezen","genieten","onderhouden_","overleggen_"]);
DX.vowels=/[aeiouy]/;
DX.stem=inf=>{
 if(DX.IRR[inf]&&DX.IRR[inf][4])return{s:DX.IRR[inf][4],raw:DX.IRR[inf][4]};
 let s=inf.endsWith("ën")?inf.slice(0,-2):inf.endsWith("en")?inf.slice(0,-2):inf.slice(0,-1);
 const raw=s;
 if(/([bcdfghjklmnpqrstvwxz])\1$/.test(s))s=s.slice(0,-1);
 else{
  const m=s.match(/^(.*?)([^aeiouy]*)([aeou])([^aeiouyjw])$/);
  if(m){const before=m[1]+m[2],prevIsVowel=/[aeiouy]$/.test(m[1]+m[2]);
   const groups=(s.match(/[aeiouy]+/g)||[]).length;
   const nativeLike=/(ei|ui|ij|ou|au|oe|eu)[^aeiouy]+eren$/.test(inf)||/[aeiou][lnm][bcdfgkpst]eren$/.test(inf);
   const stressedEren=/eren$/.test(inf)&&!DX.NATIVE_EREN.has(inf)&&!nativeLike;
   const schwa=m[3]==="e"&&groups>1&&!stressedEren;
   if(!prevIsVowel&&!schwa)s=before+m[3]+m[3]+m[4];}
 }
 s=s.replace(/z$/,"s").replace(/v$/,"f");
 return {s,raw};
};
DX.split=(w,sep)=>{ // returns {pre,base,insep}
 if(sep)return{pre:sep,base:w.slice(sep.length),insep:""};
 if(DX.IRR[w]||DX.NOPREFIX.has(w))return{pre:"",base:w,insep:""};
 for(const p of DX.INSEP){if(w.startsWith(p)&&w.length-p.length>=4){const rest=w.slice(p.length);
  if(/^[aeiouy]/.test(rest)&&p==="ge")continue; if(!DX.vowels.test(rest.slice(0,-2)))continue;
  if(/^([bcdfghjklmnpqrstvwxz])\1/.test(rest))continue;
  return{pre:"",base:rest,insep:p}}}
 return{pre:"",base:w,insep:""};
};
DX.conj=(lemma,opts={})=>{
 let w=lemma.replace(/^zich /,"");if(w.includes(" "))return null;
 const sep=opts.sep||"",aux0=opts.aux||"";
 let {pre,base,insep}=DX.split(w,sep);
 let irr=DX.NOIRR.has(w)?null:DX.IRR[insep+base]?(base=insep+base,insep="",DX.IRR[base]):DX.IRR[base];
 let pres,pastS,pastP,part,aux,st;

 if(irr){
  const s0=irr[4]||DX.stem(base).s;
  pres=[s0,irr[5]||(/t$/.test(s0)?s0:s0+"t"),irr[6]||irr[5]||(/t$/.test(s0)?s0:s0+"t")];
  pastS=irr[0];pastP=irr[1];part=irr[2];aux=irr[3];
  if(insep&&!DX.IRR[insep+base]){pastS=insep+pastS;pastP=insep+pastP;part=insep+part.replace(/^ge/,"");pres=pres.map(x=>insep+x)}
 }else{
  let {s,raw}=DX.stem(base);s=insep+s;raw=insep+raw;st=s;
  const last=raw.slice(-2)==="ch"?"ch":raw.slice(-1);
  const t="tkfspx".includes(last)||last==="ch";
  pres=[s,/t$/.test(s)?s:s+"t",/t$/.test(s)?s:s+"t"];
  pastS=s+(t?"te":"de");pastP=s+(t?"ten":"den");
  const end=t?"t":"d";const gs=insep?s:/^[ei]/.test(s)?"ge"+{e:"ë",i:"ï"}[s[0]]+s.slice(1):"ge"+s;part=gs+(s.endsWith(end)?"":end);
  aux="h";
 }
 if(aux0)aux=aux0==="z"?"z":aux0==="hz"?"hz":"h";
 const sp=x=>pre?x+" "+pre:x;
 const partF=opts.part||(part?(pre?pre+part:part):"");
 return{inf:lemma,ik:sp(pres[0]),jij:sp(pres[2]||pres[1]),hij:sp(pres[1]),wij:sp(w.slice(pre.length)),
  pastS:sp(pastS),pastP:sp(pastP),part:partF,aux,sep:pre,
  forms:(pre?[sp(pres[0]),sp(pres[1]),sp(pres[2]),sp(pastS),sp(pastP),partF]:[pres[0],pres[1],pres[2],pastS,pastP,partF]).filter(Boolean)};
};
DX.nounForms=e=>{const f=[];if(e.pl)f.push(e.pl);return f};
DX.adjE=a=>{
if(/[ e]$|^(oranje|roze|extra|prima|gratis|plastic|beige|tof|privé|kapot)$/.test(a)||/en$/.test(a)&&a.length>=4)return a;
 if(/(ig|lijk|isch|baar|el|er|ief|end|s)$/.test(a)&&(a.match(/[aeiouy]+/g)||[]).length>1){
  if(/ief$/.test(a))return a.slice(0,-1)+"ve";if(/[aeiou]s$/.test(a)&&!/(is|us)$/.test(a))return a.slice(0,-1)+"ze";return a+"e"}
 let m=a.match(/^(.*?)(aa|ee|oo|uu)([^aeiouy])$/);if(m){let c=m[3];if(c==="f")c="v";if(c==="s")c="z";return m[1]+m[2][0]+c+"e"}
 m=a.match(/^(.*[^aeiouy])([aeiou])([bdfgklmnprst])$/);if(m&&(a.match(/[aeiouy]+/g)||[]).length===1)return a+m[3]+"e";
 m=a.match(/^(.*)(ie|ij|ui|ei|eu|ou|oe)([fs])$/);if(m)return m[1]+m[2]+(m[3]==="f"?"v":"z")+"e";
 return a+"e";
};
DX.adjForms=e=>{if(e.p!=="adj"||e.w.includes(" "))return[];const f=[DX.adjE(e.w)];
 const c=(e.f||"").match(/cmp=([^;]+)/);if(c){c[1].split(",").forEach(x=>{f.push(x,x+"e")})}
 else if(!/^(oranje|roze|extra|prima|gratis|plastic|beige|tof|privé|kapot|dood|moe|open|dicht|klaar|bezet|kwijt|dood|leeg_)$/.test(e.w)&&!/e$/.test(e.w)){const comp=/r$/.test(e.w)?e.w+"der":DX.adjE(e.w).slice(0,-1)+"er";f.push(comp,e.w+(e.w.endsWith("s")?"t":"st"))}
 return f};
DX.opt=f=>{const o={};(f||"").split(";").forEach(kv=>{const[k,v]=kv.split("=");if(k)o[k.trim()]=(v||"").trim()});return o};
// ---------- normalisation & search ----------
DX.norm=s=>String(s||"").toLowerCase().normalize("NFD").replace(/([a-z])[̀-ͯ]+/g,"$1").normalize("NFC").replace(/[’`´ʼ]/g,"'").replace(/[^\p{L}\p{N}' -]/gu," ").replace(/\s+/g," ").trim();
DX.stripArt=s=>s.replace(/^(de|het|een|'t|to|the|a|an|le|la|les|l')\s+/,"");
DX.terms=s=>{const out=[];String(s||"").replace(/\([^)]*\)/g," ").split(/[;,/]| or | або /).map(x=>DX.stripArt(DX.norm(x))).filter(Boolean).forEach(t=>{out.push(t);if(/^[ій]ти/.test(t))out.push((t[0]==="і"?"й":"і")+t.slice(1));if(/ґ/.test(t))out.push(t.replace(/ґ/g,"г"))});return out};
DX.lev=(a,b,max)=>{if(Math.abs(a.length-b.length)>max)return max+1;const d=[];for(let i=0;i<=a.length;i++){d[i]=[i]}for(let j=1;j<=b.length;j++)d[0][j]=j;
 for(let i=1;i<=a.length;i++){let rowMin=99;for(let j=1;j<=b.length;j++){d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
  if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1);rowMin=Math.min(rowMin,d[i][j])}if(rowMin>max)return max+1}return d[a.length][b.length]};
DX.build=entries=>{
 entries.forEach((e,i)=>{e.i=i;const o=DX.opt(e.f);
  e.h=DX.norm(e.w);e.h2=e.h.replace(/^zich /,"");e.hs=e.h.replace(/ /g,"");
  let forms=[];
  if(e.p==="v"){const c=DX.conj(e.w,{sep:o.sep,aux:o.aux,part:o.part});e.cj=c;if(c)forms=c.forms}
  else if(e.p==="n")forms=DX.nounForms(e);
  else if(e.p==="adj")forms=DX.adjForms(e);
  e.fm=[...new Set(forms.map(DX.norm).filter(x=>x&&x!==e.h))];
  e.tu=DX.terms(e.uk);e.te=DX.terms(e.en);e.tf=DX.terms(e.fr);e.ta=DX.terms(e.ar);
 });
 const byForm=new Map();
 entries.forEach(e=>[...new Set([e.h,e.h2,e.hs,...e.fm])].forEach(f=>{if(!byForm.has(f))byForm.set(f,[]);byForm.get(f).push(e)}));
 return{entries,byForm};
};
DX.script=q=>/[Ѐ-ӿ]/.test(q)?"uk":/[؀-ۿ]/.test(q)?"ar":"lat";
DX.search=(ix,raw,{lang="uk",pos="",limit=60}={})=>{
 const q0=DX.norm(raw);if(!q0)return{list:[],q:""};
 const enOnly=/^to /.test(q0);const q=DX.stripArt(q0),sc=DX.script(q);const res=new Map();
 const put=(e,s,why)=>{if(pos&&e.p!==pos)return;const o=res.get(e.i);if(!o||o.s>s)res.set(e.i,{e,s,why})};
 const tl=sc==="uk"?["tu"]:sc==="ar"?["ta"]:["te","tf"];
 const wb=(t,q)=>t===q?0:t.startsWith(q)?1:(" "+t).includes(" "+q)?2:t.includes(q)?3:9;
 if(sc==="lat"&&!enOnly){const qs=q.replace(/ /g,"");[...(ix.byForm.get(q)||[]),...(ix.byForm.get(qs)||[])].forEach(e=>{const ex=e.h===q||e.h2===q||e.hs===qs;put(e,ex?0:1,ex?"":"form")})}
 for(const e of ix.entries){
  if(sc==="lat"&&!enOnly){const k=Math.min(wb(e.h,q),wb(e.h2,q));
   if(k===1)put(e,3);else if(k===2)put(e,5);else if(k===3&&q.length>=3)put(e,7);
   if(q.length>=3)for(const f of e.fm){if(f.startsWith(q)){put(e,6);break}}}
  for(const f of tl){for(const t of e[f]||[]){const k=wb(t,q);
   if(k===0)put(e,2);else if(k===1)put(e,4);else if(k===2)put(e,6);else if(k===3&&q.length>=3)put(e,8)}}
 }
 let list=[...res.values()];
 let fuzzy=false;
 if(!list.some(r=>r.s<=4)&&list.length<5&&q.length>=3){const max=q.length>=7?2:1;let nf=0;
  for(const e of ix.entries){const cands=sc==="lat"?[e.h2,...e.fm,...e.te]:sc==="uk"?e.tu:e.ta;
   for(const c of cands){if(Math.abs(c.length-q.length)>max)continue;const dd=DX.lev(c,q,max);if(dd<=max){put(e,10+dd,"fuzzy");fuzzy=true;nf++;break}}if(nf>=8)break}
  list=[...res.values()];}
 if(list.some(r=>r.s<=1))list=list.filter(r=>r.s<7);
 list.sort((a,b)=>a.s-b.s||a.e.l-b.e.l||(a.e.p==="phr")-(b.e.p==="phr")||a.e.w.length-b.e.w.length||a.e.w.localeCompare(b.e.w,"nl"));
 return{list:list.slice(0,limit),q,total:list.length,fuzzy:fuzzy&&list.every(r=>r.s>=10)};
};

// ========== DICTIONARY UI (data: dict/nl.json + lesson words; engine: DX) ==========
const DICT_UI={
 uk:{ph:"Нідерландською чи українською",loading:"Завантажую словник…",offline:"Повний словник недоступний без інтернету. Показую слова з уроків.",retry:"Спробувати ще раз",
  words:n=>"У словнику "+n.toLocaleString("uk")+" "+(n%10===1&&n%100!==11?"слово":n%10>=2&&n%10<=4&&(n%100<12||n%100>14)?"слова":"слів")+" · A1–A2",found:n=>"Знайдено: "+n,none:"Нічого не знайдено",did:"Можливо, ти мав на увазі:",
  all:"Усі",pos:{n:"ім.",v:"дієсл.",adj:"прикм.",adv:"присл.",prep:"прийм.",conj:"спол.",pron:"займ.",num:"числ.",det:"займ.",int:"виг.",phr:"вираз"},
  filters:[["","Усі"],["n","Іменники"],["v","Дієслова"],["adj","Прикметники"],["phr","Вирази"]],
  formOf:(f,w)=>"«"+f+"» — форма слова "+w,pl:"мн.",sg:"одн.",deW:"de-слово",hetW:"het-слово",both:"de або het",
  present:"Теперішній час",past:"Минулий час",perfect:"Perfectum",sep:p=>"Відокремлюваний префікс «"+p+"»: в реченні він іде в кінець.",refl:"Зворотне дієслово: ik … me, jij … je, hij … zich",
  irr:"неправильне дієслово",withZijn:"з zijn",withBoth:"з hebben або zijn",adjForm:"Перед іменником",cmp:"Порівняння",
  ex:"Приклад",fromLessons:"З уроків",en:"Англ.",listen:"Слухати",star:"Додати до «Мої слова»",unstar:"Прибрати з «Мої слова»",
  wod:"Слово дня",recent:"Нещодавно шукали",mine:"Мої слова",mineEmpty:"Натисни ☆ біля слова, щоб зберегти його тут.",tryT:"Спробуй:",clear:"Очистити"},
 en:{ph:"Dutch or English word",loading:"Loading dictionary…",offline:"The full dictionary needs an internet connection. Showing lesson words.",retry:"Try again",
  words:n=>n.toLocaleString("en")+" words · A1–A2",found:n=>n+" found",none:"Nothing found",did:"Did you mean:",
  all:"All",pos:{n:"noun",v:"verb",adj:"adj.",adv:"adv.",prep:"prep.",conj:"conj.",pron:"pron.",num:"num.",det:"det.",int:"interj.",phr:"phrase"},
  filters:[["","All"],["n","Nouns"],["v","Verbs"],["adj","Adjectives"],["phr","Phrases"]],
  formOf:(f,w)=>"“"+f+"” is a form of "+w,pl:"pl.",sg:"sg.",deW:"de-word",hetW:"het-word",both:"de or het",
  present:"Present",past:"Past",perfect:"Perfect",sep:p=>"Separable prefix “"+p+"”: it moves to the end of the sentence.",refl:"Reflexive verb: ik … me, jij … je, hij … zich",
  irr:"irregular verb",withZijn:"with zijn",withBoth:"with hebben or zijn",adjForm:"Before a noun",cmp:"Comparison",
  ex:"Example",fromLessons:"From lessons",en:"EN",listen:"Listen",star:"Add to My words",unstar:"Remove from My words",
  wod:"Word of the day",recent:"Recent searches",mine:"My words",mineEmpty:"Tap ☆ next to a word to save it here.",tryT:"Try:",clear:"Clear"}};
DICT_UI.fr=Object.assign({},DICT_UI.en,{pos:{n:"nom",v:"verbe",adj:"adj.",adv:"adv.",prep:"prép.",conj:"conj.",pron:"pron.",num:"num.",det:"dét.",int:"interj.",phr:"expression"},pl:"pl.",sg:"sg.",deW:"mot en de",hetW:"mot en het",both:"de ou het",ph:"Un mot en néerlandais ou en français",loading:"Chargement du dictionnaire…",offline:"Le dictionnaire complet a besoin d’Internet. Je montre les mots des leçons.",retry:"Réessayer",words:n=>n.toLocaleString("fr")+" mots · A1–A2",found:n=>n+" résultats",none:"Rien trouvé",did:"Vouliez-vous dire :",
 filters:[["","Tout"],["n","Noms"],["v","Verbes"],["adj","Adjectifs"],["phr","Expressions"]],wod:"Mot du jour",recent:"Recherches récentes",mine:"Mes mots",mineEmpty:"Touche ☆ à côté d'un mot pour l'enregistrer ici.",tryT:"Essaie :",listen:"Écouter",ex:"Exemple",fromLessons:"Des leçons",present:"Présent",past:"Passé",perfect:"Passé composé"});
DICT_UI.ar=Object.assign({},DICT_UI.en,{pos:{n:"اسم",v:"فعل",adj:"صفة",adv:"ظرف",prep:"حرف جر",conj:"أداة ربط",pron:"ضمير",num:"عدد",det:"أداة",int:"تعجب",phr:"عبارة"},pl:"جمع",sg:"مفرد",deW:"كلمة de",hetW:"كلمة het",both:"de أو het",ph:"كلمة بالهولندية أو العربية",loading:"جارٍ تحميل القاموس…",offline:"يحتاج القاموس الكامل إلى الإنترنت. أعرض كلمات الدروس.",retry:"حاول مرة أخرى",words:n=>n.toLocaleString("ar")+" كلمة · A1–A2",found:n=>"النتائج: "+n,none:"لم يتم العثور على شيء",did:"هل تقصد:",
 filters:[["","الكل"],["n","أسماء"],["v","أفعال"],["adj","صفات"],["phr","عبارات"]],wod:"كلمة اليوم",recent:"عمليات البحث الأخيرة",mine:"كلماتي",mineEmpty:"اضغط ☆ بجانب الكلمة لحفظها هنا.",tryT:"جرّب:",listen:"استمع",ex:"مثال",fromLessons:"من الدروس"});
const dU=()=>DICT_UI[uiLang]||DICT_UI.en;
const DICT={ix:null,loading:null,offline:false,retryAt:0,fails:0,pos:"",open:-1,corpus:null};
function dictTr(e){return uiLang==="uk"?e.uk:uiLang==="fr"?(e.fr||e.en):uiLang==="ar"?(e.ar||e.en):e.en}
function dictMerge(list){
 const key=(w,p)=>w.toLowerCase()+"|"+p,byKey=new Map(),byW=new Map(),byPl=new Map();
 list.forEach(e=>{byKey.set(key(e.w,e.p),e);if(!byW.has(e.w.toLowerCase()))byW.set(e.w.toLowerCase(),e);if(e.pl)byPl.set(e.pl.toLowerCase(),e)});
 allVocab().forEach(it=>{
  const m=String(it.nl).match(/^(de|het)\s+(.+)$/i),w=(m?m[2]:it.nl).trim(),g=m?m[1].toLowerCase():"";
  if(!w||it.gap||/[.?!]$/.test(w)||/[→:–]|\s\/\s/.test(w))return;
  let e=g?byKey.get(key(w,"n")):byW.get(w.toLowerCase());
  if(!e&&!g)e=byKey.get(key(w,"v"));
  if(!e)e=byPl.get(w.toLowerCase());
  if(e){if(!e.x&&it.ex_nl){e.x=it.ex_nl;e.xu=it.ex_uk||""}if(it.fr&&!e.fr)e.fr=it.fr;if(it.ar&&!e.ar)e.ar=it.ar;if(it.icon&&!e.ic)e.ic=it.icon;e.lesson=1;return}
  const ne={w,g,pl:"",p:g?"n":/\s/.test(w)?"phr":"x",l:1,uk:it.uk||it.en||"",en:it.en||"",fr:it.fr,ar:it.ar,x:it.ex_nl,xu:it.ex_uk,ic:it.icon,lesson:1};
  list.push(ne);byKey.set(key(w,ne.p),ne);byW.set(w.toLowerCase(),ne);
 });
 return list;
}
// LRN-001: a failed dictionary download keeps the lesson-word fallback and is retried (backoff ≈5 s … 5 min, online, «Try again»).
function dictLoad(force){
 if(DICT.loading)return DICT.loading;
 if(DICT.ix&&!DICT.offline)return Promise.resolve(DICT.ix);
 if(DICT.ix&&DICT.offline&&!force&&Date.now()<DICT.retryAt)return Promise.resolve(DICT.ix);
 DICT.loading=fetch("dict/nl.json").then(r=>{if(!r.ok)throw new Error(r.status);return r.json()})
  .then(list=>{if(!Array.isArray(list)||!list.length)throw new Error("Invalid dictionary");DICT.ix=DX.build(dictMerge(list));DICT.offline=false;DICT.fails=0;DICT.retryAt=0;return DICT.ix})
  .catch(()=>{DICT.offline=true;DICT.fails=Math.min(DICT.fails+1,8);const wait=Math.min(300000,5000*2**(DICT.fails-1));DICT.retryAt=Date.now()+Math.round(wait*(.75+Math.random()*.5));if(!DICT.ix)DICT.ix=DX.build(dictMerge([]));return DICT.ix})
  .finally(()=>{DICT.loading=null});
 return DICT.loading;
}
window.addEventListener("online",()=>{if(!DICT.offline)return;DICT.retryAt=0;dictLoad().then(()=>{if(typeof runSearch==="function")runSearch()})});
function dictCorpus(){
 if(DICT.corpus)return DICT.corpus;const c=[],seen=new Set();
 const add=(nl,uk,en)=>{if(!nl||seen.has(nl))return;seen.add(nl);c.push({nl,uk:uk||"",en:en||"",t:new Set(DX.norm(nl).split(" "))})};
 allVocab().forEach(it=>add(it.ex_nl,it.ex_uk,it.ex_en));
 if(typeof DIALOGUES!=="undefined")DIALOGUES.forEach(d=>d.lines.forEach(l=>add(l[1],l[2],l[3])));
 if(typeof SCENES!=="undefined")SCENES.forEach(s=>s.turns.forEach(t=>{add(cx(t[0]),cx(t[1]),cx(t[2]));t[3].forEach(o=>{if(o[1])add(cx(o[0]))})}));
 return DICT.corpus=c;
}
function dictExamples(e,max){
 const words=[e.h2,...e.fm].filter(w=>w&&!w.includes(" "));if(!words.length)return[];
 const own=e.x||"",out=[];
 for(const s of dictCorpus()){if(s.nl===own)continue;if(words.some(w=>s.t.has(w))){out.push(s);if(out.length>=max)break}}
 return out;
}
const dictKey=e=>e.w+"|"+e.p;
function dictMine(){return lsGet("leren_mywords",[])}
function dictRecent(){return lsGet("leren_dict_recent",[])}
function dictRemember(w){const r=dictRecent().filter(x=>x!==w);r.unshift(w);lsSet("leren_dict_recent",r.slice(0,8))}
function dictHi(text,q){
 const span=el("span");const t=String(text),n=DX.norm(t),i=q?n.indexOf(q):-1;
 if(i<0||n.length!==t.length){span.textContent=t;return span}
 span.append(t.slice(0,i));const m=el("mark","",t.slice(i,i+q.length));span.append(m,t.slice(i+q.length));return span;
}
function dictArt(g){if(!g)return null;const a=el("span","dx-art "+(g==="het"?"het":g==="de"?"de":"both"),g==="de,het"?"de/het":g);return a}
function dictSub(e){
 const u=dU();
 if(e.p==="n"&&e.pl)return u.pl+" "+e.pl;
 if(e.p==="v"&&e.cj){const c=e.cj;return c.pastS+" · "+(c.aux==="z"?"is ":c.aux==="hz"?"heeft/is ":"heeft ")+c.part}
 if(e.p==="adj"&&e.fm&&e.fm.length)return e.fm.slice(0,2).join(" · ");
 return "";
}
function dictSayBtn(text){const b=el("button","dx-say listen");b.type="button";b.setAttribute("aria-label",dU().listen+": "+text);b.appendChild(ico("volume"));b.onclick=ev=>{ev.stopPropagation();say(text,b)};return b}
function dictStarBtn(e,onChange){
 const u=dU(),k=dictKey(e),on=dictMine().includes(k);const b=el("button","dx-star"+(on?" on":""));b.type="button";
 b.setAttribute("aria-pressed",on?"true":"false");b.setAttribute("aria-label",on?u.unstar:u.star);b.textContent=on?"★":"☆";
 b.onclick=ev=>{ev.stopPropagation();const m=dictMine(),i=m.indexOf(k);if(i>=0)m.splice(i,1);else m.unshift(k);lsSet("leren_mywords",m.slice(0,300));if(onChange)onChange();else runSearch()};return b;
}
function dictSpeak(e){return e.p==="n"&&e.g&&e.g!=="de,het"?e.g+" "+e.w:e.w}
function dictRow(r,q){
 const e=r.e,u=dU(),row=el("div","dx-row"+(DICT.open===e.i?" open":""));row.dataset.i=e.i;
 const main=el("button","dx-main");main.type="button";main.setAttribute("aria-expanded",DICT.open===e.i?"true":"false");
 const head=el("div","dx-head");const a=dictArt(e.g);if(a)head.appendChild(a);
 const w=tgt(el("strong","dx-w"));w.appendChild(dictHi(e.w,q));head.appendChild(w);
 head.appendChild(el("span","dx-pos",(u.pos[e.p]||"")));
 head.appendChild(el("span","dx-lvl l"+e.l,e.l===1?"A1":"A2"));
 const tr=el("div","dx-tr");tr.appendChild(dictHi(dictTr(e)||"",DX.script(q)!=="lat"?q:""));
 main.append(head,tr);
 if(r.why==="form"){main.appendChild(el("div","dx-form",u.formOf(DICT.lastQ,e.w)))}
 const sub=dictSub(e);if(sub)main.appendChild(tgt(el("div","dx-sub",sub)));
 main.onclick=()=>{DICT.open=DICT.open===e.i?-1:e.i;if(DICT.open===e.i)dictRemember(e.w);runSearch()};
 row.append(dictSayBtn(dictSpeak(e)),main,dictStarBtn(e));
 if(DICT.open===e.i)row.appendChild(dictDetail(e));
 return row;
}
function dictTable(rows){const t=el("div","dx-table");rows.forEach(([a,b])=>{const ra=el("span","dx-k",a),rb=tgt(el("button","dx-v",b));rb.type="button";rb.onclick=()=>say(b);t.append(ra,rb)});return t}
function dictDetail(e){
 const u=dU(),d=el("div","dx-detail");
 if(uiLang==="uk"&&e.en)d.appendChild(el("p","dx-en",u.en+": "+e.en));
 if(e.p==="n"){
  const box=el("div","dx-block");
  if(e.g)box.appendChild(el("p","dx-note",e.g==="het"?u.hetW:e.g==="de"?u.deW:u.both));
  const rows=[[u.sg,(e.g&&e.g!=="de,het"?e.g+" ":"")+e.w]];if(e.pl)rows.push([u.pl,"de "+e.pl]);
  box.appendChild(dictTable(rows));d.appendChild(box);
 }
 if(e.p==="v"&&e.cj){
  const c=e.cj,o=DX.opt(e.f),refl=/^zich /.test(e.w),me=["me","je","zich","ons"];
  const r=(p,f,i)=>p+" "+f+(refl?" "+me[i]:"");
  const box=el("div","dx-block");
  box.appendChild(el("h4","",u.present));box.appendChild(dictTable([["ik",r("ik",c.ik,0)],["jij",r("jij",c.jij,1)],["hij/zij",r("hij",c.hij,2)],["wij",r("wij",c.wij,3)]]));
  box.appendChild(el("h4","",u.past));box.appendChild(dictTable([["ik",r("ik",c.pastS,0)],["wij",r("wij",c.pastP,3)]]));
  if(c.part){const aux=c.aux==="z"?"ben":"heb";box.appendChild(el("h4","",u.perfect+(c.aux==="z"?" · "+u.withZijn:c.aux==="hz"?" · "+u.withBoth:"")));
   box.appendChild(dictTable([["ik","ik "+aux+(refl?" me":"")+" "+c.part]]))}
  if(c.sep)box.appendChild(el("p","dx-note",u.sep(c.sep)));
  if(refl)box.appendChild(el("p","dx-note",u.refl));
  d.appendChild(box);
 }
 if(e.p==="adj"&&e.fm&&e.fm.length){
  const box=el("div","dx-block"),rows=[[u.adjForm,"de "+e.fm[0]+" …"]];
  if(e.fm.length>=3)rows.push([u.cmp,e.fm[1]+" · "+(e.fm[2].endsWith("e")?e.fm[3]||e.fm[2]:e.fm[2])]);
  box.appendChild(dictTable(rows));d.appendChild(box);
 }
 const exs=[];if(e.x)exs.push({nl:e.x,uk:e.xu||""});
 dictExamples(e,e.x?1:2).forEach(s=>exs.push({nl:s.nl,uk:uiLang==="uk"?s.uk:(s.en||s.uk),lesson:true}));
 if(exs.length){const box=el("div","dx-block");box.appendChild(el("h4","",u.ex));
  exs.forEach(x=>{const b=el("button","dx-ex");b.type="button";b.append(tgt(el("span","nl",x.nl)));if(x.uk&&uiLang==="uk")b.append(el("span","tr",x.uk));if(x.lesson)b.append(el("small","",u.fromLessons));b.onclick=()=>say(x.nl,b);box.appendChild(b)});
  d.appendChild(box)}
 return d;
}
function dictChips(label,items,onPick){const box=el("div","dx-chips-box");box.appendChild(el("h3","dx-h",label));const row=el("div","dx-chips");
 items.forEach(t=>{const c=tgt(el("button","dx-chip",t));c.type="button";c.onclick=()=>onPick(t);row.appendChild(c)});box.appendChild(row);return box}
function dictHome(box){
 const u=dU(),ix=DICT.ix,pick=t=>{$("searchInput").value=t;DICT.open=-1;runSearch()};
 const pool=ix.entries.filter(e=>(e.p==="n"||e.p==="v"||e.p==="adj")&&e.uk&&(e.x||e.p==="v"));
 if(pool.length){const d=new Date(),n=d.getFullYear()*372+d.getMonth()*31+d.getDate(),e=pool[(n*7919)%pool.length];
  const card=el("div","dx-wod");card.appendChild(el("h3","dx-h",u.wod));
  const r=dictRow({e,s:0},"");card.appendChild(r);box.appendChild(card)}
 const rec=dictRecent();if(rec.length)box.appendChild(dictChips(u.recent,rec,pick));
 const mine=dictMine();const mb=el("div","dx-mine");mb.appendChild(el("h3","dx-h",u.mine+(mine.length?" · "+mine.length:"")));
 if(!mine.length)mb.appendChild(el("p","dx-empty-s",u.mineEmpty));
 else{const map=new Map(ix.entries.map(e=>[dictKey(e),e]));mine.map(k=>map.get(k)).filter(Boolean).slice(0,50).forEach(e=>mb.appendChild(dictRow({e,s:0},"")))}
 box.appendChild(mb);
 box.appendChild(dictChips(u.tryT,uiLang==="uk"?["huizen","ging","лікар","grote","opgestaan","комуна"]:["huizen","ging","to go","grote","opgestaan","doctor"],pick));
}
function runSearch(){
 const u=dU(),box=$("searchResults"),meta=$("dictMeta"),inp=$("searchInput");if(!box)return;
 inp.placeholder=u.ph;const clr=$("dictClear");if(clr)clr.hidden=!inp.value;
 dictFilters();
 if(!DICT.ix){box.replaceChildren(el("div","search-empty",u.loading));dictLoad().then(()=>runSearch());return}
 // fallback in use: reopening the dictionary tries the full one again once its backoff is over (never more than one request)
 if(DICT.offline&&!DICT.loading&&Date.now()>=DICT.retryAt)dictLoad().then(()=>runSearch());
 box.replaceChildren();
 if(DICT.offline){const p=el("p","dx-offline",u.offline+" "),b=el("button","dx-retry",DICT.loading?u.loading:u.retry);b.type="button";b.disabled=!!DICT.loading;b.onclick=()=>{b.disabled=true;b.textContent=u.loading;dictLoad(true).then(()=>runSearch())};p.appendChild(b);box.appendChild(p)}
 const raw=inp.value||"";
 const hint=$("dictHint");if(hint)hint.hidden=!!raw.trim();
 if(!raw.trim()){meta.textContent=u.words(DICT.ix.entries.length);dictHome(box);return}
 const r=DX.search(DICT.ix,raw,{pos:DICT.pos});DICT.lastQ=raw.trim();DICT.lastRes=r;
 meta.textContent=r.list.length?u.found(r.total):"";
 if(!r.list.length){box.appendChild(el("div","search-empty",u.none));return}
 if(r.fuzzy)box.appendChild(el("p","dx-did",u.did));
 r.list.slice(0,40).forEach(x=>box.appendChild(dictRow(x,r.q)));
}
function dictFilters(){
 const f=$("dictFilters");if(!f)return;const u=dU();
 if(f.dataset.lang!==uiLang){f.replaceChildren();u.filters.forEach(([p,l])=>{const b=el("button","dx-filter",l);b.type="button";b.dataset.pos=p;b.onclick=()=>{DICT.pos=p;DICT.open=-1;runSearch()};f.appendChild(b)});f.dataset.lang=uiLang}
 f.querySelectorAll(".dx-filter").forEach(b=>{const on=b.dataset.pos===DICT.pos;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on?"true":"false")});
}

$("searchBtn")&&$("searchBtn").addEventListener("click",openSearch);
$("searchClose")&&$("searchClose").addEventListener("click",closeSearch);
$("searchModal")&&$("searchModal").addEventListener("click",e=>{ if(e.target===$("searchModal")) closeSearch(); });
if($("searchInput")){let dxT=0;const si=$("searchInput");
 si.addEventListener("input",()=>{clearTimeout(dxT);DICT.open=-1;dxT=setTimeout(runSearch,110)});
 si.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();const r=DICT.lastRes;if(r&&r.list[0]){DICT.open=r.list[0].e.i;dictRemember(r.list[0].e.w);runSearch();try{si.blur()}catch(x){}}}});
 $("dictClear").addEventListener("click",()=>{si.value="";DICT.open=-1;runSearch();try{si.focus()}catch(x){}});}
document.addEventListener("keydown",e=>{ if(e.key==="Escape"){ closeSearch(); const gm=$("goalModal"); if(gm) gm.hidden=true; } });

$("themeToggle").addEventListener("click",()=>{
 const cur=document.documentElement.dataset.theme==="dark"?"dark":"light";
 const n=cur==="dark"?"light":"dark";
 document.documentElement.dataset.theme=n;
 try{localStorage.setItem("poly_theme",n)}catch(e){}
 updateHeader();
});

// ========== APP SHELL: views (lesson / toets / dictionary / progress), sheets, vector icons ==========
const ICONS={
 lesson:'<path d="M12 4 2 9l10 5 10-5z"/><path d="M6 11v5c3 2.6 9 2.6 12 0v-5"/>',
 toets:'<rect x="5" y="4" width="14" height="17" rx="2.5"/><path d="M9 4V2.8h6V4M9 10h6M9 14h6M9 18h3"/>',
 dict:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
 progress:'<path d="M5 20V11M11 20V5M17 20v-7M3 20h18"/>',
 study:'<path d="M2.5 5.5c3.2-1.6 6.3-1.4 9.5 1 3.2-2.4 6.3-2.6 9.5-1v13c-3.2-1.6-6.3-1.4-9.5 1-3.2-2.4-6.3-2.6-9.5-1z"/><path d="M12 6.5v13"/>',
 quiz:'<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><path d="m8 12.2 2.8 2.8L16 9.5"/>',
 audio:'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="5" height="7" rx="2"/><rect x="16" y="14" width="5" height="7" rx="2"/>',
 build:'<rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/><rect x="8" y="3" width="8" height="8" rx="2"/>',
 review:'<path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1"/><path d="M3.5 3.5V9H9"/>',
 settings:'<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
 flame:'<path fill="currentColor" stroke="none" d="M12 22c4.2 0 7.3-3 7.3-7.2 0-4.6-3.6-6.8-4.6-11.3-2.9 1.9-5.3 5.2-5.3 8.4-1.1-.7-1.9-1.9-2.1-3.4-1.6 1.9-2.6 4.2-2.6 6.4C4.7 19 7.8 22 12 22z"/>',
 star:'<path fill="currentColor" stroke="none" d="m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.5l-5.8 3 1.1-6.5-4.7-4.6 6.5-.9z"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3.2 3.3 3.2 14.7 0 18M12 3c-3.2 3.3-3.2 14.7 0 18"/>',
 chat:'<path d="M4 4.5h16v11.5H9.5L4 20.5z"/><path d="M8 9h8M8 12.5h5"/>',
 today:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>',
 more:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
 mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
 volume:'<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
 moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.6 9.2a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .9-1 1.6v.5"/><path d="M12 17h.01"/>',
 close:'<path d="M6 6l12 12M18 6 6 18"/>',
 chevron:'<path d="m9 6 6 6-6 6"/>',
 bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/>',
 games:'<rect x="2.5" y="7" width="19" height="11" rx="5.5"/><path d="M7.5 10.5v4M5.5 12.5h4"/><circle cx="15.5" cy="11.5" r="1" fill="currentColor"/><circle cx="17.5" cy="13.8" r="1" fill="currentColor"/>',
 share:'<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/>'
};
function ico(name,cls){const s=el("span","ico"+(cls?" "+cls:""));s.setAttribute("aria-hidden","true");s.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+(ICONS[name]||"")+"</svg>";return s}
function fillIcons(root){(root||document).querySelectorAll("[data-ico]").forEach(e=>{if(!e.firstChild)e.replaceWith(Object.assign(ico(e.dataset.ico,e.className.replace(/\bico\b/,"").trim()),{}))})}
const NAV_UI={
 uk:{lesson:"Урок",toets:"Тести",dict:"Словник",progress:"Прогрес",settings:"Налаштування",topics:"Вибір теми",change:"Змінити",level:"Рівень",learn:"Мова, яку вчу",expl:"Мова пояснень",voice:"Голос озвучення",voicePick:"Вибрати",voiceDevice:"голос пристрою",auto:"Автоозвучення",autoHint:"слово звучить саме, щойно з’являється",theme:"Темна тема",goal:"Ціль дня",goalV:n=>n+" балів",guide:"Інструкція",guideBtn:"Показати",dictTitle:"Словник",dictHint:"Шукай нідерландською, українською чи англійською. Словник розуміє форми (huizen → huis, ging → gaan) і помилки в написанні.",progressTitle:"Мій прогрес",toetsTitle:"Toets — міні-іспити як на курсі",pvLearned:"Вивчено слів",pvReview:"До повторення",pvPoints:"Балів усього",pvStreak:"Днів поспіль",pvToets:"Найкращі результати Toets",pvNone:"ще не складали",close:"Закрити",streakT:n=>n?n+" дн. поспіль":"Серія ще не почалась"},
 en:{lesson:"Lesson",toets:"Tests",dict:"Dictionary",progress:"Progress",settings:"Settings",topics:"Choose a topic",change:"Change",level:"Level",learn:"I'm learning",expl:"Explanations in",voice:"Speech voice",voicePick:"Choose",voiceDevice:"device voice",auto:"Auto-play audio",autoHint:"a word is spoken as soon as it appears",theme:"Dark theme",goal:"Daily goal",goalV:n=>n+" points",guide:"Guide",guideBtn:"Show",dictTitle:"Dictionary",dictHint:"Search in Dutch or English. The dictionary understands word forms (huizen → huis, ging → gaan) and typos.",progressTitle:"My progress",toetsTitle:"Toets — mini exams like in class",pvLearned:"Words learned",pvReview:"To review",pvPoints:"Total points",pvStreak:"Days in a row",pvToets:"Best Toets results",pvNone:"not taken yet",close:"Close",streakT:n=>n?n+"-day streak":"No streak yet"},
 fr:{lesson:"Leçon",toets:"Tests",dict:"Dico",progress:"Progrès",settings:"Réglages",topics:"Choisir un thème",change:"Changer",level:"Niveau",learn:"J'apprends",expl:"Explications en",voice:"Voix",voicePick:"Choisir",voiceDevice:"voix de l'appareil",auto:"Lecture auto",autoHint:"le mot est lu dès qu'il apparaît",theme:"Thème sombre",goal:"Objectif du jour",goalV:n=>n+" points",guide:"Guide",guideBtn:"Afficher",dictTitle:"Dictionnaire",dictHint:"Cherche en néerlandais ou en français. Le dictionnaire reconnaît les formes (huizen → huis, ging → gaan) et les fautes de frappe.",progressTitle:"Mes progrès",toetsTitle:"Toets — mini-examens comme en classe",pvLearned:"Mots appris",pvReview:"À réviser",pvPoints:"Points au total",pvStreak:"Jours d'affilée",pvToets:"Meilleurs résultats Toets",pvNone:"pas encore passé",close:"Fermer",streakT:n=>n?n+" jours d'affilée":"Pas encore de série"},
 ar:{lesson:"الدرس",toets:"الاختبارات",dict:"القاموس",progress:"التقدّم",settings:"الإعدادات",topics:"اختر موضوعًا",change:"تغيير",level:"المستوى",learn:"أتعلّم",expl:"لغة الشرح",voice:"صوت النطق",voicePick:"اختيار",voiceDevice:"صوت الجهاز",auto:"النطق التلقائي",autoHint:"تُنطق الكلمة فور ظهورها",theme:"الوضع الداكن",goal:"هدف اليوم",goalV:n=>n+" نقطة",guide:"الشرح",guideBtn:"عرض",dictTitle:"القاموس",dictHint:"ابحث بالهولندية أو العربية أو الإنجليزية. يفهم القاموس صيغ الكلمات والأخطاء الإملائية.",progressTitle:"تقدّمي",toetsTitle:"Toets — امتحانات قصيرة كما في الصف",pvLearned:"كلمات تعلّمتها",pvReview:"للمراجعة",pvPoints:"مجموع النقاط",pvStreak:"أيام متتالية",pvToets:"أفضل نتائج Toets",pvNone:"لم يُؤدَّ بعد",close:"إغلاق",streakT:n=>n?n+" أيام متتالية":"لا سلسلة بعد"}
};
const navU=()=>NAV_UI[uiLang]||NAV_UI.uk;
const LESSON_MODES=()=>["study","quiz","audio"].concat(targetLang==="nl"?["build"]:[],["review"]);
let learningPath=null;
// "Вільна практика" is remembered: the app then opens on the lesson page with the bottom dock instead of the route home.
let homePref=validStored("leren_home_v1",["path","free"],"path");
const setHomePref=v=>{homePref=v;try{localStorage.setItem("leren_home_v1",v)}catch(e){}};
let view=targetLang==="nl"&&homePref!=="free"?"path":"lesson",lessonMode=validStored("leren_lesson_mode",["study","quiz","audio","build","review"],"quiz");
if(lessonMode==="build"&&targetLang!=="nl")lessonMode="quiz";
mode=lessonMode;
function applyView(){
 if(view!=="toets"){$("card").classList.remove("test-library");$("card").removeAttribute("dir");}
 const m=document.querySelector("main");if(m){m.dataset.view=view;if(view!=="games")delete m.dataset.gplay}
 document.querySelectorAll("[data-views]").forEach(e=>{e.hidden=!e.dataset.views.split(" ").includes(view)});
 // Variant B: on the lesson page the question number and progress bar sit in the card header.
 const head=$("lessonHead"),prog=$("prog"),bar=document.querySelector("main > .bar")||document.querySelector(".lesson-head .bar"),meta=document.querySelector(".meta");
 if(head&&prog&&bar&&meta){if(view==="lesson"){head.append(prog,bar)}else if(prog.parentElement!==meta){meta.prepend(prog);meta.after(bar)}}
 syncDiphthongsLesson();
 const guide=$("lessonGuide");if(guide)guide.hidden=view!=="lesson"||tab==="diphthongs";
 $("headerRoute").hidden=targetLang!=="nl";
}
function setView(v){
 delete document.querySelector("main").dataset.ghome;const prev=view;if(v==="path"&&targetLang!=="nl")v="lesson";view=v;if(learningPath)learningPath.pauseSpeech();if(typeof gStop==="function")gStop();
 try{LerenAudio.cancelAdvance();if(prev!==v&&LerenAudio.state.status==="blocked")LerenAudio.stop();$("soundGate")?.remove()}catch(e){} // TEST-053: no sound or move left over from the previous screen
 if(prev==="games"&&v!=="games"){if(gState&&gState.chat)aiRemember(gState);gState=null;}
 const wasGames=cardOwner==="games";{const c=$("card");if(c)c.classList.remove("ai-chat-card","lexi-b")} // TEST-033
 if(v==="path"){if(learningPath)learningPath.open();updateModeButtons()}
 else if(v==="toets"){cardOwner="lesson";mode="toets";updateModeButtons();newRound()}
 else if(v==="lesson"){const need=mode!==lessonMode||wasGames;cardOwner="lesson";mode=lessonMode;updateModeButtons();if(need)newRound()}
 else if(v==="games"){if(mode==="toets")mode=lessonMode;updateModeButtons();renderGamesHome()}
 else{updateModeButtons();
  if(v==="dict"){const i=$("searchInput");i.placeholder=getUI().searchPh||"Zoek een woord…";runSearch();if(!matchMedia("(pointer:coarse)").matches)setTimeout(()=>{try{i.focus({preventScroll:true})}catch(e){}},50)}
  if(v==="progress")renderProgressView()}
 applyView();if(prev!==v)window.scrollTo({top:0});
}
// TEST-050: «Today with Lexi». The guided home and the 5-tab navigation (Today · Learn · Lexi · Games · More) are on for the Dutch
// course when both modules loaded. Every existing screen stays reachable: the course map, tests and free practice under
// Learn; dictionary, progress, profile, LIFE, clock and settings under More.
const guidedOn=()=>!!(window.LerenGuided&&window.LerenToday&&targetLang==="nl");
function guidedTab(){let chat=false;try{chat=!!lexiView}catch(e){}if(chat)return "lexi";if(view==="games")return "games";if(view==="path")return learningPath&&learningPath.screen==="map"?"learn":"today";if(view==="lesson"||view==="toets")return "learn";return "more"}
function openLearn(){setHomePref("path");setView("path");if(learningPath)learningPath.map();renderDock()}
function openToday(){setHomePref("path");setView("path");if(learningPath)learningPath.today();renderDock()}
function openFree(pref){if(pref)setHomePref("free");if(tab==="clock"){const c=CATEGORIES.find(x=>x.id===currentCat);tab=(c&&c.tabs.find(t=>t!=="clock"&&tabVisible(t)))||"all";saveStore();buildNav()}setView("lesson");newRound();openSheet("topicsSheet")}
function openClock(){switchCourse("a11");currentCat="nums";tab="clock";saveStore();buildNav();setView("lesson");newRound()}
function openMore(){
 LerenToday.more({lang:uiLang,items:[
  {id:"profile",icon:"👤",run:openProfile},{id:"dict",icon:"🔎",run:()=>setView("dict")},{id:"progress",icon:"🏆",run:()=>setView("progress")},
  {id:"tests",icon:"📝",run:()=>setView("toets")},{id:"life",icon:"🎬",run:()=>{location.href="./learn-life.html"}},{id:"clock",icon:"🕒",run:openClock},
  {id:"free",icon:"🗂️",run:()=>openFree(false)},{id:"settings",icon:"⚙️",run:()=>$("settingsBtn").click()},
  // TEST-050 RC: the old home's footer links (guides, about) live here now; «Мої подарунки» = «Прогрес і досягнення»
  {id:"guides",icon:"📘",run:()=>{location.href="./guides/"}},{id:"about",icon:"ℹ️",run:()=>{try{LerenFocus.about(uiLang)}catch(e){}}}]});
}
function openProfile(){
 const G=LerenGuided,p=G.profile(localStorage),n=G.name(localStorage);
 LerenToday.profile({lang:uiLang,name:n.name,goals:p.goals,pace:p.pace,goal:goalMin(),
  onSave:d=>{const named=G.cleanName(d.name)?!!G.setName(localStorage,d.name,false):(G.clearName(localStorage),true),prof=!!G.saveProfile(localStorage,{goals:d.goals,pace:d.pace,namePrompt:"done"});let goal=true;try{localStorage.setItem("leren_goal_min",JSON.stringify(d.goal))}catch(e){goal=false}updateStats();if(learningPath)learningPath.refresh();return named&&prof&&goal}, // LerenBe 273: false = not saved (the profile says so)
  onDeleteName:()=>{G.clearName(localStorage);if(learningPath)learningPath.refresh()}});
}
// The courses offered at the first run: Dutch first, then the other live courses that have lessons on this device.
function guidedCourses(){
 const R=window.LerenCourses;
 let list=["nl"];try{if(R)list=R.available(localStorage).map(c=>c.id).filter(id=>id==="nl"||(window.LerenCourseData&&window.LerenCourseData[id])||(R.FILES&&R.FILES[id]))}catch(e){}
 // TEST-050 RC: English and French are honest about their size (counted from the course data, never hard-coded).
 const sub=id=>{if(id==="nl")return "A1.1 – A2";try{const st=window.LerenCoursePlayer.status(id,uiLang);return LerenToday.tr(uiLang).betaChip(st.total,st.levels)}catch(e){return ""}};
 return list.map(id=>[id,R?R.name(id,uiLang):id,sub(id)]);
}
function startGuidedOnboarding(){
 const G=LerenGuided;
 const dlg=LerenToday.onboarding({lang:uiLang,langs:UI_LANGS.map(l=>[l,LANG_NAMES[l]||l]),setLang:l=>{changeUiLang(l);const p=$("uiLangPicker");if(p)p.value=uiLang;return uiLang},
  courses:()=>guidedCourses(), // names in the current interface language (step 1 can switch it)
  onDone:d=>{
   lsSet("leren_welcome_seen",true);lsSet("leren_level_asked",true);lsSet("leren_goal_min",[5,10,15,20].includes(d.goal)?d.goal:10);
   if(d.name)G.setName(localStorage,d.name,false); // LerenBe 281 (B2): no AI consent any more, the name stays on the device
   G.saveProfile(localStorage,{goals:d.goals,pace:d.pace,onboarded:G.day(),source:"new",namePrompt:d.nameAsked?"done":null});
   // TEST-050: English / French chosen → that course and its first lesson; the Dutch route is not started.
   const R=window.LerenCourses,P=window.LerenCoursePlayer;
   if(d.course&&d.course!=="nl"&&R&&P&&R.choose(localStorage,d.course)){
    setView("path");setTimeout(()=>{if(!learningPath)initLearningPath();if(learningPath)learningPath.refresh();renderDock();
     P.open(d.course,uiLang,{start:d.start!=="self",onClose:()=>{if(learningPath)learningPath.refresh()}})},60);return}
   if(R)R.choose(localStorage,"nl");
   if(d.start!=="self")lsSet(START_KEY,d.start==="zero"?"zero":"words");
   // Straight into learning: the session (review → lesson → practice), the 12-question level check, or the course map.
   setView("path");setTimeout(()=>{if(!learningPath)initLearningPath();if(!learningPath)return;
    if(d.start==="test")learningPath.startPlacement();else if(d.start==="self")openLearn();else{learningPath.start();renderDock()}},60);
  }});
 // Release 283: the size of English and French (step 1) comes from their lessons, which load on demand.
 if(window.LerenCourses&&LerenCourses.load&&dlg&&dlg.redraw){const miss=guidedCourses().map(c=>c[0]).filter(id=>id!=="nl"&&!(window.LerenCourseData&&window.LerenCourseData[id]));
  if(miss.length)Promise.all(miss.map(id=>LerenCourses.load(id))).then(()=>dlg.redraw())}
}
function renderDock(){
 const u=navU(),wrap=$("modeButtons");if(!wrap)return;wrap.replaceChildren();
 if(guidedOn()){
  const L=LerenToday.tr(uiLang).nav,active=guidedTab();wrap.classList.add("td-dock");
  [["today","today",openToday],["learn","lesson",openLearn],["lexi","chat",()=>{aiStart();renderDock()}],["games","games",()=>setView("games")],["more","more",openMore]].forEach(([id,icon,run])=>{
   const b=el("button",id===active?"primary":"");b.type="button";b.dataset.tab=id;b.dataset.view=id;if(id===active)b.setAttribute("aria-current","page");
   b.append(ico(icon,"dock-ic"),el("span","dock-tx",L[id]));b.onclick=run;wrap.appendChild(b)});
  return;
 }
 wrap.classList.remove("td-dock");
 [["lesson",u.lesson],["games",gU().games],["toets",u.toets],["dict",u.dict],["progress",u.progress]].forEach(([v,label])=>{
  const b=el("button",v===view||(v==="lesson"&&view==="path")?"primary":"");b.type="button";b.title=label;b.dataset.view=v;
  if(v===view||(v==="lesson"&&view==="path"))b.setAttribute("aria-current","page");
  b.append(ico(v,"dock-ic"),el("span","dock-tx",label));
  b.onclick=()=>setView(v==="lesson"&&targetLang==="nl"&&homePref!=="free"?"path":v);wrap.appendChild(b);
 });
}
function renderLessonModes(){
 const guide=$("lessonGuide");if(guide){guide.replaceChildren(LerenCompanion.help(uiLang,DATA[tab]?.items[0]?.gap&&(mode==="quiz"||mode==="review")?"gap":mode));guide.hidden=view!=="lesson"||tab==="diphthongs"}
 const wrap=$("lessonModes");if(!wrap)return;wrap.replaceChildren();
 const u=getUI(),d=DOCK[uiLang]||DOCK.uk;
 LESSON_MODES().forEach(m=>{
  const b=el("button","seg-btn");b.type="button";b.setAttribute("role","tab");b.dataset.mode=m;
  const on=m===mode;b.setAttribute("aria-selected",String(on));b.title={study:u.study,quiz:u.quiz,audio:u.audio,build:u.build,review:u.reviewMode}[m]||d[m];
  b.append(ico(m),el("span","",d[m]));
  b.onclick=()=>{if(mode===m)return;mode=m;lessonMode=m;try{localStorage.setItem("leren_lesson_mode",m)}catch(e){}updateModeButtons();newRound()};
  wrap.appendChild(b);
 });
}
function renderTopicBar(){
 const b=$("topicBar");if(!b)return;const u=getUI(),cat=CATEGORIES.find(c=>c.id===currentCat);
 const topic=LerenCompanion.topic({lang:uiLang,id:tab,title:tab==="all"?u.all:(u.tabs[tab]||tab).replace(/^\d+\.\s*/,""),category:cat?(u.cats[cat.id]||cat.id):"",level:(levelById(curLevel)||{}).name||"A1.1",onChoose:()=>openSheet("topicsSheet")});
 b.className=topic.className;b.replaceChildren(...topic.childNodes);b.title=LerenCompanion.tr(uiLang).choose;b.setAttribute("aria-label",topic.getAttribute("aria-label"));
 // Card header chip: "Chapter › Topic ▾" — tap to change the topic.
 const lh=$("lhTopic");if(lh){const tTitle=(tab==="all"?u.all:(u.tabs[tab]||tab).replace(/^\d+\.\s*/,"")).replace(/^\p{Extended_Pictographic}\uFE0F?\s*/u,""),cTitle=cat?(u.cats[cat.id]||cat.id):"";
  lh.replaceChildren(...(cTitle?[el("span","lh-ch",cTitle+" ›")," "]:[]),el("span","",tTitle),el("span","lh-caret","▾"));
  lh.title=LerenCompanion.tr(uiLang).choose;lh.setAttribute("aria-label",LerenCompanion.tr(uiLang).choose+": "+(cTitle?cTitle+" — ":"")+tTitle)}
 const sr=$("sheetRoute");if(sr){sr.hidden=targetLang!=="nl";sr.textContent=({uk:"‹ Мій навчальний маршрут",en:"‹ My learning path",fr:"‹ Mon parcours",ar:"‹ مساري التعليمي"})[uiLang]||"‹ Мій навчальний маршрут"}
 const guide=$("lessonGuide");if(guide){guide.setAttribute("aria-label",LerenCompanion.tr(uiLang).help);guide.replaceChildren(LerenCompanion.help(uiLang,DATA[tab]?.items[0]?.gap&&(mode==="quiz"||mode==="review")?"gap":mode));guide.hidden=view!=="lesson"||tab==="diphthongs"}
}

function openSheet(id,detail=false){
 const s=$(id);if(!s)return;s.hidden=false;document.body.classList.add("sheet-open");
 if(id==="topicsSheet"){buildNav();topicStep(detail&&!!currentCat)} // detail: open on the current chapter's lessons
 const x=s.querySelector(".sheet-x");if(x)setTimeout(()=>{try{x.focus({preventScroll:true})}catch(e){}},30);
}
function closeSheet(id){const s=$(id);if(!s||s.hidden)return;s.hidden=true;if(!document.querySelector(".sheet:not([hidden])"))document.body.classList.remove("sheet-open");const opener=id==="topicsSheet"?(view==="lesson"?$("lhTopic"):$("topicBar")):$("settingsBtn");if(opener&&!opener.closest("[hidden]"))try{opener.focus({preventScroll:true})}catch(e){}}
document.querySelectorAll(".sheet").forEach(s=>{s.addEventListener("click",e=>{if(e.target===s)closeSheet(s.id)})});
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>closeSheet(b.dataset.close)));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("voiceDialog")?.open){const open=[...document.querySelectorAll(".sheet:not([hidden])")].pop();if(open)closeSheet(open.id)}});
$("topicBar").addEventListener("click",()=>openSheet("topicsSheet"));
$("lhTopic").addEventListener("click",()=>openSheet("topicsSheet",true)); // straight to this chapter's lessons; "Усі теми курсу" goes back
$("sheetRoute").addEventListener("click",()=>{closeSheet("topicsSheet");setHomePref("path");setView("path");if(learningPath)learningPath.home()});
$("settingsBtn").addEventListener("click",()=>{acctRender();openSheet("settingsSheet")});
// Logo = home: the start screen the learner chose (route, or the lesson page after "Вільна практика").
// The logo always opens the main page, also for learners who chose free study: from there "Самостійно вивчати" is one tap away.
function goHome(){setHomePref("path");setView("path");if(learningPath)learningPath.home();window.scrollTo({top:0})}
$("brandHome").addEventListener("click",goHome);
$("brandHome").addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();goHome()}});
$("headerRoute").addEventListener("click",()=>{setHomePref("path");setView("path");if(learningPath)learningPath.home()});
$("streakPill").addEventListener("click",()=>setView("progress"));
$("goalBtn").addEventListener("click",openGoalModal);
function renderShellText(){
 const n=navU(),u=getUI(),p=pgU();
 const sb=$("settingsBtn");sb.replaceChildren(ico("settings"));sb.title=n.settings;sb.setAttribute("aria-label",n.settings);
 $("settingsTitle").textContent=n.settings;$("topicsTitle").textContent=n.topics;$("lblLevel").textContent=n.level;
 document.querySelectorAll(".sheet-x").forEach(x=>{x.replaceChildren(ico("close"));x.setAttribute("aria-label",n.close)});
 $("targetLabel").textContent=n.learn;$("uiLabel").textContent=n.expl;
 $("voiceRowLabel").textContent=n.voice;
 const saved=lsGet("leren_voice_"+targetLang,""),ru=getUI();
 $("voiceRowValue").textContent=recordedAvailable()&&useRecorded()?String((recVoice()==="f"?ru.voiceRecordedF:ru.voiceRecorded)||"").replace(/^🎙\s*/,""):saved?(""+saved).split("|")[1]||saved:n.voiceDevice;
 $("voiceSettingsBtn").textContent=n.voicePick;
 $("autoRowLabel").textContent=n.auto;$("autoRowHint").textContent=n.autoHint;
 $("themeRowLabel").textContent=n.theme;$("goalRowLabel").textContent=n.goal;$("goalBtn").textContent=goalMin()+" "+LerenInsights.ui(uiLang).min;
 $("helpRowLabel").textContent=n.guide;$("helpBtn").textContent=n.guideBtn;
 $("dictTitle").textContent=n.dictTitle;$("dictHint").textContent=n.dictHint;$("progressTitle").textContent=n.progressTitle;$("toetsTitle").textContent=n.toetsTitle;
 const st=streakState(),sp=$("streakPill");sp.replaceChildren(ico("flame"),el("span","",String(st.n)));sp.classList.toggle("off",!st.n);sp.title=n.streakT(st.n);sp.setAttribute("aria-label",n.streakT(st.n));
 const guideText=LerenCompanion.tr(uiLang),route=$("headerRoute");route.replaceChildren(el("strong","","🐾 "+guideText.route)," ",el("small","",guideText.routeHint));route.hidden=targetLang!=="nl";
 $("tagline").textContent=targetLang==="nl"?guideText.brand:({en:"English",fr:"Français"})[targetLang]||guideText.brand;
 const sc=$("score");sc.replaceChildren(ico("star"),el("span","",String(score)),el("span","comp-points-label",pgU().xp));sc.title=(u.points||"Points")+": "+score;
 const pathBack=$("pathReturn");if(pathBack)pathBack.textContent=({uk:"‹ До навчального маршруту",en:"‹ Back to my learning path",fr:"‹ Retour au parcours",ar:"العودة إلى مسار التعلّم ›"})[uiLang];
 fillIcons();renderTopicBar();if(typeof renderPushRow==="function")renderPushRow();
}
const PROGRESS_EMPTY_UI={
 uk:{title:'Перший крок — і тут з’являться твої результати',text:'Урок займає 5–10 хвилин. За навчання та нові рекорди ти отримуватимеш бали.',start:'Почати урок →',results:'Після першого тесту тут з’явиться твій результат.'},
 en:{title:'Take one step to see your results here',text:'A lesson takes 5–10 minutes. Learning and new best results earn points.',start:'Start a lesson →',results:'Your result will appear here after your first test.'},
 fr:{title:'Fais un premier pas pour voir tes résultats ici',text:'Une leçon prend 5 à 10 minutes. L’apprentissage et les nouveaux records rapportent des points.',start:'Commencer une leçon →',results:'Ton résultat apparaîtra ici après ton premier test.'},
 ar:{title:'ابدأ لتظهر نتائجك هنا',text:'يستغرق الدرس ٥–١٠ دقائق. تكسب نقاطاً بالتعلّم وتحسين نتائجك.',start:'ابدأ درساً ←',results:'ستظهر نتيجتك هنا بعد أول اختبار.'}
};
function renderProgressView(){
 const n=navU(),grid=$("pvGrid"),tb=$("pvToets");if(!grid)return;renderRewards();
 renderProgressPanel();
 let ins=$("pvInsights");if(!ins){ins=el("div","pv-insights");ins.id="pvInsights";grid.before(ins)}renderInsights(ins);
 grid.replaceChildren();
 const emptyCopy=PROGRESS_EMPTY_UI[uiLang]||PROGRESS_EMPTY_UI.uk;
 if(score===0&&learnedCount(curLevel)===0){const welcome=el("div","pv-empty");welcome.append(el("strong","",emptyCopy.title),el("p","",emptyCopy.text));const start=el("button","btn primary",emptyCopy.start);start.type="button";start.onclick=()=>setView("path");welcome.appendChild(start);grid.appendChild(welcome)}
 [[n.pvLearned,learnedCount(curLevel)],[n.pvReview,dueItems(curLevel).length]].forEach(([l,v])=>{const d=el("div","pv-tile");d.append(el("strong","",String(v)),el("span","",l));grid.appendChild(d)});
 tb.replaceChildren(el("h3","",n.pvToets));
 const best=lsGet("poly_toetsbest",{}),list=el("div","pv-list"),tests=TOETS.filter(t=>t.kind!=="leveltest"&&(t.lvl||"a11")===curLevel);
 if(tests.every(t=>best[t.id]==null))tb.appendChild(el("p","pv-empty-hint",emptyCopy.results));
 tests.forEach(t=>{const r=el("div","pv-row"),b=best[t.id];
  r.append(el("span","",t.title[uiLang]||t.title.en||t.id),el("strong","",b!=null?b+" / "+t.questions.length:n.pvNone));if(b==null)r.classList.add("none");list.appendChild(r)});
 tb.appendChild(list);renderDiphthongsProgress(tb);
 const mk=$("pvMistakes");if(mk&&typeof renderMistakes==="function")renderMistakes(mk);
}

// ========== GROWTH: first-run level question, rating prompt (Android app), share result ==========
const PLAY_PACKAGE="be.leren.app"; // change here if the Play package name changes
const SITE_URL="https://lerenbe.com/";
const GROW_UI={
 uk:{lvlQ:"З чого почнемо?",lvlHint:"Можна змінити будь-коли через «Змінити» над уроком.",lvlNew:"Я тільки починаю",lvlNewS:"Рівень A1.1 з перших слів",lvlKnow:"Я вже знаю основи A1.1",lvlKnowS:"Тест на рівень A1.2 ({n} питань)",rateQ:"Подобається lerenbe.com?",rateT:"Оціни застосунок у Google Play. Це допоможе іншим українцям у Бельгії його знайти.",rateYes:"⭐ Оцінити",rateLater:"Пізніше",share:"Поділитися",shareTxt:(t,p)=>"Я склав «"+t+"» на "+p+" % у lerenbe.com 🇧🇪 Вчу нідерландську: ",shareTry:(t,p)=>"Мій результат «"+t+"»: "+p+" % у lerenbe.com 🇧🇪 Вчу нідерландську: ",copied:"Текст скопійовано — встав його в чат",passed:"Склав!",result:"Мій результат"},
 en:{lvlQ:"Where shall we start?",lvlHint:"You can change it anytime with “Change” above the lesson.",lvlNew:"I'm just starting",lvlNewS:"Level A1.1 from the first words",lvlKnow:"I already know A1.1 basics",lvlKnowS:"Level test for A1.2 ({n} questions)",rateQ:"Enjoying lerenbe.com?",rateT:"Rate the app on Google Play. It helps other learners in Belgium find it.",rateYes:"⭐ Rate",rateLater:"Later",share:"Share",shareTxt:(t,p)=>"I passed “"+t+"” with "+p+"% on lerenbe.com 🇧🇪 Learning Dutch: ",shareTry:(t,p)=>"My result on “"+t+"”: "+p+"% on lerenbe.com 🇧🇪 Learning Dutch: ",copied:"Text copied — paste it in a chat",passed:"Passed!",result:"My result"},
 fr:{lvlQ:"Par où commencer ?",lvlHint:"Tu peux changer à tout moment avec « Changer » au-dessus de la leçon.",lvlNew:"Je débute",lvlNewS:"Niveau A1.1 dès les premiers mots",lvlKnow:"Je connais déjà les bases A1.1",lvlKnowS:"Test de niveau A1.2 ({n} questions)",rateQ:"lerenbe.com te plaît ?",rateT:"Note l'appli sur Google Play. Ça aide d'autres apprenants en Belgique à la trouver.",rateYes:"⭐ Noter",rateLater:"Plus tard",share:"Partager",shareTxt:(t,p)=>"J'ai réussi « "+t+" » avec "+p+" % sur lerenbe.com 🇧🇪 J'apprends le néerlandais : ",shareTry:(t,p)=>"Mon résultat à « "+t+" » : "+p+" % sur lerenbe.com 🇧🇪 J'apprends le néerlandais : ",copied:"Texte copié — colle-le dans une discussion",passed:"Réussi !",result:"Mon résultat"},
 ar:{lvlQ:"من أين نبدأ؟",lvlHint:"يمكنك التغيير في أي وقت عبر «تغيير» فوق الدرس.",lvlNew:"أنا مبتدئ",lvlNewS:"المستوى A1.1 من الكلمات الأولى",lvlKnow:"أعرف أساسيات A1.1",lvlKnowS:"اختبار المستوى A1.2 ({n} سؤالًا)",rateQ:"هل يعجبك lerenbe.com؟",rateT:"قيّم التطبيق في Google Play، فهذا يساعد متعلمين آخرين في بلجيكا على إيجاده.",rateYes:"⭐ قيّم",rateLater:"لاحقًا",share:"مشاركة",shareTxt:(t,p)=>"نجحت في «"+t+"» بنسبة "+p+"% على lerenbe.com 🇧🇪 أتعلّم الهولندية: ",shareTry:(t,p)=>"نتيجتي في «"+t+"»: "+p+"% على lerenbe.com 🇧🇪 أتعلّم الهولندية: ",copied:"تم نسخ النص — الصقه في محادثة",passed:"نجحت!",result:"نتيجتي"}
};
const growU=()=>GROW_UI[uiLang]||GROW_UI.uk;
try{if(document.referrer.startsWith("android-app://"))lsSet("leren_twa",true)}catch(e){}
function popup(build){
 let m=$("growModal");
 if(!m){m=el("div","search-modal grow-modal");m.id="growModal";m.addEventListener("click",e=>{if(e.target===m&&!m.dataset.lock)m.hidden=true});document.body.appendChild(m)}
 m.replaceChildren();m.hidden=false;delete m.dataset.lock;
 const panel=el("div","search-panel goal-panel");panel.setAttribute("role","dialog");panel.setAttribute("aria-modal","true");
 build(panel,()=>{m.hidden=true},m);m.appendChild(panel);
 const f=panel.querySelector("button");if(f)setTimeout(()=>{try{f.focus({preventScroll:true})}catch(e){}},30);
}
let pendingLevelTest=false;
function startLevelTest(){
 const lt=TOETS.find(t=>t.kind==="leveltest"&&t.unlocks==="a12");if(!lt||levelUnlocked("a12"))return;
 view="toets";mode="toets";updateModeButtons();applyView();toetsId=lt.id;toetsQ=0;toetsRight=0;toetsLocked=false;nextToetsQuestion();window.scrollTo({top:0});
}
// One welcome screen for brand-new learners: what they will be able to do after a week, then the level question.
const WELCOME_UI={
 uk:{title:"Що ти вмітимеш через 7 днів",sub:"Короткі уроки щодня, з поясненнями українською.",items:["👋 Привітатися, представитися й розповісти про сім’ю","🔢 Назвати числа, ціни та час","🏥 Зрозуміти прості фрази в магазині, у лікаря й у gemeente"],meta:"Безкоштовно · без реєстрації · працює офлайн",start:"Почати",tour:"Показати, як усе працює",goal:"Скільки хвилин на день?"},
 en:{title:"What you’ll be able to do in 7 days",sub:"Short daily lessons, with explanations in your language.",items:["👋 Greet people, introduce yourself and talk about your family","🔢 Say numbers, prices and the time","🏥 Understand simple phrases in a shop, at the doctor’s and at the gemeente"],meta:"Free · no sign-up · works offline",start:"Start",tour:"Show me how it works",goal:"How many minutes a day?"},
 fr:{title:"Ce que tu sauras faire dans 7 jours",sub:"De courtes leçons chaque jour, avec des explications dans ta langue.",items:["👋 Saluer, te présenter et parler de ta famille","🔢 Dire les nombres, les prix et l’heure","🏥 Comprendre des phrases simples au magasin, chez le médecin et à la commune"],meta:"Gratuit · sans inscription · fonctionne hors ligne",start:"Commencer",tour:"Montre-moi comment ça marche",goal:"Combien de minutes par jour ?"},
 ar:{title:"ماذا ستتقن بعد 7 أيام",sub:"دروس قصيرة كل يوم مع شرح بلغتك.",items:["👋 التحية والتعريف بنفسك والحديث عن عائلتك","🔢 قول الأرقام والأسعار والوقت","🏥 فهم عبارات بسيطة في المتجر وعند الطبيب وفي البلدية"],meta:"مجاني · بلا تسجيل · يعمل دون إنترنت",start:"ابدأ",tour:"أرِني كيف يعمل",goal:"كم دقيقة في اليوم؟"}
};
const WELCOME_CITY={uk:"🏥 Зрозуміти прості фрази в магазині, у лікаря й у місті",en:"🏥 Understand simple phrases in a shop, at the doctor’s and around town",fr:"🏥 Comprendre des phrases simples au magasin, chez le médecin et en ville",ar:"🏥 فهم عبارات بسيطة في المتجر وعند الطبيب وفي المدينة"};
const ONBOARD_SKIP={uk:'Пропустити',en:'Skip for now',fr:'Passer pour le moment',ar:'تخطي الآن'};
function skipOnboarding(){lsSet("leren_welcome_seen",true);lsSet("leren_level_asked",true);lsSet("leren_tour_done",true)}
function hasLearningHistory(){const path=lsGet("leren_path_v1",null);return score>0||learnedCount(curLevel)>0||streakState().n>0||minutesToday()>0||!!(path&&(path.started||path.session||path.placement||Object.keys(path.completed||{}).length))}
function welcomeScreen(then,onTour){
 const w0=WELCOME_UI[uiLang]||WELCOME_UI.uk;
 // TEST-051 audit: «gemeente / commune» is the Belgian town hall of the Dutch course; the English and French courses promise the city in general.
 const w=targetLang==="nl"?w0:{...w0,items:[w0.items[0],w0.items[1],WELCOME_CITY[uiLang]||WELCOME_CITY.uk]};
 popup((panel,close,m)=>{
  m.dataset.lock="1";panel.classList.add("welcome-panel");
  const list=el("ul","welcome-list");w.items.forEach(t=>list.appendChild(el("li","",t)));
  // Daily goal (5/10/20 min): saved as the same setting the progress screen uses.
  let goal=10;const gl=LerenInsights.ui(uiLang).min,row=el("div","welcome-goals");row.setAttribute("role","group");row.setAttribute("aria-label",w.goal);
  [5,10,20].forEach(v=>{const b=el("button","welcome-goal"+(v===goal?" on":""),v+" "+gl);b.type="button";b.dataset.goal=v;b.setAttribute("aria-pressed",v===goal?"true":"false");
   b.onclick=()=>{goal=v;[...row.children].forEach(x=>{const on=Number(x.dataset.goal)===v;x.classList?.toggle("on",on);x.setAttribute("aria-pressed",String(on))})};row.appendChild(b)});
  const save=()=>{lsSet("leren_welcome_seen",true);lsSet("leren_goal_min",goal)};
  const go=el("button","btn primary",w.start);go.type="button";go.onclick=()=>{save();close();setTimeout(then,200)};
  const tour=onTour?el("button","tour-skip",w.tour):null;if(tour){tour.type="button";tour.onclick=()=>{save();lsSet("leren_level_asked",true);close();setTimeout(onTour,200)}}
  const skip=el("button","tour-skip",ONBOARD_SKIP[uiLang]||ONBOARD_SKIP.uk);skip.type="button";skip.onclick=()=>{skipOnboarding();close()};
  panel.append(el("h2","goal-title",w.title),el("p","goal-hint",w.sub),list,el("p","goal-hint welcome-goal-q",w.goal),row,el("p","goal-hint welcome-meta",w.meta),go);if(tour)panel.appendChild(tour);panel.appendChild(skip);
  setTimeout(()=>{try{go.focus({preventScroll:true})}catch(e){}},30);
 });
}
// TEST-019 · First run: language + goal, «How much Dutch?», a short check or the basics (never forced); zero → first A1.1 lesson.
const ONB_UI={
 uk:{lang:"Мова пояснень",next:"Далі",back:"‹ Назад",q:"Скільки нідерландської ти вже знаєш?",qHint:"Ніякого іспиту. Відповідь лише допоможе вибрати, з чого почати.",zero:"Починаю з нуля",zeroS:"Одразу відкриємо перший урок: привітання й знайомство",words:"Знаю кілька слів",wordsS:"Наприклад: hallo, dank je, ja, nee",speak:"Можу трохи говорити",speakS:"Можу сказати кілька простих речень",how:"Як почнемо?",howHint:"Обидва шляхи ведуть до уроків. Перевірку можна пройти й пізніше або не проходити зовсім.",check:"Пройти коротку перевірку",checkS:"12 коротких питань · приблизно 3 хв · це не іспит",basics:"Почати з основ",basicsS:"Перший урок: привітання й знайомство"},
 en:{lang:"Explanation language",next:"Next",back:"‹ Back",q:"How much Dutch do you already know?",qHint:"No exam. Your answer only helps us choose where to start.",zero:"Starting from zero",zeroS:"We open the first lesson right away: greetings and introductions",words:"I know a few words",wordsS:"For example: hallo, dank je, ja, nee",speak:"I can speak a little",speakS:"I can say a few simple sentences",how:"How shall we start?",howHint:"Both ways lead to the lessons. You can take the check later, or not at all.",check:"Take a short check",checkS:"12 short questions · about 3 min · not an exam",basics:"Start with the basics",basicsS:"First lesson: greetings and introductions"},
 fr:{lang:"Langue des explications",next:"Suivant",back:"‹ Retour",q:"Quel est ton niveau de néerlandais ?",qHint:"Pas d’examen. Ta réponse nous aide seulement à choisir par où commencer.",zero:"Je pars de zéro",zeroS:"On ouvre tout de suite la première leçon : saluer et se présenter",words:"Je connais quelques mots",wordsS:"Par exemple : hallo, dank je, ja, nee",speak:"Je parle un peu",speakS:"Je peux dire quelques phrases simples",how:"Comment commencer ?",howHint:"Les deux chemins mènent aux leçons. Tu peux faire le bilan plus tard, ou pas du tout.",check:"Faire un court bilan",checkS:"12 questions courtes · environ 3 min · pas un examen",basics:"Commencer par les bases",basicsS:"Première leçon : saluer et se présenter"},
 ar:{lang:"لغة الشرح",next:"التالي",back:"عودة ›",q:"كم تعرف من الهولندية؟",qHint:"لا يوجد امتحان. إجابتك تساعدنا فقط في اختيار نقطة البداية.",zero:"أبدأ من الصفر",zeroS:"نفتح الدرس الأول فوراً: التحية والتعارف",words:"أعرف بعض الكلمات",wordsS:"مثلاً: hallo، dank je، ja، nee",speak:"أستطيع التحدث قليلاً",speakS:"أستطيع قول بعض الجمل البسيطة",how:"كيف نبدأ؟",howHint:"كلا الطريقين يقود إلى الدروس. يمكنك إجراء الاختبار لاحقاً أو عدم إجرائه.",check:"إجراء اختبار قصير",checkS:"١٢ سؤالاً قصيراً · نحو ٣ دقائق · ليس امتحاناً",basics:"البدء بالأساسيات",basicsS:"الدرس الأول: التحية والتعارف"}
};
const LANG_NAMES={uk:"Українська",en:"English",fr:"Français",ar:"العربية"};
const START_KEY="leren_start_known_v1"; // zero | words | speak — the answer to the first-run question (no progress is changed)
function openFirstLesson(){setView("path");setTimeout(()=>{if(!learningPath)initLearningPath();if(!learningPath||!learningPath.startFirst())setView("path")},60)}
function openStartCheck(){setView("path");setTimeout(()=>{if(!learningPath)initLearningPath();if(!learningPath||!learningPath.startPlacement())setView("path")},60)}
function welcomeNl(step=1,st={goal:10}){
 const w=WELCOME_UI[uiLang]||WELCOME_UI.uk,o=ONB_UI[uiLang]||ONB_UI.uk;
 const finish=(known,go)=>{lsSet("leren_welcome_seen",true);lsSet("leren_level_asked",true);lsSet("leren_goal_min",st.goal);if(known)lsSet(START_KEY,known);$("growModal").hidden=true;setTimeout(go,150)};
 const choice=(title,sub,fn,id)=>{const b=el("button","opt goal-opt onb-opt");b.type="button";b.dataset.choice=id;b.append(el("strong","",title),el("span","",sub));b.onclick=fn;return b};
 popup((panel,close,m)=>{
  m.dataset.lock="1";panel.classList.add("welcome-panel","onb-panel");panel.dataset.step=String(step);panel.dir=uiLang==="ar"?"rtl":"ltr";
  const dots=el("p","onb-steps");dots.setAttribute("aria-hidden","true");dots.textContent=[1,2,3].map(i=>i===step?"●":"○").join(" ");
  const skip=el("button","tour-skip",ONBOARD_SKIP[uiLang]||ONBOARD_SKIP.uk);skip.type="button";skip.onclick=()=>{lsSet("leren_goal_min",st.goal);skipOnboarding();close();if(learningPath)learningPath.refresh()};
  const back=s=>{const b=el("button","tour-skip onb-back",o.back);b.type="button";b.onclick=()=>welcomeNl(s,st);return b};
  if(step===1){
   const list=el("ul","welcome-list");w.items.forEach(t=>list.appendChild(el("li","",t)));
   const langRow=el("label","onb-lang"),sel=el("select","lang-select onb-lang-select");langRow.append(el("span","goal-hint",o.lang),sel);
   UI_LANGS.forEach(l=>{const op=el("option","",LANG_NAMES[l]||l);op.value=l;sel.appendChild(op)});sel.value=uiLang;
   sel.onchange=()=>{changeUiLang(sel.value);const p=$("uiLangPicker");if(p)p.value=uiLang;welcomeNl(1,st)};
   const gl=LerenInsights.ui(uiLang).min,row=el("div","welcome-goals");row.setAttribute("role","group");row.setAttribute("aria-label",w.goal);
   [5,10,20].forEach(v=>{const b=el("button","welcome-goal"+(v===st.goal?" on":""),v+" "+gl);b.type="button";b.dataset.goal=v;b.setAttribute("aria-pressed",v===st.goal?"true":"false");
    b.onclick=()=>{st.goal=v;[...row.children].forEach(x=>{const on=Number(x.dataset.goal)===v;x.classList.toggle("on",on);x.setAttribute("aria-pressed",String(on))})};row.appendChild(b)});
   const go=el("button","btn primary onb-next",o.next+" →");go.type="button";go.onclick=()=>welcomeNl(2,st);
   panel.append(dots,el("h2","goal-title",w.title),el("p","goal-hint",w.sub),list,langRow,el("p","goal-hint welcome-goal-q",w.goal),row,el("p","goal-hint welcome-meta",w.meta),go,skip);
   setTimeout(()=>{try{go.focus({preventScroll:true})}catch(e){}},60); // not on «5 min»: a focus ring there looks like a choice
  }else if(step===2){
   const list=el("div","goal-list onb-list");
   list.append(choice(o.zero,o.zeroS,()=>finish("zero",openFirstLesson),"zero"),choice(o.words,o.wordsS,()=>{st.known="words";welcomeNl(3,st)},"words"),choice(o.speak,o.speakS,()=>{st.known="speak";welcomeNl(3,st)},"speak"));
   panel.append(dots,el("h2","goal-title",o.q),el("p","goal-hint",o.qHint),list,back(1),skip);
  }else{
   const list=el("div","goal-list onb-list");
   list.append(choice(o.check,o.checkS,()=>finish(st.known,openStartCheck),"check"),choice(o.basics,o.basicsS,()=>finish(st.known,openFirstLesson),"basics"));
   panel.append(dots,el("h2","goal-title",o.how),el("p","goal-hint",o.howHint),list,back(2),skip);
  }
 });
}
function firstRun(){
 if(lsGet("leren_tour_done",false)){lsSet("leren_level_asked",true);return}
 if(hasLearningHistory()){skipOnboarding();return}
 if(lsGet("leren_level_asked",false)){startTour();return}
 if(!lsGet("leren_welcome_seen",false)){welcomeScreen(firstRun,startTour);return}
 const g=growU();
 popup((panel,close,m)=>{
  m.dataset.lock="1";
  panel.append(el("h2","goal-title",g.lvlQ),el("p","goal-hint",g.lvlHint));
  const list=el("div","goal-list");
  [[g.lvlNew,g.lvlNewS,false],[g.lvlKnow,g.lvlKnowS.replace("{n}",String(TOETS.find(t=>t.kind==="leveltest"&&t.unlocks==="a12")?.questions.length||0)),true]].forEach(([t,sub,test])=>{
   const b=el("button","opt goal-opt");b.type="button";b.append(el("strong","",t),el("span","",sub));
   b.onclick=()=>{lsSet("leren_level_asked",true);pendingLevelTest=test;close();setTimeout(()=>{lsSet("leren_tour_done",true);afterTourEnd()},250)};list.appendChild(b)});
  panel.appendChild(list);
  const skip=el("button","tour-skip",ONBOARD_SKIP[uiLang]||ONBOARD_SKIP.uk);skip.type="button";skip.onclick=()=>{skipOnboarding();close()};panel.appendChild(skip);
 });
}
function afterTourEnd(){if(pendingLevelTest){pendingLevelTest=false;setTimeout(startLevelTest,200)}}
function maybeAskRating(){
 if(!lsGet("leren_twa",false))return;
 const r=lsGet("leren_rate",{});if(r.done||(r.later&&Date.now()-r.later<10*864e5))return;
 const g=growU();
 setTimeout(()=>popup((panel,close)=>{
  panel.append(el("h2","goal-title",g.rateQ),el("p","goal-hint",g.rateT));
  const row=el("div","row");
  const yes=el("a","btn primary",g.rateYes);yes.href="https://play.google.com/store/apps/details?id="+PLAY_PACKAGE;yes.target="_blank";yes.rel="noopener";
  yes.onclick=()=>{lsSet("leren_rate",{done:true});close()};
  const later=el("button","btn",g.rateLater);later.type="button";later.onclick=()=>{lsSet("leren_rate",{later:Date.now()});close()};
  row.append(later,yes);panel.appendChild(row);
 }),1600);
}
function shareCard(title,pct,passed){
 const c=document.createElement("canvas");c.width=1080;c.height=1080;const x=c.getContext("2d");
 x.fillStyle="#EB6A00";x.fillRect(0,0,1080,1080);
 x.fillStyle="rgba(255,255,255,.12)";x.beginPath();x.arc(1080,0,420,0,Math.PI*2);x.fill();
 [["#1E1712",0],["#FDDA24",1],["#EF3340",2]].forEach(([col,i])=>{x.fillStyle=col;x.fillRect(90+i*44,96,44,60)});
 x.fillStyle="#fff";x.font="800 64px Unbounded, Nunito, sans-serif";x.textBaseline="middle";x.fillText("lerenbe.com",250,128);
 x.font="800 260px Unbounded, Nunito, sans-serif";x.textAlign="center";x.fillText(pct+"%",540,520);
 x.font="800 64px Nunito, sans-serif";x.fillText(passed?growU().passed:growU().result,540,720);
 x.font="700 46px Nunito, sans-serif";const t=title.length>34?title.slice(0,33)+"…":title;x.fillText(t,540,810);
 x.fillStyle="#1E1712";x.fillRect(0,960,1080,120);x.fillStyle="#FDDA24";x.font="800 40px Nunito, sans-serif";x.fillText("lerenbe.com",540,1020);
 return new Promise(r=>c.toBlob(r,"image/png"));
}
async function shareResult(title,pct,passed){
 const g=growU(),text=(passed?g.shareTxt:g.shareTry)(title,pct)+SITE_URL;
 try{
  if(navigator.share){
   const blob=await shareCard(title,pct,passed);const file=blob&&new File([blob],"leren-be-result.png",{type:"image/png"});
   if(file&&navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],text});return}
   await navigator.share({text});return;
  }
 }catch(e){if(e&&e.name==="AbortError")return}
 try{await navigator.clipboard.writeText(text);toast(g.copied)}catch(e){toast(text)}
}

// ========== DAILY REMINDERS (Web Push) ==========
// Off until projectId/apiKey are filled in. Subscriptions are stored in Firestore (collection "subs");
// .github/workflows/reminders.yml sends the pushes every hour (tools/send-reminders.mjs).
const PUSH_CONFIG={projectId:"leren-be",apiKey:"AIzaSyA-v4mkpSlmpjwM5s34nD6jlgRZfVuxOwQ",vapid:"BHqHq_6dEJdpiYYyj52qWiaCZgJoeW12TGaai1KlvP8KnRyBkVGSCOn6A8r2r5JfA_RBMqzQb9SPy65E2T1_UC0"};
const PUSH_UI={
 uk:{label:"Нагадування",on:h=>"щодня о "+h+", якщо ціль дня ще не виконана",off:"нагадаю зберегти серію 🔥",denied:"Сповіщення заборонені. Дозволь їх у налаштуваннях телефону для lerenbe.com.",fail:"Не вдалося ввімкнути нагадування. Перевір інтернет і спробуй ще раз.",ok:"Нагадування ввімкнено 🔔",time:"Час нагадування",wait:"Вмикаю…",waitOff:"Вимикаю…"},
 en:{label:"Reminders",on:h=>"every day at "+h+" if today's goal isn't done yet",off:"I'll remind you to keep your 🔥 streak",denied:"Notifications are blocked. Allow them for lerenbe.com in your phone settings.",fail:"Couldn't turn on reminders. Check your connection and try again.",ok:"Reminders are on 🔔",time:"Reminder time",wait:"Turning on…",waitOff:"Turning off…"},
 fr:{label:"Rappels",on:h=>"chaque jour à "+h+" si l'objectif du jour n'est pas atteint",off:"je te rappellerai de garder ta série 🔥",denied:"Les notifications sont bloquées. Autorise-les pour lerenbe.com dans les réglages du téléphone.",fail:"Impossible d'activer les rappels. Vérifie la connexion et réessaie.",ok:"Rappels activés 🔔",time:"Heure du rappel",wait:"Activation…",waitOff:"Désactivation…"},
 ar:{label:"التذكيرات",on:h=>"يوميًا الساعة "+h+" إن لم تحقق هدف اليوم بعد",off:"سأذكّرك بالحفاظ على سلسلتك 🔥",denied:"الإشعارات محظورة. اسمح بها لـ lerenbe.com في إعدادات الهاتف.",fail:"تعذّر تفعيل التذكيرات. تحقّق من الاتصال وحاول مجددًا.",ok:"تم تفعيل التذكيرات 🔔",time:"وقت التذكير",wait:"جارٍ التفعيل…",waitOff:"جارٍ الإيقاف…"}
};
const pushU=()=>PUSH_UI[uiLang]||PUSH_UI.uk;
// TEST-028 · Production services (Firebase, Firestore, App Check, push) only on lerenbe.com without <meta name="leren-env" content="beta">:
// a second wall after CSP, a beta copy never writes into the live project (tests/firebase-isolation.cjs).
function prodServices(){try{return /(^|\.)lerenbe\.com$/.test(location.hostname)&&document.querySelector('meta[name="leren-env"]')?.content!=="beta"}catch(e){return false}}
function prodOnly(){if(!prodServices())throw new Error("production services are off in this copy (leren-env=beta or not lerenbe.com)")}
const pushReady=()=>!!(prodServices()&&PUSH_CONFIG.projectId&&PUSH_CONFIG.apiKey&&"serviceWorker" in navigator&&"PushManager" in window&&"Notification" in window);
const pushState=()=>lsGet("leren_push",{on:false,hour:18});
const hh=h=>String(h).padStart(2,"0")+":00";
function b64uToBytes(s){const p="=".repeat((4-s.length%4)%4),b=atob((s+p).replace(/-/g,"+").replace(/_/g,"/"));return Uint8Array.from(b,c=>c.charCodeAt(0))}
async function sha256Hex(t){const d=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return [...new Uint8Array(d)].map(x=>x.toString(16).padStart(2,"0")).join("")}
function docUrl(id){prodOnly();return "https://firestore.googleapis.com/v1/projects/"+PUSH_CONFIG.projectId+"/databases/(default)/documents/subs/"+id+"?key="+PUSH_CONFIG.apiKey}
// Each reminder subscription belongs to an anonymous Firebase user of this device (a separate Firebase app, so it never
// shows up as a signed-in account). firestore.rules let only that user change or delete it.
let pushAuthP=null;
function pushToken(){
 if(!pushAuthP)pushAuthP=(async()=>{prodOnly();const [a,b]=await Promise.all([import(FB_SDK+"firebase-app.js"),import(FB_SDK+"firebase-auth.js")]);
  const auth=b.getAuth(await fbApp(a,"push"));
  await auth.authStateReady();if(!auth.currentUser)await b.signInAnonymously(auth);return auth})();
 return pushAuthP.then(auth=>auth.currentUser.getIdToken().then(t=>({uid:auth.currentUser.uid,t}))).catch(e=>{pushAuthP=null;throw e});
}
const PUSH_FIELDS=["endpoint","p256dh","auth","hour","tz","lang","streak","lastActive","uid"];
function pushFields(sub,st){
 const j=sub.toJSON(),s=lsGet("poly_streak",{n:0,last:""});
 let tz="Europe/Brussels";try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||tz}catch(e){}
 const S=v=>({stringValue:String(v)}),I=v=>({integerValue:String(v|0)});
 return {endpoint:S(j.endpoint),p256dh:S(j.keys.p256dh),auth:S(j.keys.auth),hour:I(st.hour),tz:S(tz),lang:S(uiLang),streak:I(s.n||0),lastActive:S(s.last||"")};
}
async function pushWrite(sub,st){
 const id=await sha256Hex(sub.endpoint),fields=pushFields(sub,st),sig=JSON.stringify(fields);
 if(st.sig===sig&&st.id===id)return true;
 const {uid,t}=await pushToken();fields.uid={stringValue:uid};
 // updateMask: change only the app's own fields; lastSent belongs to the reminder server
 const r=await fetchT(docUrl(id)+PUSH_FIELDS.map(f=>"&updateMask.fieldPaths="+f).join(""),{method:"PATCH",headers:await appCheckHeaders({"Content-Type":"application/json",Authorization:"Bearer "+t}),body:JSON.stringify({fields})});
 if(!r.ok){let m="";try{m=(await r.json()).error.message}catch(e){}throw new Error("Firestore "+r.status+(m?": "+m:""))}
 st.id=id;st.sig=sig;lsSet("leren_push",st);return true;
}
async function pushSubscribe(create=false){
 const reg=await navigator.serviceWorker.ready;
 const sub=await reg.pushManager.getSubscription();
 if(sub||!create)return sub;
 return reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64uToBytes(PUSH_CONFIG.vapid)});
}
// One permission prompt: subscribing asks for it. (Asking first with Notification.requestPermission() made the
// Android app ask twice, because there the page keeps seeing "default" after the app granted it.)
// Firebase loads in parallel from the tap, so the server step doesn't wait for it afterwards.
async function pushEnable(){
 const u=pushU(),st=pushState();pushToken().catch(()=>{});
 let sub;
 try{sub=await pushSubscribe(true)}
 catch(e){ // a browser that doesn't ask on subscribe: ask once, then subscribe again
  if(Notification.permission==="default"&&!(e&&e.name==="NotAllowedError")){
   const perm=await Notification.requestPermission();if(perm==="granted")try{sub=await pushSubscribe(true)}catch(e2){}}
  if(!sub){toast(Notification.permission==="denied"||e&&e.name==="NotAllowedError"?u.denied:u.fail);return false}}
 try{st.on=true;await pushWrite(sub,st);lsSet("leren_push",st);toast(u.ok);return true}
 catch(e){st.on=false;lsSet("leren_push",st);toast(u.fail+" ("+String(e&&e.message||e).slice(0,140)+")");return false}
}
// Turning reminders off: stop the browser subscription and delete the server copy. If the server can't be reached,
// the ID is kept in "pendingDel" and deleting is retried at the next start, so a copy is never left behind silently.
async function pushDeleteDoc(id){
 try{const {t}=await pushToken();const r=await fetchT(docUrl(id),{method:"DELETE",headers:await appCheckHeaders({Authorization:"Bearer "+t})});return r.ok||r.status===404}catch(e){return false}
}
async function pushDisable(){
 const st=pushState();st.on=false;
 try{const reg=await navigator.serviceWorker.ready,sub=await reg.pushManager.getSubscription();if(sub)await sub.unsubscribe()}catch(e){}
 const ids=[...new Set([...(st.pendingDel||[]),st.id].filter(Boolean))],left=[];
 for(const id of ids)if(!(await pushDeleteDoc(id)))left.push(id);
 delete st.id;delete st.sig;if(left.length)st.pendingDel=left;else delete st.pendingDel;lsSet("leren_push",st);
}
async function pushRetryDeletes(){const st=pushState();if(!(st.pendingDel||[]).length)return;
 const left=[];for(const id of st.pendingDel)if(!(await pushDeleteDoc(id)))left.push(id);
 const now=pushState();if(left.length)now.pendingDel=left;else delete now.pendingDel;lsSet("leren_push",now);}
let pushTimer=0;
// In the Android app (TWA) notification permission belongs to the app, and the page may keep reporting "default"
// after it was granted — so only an explicit "denied" counts as off.
const pushAllowed=()=>Notification.permission!=="denied";
function pushSync(){ // keeps streak / last activity / language / time up to date on the server
 if(pushReady()&&(pushState().pendingDel||[]).length)pushRetryDeletes().catch(()=>{});
 if(!pushReady()||!pushState().on||!pushAllowed())return;
 clearTimeout(pushTimer);pushTimer=setTimeout(async()=>{try{
  const st=pushState();if(!st.on||!pushAllowed())return;
  // Background sync must never create a subscription: subscribe() can prompt again.
  const sub=await pushSubscribe();if(sub&&pushState().on)await pushWrite(sub,st);
 }catch(e){}},1500);
}
function renderPushRow(busy){
 const row=$("remindRow");if(!row)return;row.hidden=!pushReady();if(row.hidden)return;
 const u=pushU(),st=pushState(),on=busy?busy==="on":!!st.on&&pushAllowed(),hint=$("remindHint"),sel=$("remindHour");
 $("remindLabel").textContent=u.label;
 const t=$("remindToggle");t.setAttribute("aria-checked",String(on));t.classList.toggle("busy",!!busy);
 sel.setAttribute("aria-label",u.time);
 if(!sel.options.length)for(let h=7;h<=22;h++){const o=document.createElement("option");o.value=h;o.textContent=hh(h);sel.appendChild(o)}
 sel.value=String(st.hour);
 // the time is part of the sentence: "every day at [18:00 ▾] if today's goal isn't done yet"
 if(busy){hint.replaceChildren(busy==="on"?u.wait:u.waitOff);sel.hidden=true;row.appendChild(sel);return}
 if(on){const [a,b]=u.on("\u0001").split("\u0001");sel.hidden=false;hint.replaceChildren(a,sel,b)}
 else{sel.hidden=true;row.insertBefore(sel,t);hint.replaceChildren(u.off)}
}
$("remindToggle").addEventListener("click",async()=>{
 const t=$("remindToggle");if(t.dataset.busy)return;t.dataset.busy="1";const off=t.getAttribute("aria-checked")==="true";
 renderPushRow(off?"off":"on"); // the switch moves at once; the work happens after
 try{if(off)await pushDisable();else await pushEnable()}finally{delete t.dataset.busy;renderPushRow()}
});
$("remindHour").addEventListener("change",e=>{const st=pushState();st.hour=Number(e.target.value)||18;lsSet("leren_push",st);renderPushRow();pushSync()});

// ========== GAMES: dialogue puzzle, role-play, speaking, blitz, memory, dictation, my day ==========
const G_UI={
 uk:{games:"Ігри",story:"День у Бельгії",storyS:"{Nu} проведе тебе через день у Бельгії: кафе, магазин, аптека, комуна, вокзал, {сусід|сусідка}",ai:"Praat met Lexi · AI",aiS:"Вільна розмова з AI: пиши або говори, Lexi виправить помилки",ask:"Запитай Lexi · AI",askS:"Граматика, слова, переклад, вправи: питай українською",title:"Ігри",sub:"Говори, слухай і грай — так, як на уроці в CVO",back:"← Ігри",best:"Рекорд",week:"Виклик тижня",weekT:"Зіграй 5 різних ігор цього тижня — отримаєш +100 балів",weekDone:"Виклик тижня виконано! +100 ⭐",nlOnly:"Ця гра — для нідерландської. Обери 🇧🇪 BE у налаштуваннях.",
  dlg:"Діалог-пазл",dlgS:"Розклади репліки в правильному порядку",rp:"Рольова гра",rpS:"Веди розмову: ти — одна з двох людей",sp:"Відповідай на питання",spS:"Скажи відповідь у мікрофон, як на уроці",bl:"Бліц 60 секунд",blS:"Скільки слів устигнеш за хвилину?",mm:"Мемо",mmS:"Знайди пари: слово й переклад",dc:"Диктант",dcS:"Послухай і напиши речення",md:"Мій день",mdS:"Розкажи про свій день: «Om 9 uur werk ik»",
  pick:"Обери діалог",order:"Натискай репліки по порядку — від першої до останньої",check:"Перевірити",again:"Ще раз",wrongOrder:"Майже! Зелені репліки на місці, решту переставимо.",solved:"Правильно! Ось увесь діалог:",play:"▶ Прослухати діалог",clear:"Очистити",
  role:"Твоя роль",level:"Рівень",l1:"Вибрати",l2:"Скласти",l3:"Сказати",yourTurn:"Твоя черга:",choose:"Обери, що сказати",build:"Склади репліку з карток",say:"Натисни 🎤 і скажи",mic:"🎤 Говорити",listening:"Слухаю…",type:"⌨ Написати",send:"Готово",heard:"Почуто:",tryAgain:"Спробуй ще раз",noMic:"Розпізнавання мови недоступне тут — напиши відповідь.",micDenied:"Немає доступу до мікрофона. Дозволь його в налаштуваннях або напиши відповідь.",wellDone:"Чудова розмова! 🎉",
  spQ:"Питання",model:"Приклад відповіді",ok:"Правильно!",chkIk:"є «ik»",chkVerb:v=>"дієслово «"+v+"» поруч з «ik»",chkPart:p=>"«"+p+"» у кінці речення",chkForm:(w,v)=>"з «ik» без -t: «ik "+v+"», а не «"+w+"»",chkInf:(w,v)=>"не інфінітив «"+w+"», а «ik "+v+"»",chkLen:"повне речення (3+ слова)",next:"Далі",
  time:"Час!",score:"Рахунок",start:"Почати",moves:"Ходів",found:"Знайдено всі пари!",
  write:"Напиши, що почув(-ла)",slow:"🐢 Повільно",correctIs:"Правильна відповідь:",
  mdPick:"О котрій?",mdBuild:"Склади речення",mdRule:"Час на початку → спочатку дієслово, потім «ik»: Om negen uur werk ik.",mdAll:"Мій день",
  pts:n=>"+"+n+" ⭐"},
 en:{games:"Games",story:"A day in Belgium",storyS:"{N} takes you through a day in Belgium: café, shop, pharmacy, town hall, station, neighbour",ai:"Praat met Lexi · AI",aiS:"Free conversation with AI: write or speak, Lexi corrects you",ask:"Ask Lexi · AI",askS:"Grammar, words, translation, exercises: ask anything about the language",title:"Games",sub:"Speak, listen and play — like in class",back:"← Games",best:"Best",week:"Weekly challenge",weekT:"Play 5 different games this week to earn +100 points",weekDone:"Weekly challenge complete! +100 ⭐",nlOnly:"This game is for Dutch. Choose 🇧🇪 BE in Settings.",
  dlg:"Dialogue puzzle",dlgS:"Put the lines in the right order",rp:"Role-play",rpS:"Hold the conversation: you are one of the two people",sp:"Answer the question",spS:"Say your answer into the microphone",bl:"60-second blitz",blS:"How many words in one minute?",mm:"Memory",mmS:"Find the pairs: word and translation",dc:"Dictation",dcS:"Listen and type the sentence",md:"My day",mdS:"Tell about your day: “Om 9 uur werk ik”",
  pick:"Choose a dialogue",order:"Tap the lines in order — from first to last",check:"Check",again:"Again",wrongOrder:"Almost! Green lines are in place, let's fix the rest.",solved:"Correct! Here is the whole dialogue:",play:"▶ Play dialogue",clear:"Clear",
  role:"Your role",level:"Level",l1:"Choose",l2:"Build",l3:"Speak",yourTurn:"Your turn:",choose:"Choose what to say",build:"Build the line from cards",say:"Tap 🎤 and speak",mic:"🎤 Speak",listening:"Listening…",type:"⌨ Type",send:"Done",heard:"Heard:",tryAgain:"Try again",noMic:"Speech recognition isn't available here — type your answer.",micDenied:"No microphone access. Allow it in settings or type your answer.",wellDone:"Great conversation! 🎉",
  spQ:"Question",model:"Example answer",ok:"Correct!",chkIk:"contains “ik”",chkVerb:v=>"verb “"+v+"” next to “ik”",chkPart:p=>"“"+p+"” at the end",chkForm:(w,v)=>"with “ik” no -t: “ik "+v+"”, not “"+w+"”",chkInf:(w,v)=>"not the infinitive “"+w+"” but “ik "+v+"”",chkLen:"a full sentence (3+ words)",next:"Next",
  time:"Time!",score:"Score",start:"Start",moves:"Moves",found:"All pairs found!",
  write:"Type what you heard",slow:"🐢 Slow",correctIs:"Correct answer:",
  mdPick:"What time?",mdBuild:"Build the sentence",mdRule:"Time first → verb, then “ik”: Om negen uur werk ik.",mdAll:"My day",
  pts:n=>"+"+n+" ⭐"},
 fr:{games:"Jeux",story:"Une journée en Belgique",storyS:"{N} t'emmène à travers une journée en Belgique : café, magasin, pharmacie, commune, gare, {voisin|voisine}",ai:"Praat met Lexi · AI",aiS:"Conversation libre avec l'IA : Lexi corrige tes erreurs",ask:"Demande à Lexi · IA",askS:"Grammaire, mots, traduction, exercices : pose tes questions",title:"Jeux",sub:"Parle, écoute et joue — comme en classe",back:"← Jeux",best:"Record",week:"Défi de la semaine",weekT:"Joue à 5 jeux différents cette semaine : +100 points",weekDone:"Défi de la semaine réussi ! +100 ⭐",nlOnly:"Ce jeu est pour le néerlandais. Choisis 🇧🇪 BE dans les réglages.",
  dlg:"Puzzle de dialogue",dlgS:"Remets les répliques dans l'ordre",rp:"Jeu de rôle",rpS:"Mène la conversation : tu es l'une des deux personnes",sp:"Réponds à la question",spS:"Dis ta réponse au micro",bl:"Blitz 60 secondes",blS:"Combien de mots en une minute ?",mm:"Memory",mmS:"Trouve les paires : mot et traduction",dc:"Dictée",dcS:"Écoute et écris la phrase",md:"Ma journée",mdS:"Raconte ta journée : « Om 9 uur werk ik »",
  pick:"Choisis un dialogue",order:"Touche les répliques dans l'ordre",check:"Vérifier",again:"Encore",wrongOrder:"Presque ! Les répliques vertes sont bien placées.",solved:"Correct ! Voici tout le dialogue :",play:"▶ Écouter le dialogue",clear:"Effacer",
  role:"Ton rôle",level:"Niveau",l1:"Choisir",l2:"Construire",l3:"Parler",yourTurn:"À toi :",choose:"Choisis quoi dire",build:"Construis la réplique",say:"Touche 🎤 et parle",mic:"🎤 Parler",listening:"J'écoute…",type:"⌨ Écrire",send:"OK",heard:"Entendu :",tryAgain:"Réessaie",noMic:"Reconnaissance vocale indisponible — écris ta réponse.",micDenied:"Pas d'accès au micro. Autorise-le ou écris ta réponse.",wellDone:"Belle conversation ! 🎉",
  spQ:"Question",model:"Exemple de réponse",ok:"Correct !",chkIk:"contient « ik »",chkVerb:v=>"verbe « "+v+" » à côté de « ik »",chkPart:p=>"« "+p+" » à la fin",chkForm:(w,v)=>"avec « ik » sans -t : « ik "+v+" », pas « "+w+" »",chkInf:(w,v)=>"pas l'infinitif « "+w+" » mais « ik "+v+" »",chkLen:"une phrase complète (3+ mots)",next:"Suivant",
  time:"Temps !",score:"Score",start:"Commencer",moves:"Coups",found:"Toutes les paires trouvées !",
  write:"Écris ce que tu entends",slow:"🐢 Lent",correctIs:"Bonne réponse :",
  mdPick:"À quelle heure ?",mdBuild:"Construis la phrase",mdRule:"L'heure d'abord → le verbe, puis « ik » : Om negen uur werk ik.",mdAll:"Ma journée",
  pts:n=>"+"+n+" ⭐"},
 ar:{games:"ألعاب",story:"يوم في بلجيكا",storyS:"{يأخذك|تأخذك} {Na} في يوم ببلجيكا: مقهى، متجر، صيدلية، بلدية، محطة، {جار|جارة}",ai:"Praat met Lexi · AI",aiS:"محادثة حرة مع الذكاء الاصطناعي تصحح أخطاءك",ask:"اسأل Lexi · AI",askS:"القواعد والكلمات والترجمة والتمارين: اسأل عن اللغة",title:"ألعاب",sub:"تكلّم واستمع والعب — كما في الصف",back:"→ الألعاب",best:"الأفضل",week:"تحدّي الأسبوع",weekT:"العب 5 ألعاب مختلفة هذا الأسبوع لتربح 100 نقطة",weekDone:"أنجزت تحدّي الأسبوع! +100 ⭐",nlOnly:"هذه اللعبة للهولندية. اختر 🇧🇪 BE في الإعدادات.",
  dlg:"لغز الحوار",dlgS:"رتّب الجمل بالترتيب الصحيح",rp:"لعب الأدوار",rpS:"أدِر الحوار: أنت أحد الشخصين",sp:"أجب عن السؤال",spS:"قل إجابتك في الميكروفون",bl:"تحدّي 60 ثانية",blS:"كم كلمة في دقيقة؟",mm:"الذاكرة",mmS:"اعثر على الأزواج: الكلمة والترجمة",dc:"إملاء",dcS:"استمع واكتب الجملة",md:"يومي",mdS:"احكِ عن يومك: «Om 9 uur werk ik»",
  pick:"اختر حوارًا",order:"اضغط الجمل بالترتيب",check:"تحقّق",again:"مرة أخرى",wrongOrder:"تقريبًا! الجمل الخضراء في مكانها.",solved:"صحيح! هذا الحوار كاملًا:",play:"▶ استمع إلى الحوار",clear:"مسح",
  role:"دورك",level:"المستوى",l1:"اختيار",l2:"تركيب",l3:"نطق",yourTurn:"دورك:",choose:"اختر ما تقوله",build:"ركّب الجملة من البطاقات",say:"اضغط 🎤 وتكلّم",mic:"🎤 تكلّم",listening:"أستمع…",type:"⌨ اكتب",send:"تم",heard:"سمعت:",tryAgain:"حاول مرة أخرى",noMic:"التعرف على الكلام غير متاح هنا — اكتب إجابتك.",micDenied:"لا يوجد إذن للميكروفون. اسمح به أو اكتب إجابتك.",wellDone:"حوار رائع! 🎉",
  spQ:"السؤال",model:"مثال للإجابة",ok:"صحيح!",chkIk:"فيها «ik»",chkVerb:v=>"الفعل «"+v+"» بجانب «ik»",chkPart:p=>"«"+p+"» في النهاية",chkForm:(w,v)=>"مع «ik» بدون -t: «ik "+v+"» وليس «"+w+"»",chkInf:(w,v)=>"ليس المصدر «"+w+"» بل «ik "+v+"»",chkLen:"جملة كاملة (3 كلمات أو أكثر)",next:"التالي",
  time:"انتهى الوقت!",score:"النتيجة",start:"ابدأ",moves:"المحاولات",found:"وجدت كل الأزواج!",
  write:"اكتب ما سمعته",slow:"🐢 ببطء",correctIs:"الإجابة الصحيحة:",
  mdPick:"في أي ساعة؟",mdBuild:"ركّب الجملة",mdRule:"الوقت أولًا ← ثم الفعل ثم «ik»: Om negen uur werk ik.",mdAll:"يومي",
  pts:n=>"+"+n+" ⭐"}
};
Object.assign(G_UI.uk,{om:"Omdat-катапульта",omS:"Куди летить дієслово після omdat і want?"});
Object.assign(G_UI.en,{om:"Omdat catapult",omS:"Where does the verb go after omdat and want?"});
Object.assign(G_UI.fr,{om:"Catapulte omdat",omS:"Où va le verbe après omdat et want ?"});
Object.assign(G_UI.ar,{om:"منجنيق omdat",omS:"أين يذهب الفعل بعد omdat و want؟"});
// TEST-057A: Blitz learning mode without the clock (20 words, a wrong answer shows the right one; mistakes go to the notebook).
Object.assign(G_UI.uk,{blCalm:"🐢 Без таймера",blCalmOn:"Навчальний режим: без поспіху",blLeft:n=>"Залишилось слів: "+n});
Object.assign(G_UI.en,{blCalm:"🐢 No timer",blCalmOn:"Learning mode: no rush",blLeft:n=>n+" words left"});
Object.assign(G_UI.fr,{blCalm:"🐢 Sans minuteur",blCalmOn:"Mode apprentissage : sans se presser",blLeft:n=>"Mots restants : "+n});
Object.assign(G_UI.ar,{blCalm:"🐢 بدون مؤقت",blCalmOn:"وضع التعلّم: بلا عجلة",blLeft:n=>"الكلمات المتبقية: "+n});
const gU=()=>{const o=G_UI[uiLang]||G_UI.uk;return {...o,storyS:cx(o.storyS),ai:cx(o.ai),aiS:cx(o.aiS),ask:cx(o.ask),askS:cx(o.askS)}};
const gTr=o=>o[uiLang]||o.en||o.uk||"";

// --- dialogues (A/B), from CVO class material + everyday situations ---
const DIALOGUES=[
 {id:"ziek_werk",icon:"🤒",title:{uk:"На роботі: колега захворіла",en:"At work: a sick colleague"},a:"Tom",b:"Sanne",hint:"🤒 keelpijn · hoesten · thee met honing",lines:[
  ["A","Goedemorgen Sanne! Alles goed?","Доброго ранку, Санне! Усе добре?","Good morning Sanne! All good?"],
  ["B","Nee, niet echt.","Ні, не зовсім.","No, not really."],
  ["A","Oei, wat scheelt er?","Ой, що з тобою?","Oh, what's wrong?"],
  ["B","Ik heb keelpijn en ik moet de hele tijd hoesten.","У мене болить горло, і я весь час кашляю.","I have a sore throat and I keep coughing."],
  ["A","Heb je ook koorts?","У тебе ще й температура?","Do you have a fever too?"],
  ["B","Ik denk het wel. Ik heb het koud.","Здається, так. Мені холодно.","I think so. I feel cold."],
  ["A","Ga naar huis en drink thee met honing.","Іди додому й пий чай з медом.","Go home and drink tea with honey."],
  ["B","Goed idee. Ik bel straks de dokter.","Гарна ідея. Я згодом подзвоню лікарю.","Good idea. I'll call the doctor later."],
  ["A","Veel beterschap!","Одужуй швидше!","Get well soon!"]]},
 {id:"huisarts_tel",icon:"📞",title:{uk:"Дзвінок до сімейного лікаря",en:"Calling the GP"},a:"Assistente",b:"Olena",hint:"📞 afspraak · 38,5 koorts · oorpijn · 14 uur",lines:[
  ["A","Dokterspraktijk De Linde, goedemorgen.","Лікарська практика «Де Лінде», доброго ранку.","De Linde medical practice, good morning."],
  ["B","Goedemorgen. Mijn zoon is ziek. Kan hij vandaag langskomen?","Доброго ранку. Мій син хворий. Можна прийти сьогодні?","Good morning. My son is ill. Can he come today?"],
  ["A","Wat zijn zijn klachten?","На що він скаржиться?","What are his symptoms?"],
  ["B","Hij heeft oorpijn en hij heeft 38,5 graden koorts.","У нього болить вухо і температура 38,5.","He has an earache and a fever of 38.5."],
  ["A","Sinds wanneer?","З якого часу?","Since when?"],
  ["B","Sinds gisteravond.","З учорашнього вечора.","Since last night."],
  ["A","Kunt u om twee uur komen?","Можете прийти о другій?","Can you come at two o'clock?"],
  ["B","Ja, dat past. Dank u wel.","Так, підходить. Дуже дякую.","Yes, that suits me. Thank you."],
  ["A","Graag gedaan. Tot straks.","Будь ласка. До зустрічі.","You're welcome. See you later."]]},
 {id:"kind_thuis",icon:"🏠",title:{uk:"Вранці: дитина погано почувається",en:"Morning: a child feels ill"},a:"Mama",b:"Milan",hint:"🏠 buikpijn · niezen · thuisblijven",lines:[
  ["B","Mama, ik voel me niet goed.","Мамо, я погано почуваюся.","Mum, I don't feel well."],
  ["A","Oei, schat. Waar heb je pijn?","Ой, сонечко. Де в тебе болить?","Oh, sweetheart. Where does it hurt?"],
  ["B","Ik heb buikpijn en ik moet niezen.","У мене болить живіт, і я чхаю.","I have a stomach ache and I keep sneezing."],
  ["A","Even kijken. Je hebt geen koorts.","Зараз подивимось. Температури в тебе немає.","Let me see. You don't have a fever."],
  ["B","Moet ik naar school?","Мені треба йти до школи?","Do I have to go to school?"],
  ["A","Nee, vandaag blijf je thuis. Ik bel de juf.","Ні, сьогодні ти лишаєшся вдома. Я подзвоню вчительці.","No, today you stay home. I'll call your teacher."],
  ["B","Mag ik dan tv kijken?","А можна тоді дивитися телевізор?","Can I watch TV then?"],
  ["A","Nee hoor, jij gaat rusten in bed!","Ні-ні, ти відпочиваєш у ліжку!","No way, you're resting in bed!"]]},
 {id:"apotheek_rug",icon:"💊",title:{uk:"В аптеці: болить спина",en:"Pharmacy: back pain"},a:"Apotheker",b:"Ivan",hint:"💊 rugpijn · zalf · twee keer per dag",lines:[
  ["A","Goedemiddag, zeg het maar.","Добрий день, слухаю вас.","Good afternoon, how can I help?"],
  ["B","Ik heb al drie dagen rugpijn. Hebt u daar iets voor?","У мене вже три дні болить спина. У вас є щось від цього?","I've had back pain for three days. Do you have something for it?"],
  ["A","Hebt u ook koorts?","У вас також є температура?","Do you also have a fever?"],
  ["B","Nee, alleen pijn als ik zit.","Ні, тільки болить, коли сиджу.","No, it only hurts when I sit."],
  ["A","Neem deze zalf, twee keer per dag. En wandel veel.","Беріть цю мазь, двічі на день. І багато гуляйте.","Use this ointment twice a day. And walk a lot."],
  ["B","Dank u. Hoeveel kost het?","Дякую. Скільки коштує?","Thank you. How much is it?"],
  ["A","Acht euro vijftig.","Вісім євро п’ятдесят.","Eight euros fifty."],
  ["B","Kan ik met de kaart betalen?","Можна оплатити карткою?","Can I pay by card?"],
  ["A","Natuurlijk. Beterschap!","Звісно. Одужуйте!","Of course. Get well!"]]},
 {id:"eric_peter",icon:"💬",title:{uk:"Чат: Ерік і Пітер",en:"Chat: Eric and Peter"},a:"Eric",b:"Peter",hint:"🏊 dinsdag · 🏃 woensdag · 🚴 donderdag",lines:[
  ["A","Hey Peter! Hoe gaat het?","Привіт, Пітере! Як справи?","Hey Peter! How are you?"],
  ["B","Goed. En met jou?","Добре. А в тебе?","Fine. And you?"],
  ["A","Het gaat wel. Ik ga dinsdag zwemmen. Ga jij mee?","Та нічого. У вівторок я йду плавати. Підеш зі мною?","Not bad. I'm going swimming on Tuesday. Are you coming?"],
  ["B","Nee, het spijt me. Ik kan niet. Ik heb geen tijd.","Ні, вибач. Я не можу. У мене немає часу.","No, sorry. I can't. I don't have time."],
  ["A","Waarom niet?","Чому ні?","Why not?"],
  ["B","Ik moet werken en ik moet mijn kinderen naar school brengen.","Мені треба працювати і відводити дітей до школи.","I have to work and take my children to school."],
  ["A","Spijtig. Woensdag ga ik lopen. Ga je mee?","Шкода. У середу я піду бігати. Підеш?","Too bad. On Wednesday I'm going running. Are you coming?"],
  ["B","Nee. Ik loop niet graag. Ik heb geen zin.","Ні. Я не люблю бігати. Мені не хочеться.","No. I don't like running. I don't feel like it."],
  ["A","Ik ga donderdag fietsen. Ga je mee?","У четвер я поїду кататися на велосипеді. Підеш?","I'm going cycling on Thursday. Are you coming?"],
  ["B","Nee. Ik fiets graag, maar ik ben moe.","Ні. Я люблю кататися, але я втомився.","No. I like cycling, but I'm tired."],
  ["A","Moe? Dan moet je vroeg gaan slapen! Een andere keer misschien?","Втомився? Тоді треба рано лягати спати! Може, іншим разом?","Tired? Then you should go to bed early! Maybe another time?"],
  ["B","Ja, een andere keer. Tot ziens!","Так, іншим разом. До побачення!","Yes, another time. Bye!"]]},
 {id:"cinema",icon:"🎬",title:{uk:"Підемо в кіно?",en:"Going to the cinema?"},a:"Suzana",b:"Sina",hint:"🎬 morgenavond · werken",lines:[
  ["A","Dag Sina! Alles goed?","Привіт, Сіно! Усе добре?","Hi Sina! All good?"],
  ["B","Ja hoor! En met jou?","Так! А в тебе?","Yes! And you?"],
  ["A","Prima! Zeg, ik ga morgenavond naar de cinema. Ga je mee?","Чудово! Слухай, я завтра ввечері йду в кіно. Підеш зі мною?","Great! Listen, I'm going to the cinema tomorrow evening. Are you coming?"],
  ["B","Het spijt me. Morgenavond kan ik niet. Ik moet werken.","Вибач. Завтра ввечері я не можу. Мені треба працювати.","Sorry. I can't tomorrow evening. I have to work."],
  ["A","Spijtig! Een andere keer misschien. Tot ziens.","Шкода! Може, іншим разом. До побачення.","Too bad! Maybe another time. Goodbye."],
  ["B","Tot ziens, Suzana!","До побачення, Сузано!","Bye, Suzana!"]]},
 {id:"zee",icon:"🌊",title:{uk:"Поїдемо на море",en:"Going to the sea"},a:"Olena",b:"Tom",hint:"🌊 zondag · bij mij thuis · om tien uur",lines:[
  ["A","Ik ga zondag naar de zee. Ga je mee?","У неділю я їду на море. Поїдеш зі мною?","I'm going to the sea on Sunday. Are you coming?"],
  ["B","Ja, dat is goed. Waar spreken we af?","Так, добре. Де зустрінемось?","Yes, fine. Where shall we meet?"],
  ["A","Bij mij thuis.","У мене вдома.","At my place."],
  ["B","Hoe laat?","О котрій?","What time?"],
  ["A","Om tien uur.","О десятій.","At ten o'clock."],
  ["B","Dat is goed. Tot zondag!","Добре. До неділі!","Fine. See you on Sunday!"]]},
 {id:"bakker",icon:"🥖",title:{uk:"У пекарні",en:"At the bakery"},a:"Bakker",b:"Klant",hint:"🥖 bruin brood · gesneden · €2,50",lines:[
  ["A","Goedemorgen, wat mag het zijn?","Доброго ранку, що бажаєте?","Good morning, what would you like?"],
  ["B","Een bruin brood, alstublieft.","Сірий хліб, будь ласка.","A brown bread, please."],
  ["A","Gesneden?","Нарізаний?","Sliced?"],
  ["B","Ja, graag. Hoeveel kost het?","Так, будь ласка. Скільки коштує?","Yes, please. How much is it?"],
  ["A","Twee euro vijftig.","Два євро п’ятдесят.","Two euros fifty."],
  ["B","Alstublieft. Dank u wel, tot ziens!","Ось, будь ласка. Дякую, до побачення!","Here you are. Thank you, goodbye!"]]},
 {id:"dokter",icon:"🩺",title:{uk:"Запис до лікаря",en:"Doctor's appointment"},a:"Praktijk",b:"Patiënt",hint:"🩺 koorts · hoofdpijn · morgen om tien uur",lines:[
  ["A","Dokterspraktijk, goedemiddag.","Лікарська практика, добрий день.","Doctor's office, good afternoon."],
  ["B","Goedemiddag, ik wil graag een afspraak maken.","Добрий день, я хотів би записатися на прийом.","Good afternoon, I'd like to make an appointment."],
  ["A","Wat is het probleem?","Що вас турбує?","What is the problem?"],
  ["B","Ik heb koorts en hoofdpijn.","У мене температура й болить голова.","I have a fever and a headache."],
  ["A","Kunt u morgen om tien uur komen?","Можете прийти завтра о десятій?","Can you come tomorrow at ten?"],
  ["B","Ja, dat is goed. Dank u wel.","Так, добре. Дякую.","Yes, that's fine. Thank you."]]},
 {id:"kennis",icon:"👋",title:{uk:"Знайомство",en:"Getting to know each other"},a:"Olena",b:"Tom",hint:"👋 Oekraïne · België · twee jaar",lines:[
  ["A","Hallo, ik ben Olena. Hoe heet jij?","Привіт, я Олена. Як тебе звати?","Hi, I'm Olena. What's your name?"],
  ["B","Ik heet Tom. Waar kom je vandaan?","Мене звати Том. Звідки ти?","My name is Tom. Where are you from?"],
  ["A","Ik kom uit Oekraïne. En jij?","Я з України. А ти?","I'm from Ukraine. And you?"],
  ["B","Ik kom uit België. Woon je hier al lang?","Я з Бельгії. Ти давно тут живеш?","I'm from Belgium. Have you lived here long?"],
  ["A","Ik woon hier al twee jaar.","Я живу тут уже два роки.","I've lived here for two years."],
  ["B","Leuk je te leren kennen!","Приємно познайомитися!","Nice to meet you!"]]},
 {id:"bus",icon:"🚌",title:{uk:"На зупинці",en:"At the bus stop"},a:"Reiziger",b:"Chauffeur",hint:"🚌 station · lijn 3 · aan de overkant",lines:[
  ["A","Goedendag, gaat deze bus naar het station?","Добрий день, цей автобус їде до вокзалу?","Hello, does this bus go to the station?"],
  ["B","Nee, u moet lijn drie nemen.","Ні, вам потрібен третій маршрут.","No, you have to take line three."],
  ["A","Waar is de halte van lijn drie?","Де зупинка третього маршруту?","Where is the stop for line three?"],
  ["B","Daar, aan de overkant.","Там, на тому боці вулиці.","Over there, across the street."],
  ["A","Dank u wel!","Дуже дякую!","Thank you!"],
  ["B","Graag gedaan.","Будь ласка.","You're welcome."]]},
 {id:"school",icon:"🏫",title:{uk:"Запізнився на урок",en:"Late for class"},a:"Cursist",b:"Juf",hint:"🏫 te laat · de bus · pagina twaalf",lines:[
  ["A","Dag juf! Sorry, ik ben te laat.","Добрий день, пані вчителько! Вибачте, я запізнився.","Hello teacher! Sorry, I'm late."],
  ["B","Geen probleem. Waarom ben je te laat?","Нічого страшного. Чому ти запізнився?","No problem. Why are you late?"],
  ["A","De bus had vertraging.","Автобус затримався.","The bus was delayed."],
  ["B","Oké. Neem je boek, pagina twaalf.","Добре. Візьми книжку, сторінка дванадцять.","Okay. Take your book, page twelve."],
  ["A","Dank u, juf.","Дякую, пані вчителько.","Thank you, teacher."]]}
];
const dlgLineTr=l=>l[{uk:2,en:3,fr:4,ar:5}[uiLang]||3]||l[3];

// --- speaking questions (class "bubbles") ---
const SPEAK_Q=[
 {q:"Wat scheelt er?",uk:"Що з тобою? Що болить?",en:"What's wrong?",v:"heb",inf:"hebben",alt:"ben",m:"Ik heb hoofdpijn."},
 {q:"Heb jij koorts?",uk:"У тебе температура?",en:"Do you have a fever?",v:"heb",inf:"hebben",m:"Nee, ik heb geen koorts."},
 {q:"Waar heb jij pijn?",uk:"Де в тебе болить?",en:"Where does it hurt?",v:"heb",inf:"hebben",m:"Ik heb pijn aan mijn knie."},
 {q:"Hoe laat sta jij op?",uk:"О котрій ти встаєш?",en:"What time do you get up?",v:"sta",he:"staat",p:"op",inf:"staan",m:"Ik sta om zeven uur op."},
 {q:"Hoe laat begin jij te werken?",uk:"О котрій ти починаєш працювати?",en:"What time do you start work?",v:"begin",inf:"beginnen",m:"Ik begin om negen uur te werken."},
 {q:"Poets jij elke dag?",uk:"Ти прибираєш щодня?",en:"Do you clean every day?",v:"poets",inf:"poetsen",m:"Ja, ik poets elke dag."},
 {q:"Stofzuig jij graag?",uk:"Ти любиш пилососити?",en:"Do you like vacuuming?",v:"stofzuig",inf:"stofzuigen",m:"Nee, ik stofzuig niet graag."},
 {q:"Op welke dag doe jij boodschappen?",uk:"У який день ти робиш покупки?",en:"On which day do you do the shopping?",v:"doe",inf:"doen",m:"Ik doe op zaterdag boodschappen."},
 {q:"Tot hoe laat werk jij?",uk:"До котрої ти працюєш?",en:"Until what time do you work?",v:"werk",inf:"werken",m:"Ik werk tot vijf uur."},
 {q:"Hoe laat vertrek jij naar school?",uk:"О котрій ти виходиш до школи?",en:"What time do you leave for school?",v:"vertrek",inf:"vertrekken",m:"Ik vertrek om acht uur naar school."},
 {q:"Wat doe jij 's avonds?",uk:"Що ти робиш увечері?",en:"What do you do in the evening?",open:true,m:"'s Avonds kijk ik tv."},
 {q:"Hoe laat ga jij slapen?",uk:"О котрій ти лягаєш спати?",en:"What time do you go to bed?",v:"ga",he:"gaat",inf:"gaan",m:"Ik ga om elf uur slapen."},
 {q:"Kijk jij graag naar de tv?",uk:"Ти любиш дивитися телевізор?",en:"Do you like watching TV?",v:"kijk",inf:"kijken",m:"Ja, ik kijk graag naar de tv."},
 {q:"Hoe laat ontbijt jij?",uk:"О котрій ти снідаєш?",en:"What time do you have breakfast?",v:"ontbijt",inf:"ontbijten",m:"Ik ontbijt om half acht."},
 {q:"Zwem jij graag?",uk:"Ти любиш плавати?",en:"Do you like swimming?",v:"zwem",inf:"zwemmen",m:"Nee, ik zwem niet graag."},
 {q:"Wie brengt jouw kinderen naar school?",uk:"Хто відводить твоїх дітей до школи?",en:"Who takes your children to school?",v:"breng",inf:"brengen",alt:"brengt",m:"Ik breng mijn kinderen naar school."},
 {q:"Wat doe jij graag?",uk:"Що ти любиш робити?",en:"What do you like doing?",open:true,m:"Ik lees graag."},
 {q:"Lees jij elke dag de krant?",uk:"Ти щодня читаєш газету?",en:"Do you read the newspaper every day?",v:"lees",inf:"lezen",m:"Nee, ik lees niet elke dag de krant."},
 {q:"Loop jij graag?",uk:"Ти любиш бігати?",en:"Do you like running?",v:"loop",inf:"lopen",m:"Ja, ik loop graag."},
 {q:"Leer jij graag Nederlands?",uk:"Ти любиш вчити нідерландську?",en:"Do you like learning Dutch?",v:"leer",inf:"leren",m:"Ja, ik leer graag Nederlands."},
 {q:"Wanneer eet jij een warme maaltijd?",uk:"Коли ти їси гарячу їжу?",en:"When do you have a hot meal?",v:"eet",inf:"eten",m:"Ik eet om zes uur een warme maaltijd."}
];

LerenCurriculum.games(DIALOGUES,SPEAK_Q);
// French and Arabic for every dialogue line (index 4 and 5), and titles that only had Ukrainian and English.
if(window.LerenDialogueTr)for(const d of DIALOGUES){const t=LerenDialogueTr[d.id];if(!t||t.lines.length!==d.lines.length)continue;
 if(t.title){d.title.fr=d.title.fr||t.title[0];d.title.ar=d.title.ar||t.title[1]}d.lines.forEach((l,i)=>{l[4]=t.lines[i][0];l[5]=t.lines[i][1]})}

// --- my day ---
const NL_NUM=["twaalf","een","twee","drie","vier","vijf","zes","zeven","acht","negen","tien","elf","twaalf"];
function nlTime(h,m){const H=h%12;if(m===30)return "half "+NL_NUM[(H%12)+1];if(m===15)return "kwart over "+NL_NUM[H||12];if(m===45)return "kwart voor "+NL_NUM[(H%12)+1];return NL_NUM[H||12]+" uur"}
const MYDAY=[
 {icon:"⏰",uk:"встаю",en:"I get up",times:[[6,0],[6,30],[7,0],[7,30]],v:"sta",rest:["op"]},
 {icon:"🥐",uk:"снідаю",en:"I have breakfast",times:[[7,0],[7,30],[8,0]],v:"ontbijt",rest:[]},
 {icon:"🚌",uk:"виходжу до школи",en:"I leave for school",times:[[8,0],[8,30],[9,0]],v:"vertrek",rest:["naar","school"]},
 {icon:"🥪",uk:"обідаю",en:"I have lunch",times:[[12,0],[12,30],[13,0]],v:"eet",rest:["mijn","lunch"]},
 {icon:"🏠",uk:"приходжу додому",en:"I come home",times:[[15,30],[16,0],[17,0],[18,0]],v:"kom",rest:["thuis"]},
 {icon:"🍲",uk:"готую їсти",en:"I cook",times:[[17,30],[18,0],[18,30]],v:"kook",rest:[]},
 {icon:"📺",uk:"дивлюся телевізор",en:"I watch TV",times:[[19,30],[20,0],[21,0]],v:"kijk",rest:["tv"]},
 {icon:"😴",uk:"лягаю спати",en:"I go to bed",times:[[22,0],[22,30],[23,0]],v:"ga",rest:["slapen"]}
];

// --- shared state & helpers ---
let cardOwner="lesson",gState=null,gTimer=0,gRec=null;
const GAMES=[["story","🇧🇪",true],["ai","🤖",false],["ask","❓",false],["dlg","🧩",true],["rp","🎭",true],["sp","🎤",true],["bl","⚡",false],["mm","🃏",false],["dc","✍️",false],["md","🗓️",true],["om","🎯",true],["ks","📄",true],["wb","🔤",true],["kamer","🏠",true],["kamer1","🏠",true],["afval","♻️",true]];
const gNorm=t=>String(t||"").toLowerCase().replace(/[’']/g,"'").replace(/[^a-zà-ÿ0-9' ]+/g," ").replace(/\s+/g," ").trim();
function gStop(){clearInterval(gTimer);gTimer=0;try{gRec&&gRec.abort()}catch(e){}gRec=null}
function gRecords(){return lsGet("leren_games",{})}
function gSetRecord(k,v,lower){const r=gRecords();if(r[k]==null||(lower?v<r[k]:v>r[k])){r[k]=v;lsSet("leren_games",r);return true}return false}
function isoWeek(d=new Date()){const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));const day=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-day);const y=new Date(Date.UTC(t.getUTCFullYear(),0,1));return t.getUTCFullYear()+"-W"+Math.ceil(((t-y)/864e5+1)/7)}
function weekState(){const w=lsGet("leren_week",{});return w.w===isoWeek()?w:{w:isoWeek(),played:[],done:false}}
function gameDone(id,xp){
 if(xp>0)addXP(xp);
 const w=weekState();if(!w.played.includes(id))w.played.push(id);
 if(!w.done&&w.played.length>=5){w.done=true;addXP(100,"w:"+w.w);toast(gU().weekDone,true)}
 lsSet("leren_week",w);
 saveStore();updateStats();
}
function gHead(title,sub,keep){
 if(!keep)gStop();cardOwner="games";delete document.querySelector("main").dataset.ghome;
 document.querySelector("main").dataset.gplay=gState&&(gState.chat||gState.lexiRetry)?"lexi":"game";
 $("prog").textContent=title;$("rnd").textContent=sub||"";gBar(0);
 const card=$("card");card.classList.remove("ai-chat-card","lexi-b");card.replaceChildren(); // TEST-033: screen classes never leak to the next game
 const top=el("div","g-top");const examBack=gState&&gState.fromExam?window[gState.fromExam===true?"EXAM11":gState.fromExam]:null,fromExam=!!examBack;const back=el("button","g-back",fromExam?({uk:"← Іспит",fr:"← Examen",ar:"→ الامتحان"}[uiLang]||"← Exam"):gU().back);back.type="button";back.onclick=()=>{if(examBack){if(gState.chat)aiRemember(gState);gStop();examBack.open()}else renderGamesHome()};top.appendChild(back);card.appendChild(top);
 return card;
}
function gBar(p){const value=String(Math.round(Math.max(0,Math.min(1,p))*100));$("barfill").style.width=value+"%";$("barfill").parentElement.setAttribute("aria-valuenow",value)}
function speakSeq(lines,i=0){ // dialogue with two voices
 try{const s=window.speechSynthesis;if(!s)return;LerenAudio.stop();
  const voices=s.getVoices().filter(v=>v.lang.toLowerCase().startsWith("nl"));
  ttsSpeak(lines.map(([who,t])=>{const u=new SpeechSynthesisUtterance(t);u.lang="nl-BE";u.rate=.8;
   if(voices.length>1)u.voice=voices[who==="A"?0:1];else{const v=voices[0];if(v)u.voice=v;u.pitch=who==="A"?1.15:.8}
   return u}));
 }catch(e){}
}
function saySlow(t){try{const s=window.speechSynthesis;LerenAudio.stop();const u=new SpeechSynthesisUtterance(t);u.lang=speechLang();u.rate=.5;const pre=u.lang.slice(0,2).toLowerCase(),saved=lsGet("leren_voice_"+targetLang,""),vs=speechVoices.length?speechVoices:s.getVoices(),v=vs.find(x=>speechVoiceKey(x)===saved)||vs.find(x=>x.lang.toLowerCase().startsWith(pre));if(v){u.voice=v;u.lang=v.lang}ttsSpeak([u])}catch(e){}}
// TEST-051: while the microphone listens, automatic sounds wait (no voice is recorded as the learner's answer).
// Released when listening ends, and in any case after the longest listening time.
let micTimer=0;function micLock(on,ms){clearTimeout(micTimer);LerenAudio.mic(on);if(on)micTimer=setTimeout(()=>LerenAudio.mic(false),ms)}
function listenOnce(onText,onFail,lang){ // lang: recognition language (or a list, best first), default = the studied language
 // Keeps listening through short pauses: stops ~2.5 s after the last heard word (8 s if nothing was said yet), 40 s at most,
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){onFail("unsupported");return}
 const PAUSE=2500,WAIT=8000,MAX=40000,android=/Android/i.test(navigator.userAgent),t0=Date.now();
 let parts=[],alts1=null,sess=[],sessAlts=null,timer=0,stopping=false,over=false,cur=null,heard=false,failed="";
 const tags=(Array.isArray(lang)?lang:[lang]).filter(Boolean); // TEST-053: «language-not-supported» → the next code (nl-BE → nl-NL)
 let runs=0; // TEST-053: at most 30 recognition sessions per listening (a browser that ends each one at once must not loop)
 const deliver=()=>{if(over)return;over=true;clearTimeout(timer);gRec=null;micLock(false);
  const text=parts.join(" ").replace(/\s+/g," ").trim();
  if(text)onText(parts.length===1&&alts1?alts1:[text]);else onFail(failed||"no-speech")};
 const stop=()=>{if(stopping||over)return;stopping=true;clearTimeout(timer);try{cur&&cur.stop()}catch(e){}setTimeout(()=>{if(!over){if(sess.length){parts.push(...sess);sess=[]}deliver()}},1500)};
 const arm=()=>{clearTimeout(timer);timer=setTimeout(stop,heard?PAUSE:WAIT)};
 const run=()=>{
  runs++;const r=new SR();cur=r;r.lang=tags[0]||speechLang();r.continuous=!android;r.interimResults=true;r.maxAlternatives=4;sess=[];sessAlts=null;
  r.onresult=e=>{const out=[];for(let i=0;i<e.results.length;i++){const t=String(e.results[i][0].transcript||"").trim();if(t)out.push(t)}
   sess=out;sessAlts=e.results.length===1?[...e.results[0]].map(a=>String(a.transcript||"").trim()).filter(Boolean):null;
   if(out.length){heard=true;arm()}};
  r.onerror=e=>{const er=e.error||"error";if(er==="no-speech"||er==="aborted")return;if(er==="language-not-supported"&&tags.length>1){tags.shift();return} // onend starts again with the next code
   failed=er;stopping=true};
  r.onend=()=>{if(over)return;if(sess.length){if(!parts.length&&sessAlts&&sessAlts.length)alts1=sessAlts;else alts1=null;parts.push(...sess);sess=[]}
   if(stopping||failed||Date.now()-t0>MAX||runs>=30){deliver();return}
   try{run()}catch(e){deliver()}};
  r.start()};
 try{try{window.speechSynthesis.cancel()}catch(e){}
  gRec={stop,abort(){stopping=true;over=true;clearTimeout(timer);gRec=null;micLock(false);try{cur&&cur.abort()}catch(e){}}};
  micLock(true,MAX+3000);arm();run();
 }catch(e){gRec=null;onFail("error")}
}
// Long listening for free answers (AI chat, exam speaking): keeps listening through short pauses, shows the text live,
// stops on the button or after a silence. Android Chrome repeats growing finals ("ik", "ik ga", "ik ga naar …"): merge them.
function listenLong({onInterim,onDone,onFail,lang,silenceMs=2300,maxMs=40000}){
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){onFail&&onFail("unsupported");return null}
 let r,finals=[],alts=[],interim="",ended=false,silT=0,maxT=0,heard=false;
 const merge=list=>{let acc="";list.forEach(seg=>{seg=seg.trim();if(!seg)return;const a=acc.toLowerCase(),b=seg.toLowerCase();if(!acc)acc=seg;else if(b.startsWith(a))acc=seg;else if(!a.endsWith(b))acc+=" "+seg});return acc};
 const text=()=>merge([...finals,interim]);
 const finish=()=>{if(ended)return;ended=true;clearTimeout(silT);clearTimeout(maxT);gRec=null;micLock(false);const t=text().trim();if(t){const rest=merge(finals.slice(0,-1));onDone&&onDone([t,...alts.slice(1).map(a=>(rest?rest+" ":"")+a)].filter((x,i,arr)=>x&&arr.indexOf(x)===i))}else onFail&&onFail(heard?"no-speech":"no-speech")};
 const arm=()=>{clearTimeout(silT);silT=setTimeout(()=>{try{r.stop()}catch(e){finish()}},silenceMs)};
 try{try{window.speechSynthesis.cancel()}catch(e){}LerenAudio.stop();micLock(true,maxMs+3000);
  r=new SR();gRec=r;r.lang=lang||speechLang();r.continuous=true;r.interimResults=true;r.maxAlternatives=4;
  r.onresult=e=>{heard=true;const fin=[];interim="";for(let i=0;i<e.results.length;i++){const res=e.results[i];if(res.isFinal){fin.push(res[0].transcript);if(i===e.results.length-1||i===e.resultIndex)alts=[...res].map(a=>a.transcript)}else interim+=res[0].transcript}
   finals=fin;onInterim&&onInterim(text());arm()};
  r.onerror=e=>{if(e.error==="no-speech"||e.error==="aborted"){finish();return}if(e.error==="language-not-supported"&&/^nl-BE$/i.test(r.lang)){ended=true;clearTimeout(silT);clearTimeout(maxT);const j=listenLong({onInterim,onDone,onFail,lang:"nl-NL",silenceMs,maxMs});return}ended=true;clearTimeout(silT);clearTimeout(maxT);gRec=null;onFail&&onFail(e.error||"error")};
  r.onend=finish;r.start();arm();clearTimeout(silT);silT=setTimeout(()=>{try{r.stop()}catch(e){}},8000); // first words may take a moment
  maxT=setTimeout(()=>{try{r.stop()}catch(e){}},maxMs);
  return {stop(){try{r.stop()}catch(e){finish()}}};
 }catch(e){onFail&&onFail("error");return null}
}
function micBox(onAnswer,opts){ // mic button + typing fallback; onAnswer(alternatives[]); opts.edit: put the speech into the text field to check before sending
 opts=opts||{};
 const g=gU(),box=el("div","g-mic"),st=el("p","g-heard");
 const mic=el("button","btn primary g-mic-btn",g.mic);mic.type="button";
 const typeB=el("button","btn",g.type);typeB.type="button";
 const form=el("form","g-type");form.hidden=true;const inp=el("input");inp.type="text";inp.autocomplete="off";inp.setAttribute("autocapitalize","off");inp.setAttribute("spellcheck","false");inp.lang=targetLang;inp.setAttribute("aria-label",g.write);
 const ok=el("button","btn primary",g.send);ok.type="submit";form.append(inp,ok);
 let spoken=null;
 form.onsubmit=e=>{e.preventDefault();const v=inp.value.trim();if(!v)return;if(spoken)skillSpoke();const a=spoken&&spoken[0].trim()===v?spoken:[v];spoken=null;st.textContent="";onAnswer(a)};
 const showType=msg=>{form.hidden=false;if(msg)st.textContent=msg;setTimeout(()=>inp.focus(),30)};
 typeB.onclick=()=>showType();
 const hasSR=!!(window.SpeechRecognition||window.webkitSpeechRecognition);
 if(!hasSR){mic.hidden=true;showType(g.noMic)}
 const MU=({uk:{live:"Говори — я слухаю. Можна робити паузи.",check:"Перевір текст: виправ, якщо треба, і натисни ➤",stop:"⏹ Готово"},en:{live:"Speak — I'm listening. Pauses are fine.",check:"Check the text, fix it if needed, then tap ➤",stop:"⏹ Done"},fr:{live:"Parle — j'écoute. Tu peux faire des pauses.",check:"Vérifie le texte, corrige si besoin, puis touche ➤",stop:"⏹ Terminé"},ar:{live:"تكلّم — أنا أستمع. يمكنك التوقف قليلًا.",check:"راجع النص وصحّحه إن لزم ثم اضغط ➤",stop:"⏹ تم"}})[uiLang]||{live:"",check:"",stop:"⏹"};
 if(opts.edit){
  let job=null;
  mic.onclick=()=>{if(mic.classList.contains("rec")){job&&job.stop();return}
   mic.textContent=MU.stop;mic.classList.add("rec");form.hidden=false;inp.value="";spoken=null;st.textContent=MU.live;
   job=listenLong({onInterim:t=>{inp.value=t},
    onDone:alts=>{job=null;mic.textContent=g.mic;mic.classList.remove("rec");inp.value=alts[0];spoken=alts;st.textContent=MU.check;setTimeout(()=>{try{inp.focus();inp.setSelectionRange(inp.value.length,inp.value.length)}catch(e){}},30)},
    onFail:err=>{job=null;mic.textContent=g.mic;mic.classList.remove("rec");if(err==="not-allowed"||err==="service-not-allowed")showType(g.micDenied);else if(err==="no-speech"||err==="aborted")st.textContent=g.tryAgain;else showType(g.noMic)}});
  };
  const row=el("div","row g-mic-row");row.append(mic,typeB);box.append(row,st,form);return box;
 }
 mic.onclick=()=>{if(mic.classList.contains("rec")){gRec&&gRec.stop&&gRec.stop();return}
  mic.textContent=g.listening+" ⏹";mic.classList.add("rec");
  listenOnce(alts=>{skillSpoke();mic.disabled=false;mic.textContent=g.mic;mic.classList.remove("rec");st.textContent=g.heard+" «"+alts[0]+"»";onAnswer(alts)},
   err=>{mic.disabled=false;mic.textContent=g.mic;mic.classList.remove("rec");if(err==="not-allowed"||err==="service-not-allowed")showType(g.micDenied);else if(err==="no-speech"||err==="aborted")st.textContent=g.tryAgain;else showType(g.noMic)})};
 const row=el("div","row g-mic-row");row.append(mic,typeB);box.append(row,st,form);return box;
}

// --- 11. Korean fold sheet: learn verb forms on an A4 sheet folded like an accordion ---
const KS_UI={
 uk:{title:"Корейський аркуш",sub:"Формула, щоб швидко запам’ятати дієслова",hook:"Хочеш швидко запам’ятати дієслова?",hookS:"Ось тобі формула та інструкція. Починай!",formula:"1 аркуш A4 × 10 дієслів × 4 колонки × 5 хвилин на день",
  steps:[["📄","Підготовка","Візьми звичайний аркуш A4 і ручку."],["✍️","Перша колонка","Випиши дієслова в інфінітиві з перекладом: gaan — йти. Одне дієслово — один рядок."],["🪗","Наступні колонки","Склади аркуш гармошкою на 4 смуги. На тому ж рядку пиши інші форми: ik ga · ik ging · ik ben gegaan."],["🧠","Тренування","Загни колонки 2–4 назад — видно лише першу. Згадай форми вголос, розгорни й перевір. Помилки познач і повтори. Потім навпаки: сховай першу колонку."]],
  scheme:"Як розкреслити аркуш",cInf:"Інфінітив — переклад",cIk:"Теперішній",cPast:"Imperfectum",cPerf:"Perfectum",foldL:"загни ↶",always:"завжди видно",
  pickSet:"Обери 10 дієслів",sets:{top:"Топ A1",irr:"Неправильні",day:"Мій день",mine:"Мої слова",rnd:"Випадкові"},mineFew:"У «Моїх словах» мало дієслів (треба 4+). Додай їх ☆ у словнику.",
  go:"▶ Починай на екрані",print:"🖨 Аркуш для друку",loading:"Готую аркуш…",offline:"Словник не завантажився. Перевір інтернет.",
  r1:"Крок 1 · Колонки 2–4 загнуті",r1h:"Згадай вголос три форми, потім натисни рядок і перевір.",r2:"Крок 2 · Навпаки: перша колонка загнута",r2h:"Згадай інфінітив і переклад, потім натисни рядок.",
  folded:"загнуто · торкнись",knew:"✓ Знав",didnt:"✗ Ні",left:n=>"Ще "+n,
  done:"Аркуш пройдено!",score:(a,b)=>a+" з "+b+" правильно",repeat:"Повтори ці дієслова:",perfect:"Без жодної помилки! Візьми наступні 10 дієслів.",onlyMist:"🔁 Тільки помилки",again:"Новий аркуш",tip:"Порада: повторюй аркуш 5 хвилин щодня — через тиждень форми згадуватимуться самі.",
  pTitle:"Корейський аркуш · lerenbe.com",pHow:"Склади аркуш гармошкою по пунктирних лініях. Заповни колонки 2–4 від руки, загни їх і перевіряй себе. Відповіді — на другій сторінці.",pKey:"Відповіді"},
 en:{title:"Korean fold sheet",sub:"A formula to learn verbs fast",hook:"Want to learn verbs fast?",hookS:"Here's the formula and the instructions. Let's go!",formula:"1 A4 sheet × 10 verbs × 4 columns × 5 minutes a day",
  steps:[["📄","Preparation","Take an ordinary A4 sheet and a pen."],["✍️","First column","Write the verbs in the infinitive with the translation: gaan — to go. One verb per line."],["🪗","Next columns","Fold the sheet like an accordion into 4 strips. On the same line write the other forms: ik ga · ik ging · ik ben gegaan."],["🧠","Training","Fold columns 2–4 back so only the first is visible. Say the forms out loud, unfold and check. Mark mistakes and repeat them. Then the other way: hide the first column."]],
  scheme:"How to lay out the sheet",cInf:"Infinitive — translation",cIk:"Present",cPast:"Imperfectum",cPerf:"Perfectum",foldL:"fold ↶",always:"always visible",
  pickSet:"Choose 10 verbs",sets:{top:"Top A1",irr:"Irregular",day:"My day",mine:"My words",rnd:"Random"},mineFew:"Too few verbs in “My words” (4+ needed). Add them with ☆ in the dictionary.",
  go:"▶ Start on screen",print:"🖨 Printable sheet",loading:"Preparing the sheet…",offline:"The dictionary did not load. Check your connection.",
  r1:"Step 1 · Columns 2–4 folded",r1h:"Say the three forms out loud, then tap the row to check.",r2:"Step 2 · The other way: column 1 folded",r2h:"Recall the infinitive and translation, then tap the row.",
  folded:"folded · tap",knew:"✓ Knew it",didnt:"✗ No",left:n=>n+" left",
  done:"Sheet complete!",score:(a,b)=>a+" of "+b+" correct",repeat:"Repeat these verbs:",perfect:"Not a single mistake! Take the next 10 verbs.",onlyMist:"🔁 Mistakes only",again:"New sheet",tip:"Tip: go through the sheet for 5 minutes every day — in a week the forms will come by themselves.",
  pTitle:"Korean fold sheet · lerenbe.com",pHow:"Fold the sheet like an accordion along the dashed lines. Fill in columns 2–4 by hand, fold them back and test yourself. Answers on page 2.",pKey:"Answers"},
 fr:{title:"Feuille coréenne",sub:"La formule pour retenir les verbes vite",hook:"Tu veux retenir les verbes rapidement ?",hookS:"Voici la formule et le mode d'emploi. C'est parti !",formula:"1 feuille A4 × 10 verbes × 4 colonnes × 5 minutes par jour",
  steps:[["📄","Préparation","Prends une feuille A4 et un stylo."],["✍️","Première colonne","Écris les verbes à l'infinitif avec la traduction : gaan — aller. Un verbe par ligne."],["🪗","Colonnes suivantes","Plie la feuille en accordéon en 4 bandes. Sur la même ligne, écris les autres formes : ik ga · ik ging · ik ben gegaan."],["🧠","Entraînement","Replie les colonnes 2–4 : seule la première reste visible. Dis les formes à voix haute, déplie et vérifie. Note les erreurs et répète-les. Ensuite, dans l'autre sens : cache la première colonne."]],
  scheme:"Comment tracer la feuille",cInf:"Infinitif — traduction",cIk:"Présent",cPast:"Imperfectum",cPerf:"Perfectum",foldL:"plie ↶",always:"toujours visible",
  pickSet:"Choisis 10 verbes",sets:{top:"Top A1",irr:"Irréguliers",day:"Ma journée",mine:"Mes mots",rnd:"Au hasard"},mineFew:"Trop peu de verbes dans « Mes mots » (4+). Ajoute-les avec ☆ dans le dictionnaire.",
  go:"▶ Commencer à l'écran",print:"🖨 Feuille à imprimer",loading:"Je prépare la feuille…",offline:"Le dictionnaire ne s'est pas chargé. Vérifie ta connexion.",
  r1:"Étape 1 · Colonnes 2–4 pliées",r1h:"Dis les trois formes à voix haute, puis touche la ligne pour vérifier.",r2:"Étape 2 · Dans l'autre sens : colonne 1 pliée",r2h:"Retrouve l'infinitif et la traduction, puis touche la ligne.",
  folded:"plié · touche",knew:"✓ Je savais",didnt:"✗ Non",left:n=>"Encore "+n,
  done:"Feuille terminée !",score:(a,b)=>a+" sur "+b+" justes",repeat:"Répète ces verbes :",perfect:"Aucune erreur ! Prends les 10 verbes suivants.",onlyMist:"🔁 Seulement les erreurs",again:"Nouvelle feuille",tip:"Astuce : repasse la feuille 5 minutes par jour — en une semaine, les formes viendront toutes seules.",
  pTitle:"Feuille coréenne · lerenbe.com",pHow:"Plie la feuille en accordéon le long des pointillés. Remplis les colonnes 2–4 à la main, replie-les et teste-toi. Réponses en page 2.",pKey:"Réponses"},
 ar:{title:"الورقة الكورية",sub:"معادلة لحفظ الأفعال بسرعة",hook:"تريد أن تحفظ الأفعال بسرعة؟",hookS:"إليك المعادلة والتعليمات. ابدأ!",formula:"ورقة A4 واحدة × 10 أفعال × 4 أعمدة × 5 دقائق يوميًا",
  steps:[["📄","التحضير","خذ ورقة A4 عادية وقلمًا."],["✍️","العمود الأول","اكتب الأفعال بصيغة المصدر مع الترجمة: gaan — يذهب. فعل واحد في كل سطر."],["🪗","الأعمدة التالية","اطوِ الورقة كالأكورديون إلى 4 أشرطة. في السطر نفسه اكتب الصيغ الأخرى: ik ga · ik ging · ik ben gegaan."],["🧠","التدريب","اطوِ الأعمدة 2–4 للخلف ليبقى الأول ظاهرًا فقط. قل الصيغ بصوت عالٍ، ثم افتح الورقة وتحقق. علّم الأخطاء وكرّرها. ثم بالعكس: أخفِ العمود الأول."]],
  scheme:"كيف تقسّم الورقة",cInf:"المصدر — الترجمة",cIk:"المضارع",cPast:"Imperfectum",cPerf:"Perfectum",foldL:"اطوِ ↶",always:"ظاهر دائمًا",
  pickSet:"اختر 10 أفعال",sets:{top:"الأهم A1",irr:"الشاذة",day:"يومي",mine:"كلماتي",rnd:"عشوائي"},mineFew:"عدد الأفعال في «كلماتي» قليل (يلزم 4+). أضفها بـ ☆ في القاموس.",
  go:"▶ ابدأ على الشاشة",print:"🖨 ورقة للطباعة",loading:"أجهّز الورقة…",offline:"لم يتم تحميل القاموس. تحقّق من الاتصال.",
  r1:"الخطوة 1 · الأعمدة 2–4 مطوية",r1h:"قل الصيغ الثلاث بصوت عالٍ ثم المس السطر للتحقق.",r2:"الخطوة 2 · بالعكس: العمود 1 مطوي",r2h:"تذكّر المصدر والترجمة ثم المس السطر.",
  folded:"مطوي · المس",knew:"✓ عرفته",didnt:"✗ لا",left:n=>"باقي "+n,
  done:"أنهيت الورقة!",score:(a,b)=>a+" من "+b+" صحيح",repeat:"كرّر هذه الأفعال:",perfect:"بلا أي خطأ! خذ الأفعال العشرة التالية.",onlyMist:"🔁 الأخطاء فقط",again:"ورقة جديدة",tip:"نصيحة: راجع الورقة 5 دقائق يوميًا — بعد أسبوع ستتذكر الصيغ وحدها.",
  pTitle:"الورقة الكورية · lerenbe.com",pHow:"اطوِ الورقة كالأكورديون على الخطوط المنقطة. املأ الأعمدة 2–4 بخط يدك، ثم اطوها واختبر نفسك. الإجابات في الصفحة الثانية.",pKey:"الإجابات"}
};
Object.keys(G_UI).forEach(l=>{const k=KS_UI[l]||KS_UI.en;G_UI[l].ks=k.title;G_UI[l].ksS=k.sub});
// --- 12. Spell the word: picture → Dutch word from letter tiles (modules/word-builder) ---
function wbStart(){
 if(!window.LerenWordBuilder){toast(gU().nlOnly);return}
 if(window.LerenLazy)LerenLazy.gate($("card"),"word-builder"); // release 283: the game's stylesheet loads with the game
 gState={wb:1};
 LerenWordBuilder.start({lang:()=>uiLang,words:()=>wbCourseWords(),picture:icon=>{if(String(icon).startsWith('<')){const d=el("div","wb-emoji");d.innerHTML=icon;return d}return window.LerenEmoji?LerenEmoji.make(icon,'wb-emoji'):null},head:(t,s)=>gHead(t,s,true),bar:gBar,say:t=>say(t),mistake:t=>logMistake(t,"wb"),
  done:xp=>{if(xp)toast(gU().pts(xp));gameDone("wb",xp)},home:renderGamesHome});
}
// --- 13. Kamer van Pieter: CSS-3D room (A2, modules/kamer) ---
function kamer1Start(){
 if(!window.LerenKamer){toast(gU().nlOnly);return}
 if(window.LerenLazy)LerenLazy.gate($("card"),"kamer"); // release 283: the game's stylesheet loads with the game
 gState={kamer1:1};
 LerenKamer.startA1({lang:()=>uiLang,head:(t,s)=>gHead(t,s,true),bar:gBar,say:t=>say(t),icon:e=>window.LerenEmoji?LerenEmoji.make(e,"k-pic"):null,mistake:t=>logMistake(t,"kamer1"),
  done:xp=>{if(xp)toast(gU().pts(xp));gameDone("kamer1",xp)},home:renderGamesHome});
}
function kamerStart(){
 if(!window.LerenKamer){toast(gU().nlOnly);return}
 if(window.LerenLazy)LerenLazy.gate($("card"),"kamer"); // release 283: the game's stylesheet loads with the game
 gState={kamer:1};
 LerenKamer.start({lang:()=>uiLang,head:(t,s)=>gHead(t,s,true),bar:gBar,say:t=>say(t),icon:e=>window.LerenEmoji?LerenEmoji.make(e,"k-pic"):null,mistake:t=>logMistake(t,"kamer"),
  done:xp=>{if(xp)toast(gU().pts(xp));gameDone("kamer",xp)},home:renderGamesHome});
}
// --- 14. «In welke bak?»: sort Belgian waste (modules/afval). The game and its pictures load only when it is opened. ---
const AFVAL_JS=["./modules/afval/art.js?v=297","./modules/afval/game.js?v=297"];
const AFVAL_FAIL={uk:"Гру не вдалося завантажити. Перевір інтернет і спробуй ще раз.",en:"The game could not load. Check your connection and try again.",fr:"Le jeu n’a pas pu se charger. Vérifie ta connexion et réessaie.",ar:"تعذّر تحميل اللعبة. تحقّق من الاتصال وحاول مرة أخرى."};
const AFVAL_TILE={uk:"Сортуй сміття, як у Бельгії: PMD, GFT, папір, скло",en:"Sort waste the Belgian way: PMD, GFT, paper, glass",fr:"Trie tes déchets à la belge : PMD, GFT, papier, verre",ar:"افرز النفايات على الطريقة البلجيكية: PMD وGFT والورق والزجاج"};
function afvalStart(){
 const open=()=>{
  if(!window.LerenAfval||!window.LerenAfvalArt){toast(AFVAL_FAIL[uiLang]||AFVAL_FAIL.en);return}
  gState={afval:1};
  LerenAfval.start({lang:()=>uiLang,head:(t,s)=>gHead(t,s,true),bar:gBar,say:(t,o)=>{if(o&&o.auto&&!autoSpeech)return;say(t)},mistake:t=>logMistake(t,"afval"),
   done:xp=>{if(xp)toast(gU().pts(xp));gameDone("afval",xp)},home:renderGamesHome});
 };
 if(window.LerenLazy)LerenLazy.gate($("card"),"afval");
 if(window.LerenAfval&&window.LerenAfvalArt)return open();
 if(!window.LerenLazy){open();return}
 Promise.all(AFVAL_JS.map(src=>LerenLazy.script(src))).then(open);
}
const ksU=()=>KS_UI[uiLang]||KS_UI.en;
const KS_SETS={
 top:["zijn","hebben","gaan","komen","doen","maken","eten","drinken","werken","wonen"],
 irr:["zien","lezen","schrijven","spreken","slapen","nemen","geven","kopen","krijgen","vinden"],
 day:["opstaan","ontbijten","fietsen","beginnen","koken","wassen","lopen","kijken","leren","slapen"]
};
function ksShort(t){return String(t||"").split(/[;,]/)[0].trim()}
const KS_SKIP=new Set(["sneeuwen","regenen","vriezen","waaien","gebeuren","lukken","bliksemen","donderen","hagelen","dooien","blijken","gelden","duren","kosten"]);
function ksRow(e){
 const c=e.cj;if(!c)return null;
 const aux=c.aux==="z"?"ben":c.aux==="hz"?"heb/ben":"heb";
 return{w:e.w,tr:ksShort(dictTr(e)),ik:"ik "+c.ik,past:"ik "+c.pastS,perf:"ik "+aux+" "+c.part};
}
function ksPick(set,ix){
 const verbs=ix.entries.filter(e=>e.p==="v"&&e.cj&&!/\s/.test(e.w));
 const by=new Map();verbs.forEach(e=>{if(!by.has(e.w))by.set(e.w,e)});
 let list;
 if(set==="mine")list=dictMine().filter(k=>k.endsWith("|v")).map(k=>by.get(k.slice(0,-2))).filter(Boolean);
 else if(set==="rnd")list=shuffle(verbs.filter(e=>e.l===1&&!KS_SKIP.has(e.w)&&!e.w.startsWith("zich"))).slice(0,10);
 else list=KS_SETS[set].map(w=>by.get(w)).filter(Boolean);
 return list.slice(0,10).map(ksRow).filter(Boolean);
}
function ksScheme(rows){ // mini visual: how the sheet is laid out and folded
 const u=ksU(),t=el("table","ks-tab ks-mini");
 const h=el("tr");[[u.cInf,"keep"],[u.cIk,""],[u.cPast,""],[u.cPerf,""]].forEach(([x,c])=>h.appendChild(el("th",c,x)));t.appendChild(h);
 rows.slice(0,3).forEach(r=>{const tr=el("tr");[r.w+" — "+r.tr,r.ik,r.past,r.perf].forEach((x,i)=>{const td=tgt(el("td",i?"":"keep",x));if(!i)td.dir="auto";tr.appendChild(td)});t.appendChild(tr)});
 const f=el("tr","ks-foldrow");f.appendChild(el("td","keep","👁 "+u.always));const fd=el("td","ks-fold","↶ "+u.foldL+" (2–4)");fd.colSpan=3;f.appendChild(fd);t.appendChild(f);
 const w=el("div","ks-scroll");w.appendChild(t);return w;
}
function ksStart(){
 const u=ksU(),card=gHead(u.title,"");
 const hero=el("div","ks-hero");hero.append(el("h2","",u.hook),el("p","",u.hookS),el("div","ks-formula",u.formula));card.appendChild(hero);
 const st=el("ol","ks-steps");u.steps.forEach(([ic,t,d])=>{const li=el("li");li.append(el("span","ks-ic",ic),el("strong","",t),el("p","",d));st.appendChild(li)});card.appendChild(st);
 card.appendChild(el("h3","ks-h",u.scheme));
 const sample=[{w:"gaan",tr:ksShort(uiLang==="uk"?"йти":uiLang==="fr"?"aller":uiLang==="ar"?"يذهب":"to go"),ik:"ik ga",past:"ik ging",perf:"ik ben gegaan"},
  {w:"eten",tr:uiLang==="uk"?"їсти":uiLang==="fr"?"manger":uiLang==="ar"?"يأكل":"to eat",ik:"ik eet",past:"ik at",perf:"ik heb gegeten"},
  {w:"werken",tr:uiLang==="uk"?"працювати":uiLang==="fr"?"travailler":uiLang==="ar"?"يعمل":"to work",ik:"ik werk",past:"ik werkte",perf:"ik heb gewerkt"}];
 card.appendChild(ksScheme(sample));
 card.appendChild(el("h3","ks-h",u.pickSet));
 const cur=lsGet("leren_ks_set","top"),seg=el("div","ks-sets");
 Object.entries(u.sets).forEach(([k,t])=>{const b=el("button","seg-btn",t);b.type="button";b.dataset.set=k;b.setAttribute("aria-pressed",String(k===cur));b.onclick=()=>{lsSet("leren_ks_set",k);seg.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)))};seg.appendChild(b)});
 card.appendChild(seg);
 const row=el("div","row ks-go");const go=el("button","btn primary",u.go);go.type="button";go.id="ksGo";const pr=el("button","btn",u.print);pr.type="button";pr.id="ksPrint";row.append(go,pr);card.appendChild(row);
 const load=fn=>{go.disabled=pr.disabled=true;dictLoad().then(ix=>{go.disabled=pr.disabled=false;
  if(!ix.entries.length){toast(u.offline);return}
  const set=lsGet("leren_ks_set","top"),rows=ksPick(set,ix);
  if(set==="mine"&&rows.length<4){toast(u.mineFew);return}
  fn(rows)})};
 go.onclick=()=>load(rows=>{gState={ks:1,rows,round:1,i:0,res:{},open:-1};ksRender()});
 pr.onclick=()=>load(ksPrint);
 gBar(0);
}
function ksRender(){
 const u=ksU(),s=gState,card=gHead(u.title,s.round===1?u.r1:u.r2);
 card.appendChild(el("p","g-hint",s.round===1?u.r1h:u.r2h));
 const t=el("table","ks-tab ks-train");
 const h=el("tr");[u.cInf,u.cIk,u.cPast,u.cPerf].forEach((x,i)=>h.appendChild(el("th",(s.round===1?i:!i)?"hid":"",x)));t.appendChild(h);
 const key=s.round===1?"a":"b";let left=0;
 s.rows.forEach((r,ri)=>{
  const done=s.res[key+ri]!=null,open=done||s.open===ri;if(!done)left++;
  const tr=el("tr",done?(s.res[key+ri]?"ok":"bad"):"");
  const cells=[r.w+" — "+r.tr,r.ik,r.past,r.perf];
  if(s.round===1){const td=el("td","keep");td.appendChild(tgt(el("span","",cells[0])));td.lastChild.dir="auto";tr.appendChild(td);
   if(open)cells.slice(1).forEach(x=>{const c=tgt(el("td","shown",x));c.onclick=()=>say(x.replace(/^ik /,"ik "));tr.appendChild(c)});
   else{const c=el("td","ks-folded",u.folded);c.colSpan=3;tr.appendChild(c)}}
  else{
   if(open){const c=el("td","shown");c.appendChild(tgt(el("span","",cells[0])));c.lastChild.dir="auto";c.onclick=()=>say(r.w);tr.appendChild(c)}
   else tr.appendChild(el("td","ks-folded",u.folded));
   cells.slice(1).forEach(x=>tr.appendChild(tgt(el("td","keep",x))))}
  if(!done&&!open){tr.classList.add("tap");tr.onclick=()=>{s.open=ri;ksRender();say(s.round===1?r.ik+". "+r.past+". "+r.perf:r.w)}}
  t.appendChild(tr);
  if(s.open===ri&&!done){const jr=el("tr","ks-judge"),jd=el("td");jd.colSpan=4;
   const y=el("button","btn ks-yes",u.knew),n=el("button","btn ks-no",u.didnt);y.type=n.type="button";
   y.onclick=()=>{s.res[key+ri]=true;s.open=-1;ksNext()};n.onclick=()=>{s.res[key+ri]=false;s.open=-1;ksNext()};
   const jw=el("div","ks-jrow");jw.append(y,n);jd.appendChild(jw);jr.appendChild(jd);t.appendChild(jr)}
 });
 const w=el("div","ks-scroll");w.appendChild(t);card.appendChild(w);
 card.appendChild(el("p","ks-left",u.left(left)));
 const all=s.rows.length*2,doneN=Object.keys(s.res).length;gBar(doneN/all);
}
function ksNext(){
 const s=gState,key=s.round===1?"a":"b";
 if(s.rows.every((_,i)=>s.res[key+i]!=null)){if(s.round===1){s.round=2;toast("👍");ksRender()}else ksEnd()}
 else ksRender();
}
function ksEnd(){
 const u=ksU(),s=gState,card=gHead(u.title,u.done);
 const ok=Object.values(s.res).filter(Boolean).length,all=s.rows.length*2;
 const bad=s.rows.filter((_,i)=>s.res["a"+i]===false||s.res["b"+i]===false);
 bad.forEach(r=>logMistake(r.w+": "+r.ik+" · "+r.past+" · "+r.perf,"ks"));
 const xp=ok*2;gBar(1);
 const box=el("div","ks-end");box.append(el("div","ks-big",bad.length?"💪":"🏆"),el("h2","",u.done),el("p","ks-score",u.score(ok,all)+" · +"+xp+" ⭐"));
 if(bad.length){box.appendChild(el("h3","ks-h",u.repeat));const t=el("table","ks-tab");bad.forEach(r=>{const tr=el("tr");[r.w+" — "+r.tr,r.ik,r.past,r.perf].forEach(x=>{const td=tgt(el("td","",x));td.dir="auto";tr.appendChild(td)});tr.onclick=()=>say(r.ik+". "+r.past+". "+r.perf);t.appendChild(tr)});const w=el("div","ks-scroll");w.appendChild(t);box.appendChild(w)}
 else box.appendChild(el("p","",u.perfect));
 box.appendChild(el("p","g-hint",u.tip));card.appendChild(box);
 const row=el("div","row");
 if(bad.length){const m=el("button","btn primary",u.onlyMist);m.type="button";m.id="nx";m.onclick=()=>{gState={ks:1,rows:bad,round:1,i:0,res:{},open:-1};ksRender()};row.appendChild(m)}
 const pr=el("button","btn",u.print);pr.type="button";pr.onclick=()=>ksPrint(s.rows);
 const ag=el("button","btn"+(bad.length?"":" primary"),u.again);ag.type="button";if(!bad.length)ag.id="nx";ag.onclick=ksStart;row.append(pr,ag);card.appendChild(row);
 if(xp)toast(gU().pts(xp));gameDone("ks",xp);
}
function ksPrint(rows){
 const u=ksU(),esc=x=>String(x).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
 const head="<tr><th>"+esc(u.cInf)+"</th><th>"+esc(u.cIk)+"</th><th>"+esc(u.cPast)+"</th><th>"+esc(u.cPerf)+"</th></tr>";
 const pad=rows.concat(Array(Math.max(0,12-rows.length)).fill(null));
 const blank=pad.map(r=>"<tr><td>"+(r?"<b>"+esc(r.w)+"</b> — "+esc(r.tr):"")+"</td><td></td><td></td><td></td></tr>").join("");
 const key=rows.map(r=>"<tr><td><b>"+esc(r.w)+"</b> — "+esc(r.tr)+"</td><td>"+esc(r.ik)+"</td><td>"+esc(r.past)+"</td><td>"+esc(r.perf)+"</td></tr>").join("");
 const html=`<!doctype html><html lang="${uiLang}" dir="${uiLang==="ar"?"rtl":"ltr"}"><head><meta charset="utf-8"><title>${esc(u.pTitle)}</title><style>
@page{size:A4;margin:12mm}body{font:13px/1.35 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:#111;margin:0}
h1{font-size:20px;margin:0 0 4px}p{margin:0 0 10px;color:#444}.f{font-weight:700;color:#B04A00;margin-bottom:8px}
table{width:100%;border-collapse:collapse;table-layout:fixed;direction:ltr}th{font-size:12px;text-align:left;padding:6px;border-bottom:2px solid #111;background:#FFF0DF}
td{height:15mm;padding:4px 6px;border-bottom:1px solid #bbb;vertical-align:middle}th+th,td+td{border-left:2px dashed #EB6A00}
th:first-child,td:first-child{width:31%}.fold{display:flex;justify-content:flex-end;gap:0;font-size:11px;color:#EB6A00;margin:4px 0}
.fold span{width:23%;text-align:left}.key td{height:9mm}.pb{page-break-before:always;break-before:page}
</style></head><body><h1>📄 ${esc(u.pTitle)}</h1><div class="f">${esc(u.formula)}</div><p>${esc(u.pHow)}</p>
<div class="fold"><span>✂ ${esc(u.foldL)}</span><span>✂ ${esc(u.foldL)}</span><span>✂ ${esc(u.foldL)}</span></div>
<table>${head}${blank}</table>
<div class="pb"></div><h1>✅ ${esc(u.pKey)}</h1><table class="key">${head}${key}</table></body></html>`;
 let fr=document.getElementById("ksFrame");if(fr)fr.remove();
 fr=document.createElement("iframe");fr.id="ksFrame";fr.title=u.print;fr.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden";
 document.body.appendChild(fr);const d=fr.contentWindow.document;d.open();d.write(html);d.close();
 setTimeout(()=>{try{fr.contentWindow.focus();fr.contentWindow.print()}catch(e){const w=window.open("","_blank");if(w){w.document.write(html);w.document.close();w.print()}}},250);
 window.__ksLast=html;
}

// --- games home ---
// "Een dag in België" and "Mijn dag" are A1.1 stories; the verb sheet and want/omdat are grammar of both courses.
const A11_ONLY_GAMES=["story","md"];
const A2_ONLY_GAMES=["kamer"];
const A1_ONLY_GAMES=["kamer1"];
const gameForLevel=(id,lv=curLevel)=>A1_ONLY_GAMES.includes(id)?lv!=="a21":A2_ONLY_GAMES.includes(id)?lv==="a21":(lv==="a11"||!A11_ONLY_GAMES.includes(id));
// Spell-the-word words of the selected course: nouns with a verified picture ([word, article, plural, uk, en, fr, ar, picture]).
// TEST-052: in «Spell the word» the picture is the only clue, so only a verified, exact picture (LerenPictureCheck «ok»).
function wbCourseWords(lv=curLevel){
 if(lv==="a11")return null;const seen=new Set();
 return levelItems(lv).flatMap(x=>{const m=/^(de|het) ([a-zë]{3,11})$/.exec(String(x.nl||""));const pic=String(x.icon||""),verified=(pic.startsWith('<img class="card-3d"')||!!(window.LerenCard3D&&LerenCard3D[pic]))&&(!window.LerenPictureCheck||x.picture==="ok");if(!m||seen.has(m[2])||!verified)return [];seen.add(m[2]);return [[m[2],m[1],"",x.uk,x.en,x.fr,x.ar,x.icon]]});
}
const gameStart=id=>({story:storyMap,ai:aiStart,ask:askStart,dlg:dlgPick,rp:rpPick,sp:spStart,bl:blStart,mm:mmStart,dc:dcStart,md:mdStart,om:omStart,ks:ksStart,wb:wbStart,kamer:kamerStart,kamer1:kamer1Start,afval:afvalStart})[id];
const gameArt=id=>id==="wb"?"./img/games/wb-v114.webp":id==="kamer"?"./img/games/kamer-v186.webp":id==="kamer1"?"./img/games/kamer1-v196.jpg":id==="afval"?"./img/games/afval-v295.webp":"./img/games/"+id+"-v111.webp";
// Games of the current level that open right now (not the AI chat: the home page has its own «Meet Lexi» block).
function gameCards(){const g=gU();return GAMES.filter(([id,,nl])=>id!=="ai"&&gameForLevel(id)&&!(nl&&targetLang!=="nl")&&!(id==="ask"&&!AI_ENDPOINT)).map(([id])=>({id,title:g[id],text:g[id+"S"]||"",art:gameArt(id)}))}
function renderGamesHome(){
 // Release 283: the two games with their own stylesheet get it now, so they open without waiting.
 if(window.LerenLazy){LerenLazy.style("kamer");LerenLazy.style("word-builder")}
 if(gState&&gState.chat)aiRemember(gState); // leaving the AI chat: save what was learned about the learner
 gStop();gState=null;cardOwner="games";document.querySelector("main").dataset.ghome="1";delete document.querySelector("main").dataset.gplay;const g=gU(),rec=gRecords(),w=weekState();
 $("prog").textContent=g.title;$("rnd").textContent="";gBar(Math.min(1,w.played.length/5));
 const card=$("card");card.replaceChildren();
 const head=el("div","g-home-head");head.append(el("h2","",g.title),el("p","",g.sub));card.appendChild(head);
 const wk=el("div","g-week"+(w.done?" done":""));
 const dots=el("div","g-dots");for(let i=0;i<5;i++)dots.appendChild(el("i",i<w.played.length?"on":""));
 wk.append(el("strong","",(w.done?"✅ ":"🏆 ")+g.week),el("span","",g.weekT),dots);card.appendChild(wk);
 const grid=el("div","g-grid");
 GAMES.filter(([id])=>gameForLevel(id)).forEach(([id,icon,nl])=>{
  const b=el("button","g-card g-art-card");b.type="button";b.dataset.game=id;
  const best={bl:rec.bl!=null?g.best+": "+rec.bl:"",mm:rec.mm!=null?g.best+": "+rec.mm+" "+g.moves.toLowerCase():""}[id]||"";
  const art=el("img","g-art");art.src=gameArt(id);art.alt=altU().game(id==="ai"?aiTitle():g[id]);art.width=600;art.height=400;art.decoding="async";art.loading=["story","ai","ask"].includes(id)?"eager":"lazy";
  b.append(art,el("strong","",id==="ai"?aiTitle():g[id]),el("span","g-s",g[id+"S"]));b.setAttribute("aria-label",(id==="ai"?aiTitle():g[id])+". "+(g[id+"S"]||""));
  if(best)b.appendChild(el("span","g-best",best));
  if(w.played.includes(id))b.classList.add("played");
  if(nl&&targetLang!=="nl")b.classList.add("off");
  if((id==="ai"||id==="ask")&&!AI_ENDPOINT)return;
  if(id==="story")b.classList.add("wide");
  b.onclick=()=>{if(nl&&targetLang!=="nl"){toast(g.nlOnly);return}gameStart(id)()};
  grid.appendChild(b);
 });
 card.appendChild(grid);
}

// --- 12. omdat catapult: after omdat the verb flies to the end; want keeps the normal order ---
// Rows: [main clause, second clause in normal order with the conjugated verb marked *, uk, en, fr, ar]
const OM_ONE=[
 ["Ik kan niet komen","ik *ben ziek","Я не можу прийти, бо я хворий.","I can't come because I'm ill.","Je ne peux pas venir parce que je suis malade.","لا أستطيع المجيء لأنني مريض."],
 ["Ik bel de school","mijn zoon *is ziek","Я телефоную до школи, бо мій син хворий.","I'm calling the school because my son is ill.","J'appelle l'école parce que mon fils est malade.","أتصل بالمدرسة لأن ابني مريض."],
 ["Ik kom te laat","de tram *rijdt niet","Я запізнюся, бо трамвай не їде.","I'm late because the tram isn't running.","Je suis en retard parce que le tram ne roule pas.","سأتأخر لأن الترام لا يعمل."],
 ["Ik leer Nederlands","ik *woon in België","Я вчу нідерландську, бо живу в Бельгії.","I'm learning Dutch because I live in Belgium.","J'apprends le néerlandais parce que j'habite en Belgique.","أتعلم الهولندية لأنني أعيش في بلجيكا."],
 ["Ik neem een paraplu","het *regent vandaag","Я беру парасольку, бо сьогодні дощ.","I'm taking an umbrella because it's raining today.","Je prends un parapluie parce qu'il pleut aujourd'hui.","آخذ مظلة لأنها تمطر اليوم."],
 ["Ik ga naar de dokter","ik *heb koorts","Я йду до лікаря, бо в мене температура.","I'm going to the doctor because I have a fever.","Je vais chez le médecin parce que j'ai de la fièvre.","أذهب إلى الطبيب لأن عندي حمى."],
 ["Ik blijf vandaag thuis","het *is erg koud","Я сьогодні лишаюся вдома, бо дуже холодно.","I'm staying home today because it's very cold.","Je reste à la maison aujourd'hui parce qu'il fait très froid.","أبقى في البيت اليوم لأن الجو بارد جدًا."],
 ["Ik koop geen brood","we *hebben nog brood","Я не купую хліба, бо в нас ще є хліб.","I'm not buying bread because we still have bread.","Je n'achète pas de pain parce qu'on a encore du pain.","لا أشتري خبزًا لأن لدينا خبزًا بعد."],
 ["Ik ben moe","ik *werk elke dag","Я втомлений, бо працюю щодня.","I'm tired because I work every day.","Je suis fatigué parce que je travaille tous les jours.","أنا متعب لأنني أعمل كل يوم."],
 ["Ik ben blij","mijn familie *komt morgen","Я радий, бо завтра приїжджає моя родина.","I'm happy because my family is coming tomorrow.","Je suis content parce que ma famille vient demain.","أنا سعيد لأن عائلتي ستأتي غدًا."],
 ["Ik ga naar de gemeente","ik *heb een afspraak","Я йду до комуни, бо маю запис на прийом.","I'm going to the municipality because I have an appointment.","Je vais à la commune parce que j'ai un rendez-vous.","أذهب إلى البلدية لأن لدي موعدًا."],
 ["Ik eet geen vlees","ik *ben vegetariër","Я не їм м’яса, бо я вегетаріанець.","I don't eat meat because I'm a vegetarian.","Je ne mange pas de viande parce que je suis végétarien.","لا آكل اللحم لأنني نباتي."],
 ["Ik fiets naar het werk","het *is dichtbij","Я їжджу на роботу велосипедом, бо це близько.","I cycle to work because it's close.","Je vais au travail à vélo parce que c'est tout près.","أذهب إلى العمل بالدراجة لأنه قريب."],
 ["Ik zoek een appartement","ons huis *is te klein","Я шукаю квартиру, бо наш будинок замалий.","I'm looking for a flat because our house is too small.","Je cherche un appartement parce que notre maison est trop petite.","أبحث عن شقة لأن بيتنا صغير جدًا."],
 ["Ik drink koffie","ik *ben moe","Я п’ю каву, бо втомився.","I'm drinking coffee because I'm tired.","Je bois du café parce que je suis fatigué.","أشرب القهوة لأنني متعب."],
 ["Ik bel de huisbaas","de verwarming *werkt niet","Я телефоную орендодавцю, бо не працює опалення.","I'm calling the landlord because the heating isn't working.","J'appelle le propriétaire parce que le chauffage ne marche pas.","أتصل بالمالك لأن التدفئة لا تعمل."],
 ["Ik neem de bus","mijn auto *is kapot","Я їду автобусом, бо моя машина зламалася.","I'm taking the bus because my car is broken.","Je prends le bus parce que ma voiture est en panne.","أركب الحافلة لأن سيارتي معطلة."],
 ["Ik ga vroeg slapen","ik *begin morgen om zeven uur","Я рано лягаю спати, бо завтра починаю о сьомій.","I'm going to bed early because I start at seven tomorrow.","Je me couche tôt parce que je commence à sept heures demain.","أنام مبكرًا لأنني أبدأ غدًا في الساعة السابعة."],
 ["Ik spreek een beetje Nederlands","ik *volg een cursus","Я трохи розмовляю нідерландською, бо ходжу на курс.","I speak a little Dutch because I'm taking a course.","Je parle un peu néerlandais parce que je suis un cours.","أتكلم القليل من الهولندية لأنني أتابع دورة."],
 ["Mijn zoon is blij","hij *heeft vandaag geen school","Мій син радий, бо сьогодні в нього немає школи.","My son is happy because he has no school today.","Mon fils est content parce qu'il n'a pas école aujourd'hui.","ابني سعيد لأنه ليس لديه مدرسة اليوم."]
];
// Two verbs: the conjugated verb (moet, wil, kan, ga…) flies to the end, in front of the infinitive
const OM_TWO=[
 ["Ik kan niet komen","ik *moet morgen werken","Я не можу прийти, бо завтра мушу працювати.","I can't come because I have to work tomorrow.","Je ne peux pas venir parce que je dois travailler demain.","لا أستطيع المجيء لأنني يجب أن أعمل غدًا."],
 ["Ik leer Nederlands","ik *wil hier werken","Я вчу нідерландську, бо хочу тут працювати.","I'm learning Dutch because I want to work here.","J'apprends le néerlandais parce que je veux travailler ici.","أتعلم الهولندية لأنني أريد أن أعمل هنا."],
 ["Ik bel de dokter","mijn dochter *moet een vaccin krijgen","Я телефоную лікареві, бо моїй доньці треба зробити щеплення.","I'm calling the doctor because my daughter needs a vaccination.","J'appelle le médecin parce que ma fille doit être vaccinée.","أتصل بالطبيب لأن ابنتي يجب أن تأخذ لقاحًا."],
 ["Ik ga naar de winkel","ik *wil vanavond koken","Я йду в магазин, бо хочу ввечері готувати.","I'm going to the shop because I want to cook tonight.","Je vais au magasin parce que je veux cuisiner ce soir.","أذهب إلى المتجر لأنني أريد أن أطبخ هذا المساء."],
 ["Ik sta vroeg op","ik *moet de kinderen naar school brengen","Я встаю рано, бо мушу відвести дітей до школи.","I get up early because I have to take the children to school.","Je me lève tôt parce que je dois emmener les enfants à l'école.","أستيقظ مبكرًا لأنني يجب أن أوصل الأطفال إلى المدرسة."],
 ["Ik ben blij","ik *kan al een beetje Nederlands spreken","Я радий, бо вже трохи вмію говорити нідерландською.","I'm happy because I can already speak a little Dutch.","Je suis content parce que je sais déjà parler un peu néerlandais.","أنا سعيد لأنني أستطيع أن أتكلم القليل من الهولندية."],
 ["Ik neem de trein","ik *ga morgen mijn zus bezoeken","Я їду потягом, бо завтра поїду в гості до сестри.","I'm taking the train because I'm going to visit my sister tomorrow.","Je prends le train parce que je vais rendre visite à ma sœur demain.","أركب القطار لأنني سأزور أختي غدًا."],
 ["Ik blijf thuis","ik *moet voor mijn moeder zorgen","Я лишаюся вдома, бо мушу доглядати маму.","I'm staying home because I have to look after my mother.","Je reste à la maison parce que je dois m'occuper de ma mère.","أبقى في البيت لأنني يجب أن أعتني بأمي."],
 ["Ik spaar geld","we *willen een auto kopen","Я відкладаю гроші, бо ми хочемо купити машину.","I'm saving money because we want to buy a car.","J'économise de l'argent parce que nous voulons acheter une voiture.","أدّخر المال لأننا نريد أن نشتري سيارة."],
 ["Ik ga naar de gemeente","ik *moet een formulier invullen","Я йду до комуни, бо мушу заповнити формуляр.","I'm going to the municipality because I have to fill in a form.","Je vais à la commune parce que je dois remplir un formulaire.","أذهب إلى البلدية لأنني يجب أن أملأ استمارة."],
 ["Ik ben nerveus","ik *ga morgen een toets doen","Я хвилююся, бо завтра писатиму тест.","I'm nervous because I'm going to take a test tomorrow.","Je suis nerveux parce que je vais passer un test demain.","أنا متوتر لأنني سأقدم اختبارًا غدًا."],
 ["Ik koop een fiets","ik *wil naar het werk fietsen","Я купую велосипед, бо хочу їздити на роботу велосипедом.","I'm buying a bike because I want to cycle to work.","J'achète un vélo parce que je veux aller au travail à vélo.","أشتري دراجة لأنني أريد أن أذهب إلى العمل بالدراجة."],
 ["Mijn zoon is boos","hij *mag niet buiten spelen","Мій син сердиться, бо йому не можна гратися надворі.","My son is angry because he isn't allowed to play outside.","Mon fils est fâché parce qu'il n'a pas le droit de jouer dehors.","ابني غاضب لأنه لا يُسمح له باللعب في الخارج."],
 ["Ik zet een wekker","ik *moet om zes uur opstaan","Я ставлю будильник, бо мушу встати о шостій.","I'm setting an alarm because I have to get up at six.","Je mets un réveil parce que je dois me lever à six heures.","أضبط المنبه لأنني يجب أن أستيقظ في الساعة السادسة."]
];
const omItem=(r,two)=>{const w=r[1].split(" "),vi=w.findIndex(x=>x[0]==="*");w[vi]=w[vi].slice(1);return {main:r[0],w,vi,two,uk:r[2],en:r[3],fr:r[4],ar:r[5]}};
const OM_ALL=[...OM_ONE.map(r=>omItem(r,false)),...OM_TWO.map(r=>omItem(r,true))];
// word indexes in order: normal (want), omdat, and for two verbs also the Flemish "…werken moet" order
const omIdx=it=>it.w.map((_,k)=>k);
function omOrder(it,alt){const o=omIdx(it).filter(k=>k!==it.vi);if(it.two&&!alt)o.splice(o.length-1,0,it.vi);else o.push(it.vi);return o}
const omText=(it,conj,order)=>it.main+", "+conj+" "+(order||(conj==="omdat"?omOrder(it):omIdx(it))).map(k=>it.w[k]).join(" ")+".";
const OM_UI={
 uk:{menu:"Обери вправу",rule:"omdat = «бо, тому що». Після omdat дієслово летить у кінець: …omdat ik ziek ben. Після want порядок звичайний: …want ik ben ziek.",
  one:"Катапульта",oneS:"omdat закидає дієслово в кінець",wo:"want чи omdat?",woS:"Подивись, де дієслово, і обери сполучник",two:"Два дієслова",twoS:"…omdat ik morgen moet werken",
  tapVerb:"Натисни дієслово в другій частині речення",tapVerb2:"Натисни дієслово, яке змінюється за особою (moet, wil, kan, ga…)",notVerb:"Це не воно. Шукай дієслово, що змінюється за особою: ben, heeft, moet…",
  tapGap:"Куди omdat закине дієслово? Натисни ▾",sameGap:"Так було б із want. Після omdat дієслово летить далі — у кінець.",wrongGap:"Не туди: дієслово летить у самий кінець.",wrongGap2:"Майже! Дієслово стає в кінець — перед інфінітивом.",
  alt:"Так теж кажуть у Бельгії. У школі частіше вчать: ",pickConj:"Який сполучник підходить?",ruleWant:"want → дієслово на 2-му місці, як у звичайному реченні",ruleOmdat:"omdat → дієслово в кінці",
  ok:"Правильно!",no:"Не зовсім.",listen:"🔊 Послухати",score:"з першої спроби",again:"Ще раз",other:"Інші вправи"},
 en:{menu:"Choose an exercise",rule:"omdat = \"because\". After omdat the verb flies to the end: …omdat ik ziek ben. After want the order stays normal: …want ik ben ziek.",
  one:"Catapult",oneS:"omdat throws the verb to the end",wo:"want or omdat?",woS:"Look where the verb is and pick the conjunction",two:"Two verbs",twoS:"…omdat ik morgen moet werken",
  tapVerb:"Tap the verb in the second part",tapVerb2:"Tap the verb that changes with the person (moet, wil, kan, ga…)",notVerb:"Not that one. Find the verb that changes with the person: ben, heeft, moet…",
  tapGap:"Where does omdat throw the verb? Tap ▾",sameGap:"That would be with want. After omdat the verb flies further — to the end.",wrongGap:"Not there: the verb flies to the very end.",wrongGap2:"Almost! The verb goes to the end — in front of the infinitive.",
  alt:"People say this in Belgium too. In class you'll usually learn: ",pickConj:"Which conjunction fits?",ruleWant:"want → verb in 2nd place, like a normal sentence",ruleOmdat:"omdat → verb at the end",
  ok:"Correct!",no:"Not quite.",listen:"🔊 Listen",score:"right first time",again:"Again",other:"Other exercises"},
 fr:{menu:"Choisis un exercice",rule:"omdat = « parce que ». Après omdat, le verbe s’envole à la fin : …omdat ik ziek ben. Après want, l’ordre reste normal : …want ik ben ziek.",
  one:"Catapulte",oneS:"omdat lance le verbe à la fin",wo:"want ou omdat ?",woS:"Regarde où est le verbe et choisis la conjonction",two:"Deux verbes",twoS:"…omdat ik morgen moet werken",
  tapVerb:"Touche le verbe dans la deuxième partie",tapVerb2:"Touche le verbe conjugué (moet, wil, kan, ga…)",notVerb:"Pas celui-là. Cherche le verbe conjugué : ben, heeft, moet…",
  tapGap:"Où omdat lance-t-il le verbe ? Touche ▾",sameGap:"Ce serait avec want. Après omdat, le verbe va plus loin — à la fin.",wrongGap:"Pas là : le verbe va tout à la fin.",wrongGap2:"Presque ! Le verbe va à la fin — devant l’infinitif.",
  alt:"On le dit aussi en Belgique. En cours, on apprend plutôt : ",pickConj:"Quelle conjonction convient ?",ruleWant:"want → verbe en 2e position, comme d’habitude",ruleOmdat:"omdat → verbe à la fin",
  ok:"Correct !",no:"Pas tout à fait.",listen:"🔊 Écouter",score:"du premier coup",again:"Encore",other:"Autres exercices"},
 ar:{menu:"اختر تمرينًا",rule:"omdat = «لأن». بعد omdat يطير الفعل إلى آخر الجملة: …omdat ik ziek ben. بعد want يبقى الترتيب عاديًا: …want ik ben ziek.",
  one:"المنجنيق",oneS:"omdat يرمي الفعل إلى النهاية",wo:"want أم omdat؟",woS:"انظر أين الفعل واختر أداة الربط",two:"فعلان",twoS:"…omdat ik morgen moet werken",
  tapVerb:"اضغط على الفعل في الجزء الثاني",tapVerb2:"اضغط على الفعل المصرَّف (moet, wil, kan, ga…)",notVerb:"ليس هذا. ابحث عن الفعل المصرَّف: ben, heeft, moet…",
  tapGap:"أين يرمي omdat الفعل؟ اضغط ▾",sameGap:"هكذا يكون مع want. بعد omdat يذهب الفعل أبعد — إلى النهاية.",wrongGap:"ليس هنا: الفعل يذهب إلى آخر الجملة.",wrongGap2:"تقريبًا! الفعل يذهب إلى النهاية — قبل المصدر.",
  alt:"يقال هذا أيضًا في بلجيكا. في الدرس يُعلَّم عادةً: ",pickConj:"أي أداة ربط تناسب؟",ruleWant:"want → الفعل في المكان الثاني كالمعتاد",ruleOmdat:"omdat → الفعل في النهاية",
  ok:"صحيح!",no:"ليس تمامًا.",listen:"🔊 استمع",score:"من المحاولة الأولى",again:"مرة أخرى",other:"تمارين أخرى"}};
const omU=()=>OM_UI[uiLang]||OM_UI.uk;
const omTr=it=>it[uiLang]||it.en;
const omCount=8;
function omStart(){
 const g=gU(),o=omU(),card=gHead(g.om,o.menu);
 card.appendChild(el("p","om-rule",o.rule));
 const list=el("div","g-list");
 [["one","🎯"],["wo","⇄"],["two","🎯🎯"]].forEach(([m,ic])=>{const b=el("button","opt g-pick");b.type="button";
  const t=el("span","om-pick");t.append(el("strong","",o[m]),el("small","",o[m+"S"]));b.append(el("span","g-ic",ic),t);b.onclick=()=>omPlay(m);list.appendChild(b)});
 card.appendChild(list);
}
function omPlay(m){
 const pool=m==="one"?OM_ALL.filter(x=>!x.two):m==="two"?OM_ALL.filter(x=>x.two):OM_ALL;
 gState={om:m,deck:shuffle(pool).slice(0,omCount).map(it=>({it,conj:Math.random()<.5?"want":"omdat"})),i:0,score:0,xp:0};omNext();
}
function omNext(){
 const s=gState;if(s.i>=s.deck.length){omEnd();return}
 const d=s.deck[s.i];s.cur=d.it;s.conj=d.conj;s.step=s.om==="wo"?"pick":"verb";s.tries=0;s.order=null;s.alt=false;s.ans=null;
 omRender();
}
const omReduce=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}};
function omRects(){const r={},l=document.querySelector(".om-line");if(!l)return r;const o=l.getBoundingClientRect();
 l.querySelectorAll("[data-k]").forEach(c=>{const b=c.getBoundingClientRect();r[c.dataset.k]={left:b.left-o.left,top:b.top-o.top}});return r}
function omFlip(before,mover){ // FLIP: every word glides to its new place, the verb flies in an arc
 if(omReduce())return;
 const l=document.querySelector(".om-line");if(!l)return;const o=l.getBoundingClientRect(); // positions relative to the line, so a layout shift above it doesn't count
 l.querySelectorAll("[data-k]").forEach(c=>{const b=before[c.dataset.k];if(!b)return;
  const a=c.getBoundingClientRect(),dx=b.left-(a.left-o.left),dy=b.top-(a.top-o.top);if(!dx&&!dy)return;const fly=c.dataset.k===mover;
  const kf=fly?[{transform:`translate(${dx}px,${dy}px)`},{transform:`translate(${dx*.55}px,${Math.min(dy,0)*.5-90}px) rotate(-18deg) scale(1.18)`,offset:.45},{transform:"translate(0,0)"}]
   :[{transform:`translate(${dx}px,${dy}px)`},{transform:"translate(0,0)"}];
  try{c.animate(kf,{duration:fly?800:450,easing:"cubic-bezier(.3,.7,.3,1)"})}catch(e){}});
 const cj=document.querySelector(".om-line .conj");if(cj)try{cj.animate([{transform:"scale(1)"},{transform:"scale(1.25) rotate(-6deg)"},{transform:"scale(1)"}],{duration:380})}catch(e){}
}
function omChip(it,k,cls){const c=el("span","om-chip"+(cls?" "+cls:""),it.w[k]);c.dataset.k=k;return tgt(c)}
function omRender(){
 const s=gState,g=gU(),o=omU(),it=s.cur,card=gHead(g.om,(s.i+1)+" / "+s.deck.length,true);gBar(s.i/s.deck.length);
 const hint=el("p","om-hint"+(s.msg?" bad":""),s.msg||(s.step==="verb"?(it.two?o.tapVerb2:o.tapVerb):s.step==="gap"?o.tapGap:s.step==="pick"?o.pickConj:""));hint.id="omHint";s.msg="";
 if(s.step==="done"&&s.om!=="wo"){hint.textContent="✓ "+o.ruleOmdat;hint.classList.add("good")}
 if(s.step!=="done"||s.om!=="wo")card.appendChild(hint);
 const box=el("div","om-box"),main=tgt(el("p","om-main",it.main+","));box.appendChild(main);
 const line=el("div","om-line");line.dir="ltr";
 const conj=s.step==="pick"?"…":s.om==="wo"?s.conj:"omdat";
 const cj=tgt(el("span","om-chip conj"+(s.step==="pick"?" blank":""),conj));cj.dataset.k="c";line.appendChild(cj);
 if(s.step==="verb"){
  it.w.forEach((w,k)=>{const b=tgt(el("button","om-chip tap",w));b.type="button";b.dataset.k=k;b.onclick=()=>omPickVerb(k,b);line.appendChild(b)});
 }else if(s.step==="gap"){
  let p=0;const gap=n=>{const b=el("button","om-gap","▾");b.type="button";b.setAttribute("aria-label","▾ "+(n+1));b.onclick=()=>omGap(n,b);return b};
  it.w.forEach((w,k)=>{if(k===it.vi){line.appendChild(omChip(it,k,"verb lift"));return}line.append(gap(p++),omChip(it,k))});
  line.appendChild(gap(p));
 }else{
  const order=s.step==="pick"||s.om==="wo"?(s.conj==="omdat"?omOrder(it):omIdx(it)):s.order;
  order.forEach(k=>line.appendChild(omChip(it,k,k===it.vi&&s.step==="done"?"verb":"")));
 }
 line.appendChild(el("span","om-dot","."));
 box.appendChild(line);card.appendChild(box);
 if(s.step==="pick"){
  const opts=el("div","opts om-opts");["want","omdat"].forEach(c=>{const b=tgt(el("button","opt",c));b.type="button";b.onclick=()=>omAnswer(c);opts.appendChild(b)});card.appendChild(opts);
 }
 if(s.step==="done"){
  const fb=el("div","feedback om-fb"),good=s.om==="wo"?s.ans===s.conj:true;
  fb.appendChild(el("strong","",good?(s.om==="wo"||!s.tries?"⭐ ":"")+o.ok:o.no));
  if(s.om==="wo"){
   const both=el("div","om-both");
   [["want",omIdx(it),o.ruleWant],["omdat",omOrder(it),o.ruleOmdat]].forEach(([c,ord,r])=>{
    const row=el("div","om-row"+(c===s.conj?" on":""));const p=tgt(el("p","example",""));
    p.append(it.main+", "+c+" ");ord.forEach((k,i)=>{const sp=el("span",k===it.vi?"om-v":"",it.w[k]);p.append(sp);if(i<ord.length-1)p.append(" ")});p.append(".");
    row.append(p,el("small","",r));both.appendChild(row)});
   fb.appendChild(both);
  }
  fb.appendChild(el("p","",omTr(it)));
  if(s.alt)fb.appendChild(el("p","om-note",o.alt+"«…"+omOrder(it).slice(-2).map(k=>it.w[k]).join(" ")+"»"));
  card.appendChild(fb);
  const row=el("div","row");const hear=el("button","btn",o.listen);hear.type="button";hear.onclick=()=>say(omSay());
  const nx=el("button","btn primary",g.next);nx.type="button";nx.id="nx";nx.onclick=()=>{s.i++;omNext()};row.append(hear,nx);card.appendChild(row);
  revealNext();
 }
}
function omSay(){const s=gState,it=s.cur;return s.om==="wo"?omText(it,s.conj):omText(it,"omdat",s.order)}
function omPickVerb(k,b){
 const s=gState,it=s.cur;
 if(k===it.vi){s.step="gap";omRender();return}
 s.tries++;b.classList.remove("bad");void b.offsetWidth;b.classList.add("bad");
 const h=$("omHint");if(h){h.textContent=omU().notVerb;h.classList.add("bad")}
}
function omGap(p,b){
 const s=gState,o=omU(),it=s.cur,L=it.w.length-1;
 const ok=it.two?(p===L-1||p===L):p===L;
 if(!ok){s.tries++;b.classList.remove("bad");void b.offsetWidth;b.classList.add("bad");
  const h=$("omHint");if(h){h.textContent=p===it.vi?o.sameGap:it.two?o.wrongGap2:o.wrongGap;h.classList.add("bad")}return}
 const before=omRects();s.alt=it.two&&p===L;s.order=omOrder(it,s.alt);s.step="done";
 const pts=s.tries?1:3;if(!s.tries)s.score++;s.xp+=pts;slipLog("omdat",!s.tries);
 omRender();omFlip(before,String(it.vi));setTimeout(()=>say(omSay()),omReduce()?0:650);
}
function omAnswer(c){
 const s=gState;if(s.step!=="pick")return;s.ans=c;
 if(c===s.conj){s.score++;s.xp+=2}slipLog("omdat",c===s.conj);
 s.step="done";omRender();say(omSay());
}
function omEnd(){
 const s=gState,g=gU(),o=omU(),card=gHead(g.om,o[s.om]);gBar(1);
 card.append(el("p","g-big","⭐ "+s.score+" / "+s.deck.length),el("p","g-done",o.score+" · "+g.pts(s.xp)));
 const row=el("div","row");const again=el("button","btn primary",o.again);again.type="button";again.id="nx";again.onclick=()=>omPlay(s.om);
 const other=el("button","btn",o.other);other.type="button";other.onclick=omStart;row.append(again,other);card.appendChild(row);
 gameDone("om",s.xp);
}

// --- 1. dialogue puzzle ---
function dlgPick(){
 const g=gU(),card=gHead(g.dlg,g.pick);
 const list=el("div","g-list");
 DIALOGUES.filter(d=>(d.lvl||"a11")===curLevel).forEach(d=>{const b=el("button","opt g-pick");b.type="button";b.append(el("span","g-ic",d.icon),el("span","",gTr(d.title)));b.onclick=()=>dlgStart(d);list.appendChild(b)});
 card.appendChild(list);
}
function dlgStart(d){gState={d,order:shuffle(d.lines.map((_,i)=>i)),placed:[],locked:[],tries:0,done:false};while(gState.order.every((v,i)=>v===i))gState.order=shuffle(gState.order);dlgRender()}
function dlgRender(){
 const g=gU(),s=gState,d=s.d,card=gHead(g.dlg,gTr(d.title));
 card.appendChild(el("p","g-hint",s.done?g.solved:g.order));
 const seq=el("div","g-seq");
 s.placed.forEach((li,pos)=>{const l=d.lines[li];const b=el("button","g-line "+(l[0]==="A"?"a":"b")+(s.locked.includes(pos)||s.done?" ok":""));b.type="button";
  b.append(el("small","",(l[0]==="A"?d.a:d.b)),tgt(el("span","",l[1])));
  if(s.done)b.appendChild(el("em","",dlgLineTr(l)));
  b.onclick=()=>{if(s.done){say(l[1],b);return}if(s.locked.includes(pos))return;s.placed.splice(pos);s.locked=s.locked.filter(x=>x<pos);dlgRender()};
  seq.appendChild(b)});
 card.appendChild(seq);
 if(!s.done){
  const pool=el("div","g-pool");
  s.order.filter(i=>!s.placed.includes(i)).forEach(i=>{const l=d.lines[i];const b=el("button","opt g-chip");b.type="button";b.appendChild(tgt(el("span","",l[1])));b.onclick=()=>{s.placed.push(i);if(s.placed.length===d.lines.length)dlgCheck();else dlgRender()};pool.appendChild(b)});
  card.appendChild(pool);
  const row=el("div","row");const c=el("button","btn",g.clear);c.type="button";c.disabled=!s.placed.length;c.onclick=()=>{s.placed=s.placed.filter((_,p)=>s.locked.includes(p));dlgRender()};row.appendChild(c);card.appendChild(row);
 }else{
  const row=el("div","row");const pl=el("button","btn",g.play);pl.type="button";pl.onclick=()=>speakSeq(d.lines);
  const nx=el("button","btn primary",g.again);nx.type="button";nx.id="nx";nx.onclick=dlgPick;row.append(pl,nx);card.appendChild(row);
 }
 gBar(s.placed.length/d.lines.length);
}
function dlgCheck(){
 const s=gState,good=s.placed.map((li,p)=>li===p);
 if(good.every(Boolean)){s.done=true;const xp=Math.max(10,30-s.tries*10);dlgRender();toast(gU().pts(xp));gameDone("dlg",xp);speakSeq(s.d.lines);revealNext();return}
 s.tries++;let k=0;while(k<good.length&&good[k])k++;s.locked=[...Array(k).keys()];s.placed=s.placed.slice(0,k);dlgRender();toast(gU().wrongOrder);
}

// --- 2. role-play ---
const RP_ROLES={Apotheker:{uk:"фармацевт",en:"pharmacist",fr:"pharmacien",ar:"صيدلي"},Assistente:{uk:"асистентка",en:"assistant",fr:"assistante",ar:"مساعدة"},
 Bakker:{uk:"пекар",en:"baker",fr:"boulanger",ar:"خبّاز"},Klant:{uk:"клієнт",en:"customer",fr:"client",ar:"زبون"},Cursist:{uk:"слухач курсу",en:"student",fr:"élève",ar:"متعلّم"},
 Juf:{uk:"вчителька",en:"teacher",fr:"institutrice",ar:"معلّمة"},Mama:{uk:"мама",en:"mum",fr:"maman",ar:"الأم"},Praktijk:{uk:"кабінет лікаря",en:"GP practice",fr:"cabinet médical",ar:"عيادة الطبيب"},
 "Patiënt":{uk:"пацієнт",en:"patient",fr:"patient",ar:"مريض"},Reiziger:{uk:"пасажир",en:"passenger",fr:"voyageur",ar:"مسافر"},Chauffeur:{uk:"водій",en:"driver",fr:"chauffeur",ar:"سائق"}};
const rpRoleName=n=>(RP_ROLES[n]&&(RP_ROLES[n][uiLang]||RP_ROLES[n].en))||n; // people's names stay as they are
function rpPick(){
 const g=gU(),card=gHead(g.rp,g.pick);
 const opts=el("div","g-opts-row");
 const lvl=lsGet("leren_rp_level",1),role=lsGet("leren_rp_role","B");
 const mk=(label,vals,cur,key)=>{const w=el("div","g-seg");w.appendChild(el("small","",label));vals.forEach(([v,t])=>{const b=el("button","seg-btn");b.type="button";b.setAttribute("aria-pressed",String(v===cur));b.textContent=t;b.onclick=()=>{lsSet(key,v);rpPick()};w.appendChild(b)});return w};
 opts.append(mk(g.level,[[1,"1 · "+g.l1],[2,"2 · "+g.l2],[3,"3 · "+g.l3]],lvl,"leren_rp_level"),mk(g.role,[["A","A"],["B","B"]],role,"leren_rp_role"));
 card.appendChild(opts);
 const list=el("div","g-list");
 DIALOGUES.filter(d=>(d.lvl||"a11")===curLevel).forEach(d=>{const b=el("button","opt g-pick");b.type="button";b.append(el("span","g-ic",d.icon),el("span","",gTr(d.title)+" · "+rpRoleName(role==="A"?d.a:d.b)));b.onclick=()=>rpStart(d,role,lvl);list.appendChild(b)});
 card.appendChild(list);
}
function rpStart(d,role,lvl){gState={d,role,lvl,i:0,log:[],ok:0,tiles:null,placed:[]};rpStep()}
function rpStep(){
 const s=gState,d=s.d;
 while(s.i<d.lines.length&&d.lines[s.i][0]!==s.role){s.log.push(s.i);s.i++}
 rpRender();
 const last=s.log[s.log.length-1];if(last!=null&&d.lines[last][0]!==s.role)say(d.lines[last][1]);
}
function rpRender(){
 const g=gU(),s=gState,d=s.d,card=gHead(g.rp,gTr(d.title));
 card.appendChild(el("p","g-hint",d.hint));
 const chat=el("div","g-chat");
 s.log.forEach(i=>{const l=d.lines[i],mine=l[0]===s.role;const b=el("div","g-bub "+(mine?"me":"them"));b.append(el("small","",mine?(l[0]==="A"?d.a:d.b)+" (jij)":(l[0]==="A"?d.a:d.b)),tgt(el("span","",l[1])),el("em","",dlgLineTr(l)));b.onclick=()=>say(l[1]);chat.appendChild(b)});
 card.appendChild(chat);gBar(s.log.length/d.lines.length);
 if(s.i>=d.lines.length){
  const xp=s.ok*5+10;card.appendChild(el("p","g-done",g.wellDone+" "+g.pts(xp)));
  const row=el("div","row");const pl=el("button","btn",g.play);pl.type="button";pl.onclick=()=>speakSeq(d.lines);const nx=el("button","btn primary",g.again);nx.type="button";nx.id="nx";nx.onclick=rpPick;row.append(pl,nx);card.appendChild(row);
  if(!s.awarded){s.awarded=true;gameDone("rp",xp)}revealNext();return;
 }
 const line=d.lines[s.i],target=line[1];
 const turn=el("div","g-turn");turn.append(el("strong","",g.yourTurn+" "),el("span","",dlgLineTr(line)));card.appendChild(turn);
 let answered=false;
 const done=()=>{if(answered||gState!==s||view!=="games"||!turn.isConnected)return;answered=true;s.ok++;s.log.push(s.i);s.i++;s.tiles=null;s.placed=[];say(target);setTimeout(()=>{if(gState===s&&view==="games"&&turn.isConnected)rpStep()},Math.min(4200,900+target.length*55))};
 if(s.lvl===1){
  const others=DIALOGUES.flatMap(x=>x.lines.map(l=>l[1])).filter(t=>t!==target);
  const opts=shuffle([target,...shuffle(others).slice(0,2)]);
  const box=el("div","g-list");opts.forEach(t=>{const b=el("button","opt");b.type="button";b.appendChild(tgt(el("span","",t)));b.onclick=()=>{if(t===target){b.classList.add("correct");done()}else{b.classList.add("incorrect");b.disabled=true}};box.appendChild(b)});card.appendChild(box);
 }else if(s.lvl===2){
  // No capital letters or full stop on the tiles: the first and last word must not give the order away.
  const flat=w=>w.replace(/[.,!?]+$/,"").toLowerCase();
  if(!s.tiles)s.tiles=shuffle(target.split(" ").map((w,k)=>({w,k})));
  const slot=el("div","g-built");s.placed.forEach((t,p)=>{const b=el("button","slot filled",flat(t.w));b.type="button";tgt(b);b.onclick=()=>{s.placed.splice(p,1);rpRender()};slot.appendChild(b)});card.appendChild(slot);
  const bank=el("div","bank");s.tiles.filter(t=>!s.placed.includes(t)).forEach(t=>{const b=el("button","opt tile",flat(t.w));b.type="button";tgt(b);b.onclick=()=>{s.placed.push(t);if(s.placed.length===s.tiles.length){if(s.placed.map(x=>flat(x.w)).join(" ")===target.split(" ").map(flat).join(" "))done();else{toast(g.tryAgain);s.placed=[];rpRender()}}else rpRender()};bank.appendChild(b)});card.appendChild(bank);
 }else{
  card.appendChild(micBox(alts=>{const want=gNorm(target).split(" ");let best=0;alts.forEach(a=>{const got=new Set(gNorm(a).split(" "));best=Math.max(best,want.filter(w=>got.has(w)).length/want.length)});
   if(best>=.7)done();else{toast(g.tryAgain);const h=card.querySelector(".g-heard");if(h)h.append(" → ",tgt(el("b","",target)))}}));
 }
}

// --- 3. speaking: answer the question ---
function spCheck(qd,alts){
 const g=gU();let best=null;
 alts.forEach(a=>{const t=gNorm(a).split(" ").filter(Boolean),ch=[];const ik=t.indexOf("ik");
  if(qd.open){ch.push([g.chkIk,ik>=0],[g.chkLen,t.length>=3])}
  else{
   const vi=t.indexOf(qd.v),altOk=qd.alt&&t.includes(qd.alt)&&ik<0;
   if(altOk){ch.push([g.chkVerb(qd.alt),true])}
   else{
    ch.push([g.chkIk,ik>=0]);
    const heF=qd.he||qd.v+"t",wrongT=!qd.v.endsWith("t")&&t.includes(heF),wrongInf=t.includes(qd.inf)&&vi<0;
    if(wrongT)ch.push([g.chkForm(heF,qd.v),false]);else if(wrongInf)ch.push([g.chkInf(qd.inf,qd.v),false]);
    else ch.push([g.chkVerb(qd.v),vi>=0&&ik>=0&&Math.abs(vi-ik)===1]);
    if(qd.p)ch.push([g.chkPart(qd.p),t[t.length-1]===qd.p]);
   }
  }
  const score=ch.filter(c=>c[1]).length/ch.length;if(!best||score>best.score)best={score,ch,text:a}});
 return best;
}
function spStart(){gState={list:shuffle(SPEAK_Q.filter(q=>(q.lvl||"a11")===curLevel)).slice(0,6),i:0,ok:0};spRender()}
function spRender(res){
 const g=gU(),s=gState,card=gHead(g.sp,g.spQ+" "+Math.min(s.i+1,s.list.length)+" / "+s.list.length);gBar(s.i/s.list.length);
 if(s.i>=s.list.length){const xp=s.ok*10+10;card.appendChild(el("p","g-done",s.ok+" / "+s.list.length+" · "+g.pts(xp)));const row=el("div","row");const nx=el("button","btn primary",g.again);nx.type="button";nx.id="nx";nx.onclick=spStart;row.appendChild(nx);card.appendChild(row);if(!s.awarded){s.awarded=true;gameDone("sp",xp)}return}
 const qd=s.list[s.i];
 const top=el("div","q");top.appendChild(el("small","",g.spS));const h=el("h2","g-bubble",qd.q);tgt(h);top.appendChild(h);top.appendChild(el("p","g-tr",qd[uiLang]||qd.en));
 const hear=el("button","listen",getUI().repeat||"🔊");hear.type="button";hear.onclick=()=>say(qd.q,hear);top.appendChild(hear);card.appendChild(top);
 if(!res){card.appendChild(micBox(alts=>{const r=spCheck(qd,alts);if(r.score===1)s.ok++;spRender(r)}));if(!s.spoken){s.spoken=true;autoSay(qd.q)}return}
 const fb=el("div","feedback");fb.id="feedback";
 fb.appendChild(el("strong","",res.score===1?g.ok:g.tryAgain));
 fb.appendChild(el("p","g-heard",g.heard+" «"+res.text+"»"));
 const ul=el("ul","g-checks");res.ch.forEach(([t,ok])=>ul.appendChild(el("li",ok?"ok":"bad",(ok?"✓ ":"✗ ")+t)));fb.appendChild(ul);
 const m=el("p","example",g.model+": "+qd.m);tgt(m);fb.appendChild(m);card.appendChild(fb);
 const row=el("div","row");
 if(res.score<1){const a=el("button","btn",g.tryAgain);a.type="button";a.onclick=()=>spRender();row.appendChild(a)}
 const nx=el("button","btn primary",g.next);nx.type="button";nx.id="nx";nx.onclick=()=>{s.i++;s.spoken=false;spRender()};row.appendChild(nx);card.appendChild(row);
 autoSay(qd.m);revealNext();
}

// --- word pool for blitz / memory / dictation ---
function gPool(){
 const tabs=levelCats().flatMap(c=>c.tabs).filter(k=>!["klanken","vervoegen","separable"].includes(k)&&tabVisible(k));
 const seen=new Set();return tabs.flatMap(k=>{try{return itemsFor(k)}catch(e){return []}}).filter(x=>x&&x.id&&!seen.has(x.id)&&seen.add(x.id)&&labelFor(x)&&meaningFor(x));
}

// --- 4. blitz 60 s ---
function blStart(calm){calm=calm===true;
 const pool=gPool();gState={pool,score:0,left:60,cur:null,end:false,calm:!!calm,todo:calm?20:0,bad:new Set()};blNext();
 if(calm)return;
 gTimer=setInterval(()=>{const s=gState;if(!s||s.end)return;s.left--;const t=$("gTime");if(t)t.textContent=s.left+"s";gBar(s.left/60);if(s.left<=0)blEnd()},1000);
}
function blNext(){
 const s=gState,g=gU();if(s.calm&&s.todo<=0)return blEnd();s.cur=s.pool[Math.floor(Math.random()*s.pool.length)];
 // Different cards can share a translation: the four answer texts must all be different.
 const right=meaningFor(s.cur);
 const shape=v=>{const x=String(v).trim(),n=x.split(/\s+/).length;return /[.?!]$/.test(x)||n>3?"s":n>1?"p":"w"},want=shape(right);
 const others=shuffle(s.pool.filter(x=>meaningFor(x)!==right)).map(meaningFor);
 const wrong=[...new Set([...others.filter(v=>shape(v)===want),...others.filter(v=>shape(v)!=="s"||want==="s"),...others])].slice(0,3);
 const card=gHead(g.bl,"",true);$("rnd").textContent=g.score+": "+s.score;gBar(s.calm?1-s.todo/20:s.left/60);
 const top=el("div","g-blitz");top.append(el("span","g-time",""),el("strong","g-score","⭐ "+s.score));top.firstChild.id="gTime";top.firstChild.textContent=s.calm?g.blLeft(s.todo):s.left+"s";card.appendChild(top);
 if(!s.calm&&s.score===0&&s.left>=55){const c=el("button","btn g-calm",g.blCalm);c.type="button";c.onclick=()=>{clearInterval(gTimer);gTimer=0;blStart(true)};card.appendChild(c)}
 else if(s.calm)card.appendChild(el("p","g-hint",g.blCalmOn));
 const w=el("h2","g-word",shown(s.cur));tgt(w);card.appendChild(w);const cur=s.cur;
 const opts=el("div","opts");shuffle([right,...wrong]).forEach(t=>{const b=el("button","opt",t);b.type="button";b.onclick=()=>{if(s.end||s.cur!==cur)return;
  if(t===right){s.score++;if(s.calm)s.todo--;blNext();return}
  b.classList.add("incorrect");b.disabled=true;if(!s.bad.has(cur.id)){s.bad.add(cur.id);logMistake(shown(cur),right,{id:cur.id,src:"blitz",chosen:t})}
  if(s.calm){s.todo--;s.cur=null;opts.querySelectorAll(".opt").forEach(x=>{x.disabled=true;if(x.textContent===right)x.classList.add("correct")});setTimeout(()=>{if(gState===s&&!s.end)blNext()},1400)}
  else s.left=Math.max(0,s.left-2)};opts.appendChild(b)});card.appendChild(opts);
}
function blEnd(){
 const s=gState,g=gU();s.end=true;clearInterval(gTimer);gTimer=0;
 const rec=gSetRecord("bl",s.score);const xp=s.score*2;
 const card=gHead(g.bl,g.time);gBar(1);
 card.append(el("p","g-big","⭐ "+s.score),el("p","g-done",(rec?"🏅 "+g.best+"! ":"")+g.pts(xp)));
 const row=el("div","row");const nx=el("button","btn primary",g.again);nx.type="button";nx.id="nx";nx.onclick=()=>blStart(s.calm);row.appendChild(nx);card.appendChild(row);
 gameDone("bl",xp);
}

// --- 5. memory ---
function mmStart(){
 // Six pairs with six different words and six different translations, so every card has exactly one match.
 const seenNl=new Set(),seenTr=new Set(),pairs=shuffle(gPool()).filter(x=>{const a=shown(x),b=meaningFor(x);if(seenNl.has(a)||seenTr.has(b))return false;seenNl.add(a);seenTr.add(b);return true}).slice(0,6);const cards=shuffle(pairs.flatMap(p=>[{p,nl:true},{p,nl:false}]));
 gState={cards,open:[],found:new Set(),moves:0,busy:false};mmRender();
}
function mmRender(){
 const g=gU(),s=gState,card=gHead(g.mm,g.moves+": "+s.moves);gBar(s.found.size/6);
 const grid=el("div","g-mem");
 s.cards.forEach((c,i)=>{const open=s.open.includes(i)||s.found.has(c.p.id);const b=el("button","g-mc"+(open?" open":"")+(s.found.has(c.p.id)?" found":""));b.type="button";
  if(open){const t=el("span","",c.nl?shown(c.p):meaningFor(c.p));if(c.nl)tgt(t);b.appendChild(t)}else b.appendChild(el("span","g-q","?"));
  b.onclick=()=>{if(s.busy||open)return;s.open.push(i);if(c.nl)say(labelFor(c.p));
   if(s.open.length===2){s.moves++;const [x,y]=s.open.map(k=>s.cards[k]);
    if(x.p.id===y.p.id&&x.nl!==y.nl){s.found.add(x.p.id);s.open=[];if(s.found.size===6)return mmEnd()}
    else{s.busy=true;setTimeout(()=>{s.open=[];s.busy=false;if(gState===s&&view==="games"&&grid.isConnected)mmRender()},900)}}
   mmRender()};
  grid.appendChild(b)});
 card.appendChild(grid);
}
function mmEnd(){
 const s=gState,g=gU();const rec=gSetRecord("mm",s.moves,true);const xp=Math.max(10,40-Math.max(0,s.moves-6)*2);
 mmRender();const card=$("card");card.appendChild(el("p","g-done",g.found+" "+g.moves+": "+s.moves+" · "+(rec?"🏅 ":"")+g.pts(xp)));
 const row=el("div","row");const nx=el("button","btn primary",g.again);nx.type="button";nx.id="nx";nx.onclick=mmStart;row.appendChild(nx);card.appendChild(row);
 gameDone("mm",xp);revealNext();
}

// --- 6. dictation ---
function dcStart(){
 const pool=gPool();const sents=pool.filter(x=>x.ex_nl&&targetLang==="nl"&&x.ex_nl.split(" ").length<=8).map(x=>({t:x.ex_nl,tr:x["ex_"+uiLang]||x.ex_uk||""}));
 const words=pool.map(x=>({t:shown(x),tr:meaningFor(x)}));
 const uniq=a=>{const seen=new Set();return a.filter(x=>x.t&&!seen.has(x.t.toLowerCase())&&seen.add(x.t.toLowerCase()))};
 const list=shuffle(uniq(sents).length>=6?uniq(sents):uniq(words)).slice(0,6);gState={list,i:0,ok:0};dcRender();
}
function dcRender(res){
 const g=gU(),s=gState,card=gHead(g.dc,(Math.min(s.i+1,s.list.length))+" / "+s.list.length);gBar(s.i/s.list.length);
 if(s.i>=s.list.length){const xp=s.ok*10;card.appendChild(el("p","g-done",s.ok+" / "+s.list.length+" · "+g.pts(xp)));const row=el("div","row");const nx=el("button","btn primary",g.again);nx.type="button";nx.id="nx";nx.onclick=dcStart;row.appendChild(nx);card.appendChild(row);if(!s.awarded){s.awarded=true;gameDone("dc",xp)}return}
 const it=s.list[s.i];
 const top=el("div","q");top.appendChild(el("small","",g.write)); // the yellow buttons already say "listen"; no extra big icon
 const row1=el("div","row");const h=el("button","listen",getUI().repeat||"🔊");h.type="button";h.onclick=()=>say(it.t,h);const sl=el("button","listen",g.slow);sl.type="button";sl.onclick=()=>saySlow(it.t);row1.append(h,sl);top.appendChild(row1);card.appendChild(top);
 if(!res){
  const form=el("form","g-type");const inp=el("input");inp.type="text";inp.autocomplete="off";inp.setAttribute("autocapitalize","off");inp.setAttribute("spellcheck","false");inp.lang="nl";inp.setAttribute("aria-label",g.write);
  const ok=el("button","btn primary",g.check);ok.type="submit";form.append(inp,ok);
  form.onsubmit=e=>{e.preventDefault();if(!inp.value.trim())return;const a=gNorm(inp.value),b=gNorm(it.t);const good=a===b;if(good)s.ok++;skillLog("schrijven",good);dcRender({good,typed:inp.value})};
  card.appendChild(form);if(!s.played){s.played=true;setTimeout(()=>say(it.t),300)}return;
 }
 const fb=el("div","feedback");fb.id="feedback";fb.appendChild(el("strong","",res.good?g.ok:g.correctIs));
 const want=it.t.split(" "),typed=gNorm(res.typed).split(" ");const p=el("p","g-diff");tgt(p);
 want.forEach((w,k)=>{p.appendChild(el("span",gNorm(w)===(typed[k]||"")?"ok":"bad",w));p.append(" ")});fb.appendChild(p);
 if(it.tr)fb.appendChild(el("p","",it.tr));card.appendChild(fb);
 const row=el("div","row");const nx=el("button","btn primary",g.next);nx.type="button";nx.id="nx";nx.onclick=()=>{s.i++;s.played=false;dcRender()};row.appendChild(nx);card.appendChild(row);revealNext();
}

// --- 7. my day ---
function mdStart(){gState={i:0,picked:null,tiles:null,placed:[],done:[]};mdRender()}
function mdSentence(st,t){const [h,m]=t;return ["Om "+nlTime(h,m),st.v,"ik",...st.rest]}
function mdRender(){
 const g=gU(),s=gState,card=gHead(g.md,(Math.min(s.i+1,MYDAY.length))+" / "+MYDAY.length);gBar(s.i/MYDAY.length);
 if(s.i>=MYDAY.length){
  const text=s.done.join(" ");const box=el("div","g-story");box.appendChild(el("h3","","🗓️ "+g.mdAll));s.done.forEach(t=>{const p=el("p","",t);tgt(p);p.onclick=()=>say(t);box.appendChild(p)});card.appendChild(box);
  card.appendChild(el("p","g-done",g.pts(40)));
  const row=el("div","row");const pl=el("button","btn","▶ "+g.mdAll);pl.type="button";pl.onclick=()=>say(text,pl);const nx=el("button","btn primary",g.again);nx.type="button";nx.id="nx";nx.onclick=mdStart;row.append(pl,nx);card.appendChild(row);
  if(!s.awarded){s.awarded=true;gameDone("md",40);say(text)}revealNext();return;
 }
 const st=MYDAY[s.i];
 const top=el("div","q");top.appendChild(el("div","icon-box",st.icon));top.appendChild(el("h2","sm",st[uiLang]||st.en));card.appendChild(top);
 card.appendChild(el("p","g-hint",g.mdRule));
 if(!s.picked){
  card.appendChild(el("p","g-turn",g.mdPick));
  const row=el("div","g-times");st.times.forEach(t=>{const b=el("button","opt g-time-chip",String(t[0]).padStart(2,"0")+":"+String(t[1]).padStart(2,"0"));b.type="button";b.onclick=()=>{s.picked=t;s.tiles=shuffle(mdSentence(st,t).map((w,k)=>({w,k})));s.placed=[];mdRender()};row.appendChild(b)});card.appendChild(row);return;
 }
 card.appendChild(el("p","g-turn",g.mdBuild));
 const want=mdSentence(st,s.picked);
 const slot=el("div","g-built");s.placed.forEach((t,p)=>{const b=el("button","slot filled",t.w);b.type="button";tgt(b);b.onclick=()=>{s.placed.splice(p,1);mdRender()};slot.appendChild(b)});card.appendChild(slot);
 const bank=el("div","bank");s.tiles.filter(t=>!s.placed.includes(t)).forEach(t=>{const b=el("button","opt tile",t.w);b.type="button";tgt(b);b.onclick=()=>{s.placed.push(t);
   if(s.placed.length===s.tiles.length){const got=s.placed.map(x=>x.w).join(" ");if(got===want.join(" ")){const sent=got+".";s.done.push(sent);say(sent);s.i++;s.picked=null;mdRender()}else{toast(g.tryAgain+" — "+g.mdRule);s.placed=[];mdRender()}}else mdRender()};bank.appendChild(b)});
 card.appendChild(bank);
}

// ========== ART: characters Peter + Dafna (3 moods, avatar or full body) + scene illustrations ==========
// characters are illustrated images (img/chars); mood shown with a small overlay
const MOOD_EXTRA=mood=>mood==="wow_"?'<svg class="ch-mood" viewBox="0 0 120 120" aria-hidden="true"><path d="M14 26l3 7 7 3-7 3-3 7-3-7-7-3 7-3zM102 14l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FDDA24" stroke="#fff" stroke-width="1.5"/></svg>':mood==="think"?'<svg class="ch-mood" viewBox="0 0 120 120" aria-hidden="true"><circle cx="100" cy="28" r="4" fill="#fff"/><circle cx="108" cy="14" r="6.5" fill="#fff"/></svg>':"";
const MOOD_FILE={happy:"",wow:"-wow",think:"-think",sad:"-sad"};
const CHAR_IMG=(id,mood,full)=>`<span class="ch-ph ch-${id} m-${mood}${full?" full":""}"><img src="img/chars/${id}${full?"-card":(MOOD_FILE[mood]||"")}.webp" alt="${altU()[id]||""}" decoding="async" draggable="false">${full?"":MOOD_EXTRA(mood)}</span>`;
const PETER_SVG=(mood,full)=>CHAR_IMG("peter",mood,full);
const DAFNA_SVG=(mood,full)=>CHAR_IMG("dafna",mood,full);
// --- chosen character (Peter is the default guide) ---
const CHARS={peter:{n:"Peter",u:"Пітер",a:"بيتر",m:true,svg:PETER_SVG},dafna:{n:"Dafna",u:"Дафна",a:"دافنا",m:false,svg:DAFNA_SVG}};
const charId=()=>{const c=lsGet("leren_char","peter");if(c==="lotte"){lsSet("leren_char","dafna");return "dafna"}return CHARS[c]?c:"peter"};
const curChar=()=>CHARS[charId()];
const charSvg=(mood,full)=>curChar().svg(mood||"happy",full);
// text templates: {N}=name (nl/en/fr), {Nu}=Ukrainian name, {Na}=Arabic name, {male|female}
const cx=t=>{if(typeof t!=="string")return t;const c=curChar();return t.replace(/\{([^{}|]*)\|([^{}|]*)\}/g,(_,m,f)=>c.m?m:f).replace(/\{Nu\}/g,c.u).replace(/\{Na\}/g,c.a).replace(/\{N\}/g,c.n)};
const cxDeep=o=>typeof o==="string"?cx(o):Array.isArray(o)?o.map(cxDeep):o&&typeof o==="object"?Object.fromEntries(Object.entries(o).map(([k,v])=>[k,typeof v==="function"?v:cxDeep(v)])):o;
const bg=(id,a,b)=>`<defs><linearGradient id="sc-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="320" height="160" fill="url(#sc-${id})"/>`;
const SCENE_ART={
 cafe:bg("cafe","#FFEFD8","#FFD49C")+`<path d="M80 0v24M240 0v24" stroke="#5A3622" stroke-width="2"/><path d="M64 38a16 14 0 0 1 32 0zM224 38a16 14 0 0 1 32 0z" fill="#EB6A00"/><ellipse cx="80" cy="42" rx="9" ry="4" fill="#FFF3B0" opacity=".9"/><ellipse cx="240" cy="42" rx="9" ry="4" fill="#FFF3B0" opacity=".9"/>
 <rect x="16" y="56" width="104" height="5" rx="2.5" fill="#B04A00"/><rect x="24" y="44" width="12" height="12" rx="3" fill="#fff"/><rect x="42" y="46" width="12" height="10" rx="3" fill="#16955A"/><rect x="60" y="44" width="12" height="12" rx="3" fill="#fff"/><rect x="78" y="40" width="10" height="16" rx="3" fill="#EF3340"/><rect x="94" y="46" width="14" height="10" rx="3" fill="#FDDA24"/>
 <rect x="138" y="58" width="68" height="48" rx="10" fill="#C9CED6"/><rect x="146" y="66" width="52" height="14" rx="5" fill="#2A1D12"/><circle cx="156" cy="73" r="3" fill="#16955A"/><circle cx="166" cy="73" r="3" fill="#FDDA24"/><rect x="158" y="84" width="8" height="10" fill="#2A1D12"/><rect x="178" y="84" width="8" height="10" fill="#2A1D12"/>
 <rect y="104" width="320" height="56" fill="#8A4B2A"/><rect y="100" width="320" height="8" rx="3" fill="#B5643A"/>
 <path d="M232 76h42v20a17 17 0 0 1-17 17h-8a17 17 0 0 1-17-17z" fill="#fff"/><path d="M274 82h6a8 8 0 0 1 0 16h-6" fill="none" stroke="#fff" stroke-width="5"/><ellipse cx="253" cy="76" rx="21" ry="4.5" fill="#6B3A1E"/>
 <path d="M246 66q-6-8 0-14t0-14M258 66q-6-8 0-14t0-14" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".85"/>
 <path d="M28 100c0-14 6-22 14-26-2 10 0 18 4 26z" fill="#16955A"/><rect x="22" y="92" width="24" height="10" rx="3" fill="#EB6A00"/>`,
 super:bg("super","#E9F7EE","#C9EBD5")+`<rect x="14" y="20" width="200" height="88" rx="6" fill="#fff" opacity=".75"/>
 ${[30,58,86].map((y,r)=>`<rect x="14" y="${y+16}" width="200" height="4" fill="#9FB8A8"/>`+[0,1,2,3,4,5,6,7].map(i=>`<rect x="${22+i*24}" y="${y}" width="${16+(i+r)%3*2}" height="16" rx="3" fill="${["#EF3340","#FDDA24","#EB6A00","#16955A","#3B82F6","#fff","#B04A00","#E879F9"][(i+r*3)%8]}"/>`).join("")).join("")}
 <rect y="112" width="320" height="48" fill="#BFD9C8"/>
 <g transform="translate(222 58)"><path d="M0 8h14l12 44h50l10-34H22" fill="none" stroke="#2A1D12" stroke-width="5" stroke-linejoin="round"/><rect x="24" y="16" width="20" height="18" rx="3" fill="#FDDA24"/><rect x="46" y="12" width="18" height="22" rx="3" fill="#EF3340"/><rect x="66" y="20" width="16" height="14" rx="3" fill="#16955A"/><circle cx="34" cy="64" r="7" fill="#2A1D12"/><circle cx="72" cy="64" r="7" fill="#2A1D12"/></g>`,
 huisarts:bg("huisarts","#EAF3FF","#CFE3FF")+`<rect x="22" y="22" width="70" height="96" rx="6" fill="#fff"/><rect x="30" y="30" width="54" height="16" rx="3" fill="#3B82F6"/><text x="57" y="42" font-size="11" font-weight="800" fill="#fff" text-anchor="middle" font-family="sans-serif">DOKTER</text><circle cx="80" cy="76" r="4" fill="#9FB0C8"/>
 <rect x="128" y="34" width="56" height="40" rx="6" fill="#fff" stroke="#9FB0C8" stroke-width="3"/><path d="M146 54h20M156 44v20" stroke="#EF3340" stroke-width="6" stroke-linecap="round"/>
 <rect y="118" width="320" height="42" fill="#B7CCEA"/><rect x="150" y="96" width="150" height="10" rx="4" fill="#8A6A4A"/><rect x="160" y="106" width="8" height="30" fill="#8A6A4A"/><rect x="284" y="106" width="8" height="30" fill="#8A6A4A"/>
 <path d="M220 60c0 18 8 26 18 26s18-8 18-26" fill="none" stroke="#2A1D12" stroke-width="5" stroke-linecap="round"/><circle cx="220" cy="56" r="5" fill="#2A1D12"/><circle cx="256" cy="56" r="5" fill="#2A1D12"/><path d="M238 86v4" stroke="#2A1D12" stroke-width="5"/><circle cx="238" cy="94" r="7" fill="#C9CED6" stroke="#2A1D12" stroke-width="3"/>
 <path d="M282 96c0-16 6-24 12-28-1 10 1 18 4 28z" fill="#16955A"/>`,
 apotheek:bg("apotheek","#E7FAF1","#BFEFD7")+`<rect x="130" y="10" width="60" height="60" rx="10" fill="#16955A"/><path d="M148 40h24M160 28v24" stroke="#fff" stroke-width="9" stroke-linecap="round"/><circle cx="160" cy="40" r="38" fill="#16955A" opacity=".15"/>
 ${[0,1].map(r=>`<rect x="14" y="${36+r*34}" width="96" height="4" fill="#7FB89A"/><rect x="214" y="${36+r*34}" width="96" height="4" fill="#7FB89A"/>`+[0,1,2,3].map(i=>`<rect x="${20+i*22}" y="${18+r*34}" width="16" height="18" rx="3" fill="${["#fff","#FDDA24","#EF3340","#3B82F6"][(i+r)%4]}"/><rect x="${220+i*22}" y="${18+r*34}" width="16" height="18" rx="3" fill="${["#3B82F6","#fff","#16955A","#FDDA24"][(i+r)%4]}"/>`).join("")).join("")}
 <rect y="108" width="320" height="52" fill="#F6F7F2"/><rect y="104" width="320" height="8" rx="3" fill="#16955A"/>
 <rect x="138" y="84" width="44" height="22" rx="5" fill="#fff" stroke="#16955A" stroke-width="2"/><ellipse cx="152" cy="95" rx="6" ry="3" fill="#EF3340"/><ellipse cx="168" cy="95" rx="6" ry="3" fill="#FDDA24"/>`,
 gemeente:bg("gemeente","#DDEBFF","#F7FBFF")+`<circle cx="268" cy="34" r="16" fill="#FDDA24" opacity=".9"/>
 <path d="M70 52 160 18l90 34z" fill="#C9A27A"/><rect x="74" y="52" width="172" height="76" fill="#E8D5BC"/>
 ${[0,1,2,3,4].map(i=>`<rect x="${86+i*32}" y="62" width="12" height="62" rx="3" fill="#fff"/>`).join("")}
 <circle cx="160" cy="38" r="8" fill="#fff" stroke="#8A6A4A" stroke-width="2"/><path d="M160 33v5l3 2" stroke="#2A1D12" stroke-width="2" fill="none" stroke-linecap="round"/>
 <rect x="148" y="100" width="24" height="28" rx="3" fill="#8A4B2A"/>
 <path d="M44 128V40" stroke="#5A3622" stroke-width="3"/><rect x="44" y="40" width="10" height="20" fill="#1E1712"/><rect x="54" y="40" width="10" height="20" fill="#FDDA24"/><rect x="64" y="40" width="10" height="20" fill="#EF3340"/>
 <rect y="128" width="320" height="32" fill="#A7B7C9"/><rect x="128" y="124" width="64" height="6" fill="#C9D3DE"/>`,
 station:bg("station","#E3F0FF","#FFE7C2")+`<rect y="118" width="320" height="42" fill="#9AA6B2"/><rect y="114" width="320" height="6" fill="#FDDA24"/>
 <g><rect x="40" y="56" width="236" height="56" rx="18" fill="#FDDA24"/><rect x="40" y="94" width="236" height="10" fill="#3B5BDB"/>${[0,1,2,3,4].map(i=>`<rect x="${70+i*40}" y="66" width="28" height="20" rx="5" fill="#BFE0FF"/>`).join("")}<rect x="248" y="64" width="20" height="28" rx="6" fill="#BFE0FF"/><circle cx="90" cy="114" r="7" fill="#2A1D12"/><circle cx="230" cy="114" r="7" fill="#2A1D12"/></g>
 <path d="M22 118V30" stroke="#5A6B7C" stroke-width="4"/><circle cx="22" cy="30" r="13" fill="#fff" stroke="#2A1D12" stroke-width="3"/><path d="M22 23v7l5 3" stroke="#2A1D12" stroke-width="2.5" fill="none" stroke-linecap="round"/>
 <rect x="286" y="20" width="26" height="30" rx="5" fill="#3B5BDB"/><text x="299" y="42" font-size="20" font-weight="900" fill="#fff" text-anchor="middle" font-family="sans-serif">3</text>`,
 buren:bg("buren","#DFF1FF","#F4FBFF")+`<circle cx="44" cy="34" r="16" fill="#FDDA24"/>
 <path d="M70 70l40-34 40 34z" fill="#7A2B22"/><rect x="76" y="68" width="68" height="56" fill="#C7684A"/>${[0,1,2,3,4,5].map(i=>`<path d="M76 ${76+i*8}h68" stroke="#A9533A" stroke-width="1.2"/>`).join("")}<rect x="86" y="80" width="18" height="16" fill="#BFE0FF" stroke="#fff" stroke-width="2"/><rect x="116" y="96" width="16" height="28" fill="#2A1D12"/>
 <path d="M170 70l40-34 40 34z" fill="#3D3D3D"/><rect x="176" y="68" width="68" height="56" fill="#E8C9A0"/><rect x="186" y="80" width="18" height="16" fill="#BFE0FF" stroke="#fff" stroke-width="2"/><rect x="216" y="80" width="18" height="16" fill="#BFE0FF" stroke="#fff" stroke-width="2"/><rect x="200" y="100" width="16" height="24" fill="#16955A"/>
 <rect y="124" width="320" height="36" fill="#7CC489"/>${[0,1,2,3,4,5,6,7,8,9,10,11,12].map(i=>`<rect x="${4+i*24}" y="112" width="6" height="18" rx="2" fill="#fff"/>`).join("")}<rect y="118" width="320" height="4" fill="#fff"/>
 <circle cx="282" cy="80" r="22" fill="#16955A"/><rect x="279" y="96" width="6" height="28" fill="#7A4A2C"/>`
};
const sceneArt=id=>`<svg class="sc-art" viewBox="0 0 320 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${SCENE_ART[id]||""}</svg>`;

// ========== STORY MODE: "Een dag in België" with guide {N} (offline, no AI) ==========
// each turn: [{N} nl, uk, en, options:[[nl, ok, explanation uk, explanation en]] ]
const SCENES=[
 {id:"cafe",icon:"☕",uk:"У кафе",en:"At the café",role:{uk:"{Nu} — бариста",en:"{N} is the barista"},turns:[
  ["Goedemorgen! Wat wil je drinken?","Доброго ранку! Що будеш пити?","Good morning! What would you like to drink?",[
   ["Ik wil graag een koffie.",1],["Ik ben acht jaar.",0,"Це відповідь на «Скільки тобі років?». Тут питають, що ти будеш пити.","That answers “How old are you?”. {He|She} asks what you want to drink."],["Waar is het station?",0,"Це питання про дорогу. Відповідай, що хочеш випити: «Ik wil graag een koffie.»","That's asking for directions. Say what you'd like to drink."]]],
  ["Met melk of zonder melk?","З молоком чи без?","With or without milk?",[
   ["Met melk, alstublieft.",1],["Ja, melk.",0,"«Так» не підходить: питання «з чи без». Кажи «Met melk» або «Zonder melk».","“Yes” doesn't fit an either/or question. Say “Met melk” or “Zonder melk”."],["Ik melk graag.",0,"«melk» — іменник, не дієслово. Правильно: «Met melk, alstublieft.»","“melk” is a noun, not a verb."]]],
  ["Klein of groot?","Маленьку чи велику?","Small or large?",[
   ["Groot, graag.",1],["Ik heb groot.",0,"Так не кажуть. Досить одного слова: «Groot, graag.»","Not natural. Just say “Groot, graag.”"],["Twee uur.",0,"Це про час. Тут питають розмір.","That's about time, not size."]]],
  ["Dat is drie euro twintig.","Це три євро двадцять.","That's three euros twenty.",[
   ["Kan ik met de kaart betalen?",1],["Hoeveel kost het?",0,"Ціну вже назвали: €3,20. Можна спитати про оплату карткою.","{He|She} already told you the price."],["Ik heet Olena.",0,"Тут не знайомляться — треба розплатитися.","This isn't an introduction — you need to pay."]]],
  ["Natuurlijk. Alstublieft, je koffie!","Звісно. Ось твоя кава!","Of course. Here's your coffee!",[
   ["Dank u wel! Een fijne dag!",1],["Graag gedaan.",0,"«Graag gedaan» — відповідь на «дякую». Тут дякуєш ти: «Dank u wel!»","“Graag gedaan” replies to thanks. Here you say thank you."],["Goedenacht!",0,"«Goedenacht» кажуть перед сном. Зараз ранок: «Een fijne dag!»","“Goedenacht” is for bedtime."]]]]},
 {id:"super",icon:"🛒",uk:"У супермаркеті",en:"At the supermarket",role:{uk:"{Nu} працює в магазині",en:"{N} works in the shop"},turns:[
  ["Goedendag! Kan ik u helpen?","Добрий день! Вам допомогти?","Hello! Can I help you?",[
   ["Ja, graag. Waar is de melk?",1],["Ja, ik ben moe.",0,"Відповідь не про покупки. Спитай, де товар: «Waar is de melk?»","Not about shopping. Ask where something is."],["Nee, ik woon in Gent.",0,"Тебе питають про допомогу в магазині, а не про місто.","{He|She}'s offering help, not asking where you live."]]],
  ["De melk staat in rij vier, naast de kaas.","Молоко в четвертому ряду, поруч із сиром.","The milk is in aisle four, next to the cheese.",[
   ["Dank u. En het brood?",1],["Wat is rij?",0,"«rij» — ряд. Краще подякуй і спитай про наступний товар.","“rij” means aisle/row."],["Ik wil rij vier.",0,"Так не кажуть. Подякуй: «Dank u.»","Not natural here."]]],
  ["Het brood ligt daar, bij de ingang.","Хліб там, біля входу.","The bread is over there, by the entrance.",[
   ["Oké, perfect. Hoeveel kost een brood?",1],["Ik ga naar de ingang slapen.",0,"Смішно, але ні 😄 Спитай ціну: «Hoeveel kost…?»","Funny, but no 😄"],["Het brood is ziek.",0,"«ziek» — хворий. Спитай ціну хліба.","“ziek” means ill."]]],
  ["Twee euro tien. Hebt u een klantenkaart?","Два євро десять. У вас є картка клієнта?","Two euros ten. Do you have a loyalty card?",[
   ["Nee, ik heb geen klantenkaart.",1],["Nee, ik heb niet klantenkaart.",0,"З іменником заперечення — «geen», не «niet»: «ik heb geen klantenkaart».","With nouns use “geen”, not “niet”."],["Ja, ik heet klantenkaart.",0,"«heet» — звати. Відповідай «Ja, ik heb…» або «Nee, ik heb geen…».","“heet” means “to be called”."]]],
  ["Geen probleem. Een fijne dag nog!","Без проблем. Гарного дня!","No problem. Have a nice day!",[
   ["Dank u, u ook!",1],["Goedemorgen!",0,"«Goedemorgen» кажуть при зустрічі. На прощання: «Dank u, u ook!»","That's a greeting, not a goodbye."],["Ik ook dag.",0,"Так не кажуть. Правильно: «U ook!» — «Вам теж!»","Say “U ook!” — “You too!”."]]]]},
 {id:"huisarts",icon:"🩺",uk:"У лікаря",en:"At the GP",role:{uk:"{Nu} — {асистент|асистентка} лікаря",en:"{N} assists the doctor"},turns:[
  ["Goedemorgen. Wat is het probleem?","Доброго ранку. Що сталося?","Good morning. What's the problem?",[
   ["Ik heb keelpijn en ik hoest.",1],["Ik heb een probleem auto.",0,"Ти в лікаря — скажи, що болить: «Ik heb keelpijn».","You're at the doctor's — say what hurts."],["Het probleem is morgen.",0,"Не має сенсу. Розкажи про симптоми.","That doesn't make sense. Describe your symptoms."]]],
  ["Sinds wanneer bent u ziek?","З якого часу ви хворієте?","Since when have you been ill?",[
   ["Sinds drie dagen.",1],["Om drie uur.",0,"Це час доби. Питають «з якого часу»: «Sinds drie dagen.»","That's a clock time. Use “Sinds…”."],["Drie keer.",0,"Це «три рази». Відповідай «Sinds …».","That means “three times”."]]],
  ["Doe uw mond open en zeg: aaa.","Відкрийте рота й скажіть «а-а-а».","Open your mouth and say “aaa”.",[
   ["Aaa…",1],["Nee, ik ben moe.",0,"Лікар просить відкрити рот 🙂","The doctor asks you to open your mouth 🙂"],["Mijn mond is dicht.",0,"«dicht» — закритий. Просто: «Aaa…»","“dicht” means closed."]]],
  ["U hebt een keelontsteking. Ik geef u een voorschrift.","У вас запалення горла. Я випишу рецепт.","You have a throat infection. I'll give you a prescription.",[
   ["Moet ik naar de apotheek?",1],["Ik schrijf zelf.",0,"Рецепт виписує лікар. Спитай, куди з ним іти.","The doctor writes it. Ask where to go."],["Hoeveel kost de keel?",0,"😄 Горло не продається. Спитай про аптеку.","😄 Throats aren't for sale."]]],
  ["Ja. En blijf twee dagen thuis. Beterschap!","Так. І два дні побудьте вдома. Одужуйте!","Yes. And stay home for two days. Get well!",[
   ["Dank u, dokter. Tot ziens!",1],["Beterschap, dokter!",0,"«Beterschap» кажуть хворому, а хворий тут ти 🙂","You say that to a sick person — that's you 🙂"],["Ik ga morgen werken.",0,"Лікар сказав два дні вдома.","The doctor said two days at home."]]]]},
 {id:"apotheek",icon:"💊",uk:"В аптеці",en:"At the pharmacy",role:{uk:"{Nu} — {фармацевт|фармацевтка}",en:"{N} is the pharmacist"},turns:[
  ["Goedemiddag, zeg het maar.","Добрий день, слухаю вас.","Good afternoon, how can I help?",[
   ["Ik heb hoofdpijn. Hebt u iets tegen hoofdpijn?",1],["Ik heb een hoofd.",0,"Звісно, у всіх є голова 😄 «hoofdpijn» — головний біль.","Everyone has a head 😄 “hoofdpijn” is headache."],["Hoe laat is het?",0,"В аптеці кажуть, що болить: «Ik heb hoofdpijn.»","Say what hurts."]]],
  ["Hoelang hebt u al hoofdpijn?","Як довго у вас болить голова?","How long have you had a headache?",[
   ["Sinds gisteren.",1],["Morgen.",0,"«morgen» — завтра. Біль уже є, тож «sinds gisteren» — з учора.","“morgen” means tomorrow."],["Twee euro.",0,"Питають про час, а не ціну.","{He|She}'s asking about time, not price."]]],
  ["Hebt u ook koorts?","У вас ще й температура?","Do you also have a fever?",[
   ["Nee, ik heb geen koorts.",1],["Nee, ik ben geen koorts.",0,"Температуру «маєш», а не «є»: «ik heb geen koorts».","Use “hebben” with koorts."],["Ja, ik ben blij.",0,"«blij» — радий. Відповідай про температуру.","“blij” means happy."]]],
  ["Neem deze tabletten, twee keer per dag.","Приймайте ці таблетки двічі на день.","Take these tablets twice a day.",[
   ["Voor of na het eten?",1],["Twee keer per jaar?",0,"{Nu} {сказав|сказала} «per dag» — на день. Можна спитати, до чи після їжі.","{He|She} said per day."],["Ik eet geen tabletten graag.",0,"Краще спитай, як приймати: «Voor of na het eten?»","Better ask how to take them."]]],
  ["Na het eten. Beterschap!","Після їжі. Одужуйте!","After meals. Get well soon!",[
   ["Dank u wel. Tot ziens!",1],["Beterschap!",0,"«Beterschap» кажуть хворому. Ти відповідаєш: «Dank u wel!»","You say that to someone who's ill."],["Ik ben beter dan jij.",0,"Це грубо 😅 Подякуй: «Dank u wel.»","That's rude 😅"]]]]},
 {id:"gemeente",icon:"🏛️",uk:"У комуні",en:"At the town hall",role:{uk:"{Nu} працює в комуні",en:"{N} works at the town hall"},turns:[
  ["Goedemorgen. Neem een nummertje, alstublieft.","Доброго ранку. Візьміть номерок, будь ласка.","Good morning. Please take a number.",[
   ["Oké, dank u.",1],["Mijn nummer is 0492…",0,"Номерок — це талончик у черзі, не телефон.","It's a queue ticket, not your phone number."],["Ik neem twee nummertjes.",0,"Одного номерка достатньо 🙂","One ticket is enough 🙂"]]],
  ["Nummer 35! Wat kan ik voor u doen?","Номер 35! Чим можу допомогти?","Number 35! What can I do for you?",[
   ["Ik wil mijn adres veranderen.",1],["Ik wil een koffie.",0,"Це комуна, не кафе 😄 Скажи, яку справу маєш.","This is the town hall, not a café 😄"],["Ik ben nummer.",0,"Скажи, навіщо прийшов: «Ik wil mijn adres veranderen.»","Say why you came."]]],
  ["Wat is uw nieuwe adres?","Яка ваша нова адреса?","What is your new address?",[
   ["Kerkstraat 12, 1853 Grimbergen.",1],["Ik woon nieuw.",0,"Назви вулицю, номер і місто.","Give street, number and town."],["Ik ben 34 jaar.",0,"Питають адресу, не вік.","They ask your address, not your age."]]],
  ["Hebt u uw identiteitskaart bij?","У вас є з собою посвідчення особи?","Do you have your ID card with you?",[
   ["Ja, alstublieft.",1],["Ja, ik heb hem thuis.",0,"«thuis» — вдома, тобто не з собою. Скажи «Ja, alstublieft» і дай картку.","“thuis” means at home — not with you."],["Nee, ik heb geen kaart nodig.",0,"Без посвідчення адресу не змінять.","They need your ID."]]],
  ["Dank u. De wijkagent komt binnenkort bij u langs.","Дякую. Дільничний скоро прийде до вас.","Thank you. The local police officer will visit you soon.",[
   ["Oké, dank u wel. Tot ziens.",1],["Waarom? Ik ben niet slecht!",0,"Не хвилюйся 🙂 Дільничний просто перевіряє, що ти живеш за новою адресою.","Don't worry — it's a normal address check."],["Komt hij vandaag om middernacht?",0,"Він прийде в робочий час. Просто подякуй.","He'll come during office hours."]]]]},
 {id:"station",icon:"🚆",uk:"На вокзалі",en:"At the station",role:{uk:"{Nu} в касі",en:"{N} at the ticket desk"},turns:[
  ["Goedendag. Waar wilt u naartoe?","Добрий день. Куди їдете?","Hello. Where would you like to go?",[
   ["Naar Antwerpen, alstublieft.",1],["Ik wil naar huis slapen.",0,"Назви місто: «Naar Antwerpen, alstublieft.»","Name a city."],["Ik kom uit Antwerpen.",0,"«uit» — звідки ти. Куди їдеш — «naar».","“uit” = from, “naar” = to."]]],
  ["Enkel of heen en terug?","В один бік чи туди й назад?","Single or return?",[
   ["Heen en terug, graag.",1],["Enkel heen en terug.",0,"Треба вибрати одне: «enkel» або «heen en terug».","Choose one."],["Terug enkel morgen.",0,"Плутано. Скажи: «Heen en terug, graag.»","Confusing. Just pick one."]]],
  ["Dat is achttien euro veertig.","Це вісімнадцять євро сорок.","That's eighteen euros forty.",[
   ["Hier is mijn kaart.",1],["Achttien? Dat is mijn leeftijd!",0,"Мило, але треба заплатити 🙂","Cute, but you need to pay 🙂"],["Ik betaal morgen.",0,"Квиток оплачують зараз.","You pay now."]]],
  ["Uw trein vertrekt om 10.15 uur van spoor 3.","Ваш потяг відправляється о 10:15 з колії 3.","Your train leaves at 10:15 from platform 3.",[
   ["Spoor drie? Dank u.",1],["Om tien uur vijftien slaap ik.",0,"Перепитай колію: «Spoor drie?»","Check the platform instead."],["Waar is spoor tien?",0,"{Nu} {сказав|сказала} колія 3, а 10:15 — це час.","Platform 3; 10:15 is the time."]]],
  ["Ja, spoor drie. Goede reis!","Так, колія три. Щасливої дороги!","Yes, platform three. Have a good trip!",[
   ["Dank u, tot ziens!",1],["Goede reis!",0,"Так кажуть тому, хто їде. Ти дякуєш: «Dank u!»","You say that to the traveller."],["Ik reis goed.",0,"Просто подякуй: «Dank u, tot ziens!»","Just say thanks."]]]]},
 {id:"buren",icon:"🏡",uk:"{Новий сусід|Нова сусідка}",en:"The new neighbour",role:{uk:"{Nu} — {твій сусід|твоя сусідка}",en:"{N} is your neighbour"},turns:[
  ["Hallo! Ik ben {N}, je nieuwe {buurman|buurvrouw}.","Привіт! Я {Nu}, {твій новий сусід|твоя нова сусідка}.","Hi! I'm {N}, your new neighbour.",[
   ["Hallo {N}! Ik ben Danylo. Aangenaam.",1],["Hallo, ik ben {buurman|buurvrouw}.",0,"«{buurman|buurvrouw}» — це {він|вона}. Ти називаєш своє ім’я.","{He|She}'s the neighbour; say your name."],["Ik heb buren.",0,"Привітайся й назви ім’я: «Ik ben …»","Greet {him|her} and say your name."]]],
  ["Woon je hier al lang?","Ти давно тут живеш?","Have you lived here long?",[
   ["Nee, ik woon hier sinds maart.",1],["Nee, ik woon hier lang.",0,"«Ні, я живу тут довго» — суперечність. Скажи, з якого часу: «sinds maart».","That contradicts itself."],["Ik woon in een huis.",0,"Питають, як давно. Відповідай з «sinds».","{He|She} asks how long."]]],
  ["Leuk! Waar kom je vandaan?","Класно! Звідки ти?","Nice! Where are you from?",[
   ["Ik kom uit Oekraïne.",1],["Ik kom naar Oekraïne.",0,"Звідки — «uit»: «Ik kom uit Oekraïne.»","Use “uit” for origin."],["Ik ben Oekraïne.",0,"Ти не країна 🙂 «Ik kom uit Oekraïne» або «Ik ben Oekraïner».","You're not a country 🙂"]]],
  ["Heb je zin om zaterdag koffie te drinken?","Хочеш у суботу випити кави?","Would you like to have coffee on Saturday?",[
   ["Ja, graag! Hoe laat?",1],["Ja, ik drink zaterdag.",0,"Звучить дивно. Краще: «Ja, graag! Hoe laat?»","Sounds odd."],["Nee, ik heb geen zaterdag.",0,"Субота є в усіх 😄 Ввічливо: «Sorry, zaterdag kan ik niet.»","Everyone has Saturdays 😄"]]],
  ["Om drie uur, bij mij. Tot zaterdag!","О третій, у мене. До суботи!","At three, at my place. See you Saturday!",[
   ["Super, tot zaterdag!",1],["Om drie uur slaap ik bij jou.",0,"Ой, це зовсім інше 😅 Просто: «Tot zaterdag!»","Oops, that means something else 😅"],["Tot gisteren!",0,"«gisteren» — учора. Правильно: «Tot zaterdag!»","“gisteren” means yesterday."]]]]}
];
// free-answer keywords per turn (accepted meaning, then {N} shows the most natural phrasing)
const ACCEPT={cafe:[["koffie","thee","water","cappuccino","chocolademelk","cola","latte"],["melk","zonder"],["groot","klein","medium"],["kaart","betalen","bancontact","cash","contant"],["dank","bedankt","merci","fijne"]],
 super:[["waar","zoek","melk"],["dank","bedankt","brood"],["hoeveel","kost","prijs"],["geen","klantenkaart"],["dank","ook","bedankt"]],
 huisarts:[["pijn","keelpijn","hoofdpijn","buikpijn","ziek","koorts","verkouden","hoest"],["sinds","gisteren","dagen","week"],["aaa","aa"],["apotheek","voorschrift","medicijn"],["dank","bedankt","ziens"]],
 apotheek:[["pijn","hoofdpijn","keelpijn","buikpijn","ziek","koorts","verkouden","hoest"],["sinds","gisteren","dagen","week"],["koorts","nee","geen"],["eten","voor","na"],["dank","bedankt","ziens"]],
 gemeente:[["dank","oke","ok"],["adres","verhuizen","veranderen","inschrijven","afspraak"],["straat","laan","plein","dreef","weg"],["alstublieft","hier","kaart"],["dank","bedankt","ziens"]],
 station:[["naar"],["enkel","heen en terug","retour"],["kaart","betalen","bancontact","cash","hier"],["spoor","dank","bedankt"],["dank","bedankt","ziens"]],
 buren:[["ik ben","ik heet","aangenaam"],["sinds","jaar","maand","lang"],["kom uit","uit"],["graag","sorry","kan niet"],["tot zaterdag","super","oke"]]};
const sceneTr=o=>cx(uiLang==="uk"?o.uk:(o.en||o.uk));
const ST_UI={uk:{hello:"Привіт! Я {Nu} 🇧🇪 — проведу тебе через звичайний день у Бельгії. Обирай місце — і говоримо нідерландською!",locked:"Спершу пройди попереднє місце",own:"Або скажи / напиши своїми словами",understood:"Зрозуміло! 👍 Ще один природний варіант:",hint:"Підказка:",great:"Супер! Ти впорався.",map:"Далі по карті",free:"💬 Вільна розмова з {Nu} тут",mistakes:"Що варто повторити",mistakesNone:"Поки помилок немає — так тримати!"},
 en:{hello:"Hi! I’m {N} 🇧🇪 — let’s spend a normal day in Belgium. Pick a place and let’s speak Dutch!",locked:"Finish the previous place first",own:"Or say / type it in your own words",understood:"Got it! 👍 Another natural way:",hint:"Hint:",great:"Great job!",map:"Back to the map",free:"💬 Free chat with {N} here",mistakes:"Worth reviewing",mistakesNone:"No mistakes yet — keep going!"}};
const stU=()=>cxDeep(ST_UI[uiLang]||ST_UI.en);
function storyState(){return lsGet("leren_story",{done:[],best:{}})}
// TEST-057A: one notebook for every mode. Same key and entry shape as before ({nl,why,d}); the engine adds how often (n),
// the card id, the mode, an example. The learner's own wrong answer is kept only on this device and only when the learner
// switched it on in the notebook (leren_mistake_answers_on): leren_mistake_answers is never synced, backed up or sent to AI.
function logMistake(nl,why,o){const S=globalThis.LerenSmart,x=o||{};
 if(!S){const m=lsGet("leren_mistakes",[]).filter(y=>y.nl!==nl);m.unshift({nl,why,d:dayStr()});lsSet("leren_mistakes",m.slice(0,30));return}
 lsSet("leren_mistakes",S.mistakeAdd(lsGet("leren_mistakes",[]),{nl,why,id:x.id,src:x.src||"",tag:x.tag,ok:x.ok,ex:x.ex},dayStr()));
 if(x.chosen&&lsGet("leren_mistake_answers_on",false)===true){const a=lsGet("leren_mistake_answers",{}),k=String(nl).slice(0,160),v=String(x.chosen).slice(0,160);if(a&&typeof a==="object"&&!Array.isArray(a)){a[k]=v;const ks=Object.keys(a);if(ks.length>S.MAX_MISTAKES)delete a[ks[0]];lsSet("leren_mistake_answers",a)}}}
function storyMap(){
 const st=storyState(),card=gHead("Een dag in België","");
 const head=el("div","st-head");const av=el("div","st-av");av.setAttribute("aria-hidden","true");av.innerHTML=charSvg("happy");head.append(av,el("div","st-say",stU().hello));card.appendChild(head);
 const grid=el("div","st-map");
 SCENES.forEach((sc,i)=>{const open=i===0||st.done.includes(SCENES[i-1].id),done=st.done.includes(sc.id);
  const b=el("button","st-place"+(done?" done":"")+(open?"":" locked"));b.type="button";
  const art=el("div","st-art");art.innerHTML=sceneArt(sc.id);if(!open)art.appendChild(el("span","st-lock","🔒"));
  const meta=el("div","st-meta");meta.append(el("strong","",sceneTr(sc)),el("small","",done?"⭐".repeat(st.best[sc.id]||1):sceneTr(sc.role)));
  b.append(art,meta);
  b.onclick=()=>{if(!open){toast(stU().locked);return}storyStart(sc)};grid.appendChild(b)});
 card.appendChild(grid);gBar(st.done.length/SCENES.length);
}
function storyStart(sc){sc=cxDeep(sc);gState={sc,i:0,miss:0,fb:null,tried:[],order:null,mood:"happy"};storyRender();setTimeout(()=>say(sc.turns[0][0]),250)}
function storyRender(){
 const g=gU(),s=gState,sc=s.sc,card=gHead(sc.icon+" "+sceneTr(sc),Math.min(s.i+1,sc.turns.length)+" / "+sc.turns.length);
 card.querySelector(".g-back").onclick=storyMap;gBar(s.i/sc.turns.length);
 const banner=el("div","st-banner");banner.innerHTML=sceneArt(sc.id);card.appendChild(banner);
 if(s.i>=sc.turns.length){
  const stars=s.miss===0?3:s.miss<=2?2:1,st=storyState();const first=!st.done.includes(sc.id);
  if(first)st.done.push(sc.id);st.best[sc.id]=Math.max(st.best[sc.id]||0,stars);lsSet("leren_story",st);
  const xp=10*stars+(first?20:0);
  const end=el("div","st-head");const av=el("div","st-av");av.innerHTML=charSvg("wow");end.append(av,el("div","st-say",stU().great+" "+"⭐".repeat(stars)));card.appendChild(end);
  card.appendChild(el("p","g-done",g.pts(xp)));
  const row=el("div","row");
  if(AI_ENDPOINT){const f=el("button","btn",stU().free);f.type="button";f.onclick=()=>aiStart(sc);row.appendChild(f)}
  const nx=el("button","btn primary",stU().map);nx.type="button";nx.id="nx";nx.onclick=storyMap;row.appendChild(nx);card.appendChild(row);
  if(!s.awarded){s.awarded=true;gameDone("story",xp)}revealNext();return;
 }
 const t=sc.turns[s.i];
 const chat=el("div","st-chat");
 const av=el("div","st-av sm");av.innerHTML=charSvg(s.mood);
 const bub=el("button","st-bub");bub.type="button";bub.append(tgt(el("strong","",t[0])),el("span","",uiLang==="uk"?t[1]:t[2]));bub.onclick=()=>say(t[0],bub);
 chat.append(av,bub);card.appendChild(chat);
 if(s.fb){const f=el("div","st-fb "+(s.fb.ok?"ok":"bad"));f.append(el("span","",s.fb.text));if(s.fb.nl){const n=tgt(el("b","",s.fb.nl));n.onclick=()=>say(s.fb.nl);f.append(" ",n)}card.appendChild(f)}
 const opts=el("div","g-list");
 (s.order||(s.order=shuffle(t[3].map((_,k)=>k)))).forEach(k=>{const o=t[3][k];const b=el("button","opt st-opt"+(s.tried.includes(k)?" incorrect":""));b.type="button";b.appendChild(tgt(el("span","",o[0])));b.disabled=s.tried.includes(k);
  b.onclick=()=>storyAnswer(k);opts.appendChild(b)});
 card.appendChild(opts);
 card.appendChild(el("p","st-own",stU().own));
 card.appendChild(micBox(alts=>storyFree(alts)));
}
function storySim(a,b){const want=gNorm(b).split(" ").filter(Boolean),got=new Set(gNorm(a).split(" "));return want.filter(w=>got.has(w)).length/want.length}
function storyFree(alts){
 const s=gState,t=s.sc.turns[s.i],ok=t[3].findIndex(o=>o[1]);
 let best=0,bi=-1;t[3].forEach((o,k)=>alts.forEach(a=>{const v=storySim(a,o[0]);if(v>best){best=v;bi=k}}));
 if(best>=.6&&bi===ok)return storyAnswer(ok,true);
 if(best>=.75&&bi!==ok)return storyAnswer(bi,true);
 const kw=(ACCEPT[s.sc.id]||[])[s.i]||[],txt=" "+gNorm(alts[0])+" ";
 const hit=kw.some(k=>txt.includes(" "+gNorm(k)+" ")||txt.includes(gNorm(k)))&&gNorm(alts[0]).split(" ").length>=2;
 if(hit){s.understood=true;return storyAnswer(ok,true,true)}
 s.miss++;s.mood="sad";const correct=t[3][ok][0];logMistake(correct,uiLang==="uk"?t[1]:t[2]);
 s.fb={ok:false,text:gU().tryAgain+" · "+stU().hint,nl:correct.split(" ").slice(0,2).join(" ")+" …"};storyRender();
}
function storyAnswer(k,spoken,loose){
 const s=gState,t=s.sc.turns[s.i],o=t[3][k];
 if(o[1]){if(!s.tried.length)addXP(spoken?(loose?6:8):5);s.i++;s.tried=[];s.order=null;s.mood=loose?"happy":"wow";
  s.fb=loose?{ok:true,text:stU().understood,nl:o[0]}:{ok:true,text:(spoken?"🎤 ":"")+(uiLang==="uk"?"Так! ":"Yes! "),nl:o[0]};
  const next=s.sc.turns[s.i];storyRender();if(next){
   // The next character waits until the previous utterance really finishes.
   // No character-count timer: long Dafna/Peter lines are never cut short.
   const expectedIndex=s.i;
   say(o[0],null,()=>{if(gState===s&&s.i===expectedIndex&&view==="games")setTimeout(()=>{if(gState===s&&s.i===expectedIndex&&view==="games")say(next[0])},350)});
  }else say(o[0]);}
 else{s.miss++;s.mood="sad";s.tried=s.tried.concat(k);const why=uiLang==="uk"?o[2]:(o[3]||o[2]);logMistake(t[3].find(x=>x[1])[0],why);s.fb={ok:false,text:why};storyRender()}
}

// ========== AI CHAT with {N} (hidden until AI_ENDPOINT is set; server: tools/ai-worker.js) ==========
// (details: docs/APP-JS-NOTES.md)
const AI_LOCAL=location.hostname==="localhost"&&lsGet("leren_ai_endpoint","")||"";
const AI_URL=AI_LOCAL||"https://leren-ai.gembarsky-d.workers.dev/";
// The engine is a deferred script (not needed for the first screen): configured on first use.
let lexiReady=false;
function lexi(){const L=window.LerenLexi;if(L&&!lexiReady){L.configure({endpoint:AI_URL,local:()=>!!AI_LOCAL,production:()=>prodServices()});lexiReady=true}return L}
// AI entry points are shown where Lexi can run (offline they stay and explain why they wait); hidden in the beta snapshot.
const AI_ENDPOINT=AI_LOCAL||(prodServices()?AI_URL:"");
// What Lexi knows about the moment: interface + studied language, level, topic; lesson / question / answer when given.
function lexiCtx(s,extra){return {ui:s&&s.lang||uiLang,target:s&&s.target||targetLang,level:curLevel,topic:aiProfile().topic,...(s&&s.lexiCtx||{}),...(extra||{})}}
// Lexi's approved picture (TEST-030, img/lexi/lexi.webp — same bytes as design-lab/test-030/assets/lexi-master-proposal.webp).
const lexiAv=()=>'<img class="lexi-av" src="./img/lexi/lexi.webp" alt="" width="64" height="64" decoding="async" style="width:100%;height:100%;object-fit:contain">';
// Lexi cannot run here (beta snapshot, no endpoint, offline at start): a clear card instead of a chat that fails.
function lexiBlocked(title){const L=lexi(),a=L?L.availability():{ok:false,code:"unavailable"};if(a.ok)return false;const card=gHead(title,"");const h=el("div","st-head lexi-off");const av=el("div","st-av");av.innerHTML=lexiAv();h.append(av,el("div","st-say",L?L.message(a.code,uiLang):"Lexi …"));h.setAttribute("role","status");card.appendChild(h);
 if(a.code==="offline"){const r=el("button","btn primary",({uk:"Спробувати ще раз",en:"Try again",fr:"Réessayer",ar:"حاول مرة أخرى"})[uiLang]||"Try again");r.type="button";r.onclick=()=>{if(gState&&gState.lexiRetry)gState.lexiRetry()};card.appendChild(r)}
 return true}
// Opens Lexi from anywhere (UI contract): scenario free | grammar | roleplay | lesson | speaking; ctx: {topic, lesson, question, answer, scene, send}.
// (details: docs/APP-JS-NOTES.md)
const LEXI_V="298";
const LEXI_SCENE={super:"shop",huisarts:"doctor",station:"transport",gemeente:"municipality",werk:"work",school:"school"}; // worker id → chat id
const LEXI_OLD_SCENES={cafe:{uk:"Кафе",en:"Café",fr:"Café",ar:"مقهى"},apotheek:{uk:"Аптека",en:"Pharmacy",fr:"Pharmacie",ar:"صيدلية"},buren:{uk:"Сусіди",en:"Neighbours",fr:"Voisins",ar:"الجيران"}};
const LEXI_PRIVACY={uk:"Повідомлення надсилаються до AI через сервер lerenbe.com і не зберігаються. Голос розпізнає браузер; запис не зберігається.",en:"Messages go to the AI through the lerenbe.com server and are not stored. Your browser recognises speech; no recording is kept.",fr:"Les messages passent par le serveur lerenbe.com vers l’IA et ne sont pas conservés. Le navigateur reconnaît la voix ; rien n’est enregistré.",ar:"تُرسل الرسائل إلى الذكاء الاصطناعي عبر خادم lerenbe.com ولا تُحفظ. يتعرّف المتصفح على الصوت؛ لا يُحفظ أي تسجيل."};
// Demo replies for checking the screens on a phone (TEST-030 fixture, labelled «Demo»): never on lerenbe.com.
const lexiDemo=()=>{if(prodServices())return false;try{if(/[?&]lexi=demo\b/.test(location.search))sessionStorage.setItem("leren_lexi_demo","1");return sessionStorage.getItem("leren_lexi_demo")==="1"}catch(e){return false}};
let lexiView=null,lexiReturn=""; // lexiReturn: the screen to go back to when the consent / «off» card had to be shown first
// Keep the last conversation in this tab's memory only. Never save a transcript to browser storage.
let lexiResume=null;
function lexiOpen(scenario,ctx){const L=lexi(),sc=L?L.scenario(scenario):"free",c=ctx&&typeof ctx==="object"?ctx:{},title=sc==="grammar"||sc==="lesson"?aiU().askTitle:aiTitle();
 if(!lexiDemo()){const ready=L&&L.availability().ok&&lsGet("leren_ai_consent18",false);
  if(!ready){if(view!=="games"){lexiReturn=view;setView("games")}gState={lexiRetry:()=>lexiOpen(scenario,ctx)};if(lexiBlocked(title))return;if(!aiConsent(title,()=>lexiOpen(scenario,ctx),sc==="grammar"||sc==="lesson"))return}}
 lexiMount(sc,c)}
window.lexiOpen=lexiOpen;
function lexiClose(fromHistory){const v=lexiView;if(!v)return;lexiView=null;
 if(v.chat){
  const {ui,target,level,scenario,scene,messages,pending,busy,state,error,until}=v.chat.getState();
  // A request that was interrupted by closing the dialog can be retried explicitly.
  const restoredError=busy&&pending?{code:"network"}:error;
  lexiResume={key:v.key,initial:{ui,target,level,scenario,scene,messages,pending,
   state:restoredError?(busy?"error":state):messages.length?"idle":"welcome",error:restoredError,until}};
 }
 try{v.chat&&v.chat.destroy()}catch(e){}try{gRec&&gRec.abort()}catch(e){}
 v.host.remove();v.inert.forEach(n=>{n.inert=false});document.documentElement.classList.remove("lexi-open");removeEventListener("keydown",v.esc,true);
 if(!fromHistory&&v.pushed&&history.state&&history.state.lexi){v.closing=true;history.back()}
 if(v.back&&view==="games")setView(v.back);
 try{v.opener&&v.opener.isConnected&&v.opener.focus({preventScroll:true})}catch(e){}}
addEventListener("popstate",()=>{if(lexiView)lexiClose(true)}); // Android back button / browser back closes Lexi
// TEST-053 · speech recognition language codes, best first. A browser that refuses the first one gets the next one
// (Chrome: nl-BE and nl-NL; Safari: one of them). The browser cannot detect the language by itself, so the learner chooses it.
const REC_TAGS={nl:["nl-BE","nl-NL"],uk:["uk-UA"],en:["en-GB","en-US"],fr:["fr-BE","fr-FR"],ar:["ar-SA","ar-EG"]};
function recTags(code){return (REC_TAGS[code]||[code]).slice()}
// The microphone language Lexi remembers on this device: conversations → studied language, questions → explanation language.
function lexiMicLang(){const v=lsGet("leren_lexi_mic_v1",null)||{};return{chat:v.chat==="explain"?"explain":"target",ask:v.ask==="target"?"target":"explain"}}
async function lexiMount(scenario,ctx){
 const L=lexi(),demo=lexiDemo();if(!L&&!demo)return;
 const back=lexiView?lexiView.back:lexiReturn,opener=lexiView?lexiView.opener:document.activeElement,had=!!(history.state&&history.state.lexi);lexiReturn="";
 if(lexiView)lexiClose(true); // another scenario from inside Lexi: same history entry
 const host=document.createElement("div");host.className="lexi-host";host.setAttribute("role","dialog");host.setAttribute("aria-modal","true");host.setAttribute("aria-label","Lexi");
 const sh=host.attachShadow({mode:"open"}),link=document.createElement("link"),root=document.createElement("div");link.rel="stylesheet";link.href="./modules/lexi/chat.css?v="+LEXI_V;sh.append(link,root);
 const inert=[...document.body.children].filter(n=>!n.inert&&n.tagName!=="SCRIPT");inert.forEach(n=>{n.inert=true});
 document.body.appendChild(host);document.documentElement.classList.add("lexi-open");
 const level=["a11","a12","a21"].includes(curLevel)?curLevel:"a11";
 const scene=scenario==="roleplay"?(LEXI_SCENE[ctx.scene]||ctx.scene||"shop"):"shop";
 const key=JSON.stringify([demo,uiLang,targetLang,level,scenario,scene,ctx.topic,ctx.lesson,ctx.question,ctx.answer,ctx.send]);
 const v={key,host,inert,opener,back,pushed:false,chat:null,esc:e=>{if(e.key==="Escape"&&lexiView===v){e.stopPropagation();lexiClose(false)}}};lexiView=v;addEventListener("keydown",v.esc,true);
 try{if(!had)history.pushState({lexi:1},"");v.pushed=true}catch(e){}
 let mod,mock;
 try{[mod,mock]=await Promise.all([import("./modules/lexi/chat.js?v="+LEXI_V),demo?import("./modules/lexi/mock.js?v="+LEXI_V):null,new Promise(r=>{link.onload=link.onerror=r})])}
 catch(e){if(lexiView===v){lexiClose(false);toast(L?L.message(navigator.onLine===false?"offline":"network",uiLang):"Lexi …")}return}
 if(lexiView!==v)return;
 const engine=demo?{...mock.createDemoEngine(),voice:()=>L?L.voice():{listen:false,speak:false}}:L;
 const g=aiU(),memo={msgs:[],memoFrom:0,memoAt:0},lang=k=>LEXI_OLD_SCENES[k]&&(LEXI_OLD_SCENES[k][uiLang]||LEXI_OLD_SCENES[k].en);
 const resume=lexiResume?.key===key?lexiResume.initial:null;
 lexiResume=null;
 v.chat=mod.mountLexiChat(root,{engine,demo,scope:host,
  assets:{avatar:"./img/lexi/lexi.webp",review:null},
  initial:{ui:uiLang,target:targetLang,level,scenario,scene,...resume,theme:document.documentElement.dataset.theme==="dark"?"dark":"light",draft:!resume&&typeof ctx.send==="string"?ctx.send.slice(0,600):"",style:["talk","teacher","slow"].includes(lsGet("leren_ai_style",""))?lsGet("leren_ai_style",""):"talk",autoVoice:lsGet("leren_lexi_autovoice",true)!==false,micLang:lexiMicLang()},
  context:{topic:ctx.topic||"",lesson:ctx.lesson||"",question:ctx.question||"",answer:ctx.answer||""},
  privacy:demo?null:LEXI_PRIVACY[uiLang]||LEXI_PRIVACY.en,
  sceneLabels:Object.fromEntries(Object.keys(LEXI_OLD_SCENES).map(k=>[k,lang(k)])),
  extra:()=>demo?{}:{learning:aiProfile(),memory:aiMemory(),help:ctx},
  report:demo?null:{label:g.report,send:m=>aiReport(m.content+(m.result&&m.result.translation?"\n("+m.result.translation+")":""),m.result&&m.result.kind==="ask"?"ask":"chat")},
  memory:demo?null:{get:aiMemory,forget:aiForget,title:g.memT,note:g.memNote,forgetLabel:g.memForget},
  // TEST-053: the microphone listens in the language the learner chose next to it (studied language or explanation language),
  // not always in the studied one: Ukrainian said into a Dutch recogniser came back empty, with no word of explanation.
  voice:{listen:({lang:l,ui,scenario:sc,mic,onText,onEnd,onError})=>{const useUi=mic?mic==="explain":(sc==="grammar"||sc==="lesson"),code=useUi?ui:l;
    listenOnce(alts=>{onText(alts[0]);onEnd()},err=>{if(err==="aborted"){onEnd();return}onError({code:err==="not-allowed"||err==="service-not-allowed"?"micDenied":err,lang:code})},recTags(code));
    return()=>{try{gRec&&gRec.stop&&gRec.stop()}catch(e){}}},
   // Lexi's voice and the microphone never run together: an automatic reading waits while the microphone listens (it would hear
   // Lexi's own voice); a tap on 🔊 stops the microphone first.
   speak:(text,target,onEnd,o)=>{let done=false;const end=()=>{if(!done){done=true;onEnd&&onEnd()}};const auto=!!(o&&o.auto);
    if(auto&&gRec){end();return()=>{}}if(gRec){try{gRec.abort?gRec.abort():gRec.stop()}catch(e){}}
    Promise.resolve(target===targetLang?say(text,null,null,1,auto,"lexi"):sayIn(text,target,auto)).then(end,end);
    return()=>{done=true;try{window.speechSynthesis.cancel()}catch(e){}try{LerenAudio.stop()}catch(e){}}}},
  onReply:demo?null:(out,info)=>lexiAfterReply(out,info,memo),
  onStyle:v=>lsSet("leren_ai_style",v),onAutoVoice:v=>lsSet("leren_lexi_autovoice",!!v),onMicLang:v=>lsSet("leren_lexi_mic_v1",{chat:v&&v.chat==="explain"?"explain":"target",ask:v&&v.ask==="target"?"target":"explain"}), // TEST-033: the conversation style and auto voice are remembered on this device
  onLeave:()=>lexiClose(false)});
}
// As the old chat: corrections → Dutch mistakes list; 5 messages = «ai» (30 XP), 3 questions = «ask» (15 XP); notes every 3rd.
function lexiAfterReply(out,info,memo){
 const uc=info.messages.filter(m=>m.role==="user").length;
 if(out.kind==="ask"){if(uc===3)gameDone("ask",15);return}
 const c=out.correction;if(c&&(info.scenario!=="free"||info.style&&info.style!=="talk"||c.severity==="major")&&gNorm(c.corrected)!==gNorm(info.user)&&info.target==="nl")logMistake(c.corrected,c.explanation);
 if(uc===5)gameDone("ai",30);
 if(uc<memo.memoAt){memo.memoAt=0;memo.memoFrom=0}memo.msgs=info.messages;memo.lang=info.ui;memo.target=info.target;
 if(uc>=2&&uc%3===2)aiRemember(memo);
}
window.lexiOpen=lexiOpen;
const AI_TITLE={nl:"Praat met Lexi · AI",en:"Talk to Lexi · AI",fr:"Parle avec {N} · IA"};
// Game and chat title in the interface language (the conversation itself stays in Dutch).
const aiTitle=()=>({uk:"Розмова з Lexi · AI",ar:"تحدّث مع Lexi · AI",fr:AI_TITLE.fr.replace("{N}","Lexi"),en:AI_TITLE.en.replace("{N}","Lexi")})[uiLang]||AI_TITLE.en.replace("{N}","Lexi");
const AI_UI={uk:{sub:{nl:"Пиши або говори нідерландською",en:"Пиши або говори англійською",fr:"Пиши або говори французькою"},intro:"Говори зі мною просто, як на A1. Помилки я виправлю й поясню.",askIntro:"Питай українською: граматика, слова, переклад, вправи. Поясню просто, з прикладами.",consentT:"Перед початком",consent:"Розмова з AI працює через інтернет. Текст твоїх повідомлень надсилається на сервер lerenbe.com і до AI-моделі, щоб {Nu} {міг|могла} відповісти. Розмови не зберігаються. Не пиши паролі, номери документів чи банківські дані. {Nu} запам’ятовує кілька фактів про тебе лише на цьому пристрої, щоб наступного разу продовжити розмову; їх можна переглянути й видалити.",adult:"Мені виповнилося 18 років",trShow:"🇺🇦 Перекласти українською",trHide:"Сховати переклад",memT:"🧠 Що {Nu} пам’ятає про тебе",memForget:"Забути все",memNote:"Зберігається лише на цьому пристрої.",report:"⚑ Поскаржитися",reportQ:"Поскаржитися на цю відповідь AI (образлива, небезпечна або хибна)? Текст відповіді буде надіслано розробнику.",reportOk:"Дякуємо! Скаргу надіслано.",agree:"Зрозуміло, почати",fix:"Краще сказати:",tr:"Переклад",err:"{Nu} зараз {недоступний|недоступна}. Перевір інтернет і спробуй ще раз.",limit:"На сьогодні розмов досить 🙂 Повертайся завтра!",limitHead:"На сьогодні розмов досить 🙂",limitAt:"Доступ відновиться {t}.",netLimit:"З цієї мережі Wi‑Fi сьогодні вже багато запитів 🙂",slowIn:"Забагато повідомлень за хвилину. Зачекай {s} с і надішли ще раз.",slow:"Забагато повідомлень за хвилину. Зачекай трохи й надішли ще раз.",
  askTitle:"Запитай {Пітера|Дафну} · AI",askSub:"Нідерландська, англійська, французька",askIntro:"Привіт! Я {Nu}. Питай мене про граматику, слова, переклад чи вимову, або попроси вправу.",askPh:"Твоє питання…",send:"Надіслати",ex:"Приклади (натисни, щоб послухати)",
  chips:{nl:["Коли «de», а коли «het»?","Поясни інверсію: «Om 7 uur sta ik op»","Як утворюється perfectum?","Дай мені вправу на дієслово «zijn»"],en:["Коли «do», а коли «does»?","Яка різниця між «a» і «the»?","Як утворюється Past Simple?","Дай мені вправу на «to be»"],fr:["Коли «le», а коли «la»?","Як відмінюється «être»?","Що таке «septante» і «nonante»?","Дай мені вправу на «avoir»"]}},
 en:{sub:{nl:"Write or speak Dutch",en:"Write or speak English",fr:"Write or speak French"},intro:"Talk to me simply, A1 style. I'll correct and explain your mistakes.",askIntro:"Ask in English: grammar, words, translation, exercises. I'll explain simply, with examples.",consentT:"Before you start",consent:"The AI chat works online. Your messages are sent to the lerenbe.com server and an AI model so {N} can answer. Chats are not stored. Don't type passwords, ID numbers or bank details. {N} remembers a few facts about you, only on this device, to continue next time; you can view and delete them.",adult:"I am 18 or older",trShow:"Show translation",trHide:"Hide translation",memT:"🧠 What {N} remembers about you",memForget:"Forget everything",memNote:"Stored only on this device.",report:"⚑ Report",reportQ:"Report this AI answer (offensive, harmful or wrong)? The answer text will be sent to the developer.",reportOk:"Thank you! Your report was sent.",agree:"OK, start",fix:"Better:",tr:"Translation",err:"{N} is unavailable right now. Check your connection and try again.",limit:"That's enough chatting for today 🙂 Come back tomorrow!",limitHead:"That's enough chatting for today 🙂",limitAt:"Access returns {t}.",netLimit:"This Wi‑Fi network has sent a lot of requests today 🙂",slowIn:"Too many messages in a minute. Wait {s} s and send it again.",slow:"Too many messages in a minute. Wait a moment and send it again.",
  askTitle:"Ask {N} · AI",askSub:"Dutch, English, French",askIntro:"Hi! I'm {N}. Ask me about grammar, words, translation or pronunciation, or ask for an exercise.",askPh:"Your question…",send:"Send",ex:"Examples (tap to listen)",
  chips:{nl:["When «de» and when «het»?","Explain inversion: «Om 7 uur sta ik op»","How is the perfectum formed?","Give me an exercise with «zijn»"],en:["When «do» and when «does»?","What's the difference between «a» and «the»?","How is the past simple formed?","Give me an exercise with «to be»"],fr:["When «le» and when «la»?","How do you conjugate «être»?","What do «septante» and «nonante» mean?","Give me an exercise with «avoir»"]}},
 fr:{sub:{nl:"Écris ou parle en néerlandais",en:"Écris ou parle en anglais",fr:"Écris ou parle en français"},intro:"Parle-moi simplement, niveau A1. Je corrige et j'explique tes erreurs.",askIntro:"Pose ta question en français : grammaire, mots, traduction, exercices. J'explique simplement, avec des exemples.",consentT:"Avant de commencer",consent:"Le chat IA fonctionne en ligne. Tes messages sont envoyés au serveur lerenbe.com et à un modèle d'IA pour que {N} puisse répondre. Les conversations ne sont pas enregistrées. N'écris pas de mots de passe, de numéros de document ou de données bancaires. {N} retient quelques informations sur toi, uniquement sur cet appareil, pour continuer la prochaine fois ; tu peux les voir et les supprimer.",adult:"J'ai 18 ans ou plus",trShow:"Voir la traduction",trHide:"Masquer la traduction",memT:"🧠 Ce que {N} retient de toi",memForget:"Tout oublier",memNote:"Enregistré uniquement sur cet appareil.",report:"⚑ Signaler",reportQ:"Signaler cette réponse de l’IA (offensante, dangereuse ou fausse) ? Le texte de la réponse sera envoyé au développeur.",reportOk:"Merci ! Ton signalement a été envoyé.",agree:"D'accord, commencer",fix:"Mieux :",tr:"Traduction",err:"{N} n'est pas disponible pour le moment. Vérifie ta connexion et réessaie.",limit:"Assez de conversation pour aujourd'hui 🙂 Reviens demain !",limitHead:"Assez de conversation pour aujourd'hui 🙂",limitAt:"L'accès revient {t}.",netLimit:"Ce réseau Wi‑Fi a déjà envoyé beaucoup de demandes aujourd'hui 🙂",slowIn:"Trop de messages en une minute. Attends {s} s et renvoie-le.",slow:"Trop de messages en une minute. Attends un peu et renvoie-le.",
  askTitle:"Demande à {N} · IA",askSub:"Néerlandais, anglais, français",askIntro:"Salut ! Je suis {N}. Pose-moi tes questions de grammaire, de vocabulaire, de traduction ou de prononciation, ou demande un exercice.",askPh:"Ta question…",send:"Envoyer",ex:"Exemples (touche pour écouter)",
  chips:{nl:["Quand «de» et quand «het» ?","Explique l'inversion : «Om 7 uur sta ik op»","Comment se forme le perfectum ?","Donne-moi un exercice avec «zijn»"],en:["Quand «do» et quand «does» ?","Quelle différence entre «a» et «the» ?","Comment se forme le past simple ?","Donne-moi un exercice avec «to be»"],fr:["Quand «le» et quand «la» ?","Comment conjuguer «être» ?","Que veulent dire «septante» et «nonante» ?","Donne-moi un exercice avec «avoir»"]}},
 ar:{sub:{nl:"اكتب أو تحدّث بالهولندية",en:"اكتب أو تحدّث بالإنجليزية",fr:"اكتب أو تحدّث بالفرنسية"},intro:"تحدّث معي ببساطة بمستوى A1. سأصحّح أخطاءك وأشرحها.",askIntro:"اسأل بالعربية: القواعد والكلمات والترجمة والتمارين. سأشرح ببساطة مع أمثلة.",consentT:"قبل البدء",consent:"تعمل المحادثة مع الذكاء الاصطناعي عبر الإنترنت. تُرسل رسائلك إلى خادم lerenbe.com وإلى نموذج ذكاء اصطناعي ليتمكّن {Na} من الرد. لا تُحفظ المحادثات. لا تكتب كلمات المرور أو أرقام الوثائق أو البيانات البنكية. يتذكر {Na} بعض المعلومات عنك على هذا الجهاز فقط لمتابعة الحديث لاحقًا، ويمكنك عرضها وحذفها.",adult:"عمري 18 عامًا أو أكثر",trShow:"عرض الترجمة",trHide:"إخفاء الترجمة",memT:"🧠 ما يتذكره {Na} عنك",memForget:"انسَ كل شيء",memNote:"محفوظ على هذا الجهاز فقط.",report:"⚑ إبلاغ",reportQ:"الإبلاغ عن رد الذكاء الاصطناعي هذا (مسيء أو ضار أو خاطئ)؟ سيُرسل نص الرد إلى المطوّر.",reportOk:"شكرًا! تم إرسال البلاغ.",agree:"حسنًا، ابدأ",fix:"الأفضل:",tr:"الترجمة",err:"{Na} غير متاح الآن. تحقّق من الاتصال وحاول مرة أخرى.",limit:"يكفي حديثًا لهذا اليوم 🙂 عد غدًا!",limitHead:"يكفي حديثًا لهذا اليوم 🙂",limitAt:"يعود الوصول {t}.",netLimit:"أرسلت شبكة الواي فاي هذه الكثير من الطلبات اليوم 🙂",slowIn:"رسائل كثيرة في دقيقة واحدة. انتظر {s} ثانية ثم أرسل مرة أخرى.",slow:"رسائل كثيرة في دقيقة واحدة. انتظر قليلًا ثم أرسل مرة أخرى.",
  askTitle:"اسأل {Na} · AI",askSub:"الهولندية، الإنجليزية، الفرنسية",askIntro:"مرحبًا! أنا {Na}. اسألني عن القواعد أو الكلمات أو الترجمة أو النطق، أو اطلب تمرينًا.",askPh:"سؤالك…",send:"إرسال",ex:"أمثلة (اضغط للاستماع)",
  chips:{nl:["متى نستخدم «de» ومتى «het»؟","اشرح القلب: «Om 7 uur sta ik op»","كيف يُصاغ الـ perfectum؟","أعطني تمرينًا على «zijn»"],en:["متى «do» ومتى «does»؟","ما الفرق بين «a» و«the»؟","كيف يُصاغ الماضي البسيط؟","أعطني تمرينًا على «to be»"],fr:["متى «le» ومتى «la»؟","كيف يُصرَّف «être»؟","ما معنى «septante» و«nonante»؟","أعطني تمرينًا على «avoir»"]}}};
const lexiName=o=>typeof o==="string"?o.replace(/\{Пітера\|Дафну\}/g,"Lexi").replace(/\{([^{}|]*)\|([^{}|]*)\}/g,(_,m)=>m).replace(/\{N[ua]?\}/g,"Lexi"):Array.isArray(o)?o.map(lexiName):o&&typeof o==="object"?Object.fromEntries(Object.entries(o).map(([k,v])=>[k,typeof v==="function"?v:lexiName(v)])):o;
const aiU=()=>lexiName(AI_UI[uiLang]||AI_UI.en);
// Text for a 429: says when the learner can write again (minute limit: seconds; daily limit: local time of the reset).
function aiLimitText(err){
 const u=aiU(),w=err&&(err.wait||LerenAICoach.wait(err.data));
 if(!w)return u.limit;
 if(w.kind==="minute")return w.seconds?u.slowIn.replace("{s}",String(Math.min(60,w.seconds))):u.slow;
 if(!w.at)return w.kind==="network"?u.netLimit:u.limit;
 const base=w.kind==="network"?u.netLimit:u.limitHead;
 const day=w.at.toDateString()===new Date().toDateString()?0:1,t=w.at.toLocaleTimeString(uiLang==="uk"?"uk-UA":uiLang==="fr"?"fr-BE":uiLang==="ar"?"ar":"en-GB",{hour:"2-digit",minute:"2-digit"});
 const words={uk:["сьогодні о ","завтра о "],en:["today at ","tomorrow at "],fr:["aujourd'hui à ","demain à "],ar:["اليوم الساعة ","غدًا الساعة "]}[uiLang]||["",""];
 return base+" "+u.limitAt.replace("{t}",words[day]+t);
}
// What the tutor knows about the learner (learning data only, read from this device): level, topic, weak words, recent mistakes.
function aiProfile(){
 const u=getUI(),k=x=>{const s=store[x.id];return s?s.wrong-s.correct/2:0};
 // A1.1 learners only get A1.1 words; A1.2 builds on A1.1, so its learners may get words from both courses.
 const scope=curLevel==="a11"?levelItems("a11"):allItems();
 const weak=scope.filter(x=>store[x.id]&&store[x.id].wrong>0&&x[targetLang]).sort((a,b)=>k(b)-k(a)).slice(0,8).map(x=>x[targetLang]);
 const mistakes=targetLang==="nl"?lsGet("leren_mistakes",[]).slice(0,5).map(m=>m.nl):[];
 const topic=tab==="all"?((u.cats||{})[currentCat]||""):String((u.tabs||{})[tab]||tab).replace(/^\d+\.\s*/,"");
 const review=dueItems(curLevel).filter(x=>x[targetLang]).slice(0,8).map(x=>x[targetLang]);
 const mastered=scope.filter(x=>stateFor(x.id).known&&x[targetLang]).slice(0,8).map(x=>x[targetLang]);
 return {level:curLevel,topic,learned:learnedCount(curLevel),weak,mistakes,review,mastered};
}
// Report an AI answer (Google Play AI-generated content policy): the text goes to the worker log.
async function aiReport(text,mode){
 const g=aiU();if(!confirm(g.reportQ))return;
 await lexi().report(lexiCtx(),mode,text);
 toast(g.reportOk,true);
}
// Memory between conversations: short notes about the learner, written by the tutor, kept only on this device.
const aiMemory=()=>String(lsGet("leren_ai_memory","")||"");
// "Forget" bumps a revision: an answer that was already on its way is dropped, and the messages said before
// forgetting are no longer used to write notes (only what is said after it).
const aiMemRev=()=>Number(lsGet("leren_ai_memrev",0))||0;
function aiForget(){lsSet("leren_ai_memory","");lsSet("leren_ai_memrev",aiMemRev()+1);if(gState&&Array.isArray(gState.msgs)){gState.memoFrom=gState.msgs.length;gState.memoAt=gState.msgs.filter(m=>m.role==="user").length}}
async function aiRemember(s){
 const msgs=s.msgs.slice(s.memoFrom||0),uc=s.msgs.filter(m=>m.role==="user").length;
 if(s.memoBusy||uc<=(s.memoAt||0)||!AI_ENDPOINT||!msgs.some(m=>m.role==="user"))return;
 s.memoBusy=true;s.memoAt=uc;const rev=aiMemRev();
 const mem=await lexi().memo(lexiCtx(s),msgs,aiMemory());if(typeof mem==="string"&&lsGet("leren_ai_consent18",false)&&rev===aiMemRev())lsSet("leren_ai_memory",mem);
 s.memoBusy=false;
}
function aiMemoryBox(rerender){
 const mem=aiMemory();if(!mem)return null;const g=aiU();
 const d=el("details","ai-mem");d.append(el("summary","",g.memT),el("p","",mem),el("small","",g.memNote));
 const f=el("button","btn",g.memForget);f.type="button";f.onclick=()=>{aiForget();rerender()};d.appendChild(f);return d;
}
// Voice input: send the other transcriptions too, so the tutor can guess what was really said.
const aiMsgs=msgs=>msgs.slice(-12).map(m=>({role:m.role,content:m.alts&&m.alts.length>1?m.content+"\n[spoken; other possible transcriptions: "+m.alts.slice(1,4).join(" | ")+"]":m.content}));
function aiConsent(title,go,ask){
 if(lsGet("leren_ai_consent18",false))return true; // AI chat is for adults: consent includes 18+
 {const g=aiU(),card=gHead(title,"");const h=el("div","st-head");const av=el("div","st-av");av.innerHTML=lexiAv();h.append(av,el("div","st-say",ask&&g.askIntro?g.askIntro:g.intro));card.appendChild(h);
  const box=el("div","ai-consent");box.append(el("h3","",g.consentT),el("p","",g.consent));const age=el("label","ai-age");const cb=el("input");cb.type="checkbox";age.append(cb,el("span","",g.adult));box.appendChild(age);const ok=el("button","btn primary",g.agree);ok.disabled=true;cb.onchange=()=>{ok.disabled=!cb.checked};ok.onclick=()=>{if(!cb.checked)return;lsSet("leren_ai_consent18",true);go()};box.appendChild(ok);card.appendChild(box);return false}
}
function aiStart(scene,scenario){ // TEST-032: conversations open the Lexi chat; the A1.1 mock speaking exam keeps its own screen
 if(!(scene&&scene.id==="exam11"))return lexiOpen(scene?"roleplay":scenario||"free",scene?{scene:scene.id}:{});
 return aiStartExam(scene,scenario)}
function aiStartExam(scene,scenario){
 gState={lexiRetry:()=>aiStartExam(scene,scenario)};if(lexiBlocked(aiTitle()))return;
 if(!aiConsent(aiTitle(),()=>aiStartExam(scene,scenario)))return;
 const sid=scene&&scene.id,style=scenario==="speaking"?"slow":scenario==="free"?"talk":["talk","teacher","slow"].includes(lsGet("leren_ai_style","teacher"))?lsGet("leren_ai_style","teacher"):"teacher";
 gState={chat:true,msgs:[],busy:false,draft:"",target:targetLang,lang:uiLang,view,scene:sid&&(sid!=="exam11"||targetLang==="nl")?sid:null,fromExam:!!(scene&&scene.fromExam),style};
 if(gState.scene==="exam11"&&window.EXAM11&&EXAM11.speakScript){
  const saved=!scene.fresh&&lsGet("leren_exam11_ai",null);
  if(saved&&saved.exam&&!saved.exam.done&&Array.isArray(saved.msgs)&&saved.msgs.length){gState.exam=saved.exam;gState.msgs=saved.msgs;aiRender();toast(uiLang==="uk"?"Продовжуємо з того місця, де ти зупинився":"Continuing where you stopped");return}
  gState.exam={list:EXAM11.speakScript(),i:0,tries:0,done:false};try{localStorage.removeItem("leren_exam11_ai")}catch(e){}
 }
 aiRender();aiSend(null);
}
function aiRender(){
 const g=aiU(),s=gState;if(!aiCurrent(s))return;const card=gHead(aiTitle(),g.sub[targetLang]||g.sub.nl);card.classList.add("ai-chat-card");if(s.exam)card.classList.add("lexi-b"); // TEST-033: AI exam in the Concept B look
 if(s.scene&&SCENE_ART[s.scene]){const b=el("div","st-banner sm");b.innerHTML=sceneArt(s.scene);card.appendChild(b)}
 if(s.exam){const ex=s.exam,n=ex.list.length,cur=ex.list[Math.min(ex.i,n-1)];const p=el("p","ex-progress",ex.done?(uiLang==="uk"?"✅ Пробний іспит завершено":"✅ Mock exam finished"):(uiLang==="uk"?"Тема ":"Topic ")+cur.ti+"/6 · "+cur.tn+" · "+(uiLang==="uk"?"питання ":"question ")+(ex.i+1)+"/"+n);if(!ex.done&&s.msgs.length>2){const rs=el("button","ex-restart",uiLang==="uk"?"↺ Почати заново":"↺ Start over");rs.type="button";rs.onclick=()=>aiStart({id:"exam11",fromExam:true,fresh:true});p.appendChild(rs)}card.appendChild(p);$("barfill").style.width=Math.round((ex.done?n:ex.i)/n*100)+"%"}
 if(!s.exam){
  const labels={uk:["Стиль спілкування","💬 Вільна розмова","👨‍🏫 Викладач","🐢 Повільна практика"],en:["Conversation style","💬 Free talk","👨‍🏫 Teacher","🐢 Slow practice"],fr:["Style de conversation","💬 Conversation libre","👨‍🏫 Professeur","🐢 Pratique lente"],ar:["أسلوب المحادثة","💬 محادثة حرة","👨‍🏫 المعلم","🐢 تدريب بطيء"]};
  const words=labels[uiLang]||labels.en,wrap=el("div","row ai-style-row"),lab=el("label","",words[0]+" "),sel=el("select","ai-style-select");
  [["talk",words[1]],["teacher",words[2]],["slow",words[3]]].forEach(([value,title])=>{const opt=el("option","",title);opt.value=value;sel.appendChild(opt)});
  sel.value=["talk","teacher","slow"].includes(s.style)?s.style:"teacher";sel.disabled=!!(s.busy||s.helpBusy);
  sel.setAttribute("aria-label",words[0]);sel.onchange=()=>{if(s.busy||s.helpBusy)return;s.style=sel.value;lsSet("leren_ai_style",s.style);s.styleNotice=({uk:"Режим змінено. Наступна відповідь буде в новому стилі.",en:"Style changed. The next reply will use this style.",fr:"Style modifié. La prochaine réponse utilisera ce style.",ar:"تم تغيير النمط. ستستخدم الإجابة التالية هذا النمط."})[uiLang]||"Style changed";aiRender()};
  lab.appendChild(sel);wrap.appendChild(lab);card.appendChild(wrap);if(s.styleNotice){const note=el("p","ai-style-notice",s.styleNotice);note.setAttribute("role","status");card.appendChild(note)}
 }
 const chat=el("div","g-chat ai-chat");
 s.msgs.forEach(m=>{
  if(m.role==="user"){const b=el("div","g-bub me");b.appendChild(tgt(el("span","",m.content)));chat.appendChild(b);
   if(m.fix&&(s.exam||s.style!=="talk")){const f=el("div","ai-fix");f.append(el("small","",g.fix));const c=tgt(el("b","",m.fix.corrected));c.onclick=()=>say(m.fix.corrected);f.append(c);if(m.fix.explanation)f.append(el("span","",m.fix.explanation));const practise=el("button","btn",LerenAICoach.tr("practise",uiLang));practise.type="button";practise.disabled=!!(s.busy||s.helpBusy||s.failed);practise.onclick=()=>{if(!aiCurrent(s)||s.busy||s.helpBusy)return;s.practice={corrected:m.fix.corrected,draft:"",status:""};s.help=null;aiRender()};f.appendChild(practise);chat.appendChild(f)}
  }else{const row=el("div","ai-row");const av=el("div","st-av xs");av.innerHTML=lexiAv();const col=el("div","ai-col");
   const b=el("button","g-bub them");b.type="button";b.appendChild(tgt(el("span","",m.content)));b.onclick=()=>say(m.content); // tap = listen
   col.appendChild(b);
   const acts=el("div","ai-acts");
   if(m.tr){const tr=el("em","",m.tr);tr.hidden=!m.showTr;b.appendChild(tr)}
   const tl=aiTrLabels(s,g),translate=el("button","ai-tr",m.tr?(m.showTr?tl.hide:tl.show):tl.act);
   translate.type="button";translate.disabled=!!m.translating;translate.setAttribute("aria-expanded",m.showTr?"true":"false");
   translate.onclick=()=>{if(m.tr){m.showTr=!m.showTr;aiRender()}else aiTranslate(m)};acts.appendChild(translate);
   if(m.translateError)acts.appendChild(el("small","st-fb bad",tl.err))
   const fl=el("button","ai-tr ai-flag",g.report);fl.type="button";fl.onclick=()=>aiReport(m.content+(m.tr?"\n("+m.tr+")":""),"chat");acts.appendChild(fl);col.appendChild(acts)
   row.append(av,col);chat.appendChild(row)}
 });
 if(s.busy){const row=el("div","ai-row lexi-thinking");row.setAttribute("role","status");row.setAttribute("aria-label",({uk:"Lexi думає…",en:"Lexi is thinking…",fr:"Lexi réfléchit…",ar:"Lexi يفكّر…"})[uiLang]||"Lexi is thinking…");const av=el("div","st-av xs");av.innerHTML=lexiAv();row.append(av,el("div","g-bub them ai-typing","• • •"));chat.appendChild(row)}
 {const mb0=aiMemoryBox(aiRender);if(mb0)card.appendChild(mb0)}card.appendChild(chat);
 if(s.err)card.appendChild(el("p","st-fb bad",s.err));
 if(!(s.exam&&s.exam.done))LerenAICoach.tools(card,s,{lang:uiLang,target:targetLang,limit:s.limitText||g.limit,message:code=>["offline","beta","unavailable","refusal","off","tooLong","format"].includes(code)?lexi().message(code,uiLang):"",retry:()=>aiSend(null),
  edit:()=>{if(s.pendingUser&&s.msgs.at(-1)===s.pendingUser){s.msgs.pop();s.draft=s.pendingUser.content;s.pendingUser=null}s.failed=false;s.errorCode="";aiRender()},
  help:corrected=>aiHelp(corrected),use:text=>{s.draft=text;s.practice=null;s.help=null;aiRender()},close:()=>{s.practice=null;s.help=null;aiRender()}});
 if(s.exam&&s.exam.done){const row=el("div","row");const a=el("button","btn primary",uiLang==="uk"?"🔁 Пройти ще раз":"🔁 Again");a.type="button";a.onclick=()=>aiStart({id:"exam11",fromExam:true,fresh:true});const h=el("button","btn",uiLang==="uk"?"← Іспит":"← Exam");h.type="button";h.onclick=()=>{aiRemember(s);gStop();EXAM11.open()};row.append(a,h);card.appendChild(row);return}
 const mb=micBox(alts=>aiSend(alts[0],alts),{edit:true});const f=mb.querySelector(".g-type");if(f){f.hidden=false;f.classList.add("ai-type");
  const tb=mb.querySelector(".g-mic-row .btn:not(.g-mic-btn)");if(tb)tb.hidden=true;
  const inp=f.querySelector("input");if(inp){inp.value=s.draft||"";inp.maxLength=300;inp.addEventListener("input",()=>{s.draft=inp.value})}
  if(inp)inp.placeholder=({uk:"Напиши повідомлення…",en:"Type a message…",fr:"Écris un message…",ar:"اكتب رسالة…"})[uiLang]||"Type a message…";
  const sb=f.querySelector("button[type=submit]");if(sb){sb.textContent="➤";sb.setAttribute("aria-label",({uk:"Надіслати",en:"Send",fr:"Envoyer",ar:"إرسال"})[uiLang]||"Send")}}
 for(const c of mb.querySelectorAll("button,input"))c.disabled=!!(s.busy||s.helpBusy||s.failed||s.practice);
 mb.classList.add("ai-compose-dock");card.appendChild(mb);
 const key=s.msgs.length+(s.busy?"b":"");if(s.seen!==key){s.seen=key;requestAnimationFrame(()=>{if(!aiCurrent(s)||!mb.isConnected)return;const dock=document.querySelector(".modes-wrapper");const dockTop=dock?dock.getBoundingClientRect().top:innerHeight;const bottom=Math.min(dockTop,innerHeight)-16;const rect=mb.getBoundingClientRect();if(rect.bottom>bottom)window.scrollBy({top:rect.bottom-bottom,behavior:"smooth"})})}
}
function aiExamSave(s){ // keep the mock exam on this device so the learner can leave and continue later
 if(!s||!s.exam)return;try{if(s.exam.done){localStorage.removeItem("leren_exam11_ai");return}
  lsSet("leren_exam11_ai",{exam:s.exam,msgs:s.msgs.slice(-60).map(m=>({role:m.role,content:m.content,tr:m.tr||"",fix:m.fix||null}))})}catch(e){}
}
function aiExamStep(s){ // the exact question for this turn of the mock speaking exam
 const ex=s.exam;if(!ex)return undefined;const L=ex.list;
 if(!s.msgs.some(m=>m.role==="user"))return{first:true,next:L[0].q};
 const cur=L[ex.i],nxt=L[ex.i+1];
 if(!cur)return undefined;
 return nxt?{cur:cur.q,next:nxt.q,retry:ex.tries>=1}:{cur:cur.q,end:true};
}
function aiCurrent(s){return !!s&&s.chat&&gState===s&&view===s.view&&s.target===targetLang&&s.lang===uiLang}
async function aiHelp(corrected){ // "I don't know what to answer": one hint + one editable example, never sent automatically
 const s=gState;if(!aiCurrent(s)||s.busy||s.helpBusy||s.failed)return;
 const question=[...s.msgs].reverse().find(m=>m.role==="assistant")?.content;if(!question&&!corrected)return;
 s.helpBusy=true;s.helpError=false;aiRender();
 const profile=aiProfile(),target=s.target,lang=s.lang;
 try{
  const data=await lexi().send("lesson",lexiCtx(s,{question}),[{role:"user",content:LerenAICoach.helpPrompt({target,question,corrected})}],{learning:profile,memory:aiMemory()});
  if(!aiCurrent(s))return;
  s.help={answer:data.answer,examples:LerenAICoach.examples(data,target)};
 }catch(e){if(!aiCurrent(s))return;s.helpError=true}
 finally{s.helpBusy=false;if(aiCurrent(s))aiRender()}
}
// TEST-042: «Translate», or «Explain simply» when the interface language is the studied one
function aiTrLabels(s,g){const c=lexi().context(lexiCtx(s)),u=c.ui,same=c.explain===c.target,err={uk:"Не вдалося. Спробуй ще раз.",en:"Failed. Try again.",fr:"Échec. Réessaie.",ar:"فشل. حاول مرة أخرى."}[u];
 if(!same)return{act:u==="uk"?"🇺🇦 Перекласти українською":{en:"Translate",fr:"Traduire",ar:"ترجمة"}[u],show:g.trShow,hide:g.trHide,err};
 const a={uk:"Поясни простіше",en:"Explain simply",fr:"Explique plus simplement",ar:"اشرح ببساطة أكثر"}[u];return{act:a,show:a,hide:{uk:"Сховати",en:"Hide",fr:"Masquer",ar:"إخفاء"}[u],err}}
async function aiTranslate(m){
 const s=gState;if(!aiCurrent(s)||m.translating)return;
 m.translating=true;m.translateError=false;aiRender();
 try{
  // Into the explanation language; same as the studied one (TEST-041): the text again in simpler words.
  const ctx=lexiCtx(s),c=lexi().context(ctx),name={uk:"Ukrainian",en:"English",fr:"French",ar:"Arabic"}[c.explain]||"Ukrainian",from={nl:"Dutch",en:"English",fr:"French"}[c.target]||"Dutch";
  const data=await lexi().send("grammar",ctx,[{role:"user",content:(c.explain===c.target?"Rewrite the following "+from+" text in very simple "+name+" words (A1). Output only the simpler text in the answer field, with no explanation: ":"Translate the following "+from+" text completely into "+name+". Output only the "+name+" translation in the answer field, with no explanation: ")+String(m.content).slice(0,400)}]);
  if(!aiCurrent(s))return;
  m.tr=data.answer.trim().slice(0,1500);m.showTr=true;
 }catch(e){if(aiCurrent(s))m.translateError=true}
 finally{m.translating=false;if(aiCurrent(s))aiRender()}
}
async function aiSend(text,alts){
 const s=gState;if(!aiCurrent(s)||s.busy||s.helpBusy||s.practice)return;
 const typed=typeof text==="string"?text.trim().slice(0,300):"";
 if(typeof text==="string"&&!typed)return;
 if(typed){if(s.failed)return;const user={role:"user",content:typed,alts:alts||null};s.msgs.push(user);s.pendingUser=user;s.draft="";s.help=null}
 s.styleNotice=""; s.busy=true;s.failed=false;s.errorCode="";s.err="";aiRender();
 const target=s.target,lang=s.lang;
 try{
  // 30 s timeout; on failure the message stays and can be retried (no duplicate) or edited
  const j=await lexi().send(s.scene?"roleplay":s.style==="slow"?"speaking":"free",lexiCtx(s),s.msgs,{style:s.exam?"exam":s.style,exam:aiExamStep(s),scene:s.scene,learning:aiProfile(),memory:aiMemory()});
  if(!aiCurrent(s))return;
  const reply=j.reply;
  const lastUser=s.pendingUser;
  if(lastUser&&(s.exam||s.style!=="talk"||j.correction&&j.correction.severity==="major")&&j.correction&&j.correction.has_error===true&&gNorm(j.correction.corrected)!==gNorm(lastUser.content)){lastUser.fix={corrected:j.correction.corrected,explanation:j.correction.explanation};if(target==="nl")logMistake(lastUser.fix.corrected,lastUser.fix.explanation)}
  if(s.exam&&lastUser){const ex=s.exam,err=!!(j.correction&&j.correction.has_error);if(err&&ex.tries<1)ex.tries++;else{ex.i++;ex.tries=0;if(ex.i>=ex.list.length)ex.done=true}}
  s.msgs.push({role:"assistant",content:reply,tr:j.translation,verdict:j.verdict});s.pendingUser=null;s.busy=false;aiExamSave(s);aiRender();say(reply);
  const uc=s.msgs.filter(m=>m.role==="user").length;if(uc===5)gameDone("ai",30);
  if(uc>=2&&uc%3===2)aiRemember(s);
 }catch(e){s.busy=false;if(!aiCurrent(s))return;s.failed=true;s.errorCode=e.code||"network";s.limitText=e.code==="limit"||e.code==="slow"?aiLimitText(e):"";s.limitDaily=e.code==="limit";aiRender()}
}
// ========== ASK {N}: questions about Dutch, English or French, answered in the interface language ==========
function sayIn(text,lang,auto=false){ // examples may be in another language than the one being studied
 if(lang===targetLang)return say(text,null,null,1,auto,"lexi");
 // TEST-053: through the audio manager too (one sound at a time, recorded clip first, the device voice of THAT language)
 return LerenAudio.play(text,{lang,auto,kind:"lexi"});
}
function askStart(opts){ // TEST-032: questions open the Lexi chat; the exam writing check (focus exam11 / exam12) keeps its own screen
 if(!(opts&&opts.focus))return lexiOpen(opts&&opts.scenario==="lesson"?"lesson":"grammar",{...(opts&&opts.lexiCtx||{}),send:opts&&opts.send});
 return askStartExam(opts)}
function askStartExam(opts){
 const g=aiU();gState={lexiRetry:()=>askStartExam(opts)};if(lexiBlocked(g.askTitle))return;if(!aiConsent(g.askTitle,()=>askStartExam(opts),true))return;
 gState={ask:true,msgs:[],busy:false,focus:opts&&opts.focus||null,scenario:opts&&opts.scenario==="lesson"?"lesson":"grammar",lexiCtx:opts&&opts.lexiCtx||null,fromExam:opts&&opts.focus==="exam11"?"EXAM11":opts&&opts.focus==="exam12"?"EXAM12":false};askRender();
 if(opts&&opts.send)askSend(opts.send);
}
function askRender(){
 const g=aiU(),s=gState,card=gHead(g.askTitle,g.askSub);if(s.fromExam)card.classList.add("lexi-b"); // TEST-033: exam writing check in the Concept B look
 const chat=el("div","g-chat ai-chat");
 const intro=el("div","ai-row");const av0=el("div","st-av xs");av0.innerHTML=lexiAv();intro.append(av0,el("div","g-bub them ai-ans",g.askIntro));chat.appendChild(intro);
 s.msgs.forEach(m=>{
  if(m.role==="user"){chat.appendChild(el("div","g-bub me ai-ans",m.content));return}
  const row=el("div","ai-row");const av=el("div","st-av xs");av.innerHTML=lexiAv();
  const b=el("div","g-bub them ai-ans",m.content.replace(/\s+•\s*/g,"\n• "));
  if(m.examples&&m.examples.length){const ex=el("div","ai-ex");ex.appendChild(el("small","",g.ex));
   m.examples.forEach(e=>{const x=el("button");x.type="button";const t=el("b","","🔊 "+e.text);t.lang=e.lang;t.dir="ltr";x.append(t);if(e.translation)x.append(el("span","",e.translation));x.onclick=()=>sayIn(e.text,e.lang);ex.appendChild(x)});
   b.appendChild(ex)}
  const fl=el("button","ai-tr ai-flag",g.report);fl.type="button";fl.onclick=()=>aiReport(m.content,"ask");b.appendChild(fl);
  row.append(av,b);chat.appendChild(row);
 });
 if(s.busy){const row=el("div","ai-row lexi-thinking");row.setAttribute("role","status");row.setAttribute("aria-label",({uk:"Lexi думає…",en:"Lexi is thinking…",fr:"Lexi réfléchit…",ar:"Lexi يفكّر…"})[uiLang]||"Lexi is thinking…");const av=el("div","st-av xs");av.innerHTML=lexiAv();row.append(av,el("div","g-bub them ai-typing","• • •"));chat.appendChild(row)}
 {const mb0=aiMemoryBox(askRender);if(mb0)card.appendChild(mb0)}card.appendChild(chat);
 if(s.err)card.appendChild(el("p","st-fb bad",s.err));
 if(!s.msgs.length){const chips=el("div","ai-chips");((s.focus==="exam11"&&window.EXAM11&&EXAM11.chips())||(s.focus==="exam12"&&window.EXAM12&&EXAM12.chips())||g.chips[targetLang]||g.chips.nl).forEach(q=>{const c=el("button","btn ai-chip",q);c.type="button";c.onclick=()=>askSend(q);chips.appendChild(c)});card.appendChild(chips)}
 const form=el("form","g-type");const inp=el("input");inp.type="text";inp.autocomplete="off";inp.maxLength=s.focus==="exam11"?1600:600;inp.placeholder=g.askPh;inp.setAttribute("aria-label",g.askPh);if(s.askDraft){inp.value=s.askDraft;s.askDraft=""}
 const ok=el("button","btn primary",g.send);ok.type="submit";ok.disabled=s.busy;form.append(inp,ok);
 form.onsubmit=e=>{e.preventDefault();if(!inp.value.trim())return;const a=s.askAlts&&s.askAlts[0]===inp.value?s.askAlts:null;s.askAlts=null;askSend(inp.value,a)};
 if(window.SpeechRecognition||window.webkitSpeechRecognition){ // questions are asked in the interface language
  const gg=gU(),st=el("p","g-heard"),mic=el("button","btn g-mic-btn",gg.mic);mic.type="button";mic.disabled=s.busy;
  mic.onclick=()=>{if(mic.classList.contains("rec")){gRec&&gRec.stop&&gRec.stop();return}
   mic.textContent=gg.listening+" ⏹";mic.classList.add("rec");
   listenOnce(alts=>{mic.disabled=false;mic.textContent=gg.mic;mic.classList.remove("rec");inp.value=alts[0];s.askAlts=alts;st.textContent=({uk:"Перевір текст: виправ, якщо треба, і натисни «Надіслати»",en:"Check the text, fix it if needed, then tap Send",fr:"Vérifie le texte, corrige-le si besoin, puis touche Envoyer",ar:"تحقّق من النص وصحّحه إن لزم ثم اضغط إرسال"})[uiLang]||"";setTimeout(()=>{try{inp.focus()}catch(e){}},30)},
    err=>{mic.disabled=false;mic.textContent=gg.mic;mic.classList.remove("rec");st.textContent=(err==="not-allowed"||err==="service-not-allowed")?gg.micDenied:gg.tryAgain},
    {uk:"uk-UA",en:"en-GB",fr:"fr-BE",ar:"ar-SA"}[uiLang]||"uk-UA")};
  const row=el("div","row g-mic-row");row.appendChild(mic);card.append(row,st)}
 card.appendChild(form);
 const last=chat.lastElementChild;if(last&&s.msgs.length)last.scrollIntoView({block:"nearest"});
}
async function askSend(text,alts){
 const s=gState;if(s.busy||!s.ask)return;s.msgs.push({role:"user",content:String(text).trim().slice(0,s.focus==="exam11"?1600:600),alts:alts||null});
 s.busy=true;s.err="";askRender();
 try{
  const j=await lexi().send(s.scenario||"grammar",lexiCtx(s),s.msgs,{focus:s.focus||undefined,learning:aiProfile(),memory:aiMemory()});
  if(gState!==s)return;
  s.msgs.push({role:"assistant",content:j.answer,examples:j.examples});s.busy=false;askRender();
  if(s.msgs.filter(m=>m.role==="user").length===3)gameDone("ask",15);
 }catch(e){if(gState!==s)return;const lost=s.msgs.pop();s.busy=false;s.askDraft=lost&&lost.role==="user"?lost.content:"";s.err=e.code==="limit"||e.code==="slow"?aiLimitText(e):lexi().message(e.code,uiLang);askRender()}
}
function renderMistakes(box){
 if(window.LerenSmartUI&&window.LerenSmart){try{LerenSmartUI.notebook(box,smartApi());return}catch(e){}}
 const m=lsGet("leren_mistakes",[]);box.replaceChildren(el("h3","",stU().mistakes));
 if(!m.length){box.appendChild(el("p","st-own",stU().mistakesNone));return}
 const list=el("div","pv-list");m.slice(0,6).forEach(x=>{const r=el("button","pv-row mk");r.type="button";const n=tgt(el("strong","","🔊 "+x.nl));r.append(n,el("span","",x.why||""));r.onclick=()=>say(x.nl);list.appendChild(r)});box.appendChild(list);
}
// TEST-057A: what the smart UI may use. Answers go through the same path as a lesson (XP, schedule, skills): no second
// XP or progress system. Grammar topics come from the existing slips; mini-lesson results are logged as slips too.
const SMART_SLIP={hebzijn:"perfectum",perfectum:"perfectum",omdat:"omdat",want:"omdat",inversie:"grammatica",modaal:"werkwoorden",scheidbaar:"scheidbaar",meervoud:"meervoud",klinkers:"klinkers",adjectief:"grammatica",dehet:"grammatica"};
function smartApi(){return {lang:uiLang,level:curLevel,get:lsGet,set:lsSet,say:t=>say(t),day:dayStr,
 items:()=>levelItems(curLevel).filter(x=>x&&x.id&&x.nl&&!x.gap).map(x=>({id:x.id,nl:shown(x),tr:meaningFor(x),level:curLevel})),
 state:id=>store[id]||{},
 answer:(id,ok)=>{if(!store[id]&&!levelItems(curLevel).some(x=>x.id===id))return;const s=stateFor(id);s.seen++;skillLog("lezen",ok);if(ok)addXP(xpForCorrect(s));srsUpdate(s,ok,id);saveStore();updateStats()},
 topics:()=>{try{return LerenSmart.weakTopics(LerenMerge.slipsView(slipsStore())[curLevel]||{})}catch(e){return []}},
 slip:(key,r)=>{const tag=SMART_SLIP[key];if(!tag||!r)return;for(let i=0;i<r.total;i++)slipLog(tag,i<r.right)}}}

// ========== ACCOUNT (optional): Google or e-mail sign-in; progress and settings synced to Firestore users/{uid} ==========
// Without signing in nothing changes. Firebase is loaded only when the user signs in (or signed in before on this device).
const FB_SDK="https://www.gstatic.com/firebasejs/10.12.2/";
// TEST-024: UI and sync requests get a deadline: a stalled connection ends in the caller's error path instead of hanging.
function fetchT(url,opts={},ms=20000){const c=new AbortController();setTimeout(()=>c.abort(),ms);return fetch(url,{...opts,signal:c.signal})}
// App Check: proves to Firestore that a request comes from lerenbe.com (loaded only then); no token within 5 s → sent without it.
const APPCHECK_KEY="6Lct5RYuAAAAABhPFLfNjJzc-QTy4hleZyGPAQHV";
const onLerenbe=()=>/(^|\.)lerenbe\.com$/.test(location.hostname);
// Every named Firebase app gets its own App Check instance on lerenbe.com, so the Auth SDK (sign-in, token refresh) sends
// the X-Firebase-AppCheck header too. Without it Firebase counts all Authentication requests as unverified.
async function fbApp(a,name){
 prodOnly();
 const app=a.initializeApp({apiKey:PUSH_CONFIG.apiKey,authDomain:"leren-be.firebaseapp.com",projectId:PUSH_CONFIG.projectId,appId:"1:533895640416:web:770d52f1926e13a186da05"},name);
 if(!onLerenbe())return app;
 try{const c=await import(FB_SDK+"firebase-app-check.js");
  return Object.assign(app,{_ac:{c,ac:c.initializeAppCheck(app,{provider:new c.ReCaptchaEnterpriseProvider(APPCHECK_KEY),isTokenAutoRefreshEnabled:true})}})}
 catch(e){return app}
}
let appCheckP=null;
function appCheckHeaders(h){
 if(!prodServices())return Promise.resolve(h);
 if(!appCheckP)appCheckP=import(FB_SDK+"firebase-app.js").then(a=>fbApp(a,"appcheck")).then(app=>{if(!app._ac)throw new Error("App Check unavailable");return app._ac}).catch(e=>{appCheckP=null;throw e});
 const tok=appCheckP.then(({c,ac})=>c.getToken(ac,false)).then(r=>r.token);
 return Promise.race([tok,new Promise(r=>setTimeout(()=>r(""),5000))]).catch(()=>"").then(t=>t?{...h,"X-Firebase-AppCheck":t}:h);
}
const ACCT_UI={
 uk:{label:"Акаунт (необов’язково)",out:"Прогрес і налаштування на всіх пристроях. Пам’ять AI лишається тільки на цьому пристрої. Без входу все працює як і раніше.",signIn:"Увійти через Google",synced:"синхронізовано",never:"ще не синхронізовано",emailIn:"Увійти через e-mail",emailQ:"Твоя e-mail адреса:",emailSent:"Лист із посиланням для входу надіслано на {e}. Відкрий його на цьому пристрої.",emailAgain:"Підтвердь e-mail, на який прийшов лист:",signOut:"Вийти",del:"Видалити акаунт",
  delQ:"Видалити акаунт і всі дані в хмарі? Прогрес на цьому пристрої залишиться.",deleted:"Акаунт і дані в хмарі видалено.",err:"Не вдалося. Перевір інтернет і спробуй ще раз.",
  keepQ:"В акаунті вже є прогрес: {c} балів. На цьому пристрої: {l} балів.\n\nOK: взяти прогрес з акаунта.\nСкасувати: залишити прогрес цього пристрою (він замінить дані в акаунті).",delLink:"Щоб видалити акаунт, підтвердь, що це ти: ми надіслали посилання на {e}. Відкрий його на цьому пристрої.",delCancel:"Видалення скасовано. Нічого не видалено.",delAgain:"Дані з хмари видалено, але сам акаунт ще ні. Натисни «Видалити акаунт» ще раз.",delPending:"Видалення не завершено: натисни «Видалити акаунт» ще раз."},
 en:{label:"Account (optional)",out:"Progress and settings on all your devices. The AI memory stays on this device only. Without it everything works as before.",signIn:"Sign in with Google",synced:"synced",never:"not synced yet",emailIn:"Sign in with e-mail",emailQ:"Your e-mail address:",emailSent:"A sign-in link was sent to {e}. Open it on this device.",emailAgain:"Confirm the e-mail address the link was sent to:",signOut:"Sign out",del:"Delete account",
  delQ:"Delete your account and all cloud data? Progress on this device stays.",deleted:"Account and cloud data deleted.",err:"That didn't work. Check your connection and try again.",
  keepQ:"Your account already has progress: {c} points. This device: {l} points.\n\nOK: use the progress from your account.\nCancel: keep this device's progress (it will replace the account data).",delLink:"To delete your account, confirm it’s you: we sent a link to {e}. Open it on this device.",delCancel:"Deletion cancelled. Nothing was deleted.",delAgain:"Your cloud data is deleted, but the account isn’t yet. Tap “Delete account” again.",delPending:"Deletion isn’t finished: tap “Delete account” again."},
 fr:{label:"Compte (facultatif)",out:"Progression et réglages sur tous tes appareils. La mémoire de l’IA reste uniquement sur cet appareil. Sans compte, tout fonctionne comme avant.",signIn:"Se connecter avec Google",synced:"synchronisé",never:"pas encore synchronisé",emailIn:"Se connecter par e-mail",emailQ:"Ton adresse e-mail :",emailSent:"Un lien de connexion a été envoyé à {e}. Ouvre-le sur cet appareil.",emailAgain:"Confirme l’adresse e-mail qui a reçu le lien :",signOut:"Se déconnecter",del:"Supprimer le compte",
  delQ:"Supprimer ton compte et toutes les données en ligne ? La progression sur cet appareil reste.",deleted:"Compte et données en ligne supprimés.",err:"Échec. Vérifie ta connexion et réessaie.",
  keepQ:"Ton compte a déjà une progression : {c} points. Cet appareil : {l} points.\n\nOK : prendre la progression du compte.\nAnnuler : garder celle de cet appareil (elle remplacera les données du compte).",delLink:"Pour supprimer ton compte, confirme que c’est toi : nous avons envoyé un lien à {e}. Ouvre-le sur cet appareil.",delCancel:"Suppression annulée. Rien n’a été supprimé.",delAgain:"Tes données en ligne sont supprimées, mais pas encore le compte. Touche « Supprimer le compte » encore une fois.",delPending:"Suppression pas terminée : touche « Supprimer le compte » encore une fois."},
 ar:{label:"الحساب (اختياري)",out:"تقدّمك وإعداداتك على كل أجهزتك. ذاكرة الذكاء الاصطناعي تبقى على هذا الجهاز فقط. بدونه يعمل كل شيء كما كان.",signIn:"تسجيل الدخول عبر Google",synced:"تمت المزامنة",never:"لم تتم المزامنة بعد",emailIn:"تسجيل الدخول عبر البريد الإلكتروني",emailQ:"بريدك الإلكتروني:",emailSent:"أُرسل رابط تسجيل الدخول إلى {e}. افتحه على هذا الجهاز.",emailAgain:"أكّد البريد الإلكتروني الذي وصل إليه الرابط:",signOut:"تسجيل الخروج",del:"حذف الحساب",
  delQ:"حذف حسابك وكل البيانات السحابية؟ يبقى التقدّم على هذا الجهاز.",deleted:"تم حذف الحساب والبيانات السحابية.",err:"لم ينجح ذلك. تحقّق من الاتصال وحاول مرة أخرى.",
  keepQ:"في حسابك تقدّم سابق: {c} نقطة. على هذا الجهاز: {l} نقطة.\n\nموافق: استخدم التقدّم من الحساب.\nإلغاء: احتفظ بتقدّم هذا الجهاز (سيحل محل بيانات الحساب).",delLink:"لحذف حسابك، أكّد أنك أنت: أرسلنا رابطًا إلى {e}. افتحه على هذا الجهاز.",delCancel:"أُلغي الحذف. لم يُحذف شيء.",delAgain:"حُذفت بياناتك السحابية، لكن الحساب لم يُحذف بعد. اضغط «حذف الحساب» مرة أخرى.",delPending:"لم يكتمل الحذف: اضغط «حذف الحساب» مرة أخرى."}};
const acctU=()=>({...ACCT_UI.en,...SYNC_UI.en,...(ACCT_UI[uiLang]||{}),...(SYNC_UI[uiLang]||{})});
// Sync status words (shown under the account and on the progress screen).
const SYNC_UI={
 uk:{pending:"очікує синхронізації",error:"помилка синхронізації",why:{offline:"немає інтернету",network:"немає зв’язку з сервером",denied:"немає доступу — увійди ще раз",size:"прогрес завеликий для хмари — збережи резервну копію",busy:"сервер зайнятий",server:"помилка сервера",storage:"браузер не зміг зберегти дані"},retry:"спробуємо ще раз автоматично",
  otherAcct:"На цьому пристрої є прогрес іншого акаунта. Об’єднати його з цим акаунтом?\n\nOK — об’єднати. Скасувати — показати тільки прогрес цього акаунта (копія прогресу пристрою збережеться)."},
 en:{pending:"waiting to sync",error:"sync error",why:{offline:"no internet",network:"cannot reach the server",denied:"no access — sign in again",size:"progress is too large for the cloud — save a backup",busy:"the server is busy",server:"server error",storage:"the browser could not save data"},retry:"we will retry automatically",
  otherAcct:"This device has progress from another account. Merge it into this account?\n\nOK — merge. Cancel — show only this account’s progress (a copy of the device’s progress is kept)."},
 fr:{pending:"en attente de synchronisation",error:"erreur de synchronisation",why:{offline:"pas d’internet",network:"serveur injoignable",denied:"accès refusé — reconnecte-toi",size:"progression trop grande pour le cloud — fais une sauvegarde",busy:"serveur occupé",server:"erreur du serveur",storage:"le navigateur n’a pas pu enregistrer"},retry:"nouvel essai automatique",
  otherAcct:"Cet appareil contient la progression d’un autre compte. La fusionner avec ce compte ?\n\nOK — fusionner. Annuler — afficher seulement ce compte (une copie de l’appareil est gardée)."},
 ar:{pending:"بانتظار المزامنة",error:"خطأ في المزامنة",why:{offline:"لا يوجد إنترنت",network:"تعذّر الوصول إلى الخادم",denied:"لا صلاحية — سجّل الدخول مجدداً",size:"التقدّم أكبر من حدّ السحابة — احفظ نسخة احتياطية",busy:"الخادم مشغول",server:"خطأ في الخادم",storage:"تعذّر على المتصفح حفظ البيانات"},retry:"سنعيد المحاولة تلقائياً",
  otherAcct:"على هذا الجهاز تقدّم لحساب آخر. هل تدمجه مع هذا الحساب؟\n\nموافق — دمج. إلغاء — عرض تقدّم هذا الحساب فقط (تُحفظ نسخة من تقدّم الجهاز)."}};
// One line for the status: "synced 14:05", "waiting to sync" or "sync error: no internet — we will retry automatically".
function syncLine(){const u=acctU(),st=syncStatus(),at=Number(lsGet("leren_sync_at",0));if(!st)return "";
 if(st==="error")return u.error+": "+(u.why[acct.err]||acct.err)+(acct.err==="size"||acct.err==="denied"?"":" — "+u.retry);
 if(st==="pending")return u.pending;return u.synced+(at?" "+new Date(at).toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"}):"")}
// Per-device keys never leave the device. The AI memory stays on this device only (see privacy.html).
const SYNC_SKIP=new Set(["leren_banner_last","leren_device_id","leren_epoch_v1","leren_sync_uid","leren_backup_at","leren_persist_asked","leren_ai_endpoint","leren_ai_device","leren_push","leren_rate","leren_twa","leren_voice_force_tts","leren_sync_at","leren_acct","leren_acct_email",
 "leren_sync_base","leren_sync_backup","leren_ai_memory","leren_ai_memrev","leren_del_pending","leren_del_after_link","leren_path_talk_v1",
 "leren_mistake_answers","leren_mistake_answers_on","leren_learner_name","leren_today_v1"]); // TEST-050: the learner's name stays on this device (not in the account, not in backups)
const syncable=k=>/^(poly_|leren_)/.test(k)&&!SYNC_SKIP.has(k)&&!k.startsWith("leren_voice_"); // voices and push are per device
function syncSnapshot(){const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(syncable(k))o[k]=localStorage.getItem(k)}return o}
// Three-way merge (base = last agreed copy): an unchanged side takes the other's change; both changed → objects per field,
// lists keep additions and drop removals, numbers / dates the larger, else this device. Nothing is summed.
const syncEq=(a,b)=>a===b||JSON.stringify(a)===JSON.stringify(b);
const syncObj=v=>v!==null&&typeof v==="object"&&!Array.isArray(v);
const syncDate=v=>typeof v==="string"&&/^\d{4}-\d{2}-\d{2}/.test(v);
function syncMergeVal(b,l,c){
 if(syncEq(l,c))return l;if(syncEq(l,b))return c;if(syncEq(c,b))return l;
 if(syncObj(l)&&syncObj(c)){const bb=syncObj(b)?b:{},o={};new Set([...Object.keys(l),...Object.keys(c)]).forEach(k=>{const v=syncMergeVal(bb[k],l[k],c[k]);if(v!==undefined)o[k]=v});return o}
 if(Array.isArray(l)&&Array.isArray(c)){const key=x=>JSON.stringify(x),bs=new Set((Array.isArray(b)?b:[]).map(key)),ls=new Set(l.map(key)),cs=new Set(c.map(key)),out=[],seen=new Set();
  [...l,...c].forEach(x=>{const k=key(x);if(seen.has(k))return;seen.add(k);if(bs.has(k)&&(!ls.has(k)||!cs.has(k)))return;out.push(x)});return out}
 if(typeof l==="number"&&typeof c==="number")return Math.max(l,c);
 if(syncDate(l)&&syncDate(c))return l>c?l:c;
 return l===undefined?c:l;
}
const syncParse=v=>{if(v===undefined||v===null)return undefined;try{return JSON.parse(v)}catch(e){return {__raw:String(v)}}};
const syncStr=v=>v===undefined?undefined:(syncObj(v)&&"__raw" in v&&Object.keys(v).length===1?v.__raw:JSON.stringify(v));
function syncMerge(base,local,cloud){
 const out={};new Set([...Object.keys(local),...Object.keys(cloud)]).forEach(k=>{if(!syncable(k))return;
  const l=local[k],c=cloud[k],b=base[k];let v;
  // Keys with learning results have their own rule (modules/sync/merge.js: per-device counters, record grants,
  // newer answer per word, route per field…); the rest uses the generic three-way merge below.
  const special=l!==undefined&&c!==undefined&&l!==c?LerenMerge.mergeKey(k,b,l,c):undefined;
  if(special!==undefined)v=special;
  else if(l===c)v=l;else if(l===b)v=c;else if(c===b)v=l;else v=syncStr(syncMergeVal(syncParse(b),syncParse(l),syncParse(c)));
  if(typeof v==="string")out[k]=v});
 // Points: the total is the ledger's (it already holds every device's points once); poly_score follows it.
 if(out.leren_xp_v2||out.poly_score){let x=null;try{x=JSON.parse(out.leren_xp_v2||"null")}catch(e){}x=LerenMerge.xpAbsorb(x,Number(out.poly_score)||0);out.leren_xp_v2=JSON.stringify(x);out.poly_score=String(LerenMerge.xpTotal(x))}
 return out;
}
function syncApply(o){if(!o||typeof o!=="object"||Array.isArray(o))throw new Error("Invalid cloud progress");progressEpochBump();Object.keys(syncSnapshot()).forEach(k=>{if(!(k in o))localStorage.removeItem(k)});Object.entries(o).forEach(([k,v])=>{if(syncable(k)&&typeof v==="string")localStorage.setItem(k,v)})}
const acct={mod:null,auth:null,user:null,lastSnap:"",busy:false,rev:"",syncing:null};
// One load at a time: on start-up the returning-user path and the e-mail sign-in link can both ask for the SDK; two loads
// registered two auth listeners (double pull and render on every sign-in change). A failed load can be retried.
function acctLoad(){
 if(acct.mod)return Promise.resolve(acct.mod);
 return acct.loading||(acct.loading=(async()=>{
  prodOnly();const [a,b]=await Promise.all([import(FB_SDK+"firebase-app.js"),import(FB_SDK+"firebase-auth.js")]);
  acct.auth=b.getAuth(await fbApp(a,"acct"));
  b.onAuthStateChanged(acct.auth,u=>{acct.user=u;acctRender();if(u)syncPull().catch(()=>{})});
  acct.mod=b;return b;
 })().finally(()=>{acct.loading=null}));
}
async function fsUserDoc(method,body,q=""){
 prodOnly();
 const t=await acct.user.getIdToken();
 return fetchT("https://firestore.googleapis.com/v1/projects/"+PUSH_CONFIG.projectId+"/databases/(default)/documents/users/"+acct.user.uid+q,{method,headers:await appCheckHeaders({Authorization:"Bearer "+t,"Content-Type":"application/json"}),body:body?JSON.stringify(body):undefined});
}
const syncPaused=()=>!acct.user||acct.deleting||lsGet("leren_del_pending",false);
// Writes only over the copy we last saw (updateTime precondition); a conflict → read, merge, retry. Blob < 900,000 chars (rules).
const SYNC_MAX=899000;
async function syncWrite(snap){
 if(!prodServices())return syncFail("denied");
 const ts=Date.now(),q=acct.rev?"?currentDocument.updateTime="+encodeURIComponent(acct.rev):"?currentDocument.exists=false",blob=JSON.stringify(snap);
 if(blob.length>=SYNC_MAX)return syncFail("size");
 let t,r;try{t=await acct.user.getIdToken();
 r=await fetchT("https://firestore.googleapis.com/v1/projects/"+PUSH_CONFIG.projectId+"/databases/(default)/documents/users/"+acct.user.uid+q,
  {method:"PATCH",headers:await appCheckHeaders({Authorization:"Bearer "+t,"Content-Type":"application/json"}),body:JSON.stringify({fields:{blob:{stringValue:blob},updated:{integerValue:String(ts)},v:{integerValue:"2"}}})});
 }catch(e){return syncFail(navigator.onLine===false?"offline":"network")}
 // 409/412 (and 400 for a failed precondition): someone else wrote first → read, merge, write again.
 if(r.status===409||r.status===412||r.status===400&&acct.rev)return "conflict";
 if(!r.ok)return syncFail(r.status===401||r.status===403?"denied":r.status===413||r.status===400?"size":r.status===429?"busy":"server");
 const d=await r.json().catch(()=>({}));acct.rev=d.updateTime||"";
 // Only now, with the server's answer, the copy counts as saved in the cloud.
 lsSet("leren_sync_base",snap);acct.lastSnap=JSON.stringify(snap);lsSet("leren_sync_at",ts);lsSet("leren_sync_uid",acct.user.uid);syncOk();return "ok";
}
// Sync status: «synced» only after the server confirmed this copy, «pending» while changes wait, «error» + reason (retried
// at 30 s, 2, 5, then every 10 min and when online). Compared by content, whatever the key order.
const syncDeep=v=>{let x=v;if(typeof v==="string"){try{x=JSON.parse(v)}catch(e){return JSON.stringify(v)}}if(Array.isArray(x))return "["+x.map(syncDeep).join(",")+"]";if(x&&typeof x==="object")return "{"+Object.keys(x).sort().map(k=>JSON.stringify(k)+":"+syncDeep(x[k])).join(",")+"}";return JSON.stringify(x)};
const syncSame=(snapText,snap)=>{try{return !!snapText&&syncDeep(JSON.parse(snapText))===syncDeep(snap)}catch(e){return false}};
// The base is stored, so the status survives a reload: it is the last copy the server confirmed (or the cloud copy just
// merged in, if the write that followed has not been confirmed yet — then the status is "pending").
function syncStatus(){if(!acct.user)return null;if(acct.err)return "error";const base=localStorage.getItem("leren_sync_base");return syncSame(base,syncSnapshot())?"synced":"pending"}
function syncFail(reason){acct.err=reason;acct.fails=(acct.fails||0)+1;clearTimeout(acct.retry);
 if(reason!=="size"&&reason!=="denied")acct.retry=setTimeout(()=>syncPush().catch(()=>{}),[30,120,300,600][Math.min(3,acct.fails-1)]*1000);
 acctRender();if(view==="progress")renderRewards();return "error"}
function syncOk(){acct.err="";acct.fails=0;clearTimeout(acct.retry);acctRender();if(view==="progress")renderRewards()}
addEventListener("online",()=>{if(acct.user&&acct.err)syncPush().catch(()=>{})});
function syncOnce(fn){ // one sync at a time; later calls wait for the running one
 const run=(acct.syncing||Promise.resolve()).catch(()=>{}).then(fn);acct.syncing=run.finally(()=>{if(acct.syncing===run)acct.syncing=null});return run;
}
// 281: before a sync / backup snapshot wait (≤ 0.6 s) until the tabs agree, so a lagging ledger is not taken as old points.
async function xpSettle(){for(let i=0;i<5;i++){const raw=lsGet("leren_xp_v2",null);if(!xpLedger(raw)||loadNumber("poly_score",0)<=LerenMerge.xpTotal(LerenMerge.cleanXp(raw)))return;progressRepair();await new Promise(r=>setTimeout(r,120))}}
function syncPush(){return syncOnce(async()=>{
 if(syncPaused())return;await xpSettle();const base=lsGet("leren_sync_base",null);if(!base||!acct.rev||acct.err)return syncPullNow();
 const snap=syncSnapshot();if(syncSame(acct.lastSnap,snap)){acctRender();return}
 if(await syncWrite(snap)==="conflict")return syncPullNow();
})}
function syncPull(){return syncOnce(syncPullNow)}
// 281 A-11: back on screen (≤ every 5 min) drop device-only keys an old 264 client put into the account copy; local data untouched.
// The rule that stops the old write: docs/privacy/A11-REWRITE-PROTECTION.md.
function syncScrub(){
 if(syncPaused()||!prodServices()||Date.now()-(acct.scrubAt||0)<300000)return Promise.resolve();acct.scrubAt=Date.now();
 return syncOnce(async()=>{
  if(syncPaused())return;const r=await fsUserDoc("GET").catch(()=>null);if(!r||!r.ok)return;
  const d=await r.json().catch(()=>null);let o=null;try{o=JSON.parse(d.fields.blob.stringValue)}catch(e){}if(!syncObj(o))return;
  const keep=Object.fromEntries(Object.entries(o).filter(([k,v])=>syncable(k)&&typeof v==="string"));
  if(Object.keys(keep).length===Object.keys(o).length)return;
  const w=await fsUserDoc("PATCH",{fields:{...d.fields,blob:{stringValue:JSON.stringify(keep)}}},"?currentDocument.updateTime="+encodeURIComponent(d.updateTime)).catch(()=>null);
  if(w&&w.ok){const n=await w.json().catch(()=>({}));if(acct.rev===d.updateTime)acct.rev=n.updateTime||""} // a later conflict re-reads and merges as usual
 });
}
async function syncPullNow(tries=0){
 if(syncPaused()||tries>3)return;
 let r;try{r=await fsUserDoc("GET")}catch(e){syncFail(navigator.onLine===false?"offline":"network");return}
 let cloud={},cloudKeys=0;
 if(r.status===404)acct.rev="";
 else{if(!r.ok){syncFail(r.status===401||r.status===403?"denied":r.status===429?"busy":"server");return}const d=await r.json();acct.rev=d.updateTime||"";
  try{const o=JSON.parse(d.fields.blob.stringValue);if(syncObj(o)){cloudKeys=Object.keys(o).length;Object.entries(o).forEach(([k,v])=>{if(syncable(k)&&typeof v==="string")cloud[k]=v})}}catch(e){}}
 // Another account's progress on this device is not merged into this account without asking (shared devices).
 await xpSettle();
 const prevUid=lsGet("leren_sync_uid",""),local=syncSnapshot();
 if(prevUid&&prevUid!==acct.user.uid&&Object.keys(local).length&&!confirm(acctU().otherAcct)){lsSet("leren_sync_backup",{at:Date.now(),snap:local});
  progressEpochBump();Object.keys(local).forEach(k=>localStorage.removeItem(k));Object.entries(cloud).forEach(([k,v])=>localStorage.setItem(k,v));lsSet("leren_sync_uid",acct.user.uid);lsSet("leren_sync_base",cloud);acct.lastSnap=JSON.stringify(cloud);location.reload();return}
 let merged=syncMerge(lsGet("leren_sync_base",{})||{},local,cloud);
 // A value with the same content as here keeps this device's text (no rewrite and no reload just for key order).
 merged=Object.fromEntries(Object.entries(merged).map(([k,v])=>[k,k in local&&syncDeep(local[k])===syncDeep(v)?local[k]:v]));
 const changedHere=syncDeep(merged)!==syncDeep(local);
 if(changedHere){lsSet("leren_sync_backup",{at:Date.now(),snap:local}); // one step back, if a merge ever goes wrong
  // All or nothing: if the browser refuses one value, every value from before is put back.
  const writes={};Object.entries(merged).forEach(([k,v])=>{if(local[k]!==v)writes[k]=v});
  if(!LerenMerge.applyAll(localStorage,writes)){syncFail("storage");return}
  Object.keys(local).forEach(k=>{if(!(k in merged))localStorage.removeItem(k)})}
 // The cloud copy is now part of this device's data: it is the base of the next merge even if the write below fails,
 // so its changes are never counted a second time.
 lsSet("leren_sync_base",cloud);
 if(syncDeep(merged)!==syncDeep(cloud)||cloudKeys!==Object.keys(cloud).length||r.status===404){ // also rewrites old copies that still hold device-only keys
  const w=await syncWrite(merged);if(w==="conflict")return syncPullNow(tries+1);if(w!=="ok"){if(changedHere)location.reload();return}
 }else{lsSet("leren_sync_base",merged);acct.lastSnap=JSON.stringify(merged);lsSet("leren_sync_at",Date.now());lsSet("leren_sync_uid",acct.user.uid);syncOk()}
 if(changedHere)location.reload();
}
async function acctSignIn(){
 const u=acctU();try{const b=await acctLoad(),p=new b.GoogleAuthProvider();
  try{await b.signInWithPopup(acct.auth,p)}catch(e){if(e&&(e.code==="auth/popup-blocked"||e.code==="auth/operation-not-supported-in-this-environment")){lsSet("leren_acct",true);await b.signInWithRedirect(acct.auth,p);return}throw e}
  lsSet("leren_acct",true);
 }catch(e){if(!(e&&e.code==="auth/popup-closed-by-user"||e&&e.code==="auth/cancelled-popup-request"))toast(u.err)}
}
async function acctEmailIn(){ // passwordless: Firebase e-mails a one-time link back to this page
 const u=acctU(),email=(prompt(u.emailQ,lsGet("leren_acct_email",""))||"").trim();if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))return;
 try{const b=await acctLoad();await b.sendSignInLinkToEmail(acct.auth,email,{url:location.origin+location.pathname,handleCodeInApp:true});
  lsSet("leren_acct_email",email);toast(u.emailSent.replace("{e}",email),true);
 }catch(e){toast(u.err)}
}
async function acctEmailLinkReturn(){ // the page was opened from the sign-in e-mail
 const u=acctU();try{const b=await acctLoad();if(!b.isSignInWithEmailLink(acct.auth,location.href))return;
  let email=lsGet("leren_acct_email","");if(!email)email=(prompt(u.emailAgain)||"").trim();if(!email)return;
  const del=Date.now()-Number(lsGet("leren_del_after_link",0))<3600000;localStorage.removeItem("leren_del_after_link");
  if(del)acct.deleting=true; // no sync between this sign-in and the deletion
  const cred=await b.signInWithEmailLink(acct.auth,email,location.href);lsSet("leren_acct",true);
  if(del){acct.user=cred.user;if(confirm(u.delQ))await acctDeleteNow();else{acct.deleting=false;toast(u.delCancel);syncPull().catch(()=>{})}}
 }catch(e){toast(u.err)}
 history.replaceState(null,"",location.origin+location.pathname); // drop the one-time code from the address
}
async function acctSignOut(){try{await acct.mod.signOut(acct.auth)}catch(e){}lsSet("leren_acct",false);["leren_sync_at","leren_sync_base","leren_del_pending","leren_del_after_link"].forEach(k=>localStorage.removeItem(k));acct.lastSnap="";acct.rev="";acctRender()}
// Deleting the account: re-auth (Google popup / fresh e-mail link), then delete the cloud copy and the account with sync paused;
// a flag lets the next tap finish a deletion that broke halfway.
const acctFresh=user=>Date.now()-Date.parse(user.metadata&&user.metadata.lastSignInTime||0)<4*60*1000;
async function acctDelete(){
 const u=acctU(),user=acct.user;if(!user||!confirm(u.delQ))return;
 const prov=(user.providerData&&user.providerData[0]||{}).providerId||"";
 try{
  if(!acctFresh(user)){
   if(prov==="google.com")await acct.mod.reauthenticateWithPopup(user,new acct.mod.GoogleAuthProvider());
   else{ // e-mail link: send a fresh link; deletion continues when it is opened on this device
    await acct.mod.sendSignInLinkToEmail(acct.auth,user.email,{url:location.origin+location.pathname,handleCodeInApp:true});
    lsSet("leren_acct_email",user.email);lsSet("leren_del_after_link",Date.now());toast(u.delLink.replace("{e}",user.email),true);return;
   }
  }
  await acctDeleteNow();
 }catch(e){toast(e&&/popup-closed|cancelled-popup|user-mismatch|user-cancelled/.test(e.code||"")?u.delCancel:u.err)}
}
async function acctDeleteNow(){
 const u=acctU();acct.deleting=true;lsSet("leren_del_pending",true);
 try{
  const r=await fsUserDoc("DELETE");if(!r.ok&&r.status!==404)throw new Error("fs "+r.status);
  await acct.user.delete();
  localStorage.removeItem("leren_del_pending");await acctSignOut();toast(u.deleted,true);
 }catch(e){toast(e&&e.code==="auth/requires-recent-login"?u.delAgain:u.err);acctRender()}
 finally{acct.deleting=false}
}
function acctRender(){
 const u=acctU(),lab=$("acctLabel");if(!lab)return;lab.textContent=u.label;
 const btn=$("acctBtn"),del=$("acctDelBtn"),hint=$("acctHint"),user=acct.user;
 if(user){const at=Number(lsGet("leren_sync_at",0));
  hint.textContent=(user.email||user.displayName||"")+" · "+(lsGet("leren_del_pending",false)?u.delPending:at||acct.err?syncLine():u.never);hint.dataset.sync=syncStatus()||"";
  btn.textContent=u.signOut;btn.onclick=acctSignOut;del.hidden=false;del.textContent=u.del;del.onclick=acctDelete;
 }else{hint.textContent=u.out;btn.textContent=u.signIn;btn.onclick=acctSignIn;del.hidden=false;del.textContent=u.emailIn;del.onclick=acctEmailIn}
 if(window.LerenDesktop)LerenDesktop.refresh();
}
function acctInit(){
 acctRender();
 if(/[?&]oobCode=/.test(location.search)&&/[?&]mode=signIn/.test(location.search))acctEmailLinkReturn();
 else if(lsGet("leren_acct",false))acctLoad().catch(()=>{}); // signed in before on this device: restore the session
 setInterval(()=>{if(acct.user)syncPush().catch(()=>{})},60000);
 document.addEventListener("visibilitychange",()=>{if(!acct.user)return;(document.hidden?syncPush():syncScrub()).catch(()=>{})});
}

function initLearningPath(){
 const root=$("learningPath");if(!root||learningPath)return;
 learningPath=LerenLearningPath.mount(root,{
  data:DATA,curriculum:LerenCurriculum,language:()=>uiLang,
  level:()=>levelById(curLevel)?.name,setLevel:name=>{const L=LEVELS.find(l=>l.name===name);return !!L&&switchCourse(L.id)},
  lessonLabel:(id,lang)=>(UI[lang]||UI.uk).tabs[id],
  setLanguage:lang=>{uiLang=lang;saveStore();updateHeader()},
  dark:()=>document.documentElement.dataset.theme==="dark",
  speak:(text,button,onDone,rate)=>window.LerenLessonWidgets.speak(text,false,button,onDone,rate),autoSpeak:(text,button,kind)=>window.LerenLessonWidgets.speak(text,true,button,undefined,undefined,kind),audio:()=>window.LerenAudio||null,stop:()=>window.LerenLessonWidgets.stop(),
  free:()=>openFree(true),
  games:()=>setView("games"),
  gameCards:()=>gameCards(),
  game:id=>{if(id==="kamer1"&&curLevel==="a21")switchCourse("a11");setView("games");gameStart(id)?.()},
  clock:()=>{switchCourse("a11");currentCat="nums";tab="clock";saveStore();buildNav();setView("lesson");newRound()},
  chat:()=>aiStart(), // every "talk to AI" button opens Lexi (the only AI teacher)
  lexi:(scenario,ctx)=>lexiOpen(scenario,ctx),
  person:()=>({name:"Lexi",image:"./img/lexi/lexi.webp"}), // TEST-050: Lexi is the only teacher; Peter/Dafna stay story characters and voices
  xp:()=>score,
  canListen:()=>!!(window.SpeechRecognition||window.webkitSpeechRecognition),
  // Release 292: Belgian Dutch first; a browser without nl-BE recognition retries once with nl-NL.
  listen:(ok,fail)=>listenOnce(a=>{skillSpoke();ok(a)},e=>{if(e==="language-not-supported")listenOnce(a=>{skillSpoke();ok(a)},fail,"nl-NL");else fail(e)},"nl-BE"),
  // Release 292 (Conversation Engine 2.0): AI check of one answer the app could not judge. Only with AI consent (18+),
  // online and where Lexi may run; sends the coach line, the sample and the learner's answer, nothing else.
  aiCheckAllowed:()=>{try{const L=lexi();return !!L&&L.availability().ok&&lsGet("leren_ai_consent18",false)===true&&navigator.onLine!==false}catch(e){return false}},
  aiCheck:async({question,answer,sample,lang})=>{try{const L=lexi(),av=L&&L.availability();if(!av||!av.ok||lsGet("leren_ai_consent18",false)!==true)return null;
   const d=await window.LerenAICoach.request(av.endpoint,{mode:"check",target:"nl",lang:["uk","en","fr","ar"].includes(lang)?lang:"uk",level:curLevel==="a12"?"a12":curLevel==="a21"?"a2":"a11",question:String(question||"").slice(0,200),answer:String(answer||"").slice(0,200),sample:String(sample||"").slice(0,200)},{timeout:12000});
   return d&&typeof d==="object"&&d.check&&typeof d.check==="object"?d.check:null}catch(e){return null}},
  stopListening:()=>{if(gRec)gRec.abort()},
  ai:chapter=>{const ids={comm:"buren",people:"buren",nums:"super",travelTime:"station",forms:"gemeente",health:"huisarts",food:"cafe",shopping:"super",travel:"station",service:"super",wonen:"gemeente",contact:"gemeente",zorg:"huisarts",stad:"gemeente",openbaar:"station"};aiStart(SCENES.find(sc=>sc.id===(ids[chapter]||"buren")))},
  answer:(id,ok,final,listen)=>{skillLog(listen?"luisteren":"lezen",ok);if(!final&&!listen){globalThis.LerenSmart?.elapsed(id);return}const s=stateFor(id);s.seen++;srsUpdate(s,ok,id);saveStore();updateStats()},
  smartPlan:(root,o)=>{if(window.LerenSmartUI&&window.LerenSmart&&targetLang==="nl")LerenSmartUI.plan(root,smartApi(),o||{})},
  mistake:(w,chosen,listen)=>{if(!w||!w.nl)return;logMistake(w.nl,w[uiLang]||w.uk||"",{id:w.id,src:listen?"listen":"path",ex:w.ex_nl,chosen})},
  due:()=>dueItems(curLevel).map(x=>x.id),
  stats:()=>({streak:streakState().n,min:minutesToday(),goal:goalMin(),points:score}),
  goal:()=>{actStep();return {min:minutesToday(),goal:goalMin()}},goalText:g=>{const iu=LerenInsights.ui(uiLang);return {done:iu.lessonDone,goal:g.min>=g.goal?iu.goalMet:iu.goalLeft(g.min,g.goal)}},
  // Peter's first piece of advice for the home screen (not the review, the route's warm-up covers it).
  advice:()=>{const r=adviceFor();const it=r.items.find(x=>x.kind!=="due");return it?{text:LerenInsights.say(it,uiLang,r.strong),label:LerenInsights.label(it,uiLang),run:()=>runAdvice(it.action)}:null},
  complete:recordPathResult,rewards:()=>setView("progress"),
  // LerenBe 276: a finished lesson, its points and today's step are one commit (progressTx); the route repairs a lost
  // concurrent write only while the progress was not replaced in another tab.
  transaction:()=>progressTx(),repairAllowed:()=>progressEpochOk(),
  // TEST-050 Guided Learning: on/off, an existing learner (for the one-time name question), Lexi reachable (local check, no request).
  guided:()=>guidedOn(),existing:()=>hasLearningHistory(),learn:()=>openLearn(),tests:()=>setView("toets"),
  lexiAvailable:()=>{try{const L=lexi();return !!L&&L.availability().ok}catch(e){return false}},
  // Writing practice of an A1.2 topic: tasks from the A1.2 exam data, opened in the exam editor with "back to the lesson".
  writeTasks:(ch,lang)=>{const ids=(window.EXAM12_DATA&&EXAM12_DATA.TOPIC_WRITE[ch])||[];if(!window.EXAM12)return [];return ids.map(id=>EXAM12.tasks().find(w=>w.id===id)).filter(Boolean).map(w=>({id:w.id,title:w.title[lang]||w.title.en,best:EXAM12.writeBest(w.id)}))},
  openWrite:(id,ch)=>{if(!window.EXAM12)return;setView("toets");EXAM12.writeTask(id,()=>{setView("path");if(learningPath)learningPath.chapter(ch)})},
  assess:id=>{const test=TOETS.find(t=>t.id===LerenCurriculum.testId(id));if(!test)return;curLevel=test.lvl;setView("toets");toetsId=test.id;toetsQ=0;toetsRight=0;toetsLocked=false;nextToetsQuestion()}
 });
 $("pathReturn").onclick=()=>{setHomePref("path");setView("path")};
}
const pathSessionRewards={};
function recordPathResult(id,correct,total){
 const lesson=learningPath?learningPath.model.lesson(id):LerenLearningPath.catalog(DATA,LerenCurriculum).lessons.find(l=>l.id===id);
 if(!lesson||total!==lesson.ids.length||!Number.isInteger(correct)||correct<0||correct>total)return 0;
 let best=lsGet("leren_path_rewards_v1",{});if(!best||typeof best!=="object"||Array.isArray(best))best={};
 const old=best[id],previous=Math.max(Number.isInteger(old)&&old>=0&&old<=total?old:0,pathSessionRewards[id]||0);
 const gain=Math.max(0,correct-previous)*5;if(!gain){progressAfter(()=>{rewardCheck(true);queueProgressSync()});return 0}
 // LerenBe 276: the best result and the points are one record; without progressTx (a direct call) a refused write of
 // either undoes the other, so a result is never recorded without its points or paid without its record.
 const record={limit:correct*5},tx=progressTx();let ok=false;
 try{
  best[id]=correct;ok=lsSet("leren_path_rewards_v1",best)&&addXP(gain,"p:"+id,record);
  if(ok){pathSessionRewards[id]=correct;rewardsKnown.leren_path_rewards_v1={...(rewardsKnown.leren_path_rewards_v1||{}),[id]:correct}}
  saveStore();progressAfter(()=>{rewardCheck(true);queueProgressSync();updateStats()});
 }catch(e){tx.abort();throw e} // a commit is never left open
 if(!tx.commit(ok))return 0;
 return record.gain;
}

// ========== OTHER LANGUAGES: English (and later French/German) lessons and exams feed the shared progress ==========
// (details: docs/APP-JS-NOTES.md)
const courseSessionRewards={};
function courseRewardsKey(lang){return LerenCourses.key("leren_path_rewards_v1",lang)}
function courseBest(lang){const b=lsGet(courseRewardsKey(lang),{});return b&&typeof b==="object"&&!Array.isArray(b)?b:{}}
function courseGrant(lang,rec,correct,max,per,xpKey){
 const best=courseBest(lang),old=best[rec],sk=lang+":"+rec,previous=Math.max(Number.isInteger(old)&&old>=0&&old<=max?old:0,courseSessionRewards[sk]||0);
 const gain=Math.max(0,correct-previous)*per;if(!gain)return 0;
 // LerenBe 276: the best result and its points are written together or not at all (progressTx).
 const key=courseRewardsKey(lang),record={limit:correct*per},tx=progressTx([key]);best[rec]=correct;let ok=false;
 try{ok=lsSet(key,best)&&addXP(gain,xpKey,record);if(ok){courseSessionRewards[sk]=correct;rewardsKnown[key]={...(rewardsKnown[key]||{}),[rec]:correct}}}catch(e){tx.abort();throw e}
 return tx.commit(ok)&&ok?record.gain:0;
}
function recordCourseLesson(lang,id,correct,total){
 if(lang==="nl")return recordPathResult(id,correct,total);
 const pack=globalThis.LerenCourseData?.[lang];if(!pack||!globalThis.LerenCourses?.COURSES?.[lang])return 0;
 const lesson=LerenLearningPath.catalog(pack.data,pack.curriculum,{text:pack.text}).lessons.find(l=>l.id===id);
 if(!lesson||total!==lesson.ids.length||!Number.isInteger(correct)||correct<0||correct>total)return 0;
 const gain=courseGrant(lang,id,correct,total,5,"p@"+lang+":"+id);saveStore();rewardCheck(true);queueProgressSync();updateStats();return gain;
}
function recordCourseExam(lang,examId,best){
 const E=globalThis.LerenCourseExams?.[examId];if(!E||E.lang!==lang||!best||typeof best!=="object")return 0;
 const size={reading:E.reading.reduce((n,t)=>n+t.items.length,0),listening:E.listening.length,writing:E.writing.length};let gain=0;
 for(const [skill,max] of Object.entries(size)){const ok=best[skill];if(!Number.isInteger(ok)||ok<0||ok>max)continue;gain+=courseGrant(lang,"x:"+examId+":"+skill,ok,max,10,"x@"+lang+":"+examId+":"+skill)}
 saveStore();rewardCheck(true);queueProgressSync();updateStats();return gain;
}
// LerenBe 276: a course lesson's finish (its route key) and its points are one commit, like the Dutch route.
globalThis.LerenCourseRewards={lesson:recordCourseLesson,exam:recordCourseExam,transaction:lang=>lang==="nl"?progressTx():progressTx([LerenCourses.key("leren_path_v1",lang),courseRewardsKey(lang)])};
// LIFE stories: only the not yet granted part of a scene's best XP is added, key "l:<story>:<scene>" (never twice), capped.
function absorbLifeXP(){
 let o;try{o=JSON.parse(localStorage.getItem("leren_life_xp_v1")||"{}")}catch(e){return 0}
 if(!o||typeof o!=="object"||Array.isArray(o))return 0;
 const g=xpStored().g||{};let gain=0;
 for(const [k,v] of Object.entries(o)){if(!/^[a-z0-9-]{1,30}:[a-z0-9-]{1,30}$/.test(k)||!Number.isInteger(v)||v<=0)continue;
  const d=Math.min(v,100)-(g["l:"+k]||0);if(d>0){addXP(d,"l:"+k);gain+=d}}
 if(gain){saveStore();rewardCheck(true);queueProgressSync();updateStats()}
 return gain;
}
globalThis.addEventListener?.("pageshow",e=>{if(e.persisted)absorbLifeXP()}); // back from a story page kept in the back/forward cache

// ========== TEXT GAPS: no glued words when the page is read as plain text ==========
// (details: docs/APP-JS-NOTES.md)
const TEXT_GAP_SKIP=new Set(["SCRIPT","STYLE","TEXTAREA","INPUT","SELECT","OPTION","PRE","CODE","svg","SVG","BR"]);
const TEXT_GAP_BLOCK=/^(block|flex|grid|list-item|table|flow-root)$/;
function textGaps(root){
 if(!root||root.nodeType!==1||TEXT_GAP_SKIP.has(root.nodeName)||root.isContentEditable)return;
 const parents=[root,...root.querySelectorAll("*")];
 for(const p of parents){
  if(TEXT_GAP_SKIP.has(p.nodeName)||p.childElementCount<2||p.closest("svg,pre,textarea,[contenteditable]"))continue;
  // The box that lays the children out: for display:contents it is the nearest ancestor with a box. A hidden parent's
  // layout is unknown until it is shown, so there only two block-level neighbours get a space (invisible in any layout).
  let lp=p,ld=getComputedStyle(p).display;while(ld==="contents"&&lp.parentElement){lp=lp.parentElement;ld=getComputedStyle(lp).display}
  const layout=ld!=="none"&&/flex|grid/.test(ld);
  // Neighbours with text; elements without text (icons, bars) in between are skipped over.
  let prev=null,between=false;
  for(let n=p.firstChild;n;n=n.nextSibling){
   if(n.nodeType===3){if(n.textContent.trim())prev=null;else if(n.textContent.length)between=true;continue}
   if(n.nodeType!==1||TEXT_GAP_SKIP.has(n.nodeName))continue;
   const t=n.textContent;if(!t.trim())continue;
   if(prev&&!between&&!/\s$/.test(prev.textContent)&&!/^\s/.test(t)&&(layout||TEXT_GAP_BLOCK.test(getComputedStyle(prev).display)&&TEXT_GAP_BLOCK.test(getComputedStyle(n).display)))p.insertBefore(document.createTextNode(" "),n);
   prev=n;between=false;
  }
 }
}
let textGapQueue=new Set(),textGapFrame=0;
function textGapsLater(node){if(node&&node.nodeType===1)textGapQueue.add(node.parentElement||node);if(!textGapFrame)textGapFrame=requestAnimationFrame(()=>{textGapFrame=0;const q=[...textGapQueue];textGapQueue.clear();for(const n of q)if(n.isConnected)textGaps(n)})}
function textGapsWatch(){textGaps(document.body);new MutationObserver(list=>{for(const m of list){if(m.type==="characterData"){textGapsLater(m.target.parentElement);continue}if(m.type==="attributes"){textGapsLater(m.attributeName==="data-view"?document.body.firstElementChild:m.target.firstElementChild||m.target);continue}for(const n of m.addedNodes)if(n.nodeType===1)textGapsLater(n);else if(n.nodeType===3&&n.textContent.trim())textGapsLater(n.parentElement)}}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["hidden","data-view"]})}
// LerenBe 3.0: the word builder and Kamer games load with `defer` (they are not on the first screen), so their titles
// join G_UI in start(), which runs on DOMContentLoaded, after every deferred script.
function gameTitles(){
 Object.keys(G_UI).forEach(l=>{if(!window.LerenWordBuilder)return;const k=LerenWordBuilder.tr(l);G_UI[l].wb=k.title;G_UI[l].wbS=k.sub});
 Object.keys(G_UI).forEach(l=>{if(!window.LerenKamer)return;const k=LerenKamer.tr(l);G_UI[l].kamer=k.title;G_UI[l].kamerS=k.sub});
 Object.keys(G_UI).forEach(l=>{if(!window.LerenKamer)return;const k=LerenKamer.A1T?LerenKamer.A1T(l):null;if(!k)return;G_UI[l].kamer1=k.title;G_UI[l].kamer1S=k.sub});
 Object.keys(G_UI).forEach(l=>{G_UI[l].afval="In welke bak?";G_UI[l].afvalS=AFVAL_TILE[l]||AFVAL_TILE.en});
}
// Book 2 words load with `defer` (not on the first screen): their A1.2 chapter joins the topics, bank, dialogues and tests here,
// before the topics and the learning path are drawn. A lesson saved in that chapter is reopened.
function bookWordsApply(){
 if(!window.LerenBookWords||!LerenBookWords.apply)return;
 const r=LerenBookWords.apply({DATA,CATEGORIES,UI,R,curriculum:LerenCurriculum,TOETS,BANK:BUILD_BANK,SENT,DIALOGUES,cardArt:window.LerenCardArt});
 if(!r)return;
 let saved=null;try{saved=localStorage.getItem("poly_tab")}catch(e){}
 // As at start-up for any saved lesson: the level follows the lesson's chapter (A1.2 is always open).
 if(saved&&r.tabs.includes(saved)&&tabVisible(saved)&&levelUnlocked("a12")){tab=saved;currentCat=LerenBookWords.chapter[0];curLevel="a12"}
}
function start(){
 gameTitles();
 bookWordsApply();
 // TEST-052: per card, a picture that shows another thing is hidden (modules/card-art/check.js, deferred).
 if(window.LerenPictureCheck)LerenPictureCheck.applyData(DATA);
 try{
  const t=localStorage.getItem("poly_theme");
  document.documentElement.dataset.theme=(t==="dark"||t==="glass")?"dark":"light"; // old "glass" was a dark look
 }catch(e){document.documentElement.dataset.theme="light"}
 const nav=$("modeButtons"),head=document.querySelector("main > header");if(nav&&head){head.after(nav);nav.setAttribute("role","navigation")}
 absorbLifeXP();rewardCheck();askPersist();goalCheck();updateHeader();buildNav();loadAudioManifest();if(view!=="path")newRound();initLearningPath();applyView();pushSync();acctInit();textGapsWatch();
 // Desktop header (≥1024px): reminders bell and account. Language is also available directly in the shared header.
 if(window.LerenDesktop){const focusRow=(row,ctl)=>setTimeout(()=>{$(row)?.scrollIntoView({block:"center"});$(ctl)?.focus({preventScroll:true})},150);
  LerenDesktop.mount({language:()=>uiLang,setLanguage:l=>changeUiLang(l),user:()=>acct.user,canRemind:()=>{const r=$("remindRow");return !!r&&!r.hidden},
   reminders:()=>{openSheet("settingsSheet");focusRow("remindRow","remindToggle")},account:()=>{acctRender();openSheet("settingsSheet");focusRow("acctRow","acctBtn")}});
  setTimeout(()=>LerenDesktop.refresh(),1500)}
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", start);
} else {
  start();
}

// Offline/PWA support is available on HTTPS (including GitHub Pages) or localhost.
// New version: sw.js changes (CACHE_NAME bump) → the new worker takes over → a bar offers to reload; after the reload a toast confirms.
const UPD_UI={uk:{t:"Вийшла нова версія застосунку",ver:"версія",go:"Оновити",done:"✓ Застосунок оновлено до версії "},
 en:{t:"A new version of the app is available",ver:"version",go:"Update",done:"✓ App updated to version "},
 fr:{t:"Une nouvelle version de l’application est disponible",ver:"version",go:"Mettre à jour",done:"✓ Application mise à jour vers la version "},
 ar:{t:"يتوفر إصدار جديد من التطبيق",ver:"الإصدار",go:"تحديث",done:"✓ تم تحديث التطبيق إلى الإصدار "}};
const updU=()=>UPD_UI[uiLang]||UPD_UI.uk;
// Keep the announcement available after updating, including users who already installed v87.
const RELEASE_VERSION="298";
// The release whose notes RELEASE_UI describes. A small update keeps the notes of the last bigger one: whoever already
// saw those notes is not shown them again.
const RELEASE_NOTES_VERSION="176";
const RELEASE_UI={"uk": {"title": "Що нового в lerenbe.com", "intro": "Прогрес надійніше зберігається між телефоном і комп’ютером.", "items": ["Навчання на двох пристроях одночасно: вправи, хвилини й бали з обох пристроїв додаються без подвоєння.", "Нагорода за той самий рекорд (урок, тест, іспит) зараховується один раз, навіть якщо його побито на двох пристроях.", "Статус синхронізації: «синхронізовано» лише після підтвердження сервера, інакше — «очікує синхронізації» або «помилка» з причиною.", "Резервна копія з контрольною сумою: пошкоджений файл не змінює прогрес; старі копії більше не стирають новіших результатів.", "Компактніші вправи на телефоні: «Почуй» і «Перевір» без великих картинок, диктант без зайвої іконки, кнопки «назад» більші, слова не рвуться посередині.", "Краща доступність: картинки персонажів, тем та ігор мають описи для екранних читачів."], "hint": "Статус синхронізації видно в налаштуваннях акаунта й на екрані «Прогрес».", "ok": "Зрозуміло"}, "en": {"title": "What’s new in lerenbe.com", "intro": "Progress is kept more safely between your phone and computer.", "items": ["Studying on two devices at once: exercises, minutes and points from both devices add up without doubling.", "A reward for the same record (lesson, test, exam) counts once, even if you beat it on two devices.", "Sync status: “synced” only after the server confirms; otherwise “waiting to sync” or “sync error” with the reason.", "Backups carry a checksum: a damaged file changes nothing; old backups no longer erase newer results.", "More compact exercises on phones: smaller pictures in Listen and Check, a tidier dictation, bigger back buttons, no words broken in the middle.", "Better accessibility: pictures of characters, topics and games have descriptions for screen readers."], "hint": "The sync status is shown under your account and on the Progress screen.", "ok": "Got it"}, "fr": {"title": "Nouveautés de lerenbe.com", "intro": "La progression est mieux protégée entre téléphone et ordinateur.", "items": ["Apprendre sur deux appareils en même temps : exercices, minutes et points des deux appareils s’additionnent sans doublons.", "La récompense d’un même record (leçon, test, examen) compte une seule fois, même battu sur deux appareils.", "État de la synchronisation : « synchronisé » seulement après confirmation du serveur, sinon « en attente » ou « erreur » avec la raison.", "Sauvegardes avec somme de contrôle : un fichier endommagé ne change rien ; les anciennes sauvegardes n’effacent plus les résultats récents.", "Exercices plus compacts sur téléphone : petites images dans Écoute et Vérifie, dictée plus claire, boutons retour plus grands, mots jamais coupés au milieu.", "Meilleure accessibilité : les images des personnages, thèmes et jeux ont des descriptions pour les lecteurs d’écran."], "hint": "L’état de la synchronisation s’affiche sous ton compte et dans Progrès.", "ok": "Compris"}, "ar": {"title": "ما الجديد في lerenbe.com", "intro": "تقدّمك محفوظ بأمان أكبر بين الهاتف والحاسوب.", "items": ["التعلّم على جهازين في الوقت نفسه: التمارين والدقائق والنقاط من الجهازين تُجمع دون تكرار.", "مكافأة الرقم القياسي نفسه (درس، اختبار، امتحان) تُحسب مرة واحدة حتى لو حققته على جهازين.", "حالة المزامنة: «تمت المزامنة» فقط بعد تأكيد الخادم، وإلا «بانتظار المزامنة» أو «خطأ» مع السبب.", "النسخ الاحتياطية بمجموع تحقق: الملف التالف لا يغيّر شيئاً، والنسخ القديمة لم تعد تمحو النتائج الأحدث.", "تمارين أكثر إحكاماً على الهاتف: صور أصغر في الاستماع والتحقق، إملاء أوضح، أزرار رجوع أكبر، ولا تنقسم الكلمات في المنتصف.", "إتاحة أفضل: صور الشخصيات والمواضيع والألعاب لها أوصاف لقارئات الشاشة."], "hint": "تظهر حالة المزامنة تحت حسابك وفي شاشة «التقدّم».", "ok": "فهمت"}};
function showReleaseNotes(){
 const u=RELEASE_UI[uiLang]||RELEASE_UI.uk;
 popup((panel,close)=>{
  panel.setAttribute("aria-labelledby","releaseTitle");panel.dir=uiLang==="ar"?"rtl":"ltr";
  const title=el("h2","goal-title",u.title);title.id="releaseTitle";
  const list=el("ul","release-list");u.items.forEach(text=>list.appendChild(el("li","",text)));
  const done=el("button","btn primary release-ok",u.ok);done.type="button";done.onclick=close;
  panel.append(title,el("p","goal-hint",u.intro),list,el("p","goal-hint release-hint",u.hint),done);
 });
 lsSet("leren_release_seen",RELEASE_VERSION);
}
// Someone opening the app for the first time has nothing "new" to compare with: no release notes for them.
const releaseFirstVisit=!lsGet("leren_release_seen","")&&!Number(lsGet("poly_score",0))&&!lsGet("leren_tour_done",false);
if(releaseFirstVisit)lsSet("leren_release_seen",RELEASE_VERSION);
function announceRelease(){
 if(lsGet("leren_release_seen","")===RELEASE_VERSION)return;
 if(Number(lsGet("leren_release_seen","0"))>=Number(RELEASE_NOTES_VERSION)){lsSet("leren_release_seen",RELEASE_VERSION);return}
 if(releaseFirstVisit){lsSet("leren_release_seen",RELEASE_VERSION);return}
 // Wait for onboarding and other dialogs rather than replacing an active dialog.
 const busy=[...document.querySelectorAll('[role="dialog"]')].some(p=>p.getClientRects().length>0);
 if(busy||tourRoot){setTimeout(announceRelease,1500);return}
 showReleaseNotes();
}
setTimeout(announceRelease,1600);

async function swVersion(){try{const t=await (await fetch("sw.js?version-check="+Date.now(),{cache:"no-store"})).text();return (t.match(/leren-be-v(\d+)/)||[])[1]||""}catch(e){return ""}}
async function showUpdateBar(){
 if($("updBar"))return;const u=updU(),v=await swVersion();
 if(v===RELEASE_VERSION)return; // This page already contains the current release.
 const bar=el("div","upd-bar");bar.id="updBar";bar.setAttribute("role","status");
 const go=el("button","btn primary",u.go);go.type="button";go.onclick=()=>{lsSet("leren_upd_done",v||"1");location.reload()};
 const x=el("button","upd-x","✕");x.type="button";x.setAttribute("aria-label","✕");x.onclick=()=>bar.remove();
 bar.append(el("span","",u.t+(v?" ("+u.ver+" "+v+")":"")),go,x);document.body.appendChild(bar);
}
// 281 A-05: only "1" or a version number (written by «Update») shows the toast; any other value is dropped.
(function(){let raw=null,v=null;try{raw=localStorage.getItem("leren_upd_done")}catch(e){}if(raw===null||raw==='""')return;lsSet("leren_upd_done","");
 try{v=JSON.parse(raw)}catch(e){}if(typeof v==="string"&&/^(1|\d{2,5})$/.test(v))setTimeout(()=>toast(updU().done+RELEASE_VERSION),600)})();
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  const hadController = !!navigator.serviceWorker.controller; // first install is not an "update"
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (hadController) showUpdateBar(); });
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js", {scope: "./"}).then(reg => {
      // apps stay open in the background for days: look for a new version whenever they come back, and every 30 min
      const check = () => reg.update().catch(() => {});
      document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") check(); });
      setInterval(check, 30 * 60 * 1000);
    }).catch(() => {
      // The app remains usable online even if offline setup is unavailable.
    });
  });
}

// ========== ONBOARDING TOUR: step-by-step explanation of every control ==========
const TOUR_UI={
 uk:{next:"Далі",back:"Назад",skip:"Пропустити",start:"Почати навчання",of:"з",pickVoice:"🎙️ Вибрати голос",sample:"▶ Прослухати",autoOn:"🔊 Увімкнути Авто",autoOff:"🔇 Вимкнути Авто"},
 en:{next:"Next",back:"Back",skip:"Skip",start:"Start learning",of:"of",pickVoice:"🎙️ Choose a voice",sample:"▶ Play sample",autoOn:"🔊 Turn Auto on",autoOff:"🔇 Turn Auto off"},
 fr:{next:"Suivant",back:"Retour",skip:"Passer",start:"Commencer",of:"sur",pickVoice:"🎙️ Choisir une voix",sample:"▶ Écouter",autoOn:"🔊 Activer Auto",autoOff:"🔇 Désactiver Auto"},
 ar:{next:"التالي",back:"رجوع",skip:"تخطٍّ",start:"ابدأ التعلّم",of:"من",pickVoice:"🎙️ اختر صوتًا",sample:"▶ استمع",autoOn:"🔊 شغّل التلقائي",autoOff:"🔇 أوقف التلقائي"}
};
const TOUR_STEPS=[
 {id:"welcome",at:null,
  uk:["Вітаю в lerenbe.com! 👋","Тренажер нідерландської рівня A1, як на курсах CVO та inburgering. За хвилину покажу, як тут усе влаштовано. Цю інструкцію завжди можна відкрити знову: ⚙ Налаштування → «Інструкція»."],
  en:["Welcome to lerenbe.com! 👋","A Dutch A1 trainer, just like the CVO and inburgering courses. In one minute I'll show you around. You can always reopen this guide: ⚙ Settings → “Guide”."],
  fr:["Bienvenue sur lerenbe.com ! 👋","Un entraîneur de néerlandais A1, comme aux cours CVO et inburgering. En une minute, je te fais visiter. Tu peux rouvrir ce guide à tout moment : ⚙ Réglages → « Guide »."],
  ar:["مرحبًا بك في lerenbe.com! 👋","مدرّب للغة الهولندية بمستوى A1، مثل دروس CVO والاندماج. خلال دقيقة سأعرّفك على التطبيق. يمكنك فتح هذا الشرح مجددًا: ⚙ الإعدادات ← «الشرح»."]},
 {id:"topic",at:["#topicBar"],
  uk:["Тема уроку","Тут видно рівень і тему, яку ти зараз вчиш. Натисни «Змінити», щоб вибрати рівень (A1.1, A1.2), розділ і тему. A1.2 відкривається за 1000 балів або тестом на рівень."],
  en:["Lesson topic","This shows your level and the topic you are studying. Tap “Change” to pick a level (A1.1, A1.2), a section and a topic. A1.2 unlocks at 1000 points or with the level test."],
  fr:["Thème de la leçon","Ici, ton niveau et le thème en cours. Touche « Changer » pour choisir un niveau (A1.1, A1.2), une rubrique et un thème. A1.2 s'ouvre à 1000 points ou avec le test de niveau."],
  ar:["موضوع الدرس","هنا يظهر مستواك والموضوع الذي تدرسه. اضغط «تغيير» لاختيار المستوى (A1.1، A1.2) والقسم والموضوع. يُفتح A1.2 عند 1000 نقطة أو باختبار المستوى."]},
 {id:"modes",at:["#lessonModes"],
  uk:["Як вчити тему","<b>Вчити</b> — нове слово з прикладом · <b>Тест</b> — вибери переклад · <b>Слухати</b> — почуй і вибери значення · <b>Речення</b> — склади речення з карток · <b>Повтор</b> — слова, у яких ти помилявся."],
  en:["How to practise","<b>Study</b> — a new word with an example · <b>Quiz</b> — pick the translation · <b>Listen</b> — hear it and pick the meaning · <b>Build</b> — make a sentence from cards · <b>Review</b> — words you got wrong."],
  fr:["Comment t'entraîner","<b>Étude</b> — un mot nouveau avec un exemple · <b>Quiz</b> — choisis la traduction · <b>Écoute</b> — écoute et choisis le sens · <b>Phrases</b> — construis une phrase · <b>Révision</b> — les mots ratés."],
  ar:["طرق التدريب","<b>دراسة</b> — كلمة جديدة مع مثال · <b>اختبار</b> — اختر الترجمة · <b>استماع</b> — اسمع واختر المعنى · <b>تركيب</b> — ركّب جملة · <b>مراجعة</b> — الكلمات التي أخطأت فيها."]},
 {id:"card",at:["#card .q"],
  uk:["Завдання","Тут питання і варіанти відповідей. Кнопка «🔊 Ще раз» знову озвучує слово. Після відповіді з’являється пояснення і кнопка «Далі»."],
  en:["The exercise","Here is the question and the answer options. “🔊 Again” reads the word once more. After you answer you get an explanation and a “Next” button."],
  fr:["L'exercice","Ici, la question et les réponses. « 🔊 Encore » relit le mot. Après ta réponse, tu vois une explication et le bouton « Suivant »."],
  ar:["التمرين","هنا السؤال وخيارات الإجابة. زر «🔊 مرة أخرى» ينطق الكلمة من جديد. بعد الإجابة يظهر شرح وزر «التالي»."]},
 {id:"dock",at:["#modeButtons"],
  uk:["П’ять розділів","<b>Урок</b> — навчання за темами · <b>Ігри</b> — діалоги, говоріння, бліц, Memory, диктант · <b>Toets</b> — міні-іспити, як на курсі · <b>Словник</b> — знайди будь-яке слово й послухай його · <b>Прогрес</b> — бали, серія днів, результати іспитів."],
  en:["Five sections","<b>Lesson</b> — learn by topic · <b>Games</b> — dialogues, speaking, blitz, memory, dictation · <b>Toets</b> — mini exams like in class · <b>Dictionary</b> — look up any word and hear it · <b>Progress</b> — points, streak and exam results."],
  fr:["Cinq rubriques","<b>Leçon</b> — apprendre par thème · <b>Jeux</b> — dialogues, oral, blitz, memory, dictée · <b>Toets</b> — mini-examens comme en classe · <b>Dico</b> — cherche un mot et écoute-le · <b>Progrès</b> — points, série et résultats."],
  ar:["خمسة أقسام","<b>الدرس</b> — التعلّم حسب الموضوع · <b>ألعاب</b> — حوارات ونطق وتحدٍّ وذاكرة وإملاء · <b>Toets</b> — امتحانات قصيرة كما في الصف · <b>القاموس</b> — ابحث عن كلمة واستمع إليها · <b>التقدّم</b> — النقاط والسلسلة والنتائج."]},
 {id:"stats",at:["#streakPill","#score"],
  uk:["🔥 Серія і ⭐ бали","🔥 — скільки днів поспіль ти виконуєш ціль дня. ⭐ — твої бали: нове або забуте слово дає 10, вже добре відоме — 2. Натисни на 🔥, щоб відкрити прогрес."],
  en:["🔥 Streak and ⭐ points","🔥 is how many days in a row you've reached your daily goal. ⭐ are your points: a new or forgotten word gives 10, a well-known one gives 2. Tap 🔥 to open your progress."],
  fr:["🔥 Série et ⭐ points","🔥 : nombre de jours d'affilée où tu atteins ton objectif. ⭐ : tes points — un mot nouveau ou oublié rapporte 10, un mot bien connu 2. Touche 🔥 pour voir tes progrès."],
  ar:["🔥 السلسلة و⭐ النقاط","🔥 عدد الأيام المتتالية التي حققت فيها هدفك. ⭐ نقاطك: الكلمة الجديدة أو المنسية تعطي 10، والمعروفة جيدًا 2. اضغط 🔥 لفتح التقدّم."]},
 {id:"settings",at:["#settingsBtn"],
  uk:["⚙ Налаштування","Тут мова, яку ти вчиш (🇧🇪 BE — нідерландська, як у Бельгії), мова пояснень (🇺🇦 UK), голос, автоозвучення, темна тема, ціль дня та ця інструкція."],
  en:["⚙ Settings","Here you set the language you learn (🇧🇪 BE — Dutch as in Belgium), the explanation language, the voice, auto-play, dark theme, daily goal and this guide."],
  fr:["⚙ Réglages","Ici : la langue apprise (🇧🇪 BE — néerlandais de Belgique), la langue des explications, la voix, la lecture auto, le thème sombre, l'objectif du jour et ce guide."],
  ar:["⚙ الإعدادات","هنا تختار اللغة التي تتعلّمها (🇧🇪 BE — الهولندية كما في بلجيكا) ولغة الشرح والصوت والنطق التلقائي والوضع الداكن وهدف اليوم وهذا الشرح."]},
 {id:"voice",at:["#settingsBtn"],actions:["pickVoice","sample"],
  uk:["🎙 Хто озвучує слова",
   "Слова читає не записаний диктор, а голос, вбудований у твій телефон чи комп’ютер. Тому на різних пристроях звучання різне.",
   "⚙ Налаштування → «Голос озвучення» → «Вибрати». Обери голос з позначкою <b>nl-BE</b> (бельгійський) або <b>nl-NL</b> (нідерландський) і натисни «▶ Прослухати зразок». Вибір збережеться.",
   "Немає нідерландського голосу? <b>Android:</b> Налаштування → Спеціальні можливості → Синтез мовлення → Встановити голосові дані → Nederlands. <b>iPhone:</b> Параметри → Доступність → Усний вміст → Голоси → Nederlands."],
  en:["🎙 Who reads the words",
   "The words are not read by a recorded speaker but by the voice built into your phone or computer. That's why it sounds different on every device.",
   "⚙ Settings → “Speech voice” → “Choose”. Pick a voice marked <b>nl-BE</b> (Belgian) or <b>nl-NL</b> (Netherlands) and press “▶ Play sample”. Your choice is saved.",
   "No Dutch voice? <b>Android:</b> Settings → Accessibility → Text-to-speech → Install voice data → Nederlands. <b>iPhone:</b> Settings → Accessibility → Spoken Content → Voices → Dutch."],
  fr:["🎙 Qui lit les mots",
   "Les mots ne sont pas lus par un enregistrement, mais par la voix intégrée à ton téléphone ou ordinateur. Le son change donc d'un appareil à l'autre.",
   "⚙ Réglages → « Voix » → « Choisir ». Prends une voix marquée <b>nl-BE</b> (belge) ou <b>nl-NL</b> (Pays-Bas) et appuie sur « ▶ Écouter un exemple ». Ton choix est enregistré.",
   "Pas de voix néerlandaise ? <b>Android :</b> Paramètres → Accessibilité → Synthèse vocale → Installer les données vocales → Nederlands. <b>iPhone :</b> Réglages → Accessibilité → Contenu énoncé → Voix → Néerlandais."],
  ar:["🎙 من يقرأ الكلمات",
   "لا يقرأ الكلمات قارئ مسجَّل، بل الصوت المدمج في هاتفك أو حاسوبك، لذلك يختلف الصوت من جهاز لآخر.",
   "⚙ الإعدادات ← «صوت النطق» ← «اختيار». اختر صوتًا مكتوبًا عليه <b>nl-BE</b> (بلجيكي) أو <b>nl-NL</b> (هولندي) ثم اضغط «▶ استمع إلى عيّنة». سيُحفظ اختيارك.",
   "لا يوجد صوت هولندي؟ <b>أندرويد:</b> الإعدادات ← إمكانية الوصول ← تحويل النص إلى كلام ← تثبيت بيانات الصوت ← Nederlands. <b>آيفون:</b> الإعدادات ← تسهيلات الاستخدام ← المحتوى المنطوق ← الأصوات ← الهولندية."]},
 {id:"auto",at:["#settingsBtn"],actions:["auto"],
  uk:["🔊 Автоозвучення","<b>Увімкнено</b> (так за замовчуванням): нове слово звучить одразу, щойно з’являється. <b>Вимкнено</b>: тиша, слово звучить лише коли натиснеш «🔊 Ще раз». Перемикач — у ⚙ Налаштуваннях."],
  en:["🔊 Auto-play","<b>On</b> (the default): each new word is spoken as soon as it appears. <b>Off</b>: silence; a word is spoken only when you press “🔊 Again”. The switch is in ⚙ Settings."],
  fr:["🔊 Lecture auto","<b>Activée</b> (par défaut) : chaque nouveau mot est lu dès qu'il apparaît. <b>Désactivée</b> : silence ; le mot n'est lu que si tu appuies sur « 🔊 Encore ». L'interrupteur est dans ⚙ Réglages."],
  ar:["🔊 النطق التلقائي","<b>مُفعَّل</b> (افتراضيًا): تُنطق كل كلمة جديدة فور ظهورها. <b>مُطفأ</b>: صمت، ولا تُنطق الكلمة إلا عند الضغط على «🔊 مرة أخرى». المفتاح في ⚙ الإعدادات."]},
 {id:"done",at:null,
  uk:["Готово! 🎉","Починай з першої теми — завдання вже чекає. Succes met Nederlands leren!"],
  en:["All set! 🎉","Start with the first topic — the exercise is waiting. Succes met Nederlands leren!"],
  fr:["C'est parti ! 🎉","Commence par le premier thème — l'exercice t'attend. Succes met Nederlands leren !"],
  ar:["جاهز! 🎉","ابدأ بالموضوع الأول — التمرين بانتظارك. Succes met Nederlands leren!"]}
];
let tourIdx=-1,tourRoot=null,tourTimer=0;
function tourT(){return TOUR_UI[uiLang]||TOUR_UI.uk}
function tourRect(step){
 if(!step.at)return null;
 const rs=step.at.map(s=>document.querySelector(s)).filter(e=>e&&e.offsetParent!==null||e&&getComputedStyle(e).position==="fixed").map(e=>e.getBoundingClientRect()).filter(r=>r.width||r.height);
 if(!rs.length)return null;
 const pad=6,vw=innerWidth,vh=innerHeight;
 let l=Math.min(...rs.map(r=>r.left))-pad,t=Math.min(...rs.map(r=>r.top))-pad,r=Math.max(...rs.map(r=>r.right))+pad,b=Math.max(...rs.map(r=>r.bottom))+pad;
 l=Math.max(4,l);t=Math.max(4,t);r=Math.min(vw-4,r);b=Math.min(vh-4,b);
 return {left:l,top:t,width:Math.max(0,r-l),height:Math.max(0,b-t),right:r,bottom:b};
}
function tourPlace(){
 if(!tourRoot)return;
 const step=TOUR_STEPS[tourIdx],spot=tourRoot.querySelector(".tour-spot"),card=tourRoot.querySelector(".tour-card");
 const r=tourRect(step),vw=innerWidth,vh=innerHeight,gap=12;
 const w=Math.min(420,vw-24);card.style.width=w+"px";
 const h=card.offsetHeight;
 if(!r){spot.style.cssText="left:50%;top:50%;width:0;height:0";card.style.left=Math.round((vw-w)/2)+"px";card.style.top=Math.max(12,Math.round((vh-h)/2))+"px";return}
 spot.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;
 let left=Math.min(Math.max(12,r.left+r.width/2-w/2),vw-w-12),top;
 if(vh-r.bottom>=h+gap+8)top=r.bottom+gap;
 else if(r.top>=h+gap+8)top=r.top-h-gap;
 else top=r.top+r.height/2<vh/2?vh-h-12:12;
 card.style.left=Math.round(left)+"px";card.style.top=Math.round(Math.max(12,top))+"px";
}
function tourShow(i){
 tourIdx=Math.max(0,Math.min(TOUR_STEPS.length-1,i));
 const step=TOUR_STEPS[tourIdx],tx=step[uiLang]||step.uk,u=tourT(),last=tourIdx===TOUR_STEPS.length-1;
 const card=tourRoot.querySelector(".tour-card");card.replaceChildren();
 card.appendChild(el("div","tour-count",(tourIdx+1)+" / "+TOUR_STEPS.length));
 const h=el("h2","",tx[0]);h.id="tourTitle";card.appendChild(h);
 tx.slice(1).forEach(p=>{const e=el("p","");e.innerHTML=p;card.appendChild(e)});
 if(step.actions){const a=el("div","tour-actions");step.actions.forEach(k=>{
  const b=el("button","btn");b.type="button";
  if(k==="pickVoice"){b.textContent=u.pickVoice;b.onclick=()=>{updateHeader();populateVoicePicker();$("voiceDialog").showModal()}}
  else if(k==="sample"){b.textContent=u.sample;b.onclick=()=>say(speechSampleText(),b)}
  else if(k==="auto"){const lab=()=>b.textContent=autoSpeech?u.autoOff:u.autoOn;lab();b.onclick=()=>{autoSpeech=!autoSpeech;LerenAudio.set("autoAudio",autoSpeech);updateHeader();lab()}}
  a.appendChild(b)});card.appendChild(a)}
 const dots=el("div","tour-dots");TOUR_STEPS.forEach((_,j)=>dots.appendChild(el("i",j===tourIdx?"on":"")));card.appendChild(dots);
 const row=el("div","tour-row");
 const skip=el("button","tour-skip",u.skip);skip.type="button";skip.onclick=()=>tourEnd();if(last)skip.style.visibility="hidden";
 const back=el("button","btn",u.back);back.type="button";back.disabled=tourIdx===0;back.onclick=()=>tourShow(tourIdx-1);
 const next=el("button","btn primary",last?u.start:u.next);next.type="button";next.onclick=()=>last?tourEnd():tourShow(tourIdx+1);
 row.append(skip,back,next);card.appendChild(row);
 // bring the target into view, then place spotlight and card
 const t=step.at&&document.querySelector(step.at[0]);
 if(t&&getComputedStyle(t).position!=="fixed"&&getComputedStyle(t).position!=="absolute"){const b=t.getBoundingClientRect();if(b.top<70||b.bottom>innerHeight-200)t.scrollIntoView({block:"center",behavior:"smooth"})}
 if(t&&t.id==="themeToggle"||t&&t.id==="helpBtn"||t&&t.closest&&t.closest("header"))window.scrollTo({top:0,behavior:"smooth"});
 tourPlace();clearTimeout(tourTimer);tourTimer=setTimeout(tourPlace,420);
 next.focus({preventScroll:true});
}
function tourKey(e){
 if(!tourRoot||$("voiceDialog")?.open)return;
 if(e.key==="Escape"){e.preventDefault();tourEnd()}
 else if(e.key==="ArrowRight"&&!e.target.closest?.("select"))tourShow(tourIdx+(document.documentElement.dir==="rtl"?-1:1));
 else if(e.key==="ArrowLeft"&&!e.target.closest?.("select"))tourShow(tourIdx+(document.documentElement.dir==="rtl"?1:-1));
}
function startTour(){
 if(tourRoot)return;
 document.querySelectorAll(".sheet:not([hidden])").forEach(x=>closeSheet(x.id));
 if(view!=="lesson")setView("lesson");
 tourRoot=el("div","tour");tourRoot.setAttribute("role","dialog");tourRoot.setAttribute("aria-modal","true");tourRoot.setAttribute("aria-labelledby","tourTitle");
 tourRoot.append(el("div","tour-spot"),el("div","tour-card"));
 document.body.appendChild(tourRoot);
 addEventListener("resize",tourPlace);addEventListener("scroll",tourPlace,{passive:true});document.addEventListener("keydown",tourKey);
 tourShow(0);
}
function tourEnd(){
 if(!tourRoot)return;
 lsSet("leren_tour_done",true);
 removeEventListener("resize",tourPlace);removeEventListener("scroll",tourPlace);document.removeEventListener("keydown",tourKey);
 tourRoot.remove();tourRoot=null;tourIdx=-1;clearTimeout(tourTimer);
 if(typeof afterTourEnd==="function")afterTourEnd();
 $("helpBtn")?.focus({preventScroll:true});
}
$("helpBtn").addEventListener("click",()=>{closeSheet("settingsSheet");setTimeout(startTour,250)});
function updateHelpBtn(){}
if(targetLang!=="nl")setTimeout(firstRun,600);
// The Dutch route has its own home (next lesson, "I already know some Dutch"), so brand-new learners only get the welcome screen: no level question, no legacy tour.
else setTimeout(()=>{if(lsGet("leren_welcome_seen",false)||lsGet("leren_tour_done",false)||hasLearningHistory())return;if(guidedOn())startGuidedOnboarding();else welcomeNl(1)},600);
