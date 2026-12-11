(() => {
 'use strict';
 const copy={
  uk:{badge:'Навчальний маршрут',title:'Крок за кроком до нідерландської',intro:'Ми підкажемо, з чого почати, й проведемо через усі теми A1.1 та A1.2.',zero:'Починаю з нуля',know:'Уже знаю основи — перевірити старт',startHint:'Почни зі знайомства: привітайся, назви своє ім’я й зрозумій співрозмовника.',next:'Твій наступний урок',resume:'Продовжити урок',begin:'Почати урок',map:'Твоя карта курсу',free:'Самостійно вивчати',home:'До маршруту',part:'Частина',lesson:'Урок',done:'пройдено',ahead:'Попереду',current:'Ти тут',review:'Варто повторити',reviewBtn:'Повторити мої помилки',reviewHint:'Коротке повторення перед наступним уроком допоможе закріпити складні слова.',study:'Вивчи',listen:'Почуй',check:'Перевір',phaseHint:['Прочитай переклад, послухай і повтори вголос.','Послухай нідерландське слово та вибери його значення.','Прочитай значення й вибери відповідь нідерландською.'],sound:'Послухати',remember:'Зрозуміло, далі',again:'Повтори зі мною',nextQ:'Наступне завдання',right:'Правильно!',wrong:'Запам’ятай цю відповідь:',stepDone:'Цей крок завершено!',nextStep:'Наступний крок',result:'Урок пройдено!',resultReview:'Повторення завершено!',learned:'Сьогодні ти попрактикував:',score:'Правильних відповідей',nextLesson:'До наступного уроку',repeat:'Закріпити цей урок',good:'Гарний результат! Можеш рухатися далі.',help:'Можеш продовжити. Складні слова ми зберегли для повторення.',allDone:'Ти пройшов увесь маршрут A1!',allHint:'Повертайся до складних тем і перевіряй знання в розділі Toets.',minutes:'Три короткі кроки · приблизно 5–10 хв',goal:'Мета заняття',goalText:'Зрозумій та використай ці слова й фрази:',goOn:'Продовжити',place:'Знайдемо зручний старт',placeHint:'12 коротких питань за темами A1.1. Це підказка для старту, а не іспит. Можеш пропустити й почати з першого уроку.',placeDone:'Твоя рекомендована точка старту',placeNote:'Це попередня рекомендація. Будь-яку тему можна відкрити на карті; попередні уроки не позначаємо засвоєними.',accept:'Почати звідси',skip:'Почати з першої теми',lang:'Мова пояснень',saved:'Прогрес зберігається автоматично.',memory:'Сховище браузера недоступне. Прогрес збережеться лише на відкритій сторінці.',points:'балів до загального прогресу',assess:'Перевірка теми',assessHint:'Коли закінчиш тему, пройди її підсумковий тест.',openTest:'Відкрити тест теми',optional:'Можна відкрити будь-який урок. Рекомендований шлях позначений стрілкою.',back:'Назад',retry:'Спробувати ще раз',noItems:'Немає слів для повторення.',newStart:'Змінити точку старту',paused:'Повернися сюди будь-коли — місце в уроці збережене.',topicDone:'Тема пройдена!',topicWell:'Ти добре впорався',nextTopic:'Наступна тема:',startTopic:'Почати наступну тему',blockDone:'Блок пройдено!',blockText:'Ти завершив усі теми цього розділу.',blockGood:'Гарний результат.',nextBlock:'Перейти до наступного блоку'},
  en:{badge:'Learning path',title:'Learn Dutch one step at a time',intro:'We suggest a starting point and guide you through every A1.1 and A1.2 topic.',zero:'Start from zero',know:'I know some Dutch — find my start',startHint:'Start with introductions: greet someone, say your name and understand their reply.',next:'Your next lesson',resume:'Resume lesson',begin:'Start lesson',map:'Your course map',free:'Study on my own',home:'Back to my path',part:'Part',lesson:'Lesson',done:'completed',ahead:'Coming up',current:'You are here',review:'To review',reviewBtn:'Review my mistakes',reviewHint:'A short review helps you remember tricky words before your next lesson.',study:'Learn',listen:'Listen',check:'Check',phaseHint:['Read the meaning, listen and repeat aloud.','Listen to the Dutch word and choose its meaning.','Read the meaning and choose the Dutch answer.'],sound:'Listen',remember:'Got it, next',again:'Repeat with me',nextQ:'Next question',right:'Correct!',wrong:'Remember this answer:',stepDone:'Step complete!',nextStep:'Next step',result:'Lesson complete!',resultReview:'Review complete!',learned:'Today you practised:',score:'Correct answers',nextLesson:'Continue to the next lesson',repeat:'Practise this lesson again',good:'Well done! You can move on.',help:'You can continue. We saved the tricky words for review.',allDone:'You completed the A1 path!',allHint:'Revisit tricky topics and test your knowledge in Toets.',minutes:'Three short steps · about 5–10 min',goal:'Lesson goal',goalText:'Understand and use these words and phrases:',goOn:'Continue',place:'Find your starting point',placeHint:'12 short A1.1 questions. This is a starting guide, not an exam. You can skip and start with lesson one.',placeDone:'Your suggested starting point',placeNote:'This is a preliminary suggestion. Open any topic on the map; earlier lessons are not marked as mastered.',accept:'Start here',skip:'Start with the first topic',lang:'Explanation language',saved:'Progress saves automatically.',memory:'Browser storage is unavailable. Progress lasts while this page is open.',points:'points towards your progress',assess:'Topic check',assessHint:'After finishing a topic, take its final test.',openTest:'Open topic test',optional:'Every lesson is available. An arrow marks the recommended path.',back:'Back',retry:'Try again',noItems:'No words to review.',newStart:'Change starting point',paused:'Come back at any time — your place is saved.',topicDone:'Topic complete!',topicWell:'Well done',nextTopic:'Next topic:',startTopic:'Start the next topic',blockDone:'Block complete!',blockText:'You finished every topic in this section.',blockGood:'Great result.',nextBlock:'Go to the next block'},
  fr:{badge:'Parcours',title:'Le néerlandais, étape par étape',intro:'Nous te proposons un point de départ et te guidons dans tous les thèmes A1.1 et A1.2.',zero:'Je pars de zéro',know:'Je connais les bases — trouver mon départ',startHint:'Commence par les présentations : saluer, dire ton nom et comprendre la réponse.',next:'Ta prochaine leçon',resume:'Reprendre la leçon',begin:'Commencer',map:'Ton parcours',free:'Étudier seul(e)',home:'Retour au parcours',part:'Partie',lesson:'Leçon',done:'terminées',ahead:'À venir',current:'Tu es ici',review:'À revoir',reviewBtn:'Revoir mes erreurs',reviewHint:'Une courte révision aide à retenir les mots difficiles avant la prochaine leçon.',study:'Apprends',listen:'Écoute',check:'Vérifie',phaseHint:['Lis le sens, écoute et répète à voix haute.','Écoute le mot néerlandais et choisis son sens.','Lis le sens et choisis la réponse en néerlandais.'],sound:'Écouter',remember:'Compris, suivant',again:'Répète avec moi',nextQ:'Question suivante',right:'Correct !',wrong:'Retiens cette réponse :',stepDone:'Étape terminée !',nextStep:'Étape suivante',result:'Leçon terminée !',resultReview:'Révision terminée !',learned:'Aujourd’hui, tu as pratiqué :',score:'Bonnes réponses',nextLesson:'Passer à la prochaine leçon',repeat:'Revoir cette leçon',good:'Bravo ! Tu peux continuer.',help:'Tu peux continuer. Les mots difficiles sont sauvegardés pour révision.',allDone:'Tu as terminé le parcours A1 !',allHint:'Revois les thèmes difficiles et vérifie tes acquis dans Toets.',minutes:'Trois étapes courtes · environ 5–10 min',goal:'Objectif',goalText:'Comprendre et utiliser ces mots et expressions :',goOn:'Continuer',place:'Trouvons ton point de départ',placeHint:'12 questions courtes sur A1.1. Un repère pour commencer, pas un examen. Tu peux commencer directement à la première leçon.',placeDone:'Ton point de départ conseillé',placeNote:'Une suggestion préliminaire. Tu peux ouvrir tout thème ; les leçons précédentes ne sont pas marquées comme maîtrisées.',accept:'Commencer ici',skip:'Commencer au premier thème',lang:'Langue des explications',saved:'La progression est sauvegardée automatiquement.',memory:'Stockage indisponible. La progression dure tant que cette page reste ouverte.',points:'points dans ta progression',assess:'Bilan du thème',assessHint:'Après le thème, passe son test final.',openTest:'Ouvrir le test du thème',optional:'Toutes les leçons sont accessibles. Une flèche indique le parcours conseillé.',back:'Retour',retry:'Réessayer',noItems:'Aucun mot à revoir.',newStart:'Changer le point de départ',paused:'Reviens quand tu veux : ta place est sauvegardée.',topicDone:'Thème terminé !',topicWell:'Bien joué',nextTopic:'Thème suivant :',startTopic:'Commencer le thème suivant',blockDone:'Bloc terminé !',blockText:'Tu as terminé tous les thèmes de cette partie.',blockGood:'Beau résultat.',nextBlock:'Passer au bloc suivant'},
  ar:{badge:'مسار التعلّم',title:'تعلّم الهولندية خطوة بخطوة',intro:'نقترح نقطة البداية ونرشدك عبر جميع مواضيع A1.1 وA1.2.',zero:'أبدأ من الصفر',know:'أعرف بعض الهولندية — حدّد بدايتي',startHint:'ابدأ بالتعارف: ألقِ التحية وقل اسمك وافهم الرد.',next:'درسك التالي',resume:'متابعة الدرس',begin:'ابدأ الدرس',map:'خريطة الدورة',free:'أدرس بنفسي',home:'العودة للمسار',part:'الجزء',lesson:'الدرس',done:'مكتمل',ahead:'قادم',current:'أنت هنا',review:'للمراجعة',reviewBtn:'راجع أخطائي',reviewHint:'تساعدك مراجعة قصيرة على تثبيت الكلمات الصعبة قبل الدرس التالي.',study:'تعلّم',listen:'استمع',check:'اختبر',phaseHint:['اقرأ المعنى واستمع وكرّر بصوت عالٍ.','استمع للكلمة الهولندية واختر معناها.','اقرأ المعنى واختر الإجابة الهولندية.'],sound:'استمع',remember:'فهمت، التالي',again:'كرّر معي',nextQ:'السؤال التالي',right:'صحيح!',wrong:'تذكّر هذه الإجابة:',stepDone:'اكتملت الخطوة!',nextStep:'الخطوة التالية',result:'اكتمل الدرس!',resultReview:'اكتملت المراجعة!',learned:'تدرّبت اليوم على:',score:'الإجابات الصحيحة',nextLesson:'تابع إلى الدرس التالي',repeat:'تدرّب على هذا الدرس مجدداً',good:'أحسنت! يمكنك المتابعة.',help:'يمكنك المتابعة. حفظنا الكلمات الصعبة للمراجعة.',allDone:'أكملت مسار A1!',allHint:'راجع المواضيع الصعبة واختبر معرفتك في Toets.',minutes:'ثلاث خطوات قصيرة · نحو ٥–١٠ دقائق',goal:'هدف الدرس',goalText:'افهم واستخدم الكلمات والعبارات التالية:',goOn:'متابعة',place:'لنحدّد نقطة البداية',placeHint:'١٢ سؤالاً قصيراً عن A1.1. إرشاد للبداية وليس امتحاناً. يمكنك البدء من الدرس الأول.',placeDone:'نقطة البداية المقترحة',placeNote:'اقتراح مبدئي. يمكنك فتح أي موضوع، ولا نعتبر الدروس السابقة متقنة.',accept:'ابدأ من هنا',skip:'ابدأ بالموضوع الأول',lang:'لغة الشرح',saved:'يُحفظ التقدّم تلقائياً.',memory:'التخزين غير متاح. يستمر التقدّم ما دامت الصفحة مفتوحة.',points:'نقطة لتقدّمك',assess:'اختبار الموضوع',assessHint:'بعد إنهاء الموضوع أجرِ اختباره النهائي.',openTest:'افتح اختبار الموضوع',optional:'كل الدروس متاحة. يشير السهم إلى المسار المقترح.',back:'عودة',retry:'حاول مجدداً',noItems:'لا كلمات للمراجعة.',newStart:'غيّر نقطة البداية',paused:'عُد في أي وقت، مكانك محفوظ.',topicDone:'اكتمل الموضوع!',topicWell:'أحسنت',nextTopic:'الموضوع التالي:',startTopic:'ابدأ الموضوع التالي',blockDone:'اكتملت الوحدة!',blockText:'أنهيت كل مواضيع هذا القسم.',blockGood:'نتيجة رائعة.',nextBlock:'انتقل إلى الوحدة التالية'}
 };
 const names={
  comm:['👋','Знайомство','Introductions','Présentations','التعارف'],people:['👨‍👩‍👧','Люди навколо','People around you','Les autres','الناس من حولك'],nums:['🔢','Числа, ціни й погода','Numbers, prices and weather','Nombres, prix et météo','الأعداد والأسعار والطقس'],travelTime:['🕒','Котра година?','Telling the time','Quelle heure est-il ?','كم الساعة؟'],birthday:['🎂','День народження','Birthdays','Anniversaires','أعياد الميلاد'],opening:['🗓️','Дні та години роботи','Days and opening hours','Jours et horaires','الأيام وساعات العمل'],forms:['📝','Анкети й документи','Forms and documents','Formulaires et documents','الاستمارات والوثائق'],dag:['☀️','Мій звичайний день','My daily routine','Ma journée','يومي المعتاد'],plans:['🎟️','Плани й запрошення','Plans and invitations','Projets et invitations','الخطط والدعوات'],health:['🩺','Здоров’я та лікар','Health and the doctor','Santé et médecin','الصحة والطبيب'],food:['🥗','Їжа та корисні звички','Food and healthy habits','Alimentation et habitudes','الغذاء والعادات الصحية'],shopping:['🛒','Покупки та продукти','Shopping and groceries','Courses et produits','التسوق والمنتجات'],past:['⏪','Розповідаємо про минуле','Talking about the past','Parler du passé','الحديث عن الماضي'],holiday:['🧳','Сім’я та відпустка','Family and holidays','Famille et vacances','العائلة والعطلة'],travel:['🚆','Подорожі','Travel','Voyages','السفر'],service:['🛍️','Магазини й покупки','Shops and purchases','Magasins et achats','المتاجر والمشتريات'],wonen:['🏡','Житло','Housing','Logement','السكن'],contact:['✉️','Повідомлення й зустрічі','Messages and appointments','Messages et rendez-vous','الرسائل والمواعيد'],reading:['📰','Читання і відповіді','Reading and responding','Lire et répondre','القراءة والرد'],grammar2:['📘','Граматика в житті','Grammar in everyday life','Grammaire au quotidien','القواعد في الحياة اليومية'],daily:['🧺','Побут і повсякденне життя','Home life and daily tasks','Vie quotidienne et ménage','الحياة اليومية والأعمال المنزلية'],work:['💼','Робота й професії','Work and jobs','Travail et métiers','العمل والمهن'],zorg:['💊','Аптека й лікар','Pharmacy and GP','Pharmacie et généraliste','الصيدلية والطبيب'],stad:['🗺️','Місто й орієнтування','Finding your way in town','S’orienter en ville','التنقل في المدينة'],school:['🎒','Школа й навчання','School and learning','École et formation','المدرسة والتعلم'],vrijetijd:['⚽','Дозвілля','Free time','Loisirs','أوقات الفراغ'],sociaal:['🤝','Спілкування з людьми','Getting along with people','Les contacts avec les gens','التواصل مع الناس'],future:['🔜','Плани на майбутнє','Plans for the future','Projets d’avenir','خطط للمستقبل']
 };
 function mount(root,bridge){
  const course=LerenLearningPath.catalog(bridge.data,bridge.curriculum),model=LerenLearningPath.create(course,{getItem:k=>localStorage.getItem(k),setItem:(k,v)=>localStorage.setItem(k,v)},{repair:()=>bridge.repairAllowed?.()!==false});
  // Guided three-turn conversation after a lesson (offline, no AI); saved only on this device.
  const talkOk=!!globalThis.LerenLessonConversation?.createView;
  const conversation=talkOk?LerenLessonConversation.create(course,{getItem:k=>localStorage.getItem(k),setItem:(k,v)=>localStorage.setItem(k,v)}):null;
  const talkText=key=>talkOk?LerenLessonConversation.tr(key,lang):'';
  const talkView=talkOk?LerenLessonConversation.createView(conversation,{...bridge,render:()=>render(),exit:()=>go('home'),lessonWords:id=>(model.lesson(id)?.ids||[]).map(id=>course.cards.get(id).nl),nextLesson(){if(guidedPracticeDone())return;const s=model.state.session;if(s&&s.kind==='lesson'&&(s.phase<2||s.index<s.ids.length)){go('lesson');return}const l=model.continueRoute();go(l?'intro':'home')}}):{cancel(){},clear(){},render(){}};
  // TEST-050 RC: a conversation is offered only when the learner already knows most of its words (A1.1 beginners must not get
  // phrases far above their level). Known = Dutch words of the cards in finished lessons plus the lesson just played; offline.
  const TALK_READY=0.7,talkWords=s=>String(s||'').toLowerCase().replace(/[^a-zà-ÿ' ]/g,' ').split(/\s+/).filter(w=>w.length>1);
  // LerenBe 273 (Codex P2-02): «known» = words of lessons passed with at least 80% (model.mastered), minus the words now on the
  // mistakes list. A lesson finished with 0/5 used to count, and the lesson asked about counted before it was played.
  // forecast=true only while drafting today's plan: the next lesson counts as if passed; the practice step checks again when
  // it comes and is skipped if the words are not known by then.
  function talkCoverage(id,forecast=false){const l=model.lesson(id),C=LerenLessonConversation,words=l&&talkOk?(C.dialogWords?C.dialogWords(l):[...new Set((C.SCENARIOS?.[l.chapter]||[]).flatMap(t=>talkWords(t.q+' '+t.sample)))]):[];if(!words.length)return 0;
   const known=new Set(),wrong=new Set(model.state.mistakes),add=lid=>{for(const c of model.lesson(lid)?.ids||[])if(!wrong.has(c))for(const w of talkWords(course.cards.get(c)?.nl))known.add(w)};
   let passed=0;for(const lid of Object.keys(model.state.completed))if(model.mastered(lid)){add(lid);passed++}if(forecast&&!passed)return 0;if(forecast)add(id); // TEST-050: the very first session stays one lesson
   return words.filter(w=>known.has(w)).length/words.length} // release 292: the lesson's own dialogue when it has one, names excluded
  // Release 292 (video report: the same «Hallo / Hoe heet je» dialogue after every lesson): a lesson without its own dialogue
  // gets its chapter's dialogue once — labelled as a topic review in the conversation — never again after another lesson.
  const chapterTalkDone=l=>{const C=LerenLessonConversation;if(!C.dialogFor||C.dialogFor(l)?.own)return false;return conversation.state.completed.some(x=>{const o=model.lesson(x);return o&&o.chapter===l.chapter&&!C.dialogFor(o)?.own})};
  const talkReady=(id,forecast=false)=>{const l=model.lesson(id);if(talkOk&&l&&chapterTalkDone(l))return false;return talkCoverage(id,forecast)>=TALK_READY};
  function beginTalk(id){if(!talkOk||!model.lesson(id))return;if(conversation.state.lesson===id&&conversation.unfinished())conversation.resume();else conversation.begin(id);talkView.clear();go('talk')}
  // A started but unfinished conversation (left for another screen or closed the app) is offered on the home screen.
  const talkOpen=()=>talkOk&&!!model.lesson(conversation.state.lesson)&&conversation.unfinished(); // release 292: 5–8 turns, not 3
  const languages=['uk','en','fr','ar'];let lang=bridge.language(),screen='home',feedback=null,mapLevel='A1.1',mapChapter=null,autoSaid=null,autoNext=null;
  const t=k=>copy[lang][k],word=id=>course.cards.get(id),translation=w=>w[lang]||w.uk,title=ch=>(names[ch.id]||['📖',ch.nl,ch.nl,ch.nl,ch.nl])[languages.indexOf(lang)+1],icon=ch=>(names[ch.id]||['📖'])[0];
  const node=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
  const button=(label,fn,primary=false)=>{const b=node('button',primary?'lp-button lp-primary':'lp-button',label);b.type='button';b.onclick=fn;return b};
  // TEST-050: a random LIFE call must not interrupt an active lesson. The module stays loaded (its own tests, later Smart
  // Calls after the dependency audit), but while the focus mode is on it is never active.
  const CALLS_IN_LESSON=!globalThis.LerenFocusLesson;
  const midLessonCall=globalThis.LerenMidLessonCall?.create({
   active:()=>CALLS_IN_LESSON&&screen==='lesson'&&model.state.session?.kind==='lesson',
   eligible:()=>Object.keys(model.state.completed).some(id=>model.state.completed[id]>0),
   boundary:()=>{const s=model.state.session;return screen==='lesson'&&!feedback&&s?.kind==='lesson'&&s.index>0&&s.index<s.ids.length},
   level:()=>model.course,language:()=>lang,speak:text=>bridge.speak(text)
  });
  const lessonTitle=l=>(bridge.lessonLabel(l.tab,lang)||l.tab)+(l.parts>1?' · '+t('part')+' '+l.part+'/'+l.parts:'');
  const chapter=l=>course.chapters.find(c=>c.id===l.chapter);
  function go(next){talkView.cancel();if(screen==='talk'&&next!=='talk')conversation?.pause();bridge.stop();feedback=null;screen=next;render();root.ownerDocument?.defaultView?.scrollTo({top:0,behavior:'instant'});const heading=root.querySelector?.('h2');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}}
  // The selected course is shared with the rest of the app (free practice, games, tests, AI tutor).
  function syncCourse(){const host=bridge.level?.();if(host&&host!==model.course&&model.levels.includes(host))model.setCourse(host)}
  function pickCourse(level){if(level===model.course)return true;if(bridge.setLevel&&bridge.setLevel(level)===false)return false;model.setCourse(level);mapLevel=level;return true}
  function begin(l,direct=false){if(chapter(l).level!==model.course&&!pickCourse(chapter(l).level))return;const s=model.state.session;if(s?.kind==='lesson'&&s.lesson===l.id&&(s.phase<2||s.index<s.ids.length)){go('lesson');return}model.begin(l.id);go(direct?'lesson':'intro')} // direct: the home's main button opens the lesson itself (TEST-019)
  // ---- TEST-050 «Фокус»: on these screens the header, the dock and the footer are hidden (modules/focus-lesson).
  const FL=globalThis.LerenFocusLesson,FOCUS_SCREENS=new Set(['lesson','intro','talk','placement','guided']);
  const focusOn=()=>!!FL&&FOCUS_SCREENS.has(screen);
  function exitFocus(){stepView?.cancel?.();stepView=null;go('home')}
  function focusBar(){
   const s=model.state.session,base={lang,xp:bridge.xp?.(),onExit:exitFocus};
   if(screen==='talk')return FL.bar({...base,kind:'talk',index:Math.min(conversation?.state.index||0,conversation?.turns().length||3),total:conversation?.turns().length||3}) // release 292: the dialogue's real length;
   if(screen==='placement'){const p=model.state.placement;return FL.bar({...base,kind:'placement',index:p?.index||0,total:p?.ids?.length||12})}
   if(screen==='guided'){const st=G&&todayState();return FL.bar({...base,kind:'session',index:st?st.steps.filter(x=>x.done).length:0,total:st?st.steps.length:1})}
   if(!s)return FL.bar({...base,kind:'session',index:0,total:1});
   if(s.kind==='lesson')return FL.bar({...base,kind:'lesson',phase:screen==='intro'?0:s.phase,index:screen==='intro'?0:s.index,total:s.ids.length});
   return FL.bar({...base,kind:'review',index:s.index,total:s.ids.length});
  }
  function shell(){
   root.replaceChildren();root.lang=lang;root.dir=lang==='ar'?'rtl':'ltr';root.dataset.screen=screen;
   FL?.enter(focusOn());if(focusOn()){root.appendChild(focusBar());saveWarning();return}
   root.appendChild(LerenFocus.tools({lang,backLabel:screen==='map'&&mapChapter?LerenFocus.tr(lang).all:null,back:screen==='home'||screen==='map'&&!mapChapter&&guidedOn()?null:()=>{if(screen==='map'&&mapChapter){mapChapter=null;render()}else go('home')}}));
   saveWarning();
  }
  // LerenBe 273 (Codex P2-03): when the browser refuses to save the route or today's plan, every screen says so (the Focus
  // mode hides the old .lp-caption note). Inline style: no new CSS on the render-blocking budget.
  function saveWarning(){if(model.persistent&&G?.saveOk!==false)return;const p=node('p','lp-save-warning',t('memory'));p.setAttribute('role','alert');p.dataset.save='failed';Object.assign(p.style,{margin:'8px 0',padding:'8px 12px',borderRadius:'10px',background:'#fdecea',color:'#7a1d12',fontSize:'14px',lineHeight:'1.4'});root.appendChild(p)}
  function note(){root.appendChild(node('p','lp-caption',t(model.persistent?'saved':'memory')))}
  // ---- TEST-050 Guided Learning («Today with Lexi»). On when the host says so (bridge.guided) and both modules are loaded;
  // otherwise this file behaves exactly as before. The plan only chooses WHICH existing step comes next: the lessons, the
  // warm-up review, the offline conversation and the XP rules (personal best per lesson, no XP for review) are unchanged.
  const G=globalThis.LerenGuided,TD=globalThis.LerenToday,store={getItem:k=>localStorage.getItem(k),setItem:(k,v)=>localStorage.setItem(k,v),removeItem:k=>localStorage.removeItem(k)};
  const guidedOn=()=>!!(G&&TD&&bridge.guided?.());
  let stepView=null;
  const pausedLesson=()=>{const s=model.state.session;return s?.kind==='lesson'&&(s.phase<2||s.index<s.ids.length)&&chapter(model.lesson(s.lesson)).level===model.course?model.lesson(s.lesson):null};
  const todayState=()=>{const st=G.today(store);return st&&st.course===model.course?st:null};
  const earnedBadges=()=>{try{const raw=JSON.parse(localStorage.getItem('leren_achievements_v1')||'{}');return Object.keys(raw&&raw.earned||{})}catch{return []}};
  function draftPlan(){const prof=G.profile(store),stats=bridge.stats?.()||{},due=bridge.due?bridge.due():[],paused=pausedLesson();
   const upcoming=paused||model.recommended();
   return G.plan({review:!paused&&model.warmupDue(due)?model.warmupIds(due).length:0,paused:paused?.id||null,goal:stats.goal,pace:prof.pace,practice:talkOk&&!!upcoming&&talkReady(upcoming.id,true)})} // practice only when its words are mostly known
  function stepLabel(step,first){const tt=TD.tr(lang);if(step.kind==='review')return tt.review(step.words||3);if(step.kind==='practice')return tt.practice;const l=step.lesson?model.lesson(step.lesson):first?pausedLesson()||model.recommended():null;return l?tt.lesson(lessonTitle(l)):tt.lessonNext}
  function guidedScreen(){stepView?.cancel();stepView=null;talkView.cancel();bridge.stop();feedback=null;screen='guided';shell()}
  // TEST-050: a learner who chose English or French at the first run gets the same Today screen for that course;
  // «Start learning» opens the course player straight in the next lesson. The Dutch route is not touched.
  function otherCourse(){try{const c=globalThis.LerenCourses?.current?.(localStorage);return c&&c!=='nl'&&globalThis.LerenCoursePlayer?.status?c:null}catch{return null}}
  function otherTodayHome(id){
   const P=globalThis.LerenCoursePlayer,info=P.status(id,lang);if(!info){return false}
   const stats=bridge.stats?.()||{},nm=G.name(store),mode=info.allDone?'allDone':info.resume?'resume':'start';
   const steps=info.allDone?[]:[{kind:'lesson',label:info.label,min:6,done:false,current:mode==='resume'}];
   TD.home(root,{lang,name:nm.name,topic:info.topic,steps,minutes:steps.length?6:0,mode,position:mode==='resume'?{index:0,total:1}:null,review:0,lessonLabel:info.label,
    stats:{streak:stats.streak,min:stats.min,goal:stats.goal,pct:info.total?Math.round(info.done/info.total*100):0,course:info.name+' '+info.level},
    lexi:{available:bridge.lexiAvailable?.()!==false,onOpen:()=>bridge.chat?.()},ask:null,note:info.beta?TD.tr(lang).betaNote(info.total,info.levels):'',
    onStart:()=>{P.open(id,lang,{start:true,onClose:()=>render()})},onLearn:()=>{P.open(id,lang,{onClose:()=>render()})}});
   return true;
  }
  function todayHome(){
   {const oc=otherCourse();
    // Release 283: English and French lessons load on demand (LerenCourses.load, started early for their learners). Until
    // they are there this home stays empty for a moment rather than showing the Dutch route, then it is drawn again.
    if(oc&&!globalThis.LerenCourseData?.[oc]&&globalThis.LerenCourses?.FILES?.[oc]&&LerenCourses.load){root.setAttribute('aria-busy','true');LerenCourses.load(oc).then(ok=>{root.removeAttribute('aria-busy');if(ok)render()});return}
    if(oc&&otherTodayHome(oc))return}
   const st=todayState(),placing=!!model.state.placement,next=pausedLesson()||model.recommended();let mode,steps=[],position=null;
   if(placing)mode='placing';else if(st&&!G.finished(st)){mode='resume';steps=st.steps;position=G.position(st)}else if(!next)mode='allDone';else{mode=st?'done':'start';steps=draftPlan()}
   let first=true;const items=steps.map((s,i)=>{const done=mode==='resume'&&s.done,label=s.kind==='lesson'?stepLabel(s,first&&!done):stepLabel(s);if(s.kind==='lesson'&&!done)first=false;return {kind:s.kind,label,min:s.min,done,current:mode==='resume'&&i===position.index}});
   const stats=bridge.stats?.()||{},cs=model.courseStats(model.course),nm=G.name(store),ch=next&&chapter(next);
   TD.home(root,{lang,name:nm.name,topic:ch?title(ch):'',steps:items,minutes:steps.filter(s=>!(mode==='resume'&&s.done)).reduce((a,s)=>a+s.min,0),mode,position,
    review:steps.find(s=>s.kind==='review')?.words||0,lessonLabel:next?lessonTitle(next):'',paused:mode==='start'&&!!pausedLesson(),advice:mode!=='placing'&&bridge.advice?bridge.advice():null, // TEST-050: priority 1 — an unfinished lesson is offered as «Продовжити урок»
    
    stats:{streak:stats.streak,min:stats.min,goal:stats.goal,pct:cs.total?Math.round(cs.done/cs.total*100):0,course:model.course},
    lexi:{available:bridge.lexiAvailable?.()!==false,onOpen:()=>bridge.chat?.()},
    ask:G.askName(store,bridge.existing?.())?{onSave:(n,ai)=>{G.setName(store,n,ai);G.saveProfile(store,{namePrompt:'done'});render()},onLater:()=>{G.saveProfile(store,{namePrompt:'later'});render()}}:null,
    onStart:()=>{if(placing){go('placement');return}guidedStart()},onLearn:()=>bridge.learn?bridge.learn():openMap()});
   // TEST-057A: the personal plan (forgotten words, frequent mistakes, weak grammar, new words) under the session card.
   if(!placing)try{bridge.smartPlan?.(root,{unfinished:mode==='resume'||mode==='start'&&pausedLesson()?{label:next?lessonTitle(next):''}:null})}catch(e){}
  }
  // «Start learning»: resume today's unfinished session, or plan a new one (a finished one is extended the same day).
  function guidedStart(){
   let st=todayState();
   if(!st||G.finished(st)){const steps=draftPlan();st=st?G.extend(store,st,steps):G.start(store,{steps,course:model.course,badges:earnedBadges()})}
   if(!model.state.started)model.start();
   runStep(st);
  }
  function runStep(st){
   const step=G.current(st);if(!step){if(G.finished(st))guidedResult(st);else go('home');return} // all done (e.g. the lesson was finished before the app closed): the summary, never a silent home
   const skip=()=>{if(G.complete(store,st,step.id,{}))runStep(st);else stepSaveFailed(()=>runStep(todayState()||st))};
   if(step.kind==='review'){if(model.state.session?.kind==='review'){go('lesson');return}if(model.beginWarmup(bridge.due?bridge.due():[])){go('lesson');return}skip();return}
   if(step.kind==='lesson'){
    let l=step.lesson?model.lesson(step.lesson):null;const s=model.state.session;
    if(l&&Object.hasOwn(model.state.completed,l.id)&&!(s?.kind==='lesson'&&s.lesson===l.id)){skip();return} // finished, but the app closed before the step was marked
    if(!l){l=pausedLesson()||model.recommended();if(!l){skip();return}G.bind(store,st,step.id,l.id)}
    begin(l,true);return;
   }
   const last=[...st.steps].reverse().find(x=>x.kind==='lesson'&&x.done&&x.lesson)?.lesson;
   if(!talkOk||!last||!model.lesson(last)||!talkReady(last)){skip();return} // not ready yet: the step is skipped, never forced
   beginTalk(last);
  }
  // After a finished lesson or review: true when it was the current step of today's session (then the session screens take over).
  // LerenBe 276: marking today's step is part of the lesson's commit (finishCommit); the screens come after it succeeded.
  function guidedMark(result,gain){
   if(!guidedOn())return null;const st=todayState(),step=G.current(st);if(!step)return null;
   const match=step.kind==='review'?result.kind==='review':step.kind==='lesson'&&result.kind==='lesson'&&(!step.lesson||step.lesson===result.id);if(!match)return null;
   if(step.kind==='lesson'&&!step.lesson)G.bind(store,st,step.id,result.id);
   G.complete(store,st,step.id,{correct:result.correct,total:result.total,gain});return st;
  }
  function guidedFinished(st,result,gain,topic){if(!st)return false;guidedScreen();guidedAfter(st,{correct:result.correct,all:result.total,gain,topic});return true}
  // LerenBe 276 (Codex NO-GO of 275): the finished lesson (route), its points and today's step are saved together or not
  // at all. On a refused write everything stored is put back (bridge.transaction), the lesson is taken out of memory again
  // (model.undoFinish) and today's plan is read from storage again (G.forget): the page shows what a reload would show,
  // never «+25 XP» or a finished step that was not saved. The session stays on its last card, so «Try again» retries.
  function finishCommit(){
   const tx=bridge.transaction?.()||null,f0=model.fails,g0=G?.fails??0;let result,gain,st;
   try{
    result=model.finish();if(!result){tx?.abort();return null}
    gain=result.kind==='lesson'?bridge.complete(result.id,result.correct,result.total):0;
    st=result.passed===false?null:guidedMark(result,gain);
   }catch(e){tx?.abort();model.undoFinish();G?.forget?.();throw e} // never leave a commit open or half applied
   const ok=model.fails===f0&&(G?.fails??0)===g0;
   if(tx?tx.commit(ok):ok)return {result,gain,st};
   model.undoFinish();G?.forget?.();return {failed:true,result};
  }
  const SAVE_T={uk:['Результат не збережено','Браузер не зміг записати урок. Бали й крок дня не нараховано, щоб нічого не загубилося. Звільни місце в браузері й спробуй ще раз.','Спробувати ще раз'],
   en:['Result not saved','The browser could not save the lesson. No points or daily step were counted, so nothing gets lost. Free some browser storage and try again.','Try again'],
   fr:['Résultat non enregistré','Le navigateur n’a pas pu enregistrer la leçon. Aucun point ni étape du jour n’ont été comptés, pour ne rien perdre. Libère de l’espace dans le navigateur et réessaie.','Réessayer'],
   ar:['لم تُحفظ النتيجة','تعذّر على المتصفح حفظ الدرس. لم تُحتسب النقاط ولا خطوة اليوم حتى لا يضيع شيء. حرّر مساحة في المتصفح وحاول مجدداً.','حاول مجدداً']};
  // A daily step that could not be saved: no success screen, the step stays open, «Try again» repeats it.
  function stepSaveFailed(again){G.forget?.();guidedScreen();saveFailed(node('div','lp-exercise'),again)}
  function saveFailed(box,again=()=>render()){
   const tt=SAVE_T[lang]||SAVE_T.uk,alert=node('div','lp-save-failed');alert.setAttribute('role','alert');alert.dataset.save='failed';alert.dataset.commit='failed';
   Object.assign(alert.style,{margin:'8px 0',padding:'12px',borderRadius:'12px',background:'#fdecea',color:'#7a1d12',lineHeight:'1.4'});
   alert.append(node('strong','',tt[0]),node('p','',tt[1]));box.appendChild(alert);
   const retry=button(tt[2],again,true);retry.dataset.action='retry-save';
   if(focusOn()){root.append(box,FL.actions(retry));FL.toTask();return}
   box.append(retry,button(t('home'),()=>go('home')));root.appendChild(box);
  }
  const FAIL_T={uk:{title:'Урок ще не зараховано',text:(n,t)=>'Щоб пройти урок, потрібно щонайменше '+n+' з '+t+' правильних відповідей. Повтори слова — і спробуй ще раз.',again:'Пройти урок ще раз',lexi:'Нічого страшного — ще одна спроба, і все вийде!'},
   en:{title:'Lesson not passed yet',text:(n,t)=>'To pass the lesson you need at least '+n+' of '+t+' correct answers. Review the words and try again.',again:'Take the lesson again',lexi:'No problem — one more try and you will get it!'},
   fr:{title:'Leçon pas encore validée',text:(n,t)=>'Pour valider la leçon, il faut au moins '+n+' bonnes réponses sur '+t+'. Révise les mots et réessaie.',again:'Refaire la leçon',lexi:'Pas grave — encore un essai et ça ira !'},
   ar:{title:'لم يُحتسب الدرس بعد',text:(n,t)=>'لاجتياز الدرس تحتاج إلى '+n+' إجابات صحيحة على الأقل من '+t+'. راجع الكلمات وحاول مجدداً.',again:'أعد الدرس',lexi:'لا بأس — محاولة أخرى وستنجح!'}};
  function failedLesson(box,result,ids,gain){
   const T=FAIL_T[lang]||FAIL_T.uk,need=model.passMark(result.total);box.dataset.lessonResult='failed';
   if(focusOn())box.prepend(FL.lexi(T.lexi,{live:true,tone:'wrong'}));
   box.append(node('h3','',T.title),node('p','lp-result',result.correct+' / '+result.total),node('p','',T.text(need,result.total)));
   if(gain)box.appendChild(node('p','lp-points','+'+gain+' '+t('points')));
   const list=node('ul');ids.forEach(id=>list.appendChild(node('li','',word(id).nl+' — '+translation(word(id)))));box.appendChild(list);
   const again=button(T.again,()=>begin(model.lesson(result.id)),true);again.dataset.action='retry-lesson';box.appendChild(again);
   if(model.mistakes().length)box.appendChild(button(t('reviewBtn'),()=>{model.beginReview();go('lesson')}));
   box.appendChild(button(t('home'),()=>go('home')));
   root.appendChild(box);note();
  }
  function guidedPracticeDone(){
   if(!guidedOn())return false;const st=todayState(),step=G.current(st);if(step?.kind!=='practice')return false;
   conversation.pause();if(!G.complete(store,st,step.id,{})){stepSaveFailed(()=>{if(!guidedPracticeDone())go('home')});return true}
   guidedScreen();guidedAfter(st,{correct:0,all:0,gain:0});return true;
  }
  function guidedAfter(st,r){
   if(G.finished(st)){guidedResult(st);return}
   const done=st.steps.filter(s=>s.done).length;
   stepView=TD.stepDone(root,{lang,index:done,total:st.steps.length,...r,nextLabel:stepLabel(G.current(st),true),onNext:()=>{stepView?.cancel();const fresh=todayState();if(fresh)runStep(fresh);else go('home')},onStop:()=>go('home'),autoMs:bridge.autoNextMs?.()??3000});
  }
  function guidedResult(st){
   const sum=G.summary(st),stats=bridge.stats?.()||{},before=new Set(st.badges),fresh=earnedBadges().filter(id=>!before.has(id)),nxt=pausedLesson()||model.recommended();
   const names=fresh.map(id=>{try{return globalThis.LerenRewards?.name?LerenRewards.name({id},lang):''}catch{return ''}}).filter(Boolean);
   TD.result(root,{lang,name:G.name(store).name,correct:sum.correct,all:sum.total,gain:sum.gain,min:stats.min||0,goal:stats.goal||10,badges:names,nextLabel:nxt?lessonTitle(nxt):'',onMore:()=>guidedStart(),onHome:()=>go('home')});
  }
  // TEST-022 language + level choice («Я вчу …»); in the guided mode it lives at the top of the «Learn» tab.
  function levelChoices(){return [['A1.1','a11'],['A1.2','a12'],['A2','a21']].map(([level])=>({level,active:level===model.course,soon:!model.levels.includes(level),...(model.levels.includes(level)?model.courseStats(level):{done:0,total:0}),pick:()=>{if(pickCourse(level))render()}}))}
  function learnHub(){
   if(globalThis.LerenHomeV2?.picker)root.appendChild(LerenHomeV2.picker({lang,levels:levelChoices()}));
   const L=TD.tr(lang).learn,row=node('div','td-learn-row');
   const b=(label,fn,id)=>{const x=button(label,fn);x.dataset.learn=id;row.appendChild(x)};
   if(bridge.tests)b(L.tests,()=>bridge.tests(),'tests');b(L.free,()=>{bridge.stop();bridge.free()},'free');
   if(model.mistakes().length)b(L.mistakes,()=>{model.beginReview();go('lesson')},'mistakes');
   root.appendChild(row);
  }
  function openMap(ch=null){mapChapter=ch;if(ch)mapLevel=course.chapters.find(c=>c.id===ch)?.level||mapLevel;go('map')}
  function topicTile(ch){const stats=model.stats(ch.id);return LerenFocus.topic({chapter:ch,title:title(ch),lang,...stats,done:stats.done,total:stats.total,current:model.recommended()?.chapter===ch.id,onOpen:()=>openMap(ch.id)})}
  function courseSwitch(detail){
   const items=[['A1.1','a11'],['A1.2','a12'],['A2','a21']].map(([level,key])=>({level,key,soon:!model.levels.includes(level),...(model.levels.includes(level)?model.courseStats(level):{done:0,total:0})}));
   root.appendChild(LerenFocus.courses({lang,active:model.course,items,detail,onPick(level){if(pickCourse(level))render()}}));
  }
  function hero(){
   if(guidedOn()){todayHome();return}
   const session=model.state.session,paused=session?.kind==='lesson'&&(session.phase<2||session.index<session.ids.length)&&chapter(model.lesson(session.lesson)).level===model.course?model.lesson(session.lesson):null,next=paused||model.recommended(),placing=!!model.state.placement,stats=model.stats(),started=placing||!!paused||stats.done>0||model.state.started&&model.course===model.levels[0],f=LerenFocus.tr(lang),ch=next&&chapter(next);
   const beginNext=()=>{if(placing){go('placement');return}if(warm&&model.beginWarmup(due)){go('lesson');return}if(next){if(!model.state.started)model.start();begin(next,true)}};
   function panelContent(){
    const key={'A1.1':'a11','A1.2':'a12',A2:'a21'}[model.course]||'a11',cs=model.courseStats(model.course),st2=ch?model.stats(ch.id):{done:0,total:0},legacy2=LerenCompanion.tr(lang);
    const seen=new Set(),canDo=[];for(const id of Object.keys(model.state.completed).reverse()){const l=model.lesson(id);if(!l||chapter(l).level!==model.course)continue;const label=bridge.lessonLabel(l.tab,lang)||'';if(!label||seen.has(label))continue;seen.add(label);canDo.push(label);if(canDo.length>=3)break}
    return LerenFocus.progressPanel({lang,level:model.course,name:LerenFocus.courseName(lang,key),pct:cs.total?Math.round(cs.done/cs.total*100):0,chapter:ch?title(ch):'',done:st2.done,total:st2.total,canDo,allDone:!next&&!placing,startLabel:started?legacy2.resume:legacy2.start,onContinue:beginNext});
   }
   // Guided route: words that need review come first, as a short warm-up before the next lesson (once a day).
   const due=bridge.due?bridge.due():[],warm=!placing&&!paused&&next&&model.warmupDue(due)?model.warmupIds(due).length:0;
   const showcase=globalThis.LerenShowcase?.create({lang,level:model.course,gameCards:()=>bridge.gameCards?.()||[],onGames:()=>bridge.games?.(),onGame:id=>bridge.game?.(id),onClock:()=>bridge.clock?.(),onChat:id=>bridge.chat?.(id),onRoute:()=>root.querySelector('.fh-hero')?.scrollIntoView({behavior:'smooth',block:'start'})});
   // TEST-016 home v2 (modules/home-v2): HERO, interface language, course cards, LIFE, progress — built from this route's
   // own levels and actions. Without the module the original banner and preview card stay.
   // TEST-019: «Your next lesson» is the first and most visible block for everyone (new: «Start learning», with
   // progress: «Continue learning»); the HERO, courses and levels, games and AI follow below — nothing is hidden.
   const labels=START[lang]||START.uk;
   // TEST-022: the language and level choice is one button at the very top of the home («Я вчу …»).
   const levelList=levelChoices();
   const hasPicker=!!globalThis.LerenHomeV2?.picker;
   if(hasPicker)root.appendChild(LerenHomeV2.picker({lang,levels:levelList}));
   root.appendChild(LerenFocus.hero({lang,started,lesson:next?(bridge.lessonLabel(next.tab,lang)||next.tab):'',chapter:ch?title(ch):'',chapterId:ch?.id,part:next?.part,totalParts:next?.parts,placing,allDone:!next&&!placing,level:ch?.level||model.course,done:stats.done,total:stats.total,plan:warm?warmPlan(warm):'',planBy:bridge.person?.().name,goal:goalLine(),startLabel:labels[0],resumeLabel:labels[1],onBegin:beginNext,onPlacement:model.course===model.levels[0]?()=>{model.place();go('placement')}:null,onMap:()=>openMap(),onFree(){bridge.stop();bridge.free()},freeLabel:t('free')}));
   // TEST-022 calm home: until three lessons are done (or the learner asks for everything) the long blocks stay folded.
   const doneLessons=Object.keys(model.state.completed).length,wantAll=(()=>{try{return localStorage.getItem('leren_home_all_v1')==='1'}catch{return false}})();
   // TEST-020 Learning: the topics of the active course with the engine's own counts (read-only); a stop opens its chapter map.
   const route=course.chapters.filter(c=>c.level===model.course).map(c=>({id:c.id,title:title(c),...model.stats(c.id),current:next?.chapter===c.id,open:()=>openMap(c.id)}));
   const homeTop=globalThis.LerenHomeV2?.top?.({lang,started,secondary:true,picker:hasPicker,onContinue:beginNext,route,routeOpen:placing||doneLessons>=3||wantAll,stats:bridge.stats?.(),rewards:()=>bridge.rewards(),levels:levelList});
   if(homeTop)root.appendChild(homeTop);
   else{if(LerenFocus.banner)root.appendChild(LerenFocus.banner());
   // New languages, preview only (lerenbe.com/?multilang=1): English, French, German open in their own player.
   {const pc=globalThis.LerenCoursePlayer?.previewCard?.(lang);if(pc)root.appendChild(pc)}}
   // Below the next lesson: course and level choice, then the showcase (games, AI) — for new and returning learners alike.
   const put=el=>root.appendChild(el);
   if(!homeTop)courseSwitch(()=>panelContent()); // home v2 has its own course cards
   if(bridge.stats&&LerenFocus.progressCard&&!placing&&!homeTop){const ps=bridge.stats();put(LerenFocus.progressCard({lang,streak:ps.streak,min:ps.min,goal:ps.goal,points:ps.points,done:stats.done,total:stats.total,started,onMore:()=>bridge.rewards(),onBegin:beginNext}))}
   // TEST-022: a calm home for beginners. Until three lessons are done (or the learner asks for everything), the long
   // showcase (games gallery, clock, characters, reviews, FAQ, topic preview) is folded into one short «More» block;
   // every part stays one tap away. Duplicates of the next-lesson button and of the LIFE entrance are dropped.
   const simple=!!homeTop&&!placing&&doneLessons<3&&!wantAll;
   const setAll=on=>{try{if(on)localStorage.setItem('leren_home_all_v1','1');else localStorage.removeItem('leren_home_all_v1')}catch{}render()};
   if(homeTop&&showcase){showcase.intro.querySelector('.hs-text-link')?.remove();showcase.features.querySelector('.hs-life')?.remove()}
   root.dataset.home=simple?'simple':'full';
   if(showcase&&!simple){globalThis.LerenLazy?.gate(showcase.intro,'home-showcase');root.appendChild(showcase.intro)} // release 283: its stylesheet loads only when it is shown
   if(talkOpen()&&!paused){const card=node('div','fh-talk-resume');card.append(node('span','',talkText('resume')+' · '+(bridge.lessonLabel(model.lesson(conversation.state.lesson).tab,lang)||'')),LerenFocus.button('💬 '+talkText('resume')+' →',()=>beginTalk(conversation.state.lesson),'fh-talk-btn'));root.appendChild(card)}
   // Peter's advice (from the learner's own results) right under the next step; it opens the exercise itself.
   const advice=!warm&&!placing&&bridge.advice?bridge.advice():null;
   if(advice){const card=node('div','fh-advice'),face=node('img','fh-advice-face');face.src=bridge.person?.().image||'./img/chars/peter.webp';face.alt=bridge.person?.().name||'Peter';face.width=44;face.height=44;const text=node('div','fh-advice-text');text.append(node('strong','',(bridge.person?.().name||'Peter')+':'),node('p','',advice.text));card.append(face,text,LerenFocus.button(advice.label,advice.run,'fh-advice-btn'));root.appendChild(card)}
   if(simple){const m=MORE[lang]||MORE.uk,box=node('section','fh-more'),grid=node('div','fh-more-grid');box.setAttribute('aria-label',m.title);
    const tile=(icon,label,hint,fn,id)=>{const b=LerenFocus.button('',fn,'fh-more-tile');b.dataset.more=id;const ic=node('span','fh-more-icon',icon);ic.setAttribute('aria-hidden','true');const tx=node('span','fh-more-text');tx.append(node('strong','',label),node('small','',hint));b.append(ic,tx);return b};
    grid.append(tile('🎮',m.games,m.gamesHint,()=>bridge.games?.(),'games'),tile('💬',m.chat,m.chatHint,()=>bridge.chat?.('peter'),'chat'),tile('🕒',m.clock,m.clockHint,()=>bridge.clock?.(),'clock'),tile('🗺️',m.topics,m.topicsHint,()=>openMap(),'topics'));
    box.append(node('h2','',m.title),node('p','lp-caption',m.hint),grid,LerenFocus.button(m.all+' ↓',()=>setAll(true),'fh-more-all'));root.appendChild(box)}
   if(showcase&&!simple){globalThis.LerenLazy?.gate(showcase.features,'home-showcase');root.appendChild(showcase.features)}
   const overview=node('section','fh-overview'),heading=node('div','fh-section-heading');heading.append(node('h2','',f.topics),LerenFocus.button(f.all+' →',()=>openMap()));overview.append(heading);
   const tiles=node('div','fh-topic-grid fh-preview-grid'),own=course.chapters.filter(c=>c.level===model.course),start=Math.max(0,own.findIndex(c=>c.id===ch?.id)),others=own.filter(c=>c.id!==ch?.id),preview=[...own.slice(start+1),...own.slice(0,start)].filter(c=>c.id!==ch?.id).slice(0,2);for(const c of preview.length?preview:others.slice(0,2))tiles.appendChild(topicTile(c));overview.appendChild(tiles);if(!simple)root.appendChild(overview);
   const extras=node('div','fh-extras');extras.append(LerenFocus.button('✦ '+f.gifts,()=>bridge.rewards(),'fh-extra-link'),LerenFocus.button(f.about,()=>LerenFocus.about(lang),'fh-extra-link'));if(homeTop&&wantAll&&doneLessons<3)extras.append(LerenFocus.button((MORE[lang]||MORE.uk).less,()=>setAll(false),'fh-extra-link fh-less'));root.appendChild(extras);note();
  }
  // Daily goal (5/10/20 min from the first run or settings): suggests how much to do today; lessons keep their length.
  const GOAL={uk:{plan:g=>g<=5?'Ціль на сьогодні — '+g+' хв: одна частина уроку.':g<=15?'Ціль на сьогодні — '+g+' хв: урок і коротке повторення слів.':'Ціль на сьогодні — '+g+' хв: урок, повторення й гра або розмова.',now:(m,g)=>'Сьогодні: '+m+' з '+g+' хв.',met:(m,g)=>'Ціль на сьогодні виконано ✓ ('+m+' з '+g+' хв). Можна продовжити.'},
   en:{plan:g=>g<=5?'Today’s goal — '+g+' min: one part of a lesson.':g<=15?'Today’s goal — '+g+' min: a lesson and a short word review.':'Today’s goal — '+g+' min: a lesson, a review and a game or a chat.',now:(m,g)=>'Today: '+m+' of '+g+' min.',met:(m,g)=>'Today’s goal reached ✓ ('+m+' of '+g+' min). You can keep going.'},
   fr:{plan:g=>g<=5?'Objectif du jour — '+g+' min : une partie de leçon.':g<=15?'Objectif du jour — '+g+' min : une leçon et une courte révision.':'Objectif du jour — '+g+' min : une leçon, une révision et un jeu ou une discussion.',now:(m,g)=>'Aujourd’hui : '+m+' sur '+g+' min.',met:(m,g)=>'Objectif du jour atteint ✓ ('+m+' sur '+g+' min). Tu peux continuer.'},
   ar:{plan:g=>g<=5?'هدف اليوم — '+g+' دقائق: جزء من درس.':g<=15?'هدف اليوم — '+g+' دقيقة: درس ومراجعة قصيرة للكلمات.':'هدف اليوم — '+g+' دقيقة: درس ومراجعة ولعبة أو محادثة.',now:(m,g)=>'اليوم: '+m+' من '+g+' دقيقة.',met:(m,g)=>'تحقق هدف اليوم ✓ ('+m+' من '+g+' دقيقة). يمكنك المتابعة.'}};
  function goalLine(){const st=bridge.stats?.();if(!st||!st.goal)return '';const G=GOAL[lang]||GOAL.uk;return st.min>=st.goal?G.met(st.min,st.goal):G.plan(st.goal)+(st.min>0?' '+G.now(st.min,st.goal):'')}
  const MORE={uk:{title:'Ще в LerenBe',hint:'Спершу пройди кілька уроків. Решта чекає тут і відкриється на головній після третього уроку.',games:'Ігри',gamesHint:'Слова й фрази у грі',chat:'Поговорити з AI',chatHint:'Lexi відповість на питання',clock:'Годинник',clockHint:'Котра година?',topics:'Усі теми',topicsHint:'Карта курсу',all:'Показати все на головній',less:'Показувати менше'},
   en:{title:'More in LerenBe',hint:'Do a few lessons first. The rest waits here and opens on the home after your third lesson.',games:'Games',gamesHint:'Words and phrases in play',chat:'Talk to AI',chatHint:'Lexi answers your questions',clock:'Clock',clockHint:'What time is it?',topics:'All topics',topicsHint:'Course map',all:'Show everything on the home',less:'Show less'},
   fr:{title:'Plus dans LerenBe',hint:'Fais d’abord quelques leçons. Le reste attend ici et s’ouvrira sur l’accueil après ta troisième leçon.',games:'Jeux',gamesHint:'Mots et phrases en jouant',chat:'Parler à l’IA',chatHint:'Lexi répond à tes questions',clock:'Horloge',clockHint:'Quelle heure est-il ?',topics:'Tous les thèmes',topicsHint:'Plan du cours',all:'Tout afficher sur l’accueil',less:'Afficher moins'},
   ar:{title:'المزيد في LerenBe',hint:'أنجز بضعة دروس أولاً. الباقي ينتظر هنا ويظهر في الصفحة الرئيسية بعد درسك الثالث.',games:'الألعاب',gamesHint:'كلمات وعبارات باللعب',chat:'تحدّث مع الذكاء الاصطناعي',chatHint:'Lexi يجيب عن أسئلتك',clock:'الساعة',clockHint:'كم الساعة؟',topics:'كل المواضيع',topicsHint:'خريطة الدورة',all:'اعرض كل شيء في الرئيسية',less:'اعرض أقل'}};
  const START={uk:['Почати навчання','Продовжити навчання'],en:['Start learning','Continue learning'],fr:['Commencer à apprendre','Continuer à apprendre'],ar:['ابدأ التعلّم','تابع التعلّم']};
  const WARM={uk:n=>'Спершу повторимо '+n+' '+(n<5?'слова':'слів')+', які ти починаєш забувати, потім — новий урок.',en:n=>'First we review '+n+' words you are starting to forget, then a new lesson.',fr:n=>'D’abord on révise '+n+' mots que tu commences à oublier, puis une nouvelle leçon.',ar:n=>'أولاً نراجع '+n+' كلمات بدأت تنساها، ثم درس جديد.'};
  const warmPlan=n=>(WARM[lang]||WARM.uk)(n);
  function courseMap(){
   if(guidedOn()&&!mapChapter)learnHub();
   const f=LerenFocus.tr(lang),head=node('div','fh-map-heading');head.append(node('p','fh-eyebrow',f.course+' '+((mapChapter?course.chapters.find(c=>c.id===mapChapter)?.level:mapLevel)==='A2'?'A2.1':'A1')),node('h2','',mapChapter?title(course.chapters.find(c=>c.id===mapChapter)):f.map),node('p','lp-caption',f.mapHint));root.appendChild(head);
   if(!mapChapter){const levels=node('div','fh-levels');levels.setAttribute('aria-label',f.levelHint);for(const level of model.levels){const b=LerenFocus.button(level,()=>{if(pickCourse(level))render()},'fh-level');b.setAttribute('aria-pressed',String(mapLevel===level));levels.appendChild(b)}root.appendChild(levels);const grid=node('div','fh-topic-grid');for(const ch of course.chapters.filter(c=>c.level===mapLevel))grid.appendChild(topicTile(ch));root.appendChild(grid);root.appendChild(LerenFocus.button(f.newPlace,()=>{model.place();go('placement')}));return}
   const ch=course.chapters.find(c=>c.id===mapChapter),st=model.stats(ch.id),summary=node('div','fh-chapter-summary');summary.append(LerenFocus.meter(st.done,st.total,title(ch)),node('span','lp-caption',st.done+' / '+st.total+' '+f.lessons));root.appendChild(summary);
   const list=node('ol','fh-lesson-list');for(const l of ch.lessons){const done=Object.hasOwn(model.state.completed,l.id),active=model.recommended()?.id===l.id,state=done?'done':active?'current':'ahead',li=node('li','is-'+state),b=button('',()=>begin(l));b.className='fh-lesson-row';const label=node('span','fh-lesson-copy');label.append(node('strong','',lessonTitle(l)),node('small','',done&&!model.mastered(l.id)?t('review'):f[state]));b.append(node('span','fh-lesson-marker',done?'✓':String(ch.lessons.indexOf(l)+1)),label,node('span','fh-lesson-end',done?'✓':active?'→':f.time));if(active)b.setAttribute('aria-current','step');li.appendChild(b);list.appendChild(li)}root.appendChild(list);
   if(talkOk&&st.done){const last=[...ch.lessons].reverse().find(l=>Object.hasOwn(model.state.completed,l.id));if(last&&talkReady(last.id))root.appendChild(button('💬 '+talkText('talk'),()=>beginTalk(last.id)))}
   writeBlock(ch.id);
   if(st.done===st.total)root.appendChild(button(t('openTest'),()=>bridge.assess(ch.id),true));
  }
  // Writing practice (A1.2 topics): one or two short messages or forms per topic, checked with a checklist.
  const WRITE_T={uk:['✍️ Письмо','Напиши коротке повідомлення на тему уроку. Застосунок перевірить його за списком.','Написати'],en:['✍️ Writing','Write a short message on the topic. The app checks it with a checklist.','Write'],fr:['✍️ Écrit','Écris un court message sur le thème. L’application le vérifie avec une liste.','Écrire'],ar:['✍️ الكتابة','اكتب رسالة قصيرة عن موضوع الدرس. يتحقق التطبيق منها بقائمة.','اكتب']};
  const writeTasks=chId=>bridge.writeTasks?bridge.writeTasks(chId,lang):[];
  function writeBlock(chId){const tasks=writeTasks(chId);if(!tasks.length)return;const w=WRITE_T[lang]||WRITE_T.uk,box=node('section','fh-write');box.append(node('h3','',w[0]),node('p','lp-caption',w[1]));
   for(const task of tasks){const b=button((task.best>=100?'✓ ':'')+task.title+(task.best!=null?' · ★ '+task.best+'%':''),()=>bridge.openWrite(task.id,chId));b.classList.add('fh-write-task');b.dataset.write=task.id;box.appendChild(b)}root.appendChild(box)}
  function intro(){const s=model.state.session,l=model.lesson(s.lesson),ch=chapter(l),box=node('div','lp-card');
   if(focusOn()){const L=FL.tr(lang);box.append(node('span','lp-eyebrow',ch.level+' · '+title(ch)),node('h2','',lessonTitle(l)),FL.lexi(L.plan(l.ids.length)));
    const list=node('ul','lp-preview-list fl-chips');l.ids.forEach(id=>{const w=word(id),li=node('li','',w.nl+' — '+translation(w));list.appendChild(li)});box.appendChild(list);root.append(box,FL.actions(button(t('begin'),()=>go('lesson'),true)));return}
   box.append(node('span','lp-eyebrow',ch.level+' · '+title(ch)),node('h2','',lessonTitle(l)),node('p','',t('goalText')));
   const list=node('ul','lp-preview-list');l.ids.forEach(id=>{const w=word(id);list.appendChild(node('li','',w.nl+' — '+translation(w)))});box.append(list,node('p','lp-caption',t('minutes')),button(t('begin'),()=>go('lesson'),true));root.appendChild(box);note()}
  function listenButton(text){const b=button('▶ '+t('sound'),()=>bridge.speak(text,b));b.classList.add('listen','fh-sound');b.setAttribute('aria-label',t('sound')+' · '+text);return b}
  // TEST-051: pictures from the image catalog (data/image-catalog.json, one entry per meaning, shared by every course).
  // The catalog is fetched only when a lesson opens (not on the first screen); each picture loads with its word (AVIF / WebP,
  // 360 / 720 px) and the Service Worker keeps it for offline. A word without a ready picture keeps its drawing / emoji.
  let pics=null,picsAsked=false;
  function loadPics(){if(picsAsked||typeof fetch!=='function')return;picsAsked=true;
   fetch('./data/image-catalog.json').then(r=>r.ok?r.json():null).then(c=>{if(!c||!Array.isArray(c.concepts))return;const m=new Map();
    for(const x of c.concepts)if(x.status==='ready')for(const id of (x.words&&x.words[course.lang||'nl'])||x.words?.nl||[])m.set(id,x);
    pics=m;
    // swap the drawings already on screen in place: a full render would stop the word that is being said
    for(const f of root.querySelectorAll('figure.lp-word-art[data-word]')){const w=word(f.dataset.word),ph=w&&photo(w);if(ph){ph.className=f.className.replace(/\blp-drawn\b/,'')+' lp-photo';ph.removeAttribute('aria-label');f.replaceWith(ph)}}
   }).catch(()=>{picsAsked=false})}
  function photo(w){const x=pics&&pics.get(w.id);if(!x)return null;
   const figure=node('figure','lp-word-art lp-photo'),pic=node('picture'),base='./img/catalog/'+x.id+'-';
   for(const [type,ext] of [['image/avif','avif'],['image/webp','webp']]){const src=node('source');src.type=type;src.srcset=base+'360.'+ext+' 360w, '+base+'720.'+ext+' 720w';src.sizes='(min-width:700px) 420px, 92vw';pic.appendChild(src)}
   const img=node('img');img.src=base+'720.webp';img.alt=(x.alt&&(x.alt[lang]||x.alt.uk))||w.nl;img.width=720;img.height=540;img.decoding='async';pic.appendChild(img);figure.appendChild(pic);return figure}
  function illustration(w){
   const ph=photo(w);if(ph)return ph;
   const figure=node('figure','lp-word-art');figure.dataset.word=w.id;
   if(w.id==='b_wakker'||w.nl==='wakker worden'){
    const img=node('img');img.src='./img/learning-path/wake-cat-v1-656.webp';img.alt='Кіт прокидається і потягується біля будильника';figure.appendChild(img);
   }else if(!w.icon){
    // TEST-052: no verified picture (or a wrong one was hidden): a neutral card, not a stand-in book icon.
    figure.classList.add('lp-neutral');figure.setAttribute('aria-hidden','true');
   }else{
    const icon=String(w.icon),svg=icon.startsWith('<')?icon:(globalThis.LerenCardArt?.A?.[icon]||'');figure.setAttribute('aria-label',w.nl);
    if(svg){figure.classList.add('lp-drawn');figure.innerHTML=svg}
    else if(globalThis.LerenEmoji){const img=globalThis.LerenEmoji.make(icon,'lp-emoji-art');img.alt=w.nl;img.removeAttribute('aria-hidden');figure.appendChild(img)}
    else figure.textContent=icon;
   }
   return figure;
  }
  const mix=a=>globalThis.LerenSmart?LerenSmart.shuffle(a):(b=>{for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b})([...a]);
  let optMemo={key:'',ids:null};
  function options(w,listen){
   const key=listen?lang:'nl',value=w[key]||w.uk,session=screen==='placement'?null:model.state.session,lesson=session?.lesson&&model.lesson(session.lesson),chapterWords=lesson?chapter(lesson).lessons.flatMap(l=>l.ids):[],nearby=[...new Set([...(session?.ids||[]),...chapterWords])].map(word),pool=[...mix(nearby),...mix([...course.cards.values()])],seen=new Set([value]),opts=[{text:value,ok:true,id:w.id}];
   // TEST-057A: the same exercise keeps its order when the screen is drawn again (language change, focus, resize).
   const optKey=w.id+'|'+(listen?1:0)+'|'+screen;if(optKey===optMemo.key&&optMemo.ids){const ids=optMemo.ids;return ids.map(id=>{const x=id===w.id?w:word(id);return {text:(x&&(x[key]||x.uk))||'',ok:id===w.id}}).filter(o=>o.text)}
   // Distinct text prevents two visually identical valid answers.
   // 285: distractors of the same kind, lesson words first, no near-synonyms
   const shape=v=>{const x=String(v).trim(),n=x.split(/\s+/).length;return /[.?!]$/.test(x)||n>3?'s':n>1?'p':'w'},want=shape(value);
   const stems=v=>new Set(String(v||'').toLowerCase().split(/[^\p{L}]+/u).filter(z=>z.length>=5).map(z=>z.slice(0,5)));
   const own=[stems(value),stems(w.nl)],close=x=>[stems(x[key]||x.uk),stems(x.nl)].some((S,i)=>[...S].some(z=>own[i].has(z)));
   const learned=new Set(session?.ids||[]);
   // TEST-052: a synonym or Belgian/Netherlands variant (de vestiaire = de garderobe) is a correct answer too: never a distractor.
   const bare=v=>String(v||'').toLowerCase().replace(/\([^)]*\)/g,'').replace(/\s+/g,' ').trim(),same=x=>x.pair===w.id||w.pair===x.id||(w.pair&&x.pair===w.pair)||bare(x.uk)===bare(w.uk)||bare(x[lang])===bare(w[lang])&&!!bare(w[lang])||bare(x.nl)===bare(w.nl);
   const tiers=[x=>learned.has(x.id)&&shape(x[key]||x.uk)===want,x=>shape(x[key]||x.uk)===want,x=>shape(x[key]||x.uk)!=='s'||want==='s',()=>true];
   for(const fit of tiers){for(const x of pool){if(opts.length===4)break;const text=x[key]||x.uk;if(!seen.has(text)&&x.id!==w.id&&!same(x)&&!close(x)&&fit(x)){seen.add(text);opts.push({text,ok:false,id:x.id})}}if(opts.length===4)break}
   for(const x of pool){if(opts.length===4)break;const text=x[key]||x.uk;if(!seen.has(text)&&x.id!==w.id&&!same(x)){seen.add(text);opts.push({text,ok:false,id:x.id})}}
   // TEST-057A: Fisher–Yates; a comparator-random sort put the right answer first or last in 67 % of questions.
   const out=mix(opts);optMemo={key:optKey,ids:out.map(o=>o.id)};globalThis.LerenSmart?.shown?.(w.id);return out.map(({text,ok})=>({text,ok}));
  }
  function exercises(){
   const s=model.state.session;if(!s){go('home');return}
   const box=node('div','lp-card lp-exercise');if(s.phase===2)box.classList.add('lp-check-phase');
   // The topic name is left out of the small line above when the lesson title already starts with it.
   if(s.kind==='lesson'){const l=model.lesson(s.lesson),ch=chapter(l),lt=lessonTitle(l),words=x=>new Set(x.toLowerCase().split(/[^\p{L}]+/u).filter(w=>w.length>=3)),a=words(lt),b=words(title(ch)),same=b.size>0&&[...b].filter(w=>a.has(w)).length/b.size>=.6;box.append(node('span','lp-eyebrow',ch.level+(same?'':' · '+title(ch))),node('h2','',lt))}else box.appendChild(node('h2','',t('review')));
   const steps=node('ol','lp-steps');['study','listen','check'].forEach((key,i)=>{const li=node('li',i===s.phase?'lp-active':'',(i<s.phase?'✓ ':i+1+'. ')+t(key));if(i===s.phase)li.setAttribute('aria-current','step');steps.appendChild(li)});box.appendChild(steps);
   if(feedback){
    const fb=node('div','lp-feedback '+(feedback.ok?'lp-correct':'lp-wrong'));fb.setAttribute('role','status');const w=word(feedback.id);
    if(focusOn()){
     // Lexi: praise after a right answer, the answer and a reason to keep going after a mistake (local texts, offline).
     const L=FL.tr(lang);fb.appendChild(FL.lexi(feedback.ok?FL.pick(L.right,s.index):L.wrong(w.nl),{tone:feedback.ok?'right':'wrong'}));
     const row=node('div','fl-answer'),txt=node('div','fl-answer-text'),nlw=node('p','lp-word',w.nl);nlw.lang='nl';nlw.dir='ltr';txt.append(node('strong','',t(feedback.ok?'right':'wrong')),nlw,node('p','',translation(w)));row.append(illustration(w),txt,listenButton(w.nl));fb.appendChild(row);
    }else{fb.appendChild(LerenCompanion.feedback(feedback.ok,lang,s.index));fb.append(node('strong','',t(feedback.ok?'right':'wrong')),illustration(w));fb.append(node('p','lp-word',w.nl),node('p','',translation(w)),listenButton(w.nl))}
    if(!feedback.ok){
     if(!feedback.practice)fb.appendChild(button(LerenCompanion.tr(lang).retry,()=>{feedback.practice=true;render()}));
     else{const practice=node('div','comp-practice');practice.appendChild(node('p','',LerenCompanion.tr(lang).practice));
      if(feedback.practiceDone)practice.append(LerenCompanion.feedback(true,lang),node('strong','',LerenCompanion.tr(lang).retryDone));
      else{const choices=node('div','lp-options');for(const o of options(w,false)){const choice=button(o.text,()=>{if(o.ok){optMemo.key='';feedback.practiceDone=true;render()}else{choice.disabled=true;choice.classList.add('lp-wrong')}});choice.lang='nl';choice.dir='ltr';choices.appendChild(choice)}practice.appendChild(choices)}fb.appendChild(practice);
     }
    }
    // TEST-051: a short right / wrong tone once; the right answer is said aloud by itself (TEST-053: after a right answer too,
    // so the learner hears the word they just recognised).
    if(!feedback.voiced){feedback.voiced=true;bridge.audio?.()?.tone(feedback.ok);
     if(bridge.autoSpeak&&typeof setTimeout==='function'){const shown=feedback;setTimeout(()=>{const b=root.querySelector('.fl-answer .listen, .lp-card .fh-sound');if(feedback===shown)bridge.autoSpeak(w.nl,b,'answer')},450)}}
    const next=button(t('nextQ'),()=>{autoNext?.cancel();autoNext=null;feedback=null;render()},true);
    // A right answer: the answer stays, then the next question opens by itself (no extra tap, no scrolling down to «Далі» on a
    // phone). TEST-053: planned by the audio manager — at least 2 / 3 / 5 s (Fast / Normal / Slow, more for long words),
    // never while the word is still loading or playing, with reading time after it; Manual = only «Далі». Not while Lexi's
    // window is open or the tab is hidden. A wrong answer always waits for «Далі».
    const A=bridge.audio?.();
    if(feedback.ok&&A?.advance&&typeof setTimeout==='function'){const shown=feedback;autoNext?.cancel();
     autoNext=A.advance({text:w.nl,valid:()=>{const d=root.ownerDocument;return feedback===shown&&next.isConnected&&screen==='lesson'&&!d?.querySelector('.lexi-host')},go:()=>{autoNext=null;feedback=null;render()}});
     // The learner taps something in the answer (🔊 the word again, Lexi): they stay here, «Далі» goes on (the sound is not cut).
     const stay=()=>{autoNext?.cancel();autoNext=null};fb.addEventListener('pointerdown',stay,{capture:true});fb.addEventListener('keydown',stay,{capture:true})}
    if(focusOn()){box.appendChild(fb);root.append(box,FL.actions(next));FL.toTask();next.focus({preventScroll:true});return}
    box.append(fb,next);root.appendChild(box);next.focus({preventScroll:true});
    // A mistake: the right answer and «Далі» in view without swiping the screen.
    if(!feedback.ok)try{next.scrollIntoView({block:'nearest',behavior:'instant'})}catch{try{next.scrollIntoView(false)}catch{}}
    return;
   }
   if(s.index===s.ids.length){
    if(s.phase<2){const nx=button(t('nextStep')+' → '+t(['study','listen','check'][s.phase+1]),()=>{model.nextPhase();render()},true);
     if(focusOn()){box.append(FL.lexi(FL.tr(lang).phaseDone[s.phase],{live:true,tone:'right'}),node('h3','',t('stepDone')),node('p','',t('phaseHint')[s.phase+1]));root.append(box,FL.actions(nx));FL.toTask();return}
     box.append(node('h3','',t('stepDone')),node('p','',t('phaseHint')[s.phase+1]),nx);root.appendChild(box);return}
    // Was the lesson's topic already complete before this finish? Then the "topic complete" card is not shown again (repeat, page reload).
    const ch0=s.kind==='lesson'?chapter(model.lesson(s.lesson)):null,st0=ch0?model.stats(ch0.id):null,wasDone=!!st0&&st0.done===st0.total;
    const fin=finishCommit();if(!fin){go('home');return}if(fin.failed){saveFailed(box);return}
    const {result,gain}=fin;
    if(guidedFinished(fin.st,result,gain,result.kind==='lesson'&&ch0&&!wasDone&&model.stats(ch0.id).done===model.stats(ch0.id).total?title(ch0):''))return;
    if(result.kind==='lesson'&&result.passed===false){failedLesson(box,result,s.ids,gain);return}
    // Topic complete: a celebration card on top with the next topic and one clear next step. Last topic of a level = block complete.
    let topicCard=false;
    if(result.kind==='lesson'&&ch0&&!wasDone){const st1=model.stats(ch0.id);if(st1.done===st1.total){topicCard=true;
     const nextL=model.recommended(),nextCh=nextL?chapter(nextL):null,sameBlock=!!nextCh&&nextCh.level===ch0.level;
     const card=node('div','lp-topic-done');card.setAttribute('role','status');card.dataset.topic=ch0.id;
     if(sameBlock){card.append(node('div','lp-td-icon',icon(ch0)),node('h3','lp-td-title',t('topicDone')),node('p','lp-td-name',title(ch0)),node('p','lp-td-well',t('topicWell')));
      const nx=node('p','lp-td-next');nx.append(node('span','',t('nextTopic')),node('strong','',icon(nextCh)+' '+title(nextCh)));card.appendChild(nx);
      const go1=button(t('startTopic'),()=>{const l=model.continueRoute();go(l?'intro':'home')},true);go1.dataset.next=nextCh.id;card.appendChild(go1)}
     else{card.classList.add('lp-block-done');card.append(node('div','lp-td-icon','🏆'),node('h3','lp-td-title',t('blockDone')),node('p','lp-td-well',t('blockText')+' '+t('blockGood')));
      card.appendChild(button(nextL?t('nextBlock'):t('home'),()=>{const l=nextL?model.continueRoute():null;go(l?'intro':'home')},true))}
     box.appendChild(card)}}
    // A finished lesson is a success on its own; the daily goal (minutes) is only shown as information.
    if(result.kind==='lesson'&&bridge.goal){const g=bridge.goal(),c=bridge.goalText(g),ok=node('div','lp-done');ok.setAttribute('role','status');ok.append(node('strong','',c.done),node('span','lp-goal-note',c.goal));box.appendChild(ok)}
    // With the topic card on top, «Урок пройдено!» would be a third heading: keep only the score.
    if(focusOn()){const L=FL.tr(lang);box.prepend(FL.lexi(L.result(result.correct,result.total)+' '+(model.mistakes().length?L.nextReview:L.nextLesson),{live:true,tone:'right'}))}
    if(!topicCard)box.appendChild(node('h3','',t(result.kind==='lesson'?'result':'resultReview')));
    box.append(node('p','lp-result',result.correct+' / '+result.total),node('p','',t(result.correct/result.total>=.8?'good':'help')));
    if(gain)box.appendChild(node('p','lp-points','+'+gain+' '+t('points')));
    box.appendChild(node('p','',t('learned')));const list=node('ul');s.ids.forEach(id=>list.appendChild(node('li','',word(id).nl+' — '+translation(word(id)))));box.appendChild(list);
    if(model.mistakes().length)box.appendChild(button(t('reviewBtn'),()=>{model.beginReview();go('lesson')}));
    if(result.kind==='lesson'){const ch=chapter(model.lesson(result.id)),stats=model.stats(ch.id);if(stats.done===stats.total){box.append(node('h3','',t('assess')),node('p','',t('assessHint')),button(t('openTest'),()=>bridge.assess(ch.id)))}}
    if(result.kind==='lesson'&&talkOk&&talkReady(result.id))box.appendChild(button('💬 '+talkText('talk'),()=>beginTalk(result.id),true));
    if(result.kind==='lesson'){const chId=chapter(model.lesson(result.id)).id,task=writeTasks(chId)[0];if(task){const b=button((WRITE_T[lang]||WRITE_T.uk)[2]+': '+task.title,()=>bridge.openWrite(task.id,chId));b.dataset.write=task.id;box.appendChild(b)}}
    if(!topicCard)box.appendChild(button(t('nextLesson'),()=>{const l=model.continueRoute();go(l?'intro':'home')},result.kind!=='lesson'));
    if(result.kind==='lesson')box.appendChild(button(t('repeat'),()=>begin(model.lesson(result.id))));
    root.appendChild(box);note();return;
   }
   loadPics();
   const w=model.current(),listen=s.phase===1;
   // Listening: the counter and the task on one line, then the picture and the yellow "Listen" button side by side,
   // so all four answers fit on a phone screen without scrolling (no big headphones icon above the button).
   // Checking: the same compact row with the small picture and the word to translate.
   const F=focusOn(),L=F?FL.tr(lang):null;
   if(F)box.appendChild(FL.lexi(s.phase===0?L.study:s.phase===1?L.listen:L.check));
   if(s.phase>0){const head=node('p','lp-caption lp-listen-head');head.append(node('strong','',(s.index+1)+' / '+s.ids.length),' · '+t('phaseHint')[s.phase]);const row=node('div','lp-listen-row'+(listen?'':' lp-check-row')),art=node('img','lp-lexi-pic');art.src='./img/lexi/states/thinking.webp';art.alt='';art.width=186;art.height=240;art.decoding='async';art.classList.add('lp-listen-pic'); // TEST-051: no picture of the word in a question (it gave the answer away): Lexi listens / thinks
    if(listen){const play=listenButton(w.nl);play.textContent='🎧 '+t('sound');row.append(art,play);
     // TEST-051: a listening task starts with the sound (it was silent until «Почути» was tapped).
     const heard='listen:'+(s.lesson||'review')+':'+s.index;if(autoSaid!==heard&&bridge.autoSpeak&&typeof setTimeout==='function'){setTimeout(()=>{if(play.isConnected&&autoSaid!==heard){autoSaid=heard;bridge.autoSpeak(w.nl,play,'listen')}},300)}}else row.append(art,node('p','lp-word',translation(w)));box.append(head,row)}
   else if(F){}else box.append(node('p','lp-caption',(s.index+1)+' / '+s.ids.length),node('p','',t('phaseHint')[s.phase]),illustration(w));
   if(s.phase===0){const text=node('p','lp-word',w.nl);text.lang='nl';text.dir='ltr';const row=node('div','fh-word-row'),say=button('🔊',()=>bridge.speak(w.nl,say));say.classList.add('listen','fh-say');say.setAttribute('aria-label',t('sound')+' · '+w.nl);row.append(text,say);
    const task=F?node('div','fl-task'):box;if(F){task.appendChild(illustration(w));box.appendChild(task)}task.append(row,node('p','lp-meaning',translation(w)));
    // Say each new word once by itself; the learner already tapped to get here, and the voice setting decides.
    // TEST-053: «said» is marked when the word is really said: a second render within 250 ms used to leave the card silent.
    const said=(s.lesson||'review')+':'+s.index;if(autoSaid!==said&&bridge.autoSpeak&&typeof setTimeout==='function'){setTimeout(()=>{if(say.isConnected&&autoSaid!==said){autoSaid=said;bridge.autoSpeak(w.nl,say)}},250)}
    if(w.ex_nl){const examples=node('details','fh-example'),heading=node('summary','',LerenFocus.tr(lang).example),example=node('p','lp-example',w.ex_nl);example.lang='nl';example.dir='ltr';examples.append(heading,example);if(w['ex_'+lang])examples.appendChild(node('p','',w['ex_'+lang]));task.appendChild(examples)}
    const actions=node('div','fh-study-actions');actions.append(button(t('remember'),()=>{model.advance(w.id,true);render()},true));
    if(F){root.append(box,FL.actions(actions));FL.toTask();return}box.appendChild(actions);
   }else{
    const choices=node('div','lp-options');for(const o of options(w,listen)){const b=button(o.text,()=>{if(model.advance(w.id,o.ok)){feedback={id:w.id,ok:o.ok};optMemo.key='';bridge.answer(w.id,o.ok,s.phase===2,listen);if(!o.ok)bridge.mistake?.(w,o.text,listen);render()}});if(!listen){b.lang='nl';b.dir='ltr'}choices.appendChild(b)}box.appendChild(choices);
   }
   root.appendChild(box);if(F){FL.toTask();return}note();
  }
  function placement(){
   const box=node('div','lp-card lp-placement'),p=model.state.placement;if(!p){go('home');return}
   box.appendChild(node('h2','',t('place')));
   const help=node('details','lp-placement-help');help.append(node('summary','',({uk:'Як це працює?',en:'How does it work?',fr:'Comment ça marche ?',ar:'كيف يعمل؟'})[lang]),node('p','',t('placeHint')));box.appendChild(help);
   if(p.answers.length===12){const first=p.answers.indexOf(false),ch=course.chapters[first<0?12:first];box.append(node('h3','',t('placeDone')),node('p','lp-meaning',ch.level+' · '+title(ch)),node('p','',t('placeNote')),button(t('accept'),()=>{model.acceptPlacement();bridge.setLevel?.(model.course);mapLevel=model.course;begin(model.recommended())},true));}
   else{
    const w=model.placementCard(),progress=node('div','lp-placement-progress'),meter=node('progress');meter.max=12;meter.value=p.answers.length;meter.setAttribute('aria-label',t('place'));progress.append(node('span','lp-caption',(p.answers.length+1)+' / 12'),meter);const prompt=node('p','lp-word',w.nl);prompt.lang='nl';prompt.dir='ltr';box.append(progress,prompt);
    const opts=node('div','lp-options');options(w,true).forEach(o=>opts.appendChild(button(o.text,()=>{if(model.placementAnswer(w.id,o.ok)){optMemo.key='';render()}})));box.appendChild(opts);
   }
   const skip=button(t('skip'),()=>{model.start();begin(course.lessons[0])});skip.classList.add('lp-skip');box.appendChild(skip);root.appendChild(box);
  }
  // TEST-051: the browser refused a sound before the first tap (Chrome, Samsung Internet, Safari, PWA): one clear button
  // plays it inside the tap; it disappears as soon as sound works.
  const GATE={uk:['🔊 Увімкнути звук','Браузер вимкнув автоматичний звук. Торкнися, щоб чути слова.'],en:['🔊 Turn on sound','The browser blocked automatic sound. Tap to hear the words.'],fr:['🔊 Activer le son','Le navigateur a bloqué le son automatique. Touche pour entendre les mots.'],ar:['🔊 تشغيل الصوت','أوقف المتصفح الصوت التلقائي. المس لسماع الكلمات.']};
  function soundGate(st){const old=root.querySelector('.lp-sound-gate');if(!st||!st.blocked||screen!=='lesson'){old?.remove();return}if(old)return;
   const g=node('div','lp-sound-gate'),[label,hint]=GATE[lang]||GATE.uk,b=button(label,()=>{bridge.audio?.()?.unlock();g.remove()},true);g.setAttribute('role','status');g.append(node('p','',hint),b);root.prepend(g)}
  bridge.audio?.()?.subscribe?.(soundGate);
  function render(){talkView.cancel();bridge.stop();lang=languages.includes(lang)?lang:'uk';syncCourse();if(screen!=='map'||!mapChapter)mapLevel=model.course;shell();if(screen==='home')hero();else if(screen==='guided'){screen='home';shell();hero()}else if(screen==='intro')intro();else if(screen==='placement')placement();else if(screen==='map')courseMap();else if(screen==='talk'&&talkOk){if(focusOn()&&conversation.state.stage==='question'&&!conversation.state.hint)root.appendChild(FL.lexi(conversation.state.index===0?FL.tr(lang).talkIntro:FL.tr(lang).talkNext));talkView.render(root,lang);if(focusOn())FL.toTask()}else exercises();globalThis.LerenEmoji?.enhance(root)}
  // TEST-019: first run → the real first lesson (no detour through the home screen), or the optional starting check.
  function startFirst(){if(!pickCourse('A1.1'))return false;if(!model.state.started)model.start();const l=model.recommended();if(!l)return false;model.begin(l.id);go('lesson');return true}
  function startPlacement(){if(!pickCourse('A1.1'))return false;model.place();go('placement');return true}
  // LerenBe 273 (Codex P1-01): another tab finished a lesson or changed the route → take it in (model.sync never drops this
  // tab's progress); the home and the map show it at once, a running lesson is not interrupted.
  root.ownerDocument?.defaultView?.addEventListener('storage',e=>{if(e.key!==null&&e.key!==model.key)return;const busy=focusOn()||screen==='talk';if(model.sync(!busy)&&!busy)render()});
  render();return {talk(id){if(!talkOk||!model.lesson(id))return false;beginTalk(id);return true},talkCoverage,talkReady,startFirst,startPlacement,refresh(){lang=bridge.language();render()},home(){go('home')},chapter(id){if(course.chapters.some(c=>c.id===id))openMap(id)},open(){go(talkOpen()&&screen==='talk'?'talk':'home')},review(ids){if(!model.reviewWords(ids))return false;go('lesson');return true},pauseSpeech(){talkView.cancel();bridge.stop()},model,conversation,
   // TEST-050: the bottom navigation opens «Today» or «Learn» (the course map), and can start today's session.
   today(){go('home')},map(){openMap()},start(){if(guidedOn())guidedStart()},get screen(){return screen}};
 }
 globalThis.LerenLearningPath.mount=mount;
})();
