/* Conversation UI 2.0 (release 292): a message history (coach on the left, learner on the right), compact listen / hint
   buttons, text or voice input (the transcript is editable and never sent automatically), short feedback per status, retry,
   skip, exit and resume, and a summary built from the learner's own answers. The sample answer is shown as help only. */
(() => {
 'use strict';
 const api=globalThis.LerenLessonConversation;
 const rows={
  try:['Спробувати розмову за темою','Try a topic conversation','Essayer un dialogue du thème','جرّب محادثة عن الموضوع'],
  talk:['Поговорити після уроку','Talk after the lesson','Parler après la leçon','تحدّث بعد الدرس'],resume:['Продовжити розмову','Resume conversation','Reprendre la conversation','تابع المحادثة'],with:['Розмова з','Conversation with','Conversation avec','محادثة مع'],
  guided:['Керований діалог','Guided dialogue','Dialogue guidé','حوار موجّه'],chapterReview:['Повторення теми','Topic review','Révision du thème','مراجعة الموضوع'],
  chapterNote:['Окремої розмови для цього уроку ще немає — це загальна розмова за темою розділу.','This lesson has no conversation of its own yet — this is the chapter’s general conversation.','Cette leçon n’a pas encore de dialogue propre — voici le dialogue général du chapitre.','لا توجد محادثة خاصة بهذا الدرس بعد — هذه محادثة عامة عن موضوع الفصل.'],
  autoSpeak:['Озвучувати репліки','Read lines aloud','Lire les répliques','اقرأ الردود بصوت'],speed:['Швидкість','Speed','Vitesse','السرعة'],turnOf:['Репліка','Turn','Réplique','الرد'],
  intro:['Відповідай нідерландською — текстом або голосом.','Answer in Dutch — type or speak.','Réponds en néerlandais — à l’écrit ou à voix haute.','أجب بالهولندية — كتابةً أو صوتاً.'],
  listen:['Послухати','Listen','Écouter','استمع'],answer:['Твоя відповідь нідерландською','Your answer in Dutch','Ta réponse en néerlandais','إجابتك بالهولندية'],send:['Надіслати','Send','Envoyer','أرسل'],
  mic:['Голосом','Voice','Voix','بالصوت'],stop:['Зупинити','Stop','Arrêter','أوقف'],
  recording:['Слухаю… Говори нідерландською.','Listening… Speak Dutch.','J’écoute… Parle néerlandais.','أستمع… تكلّم بالهولندية.'],
  recognized:['Перевір текст і натисни «Надіслати».','Check the text, then tap Send.','Vérifie le texte, puis touche Envoyer.','راجع النص ثم اضغط أرسل.'],
  micError:['Голос не розпізнано. Спробуй ще раз або напиши.','Speech not recognised. Try again or type.','Voix non reconnue. Réessaie ou écris.','لم يُتعرّف على الصوت. حاول مجدداً أو اكتب.'],
  micDenied:['Немає доступу до мікрофона. Дозволь його в налаштуваннях браузера або напиши відповідь.','No microphone access. Allow it in the browser settings or type your answer.','Pas d’accès au micro. Autorise-le dans le navigateur ou écris ta réponse.','لا يوجد إذن للميكروفون. اسمح به في إعدادات المتصفح أو اكتب إجابتك.'],
  micOffline:['Без інтернету розпізнавання голосу недоступне. Напиши відповідь.','Voice recognition needs the internet. Type your answer.','La reconnaissance vocale nécessite Internet. Écris ta réponse.','التعرّف على الصوت يحتاج إلى الإنترنت. اكتب إجابتك.'],
  echoHeard:['У тексті є саме запитання — ми його прибрали. Перевір відповідь.','The question itself was heard too — we removed it. Check your answer.','La question a aussi été entendue — nous l’avons retirée. Vérifie ta réponse.','سُمع السؤال نفسه أيضاً — حذفناه. راجع إجابتك.'],
  hint1:['Початок','Starter','Début','البداية'],hint2:['Приклад','Example','Exemple','مثال'],hint3:['Переклад','Translation','Traduction','الترجمة'],insert:['Вставити початок','Use starter','Utiliser le début','استخدم البداية'],
  correct:['Чудово! Відповідь підходить.','Great! Your answer fits.','Bravo ! Ta réponse convient.','رائع! إجابتك مناسبة.'],
  minor:['Добре! Є дрібна помилка.','Good! One small mistake.','Bien ! Une petite erreur.','جيد! يوجد خطأ صغير.'],
  context:['Фраза правильна, але тут краще так:','Correct phrase, but here this fits better:','Phrase correcte, mais ici on dit plutôt :','العبارة صحيحة، لكن هنا الأفضل:'],
  better:['Краще:','Better:','Mieux :','الأفضل:'],
  echoTip:['Порада: запитання повторювати не потрібно — одразу відповідай.','Tip: no need to repeat the question — just answer.','Astuce : inutile de répéter la question — réponds directement.','نصيحة: لا داعي لتكرار السؤال — أجب مباشرة.'],
  shortTip:['Коротка відповідь — це нормально. Повне речення:','A short answer is fine. Full sentence:','Une réponse courte, c’est bien. Phrase complète :','الإجابة القصيرة جيدة. الجملة الكاملة:'],
  clarify:['Схоже, це ще не відповідь на запитання. Спробуй ще раз.','That does not answer the question yet. Try again.','Ce n’est pas encore une réponse à la question. Réessaie.','هذه ليست إجابة عن السؤال بعد. حاول مجدداً.'],
  negation:['Ти сказав «ні / не». Спробуй відповісти ствердно.','You said “not”. Try a positive answer.','Tu as dit « ne… pas ». Essaie une réponse affirmative.','قلت «لا». جرّب إجابة مثبتة.'],
  notTarget:['Напиши відповідь нідерландською.','Write your answer in Dutch.','Écris ta réponse en néerlandais.','اكتب إجابتك بالهولندية.'],
  offTopic:['Гарне речення, але воно про інше. Подивись на запитання ще раз.','Nice sentence, but it answers another question. Look at the question again.','Belle phrase, mais elle répond à une autre question. Relis la question.','جملة جميلة، لكنها تجيب عن سؤال آخر. انظر إلى السؤال مجدداً.'],
  unverified:['Не можу перевірити цю відповідь автоматично. Вона може бути правильною — продовжуй без штрафу.','I can’t check this answer automatically. It may be right — continue without a penalty.','Je ne peux pas vérifier cette réponse automatiquement. Elle peut être juste — continue sans pénalité.','لا أستطيع التحقّق من هذه الإجابة تلقائياً. قد تكون صحيحة — تابع دون عقوبة.'],
  aiChecking:['Перевіряю з AI…','Checking with AI…','Vérification avec l’IA…','أتحقّق بالذكاء الاصطناعي…'],
  aiChecked:['Перевірено AI','Checked by AI','Vérifié par l’IA','تحقّق منه الذكاء الاصطناعي'],
  aiFailed:['AI зараз недоступний — продовжуй без штрафу.','AI is unavailable right now — continue without a penalty.','L’IA est indisponible — continue sans pénalité.','الذكاء الاصطناعي غير متاح الآن — تابع دون عقوبة.'],
  retry:['Ще раз','Try again','Réessayer','حاول مجدداً'],skip:['Пропустити','Skip','Passer','تخطَّ'],next:['Далі','Next','Suivant','التالي'],exit:['Вийти','Exit','Quitter','خروج'],
  limits:['Перевіряється зміст і окремі форми, не вимова.','Content and selected forms are checked, not pronunciation.','Le sens et certaines formes sont vérifiés, pas la prononciation.','يُتحقّق من المعنى وبعض الصيغ، لا من النطق.'],
  finished:['Розмову завершено!','Conversation complete!','Conversation terminée !','اكتملت المحادثة!'],
  independent:['Самостійно','On your own','En autonomie','بمفردك'],assisted:['З підказкою','With a hint','Avec une aide','بتلميح'],examples:['За прикладом','From the example','Avec l’exemple','من المثال'],
  minorCount:['Дрібні помилки','Small mistakes','Petites erreurs','أخطاء صغيرة'],unverifiedCount:['Без автоматичної перевірки','Not checked automatically','Non vérifiées automatiquement','دون تحقّق تلقائي'],skipped:['Пропущено','Skipped','Passées','تم تخطيها'],
  yourAnswers:['Твої відповіді','Your answers','Tes réponses','إجاباتك'],skippedItem:['(пропущено)','(skipped)','(passée)','(تم التخطي)'],
  wordsUsed:['Слова уроку, які ти використав','Lesson words you used','Mots de la leçon utilisés','كلمات الدرس التي استخدمتها'],
  review:['Що повторити','What to review','À revoir','ما يجب مراجعته'],
  noXp:['Розмова — це практика: бали за урок уже збережені, додаткових балів немає.','This conversation is practice: your lesson points are saved; it adds no extra points.','Cette conversation est un entraînement : tes points de leçon sont enregistrés, sans points en plus.','هذه المحادثة تدريب: نقاط درسك محفوظة ولا تضيف نقاطاً إضافية.'],
  again:['Повторити розмову','Repeat conversation','Refaire la conversation','كرّر المحادثة'],continue:['До наступного уроку','Continue to the next lesson','Passer à la leçon suivante','تابع إلى الدرس التالي'],
  ai:['Вільна розмова з AI через інтернет','Free AI conversation online','Conversation libre avec l’IA en ligne','محادثة حرة مع الذكاء الاصطناعي عبر الإنترنت'],
  saved:['Збережено на цьому пристрої.','Saved on this device.','Enregistré sur cet appareil.','حُفظ على هذا الجهاز.'],
  memory:['Не вдалося зберегти: розмова триває лише на відкритій сторінці.','Could not save: the conversation lasts only while this page is open.','Échec de l’enregistrement : la conversation dure tant que la page est ouverte.','تعذّر الحفظ: تستمر المحادثة ما دامت الصفحة مفتوحة.'],
  vocab:['Слова з уроку','Lesson words','Mots de la leçon','كلمات الدرس'],
  // kept for older callers and translations
  fits:['Відповідь підходить до цієї репліки.','Your answer fits this turn.','Ta réponse convient à cette réplique.','إجابتك مناسبة لهذا الرد.']
 };
 const tr=(key,lang)=>rows[key]?.[api.langs.indexOf(lang)]||rows[key]?.[0]||key;
 const ICON={correct:'✓',correct_with_minor_errors:'✓',needs_clarification:'?',off_topic:'↺',unverified:'•'};
 function createView(model,bridge){
  let generation=0,recording=false,message='',aiBusy=null,spoken=null;
  const node=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
  const nl=e=>{e.lang='nl';e.dir='ltr';return e};
  function cancel(){generation++;recording=false;bridge.stopListening?.()}
  // AI check of an «unverified» answer: only when the bridge offers it (consent, online, budget are checked there).
  function maybeAi(lang){
   const p=model.state.pending,token=model.token(),turn=model.current();
   if(!p||p.status!=='unverified'||p.aiState||!turn||!bridge.aiCheck||aiBusy===token)return;
   const allowed=bridge.aiCheckAllowed?bridge.aiCheckAllowed():true;
   if(!allowed){model.aiState(token,'off');return}
   aiBusy=token;model.aiState(token,'pending');
   Promise.resolve().then(()=>bridge.aiCheck({question:turn.q,answer:p.original,sample:turn.sample,lang})).then(r=>{aiBusy=null;model.applyAi(token,p.original,r)||model.aiState(token,'failed');if(model.token()===token)bridge.render()},()=>{aiBusy=null;model.aiState(token,'failed');if(model.token()===token)bridge.render()});
  }
  function render(root,lang){
   cancel();const t=k=>tr(k,lang),li=api.langs.indexOf(lang),state=model.state,turns=model.turns(),turn=model.current(),token=model.token(),dlg=model.dialog?.()||{};
   const rerender=()=>bridge.render();
   const button=(text,fn,cls='')=>{const b=node('button','lp-button'+(cls?' '+cls:''),text);b.type='button';b.onclick=fn;return b};
   const prefs=state.prefs||{auto:false,rate:1},speak=text=>{cancel();bridge.speak(text,undefined,undefined,prefs.rate)};
   const listenBtn=text=>{const b=button('🔊',()=>speak(text),'lc-icon');b.setAttribute('aria-label',t('listen'));b.title=t('listen');return b};
   const box=node('div','lp-card lc-card lc-v2'),person=bridge.person();
   const coach=node('div','lc-coach'),img=node('img');img.src=person.image;img.alt=person.name;img.width=48;img.height=48;
   const heading=node('div');heading.append(node('span','lp-eyebrow',t(dlg.own===false?'chapterReview':'guided')+(turns.length?' · '+Math.min(state.index+1,turns.length)+' / '+turns.length:'')),node('h2','',t('with')+' '+person.name));coach.append(img,heading);
   const exit=button('✕',()=>{cancel();model.pause();(bridge.exit||bridge.nextLesson)()},'lc-icon lc-exit');exit.setAttribute('aria-label',t('exit'));exit.title=t('exit');coach.appendChild(exit);
   box.appendChild(coach);
   if(dlg.scene?.[lang])box.appendChild(node('p','lp-caption lc-scene',dlg.scene[lang]));
   else if(dlg.own===false&&state.stage!=='summary')box.appendChild(node('p','lp-caption lc-scene',t('chapterNote')));
   // Listening preferences: compact chips (auto read-aloud, speed).
   if(state.stage!=='summary'){const pr=node('div','lc-prefs'),auto=button(prefs.auto?'🔊':'🔈',()=>{model.setPrefs({auto:!prefs.auto});rerender()},'lc-chip');auto.setAttribute('aria-pressed',String(!!prefs.auto));auto.setAttribute('aria-label',t('autoSpeak'));auto.title=t('autoSpeak');auto.classList?.add('lc-auto');pr.appendChild(auto);
    const sp=node('span','lc-speed');sp.setAttribute('role','group');sp.setAttribute('aria-label',t('speed'));for(const r of [0.7,0.85,1]){const b=button(String(r).replace(/^0/,'0')+'×',()=>{model.setPrefs({rate:r});rerender()},'lc-chip lc-rate');b.setAttribute('aria-pressed',String(prefs.rate===r));sp.appendChild(b)}pr.appendChild(sp);box.appendChild(pr)}
   // History: coach lines and the learner's own answers.
   const chat=node('ol','lc-chat');chat.setAttribute('aria-live','polite');
   const coachMsg=(tt,i,current)=>{const m=node('li','lc-msg lc-msg-coach'+(current?' lc-bubble':''));if(tt.scene?.[lang])m.appendChild(node('small','lc-msg-scene',tt.scene[lang]));const row=node('div','lc-msg-row');row.append(nl(node('p','lp-word',tt.q)),listenBtn(tt.q));m.appendChild(row);if(current&&state.hint>=3)m.appendChild(node('small','lc-msg-tr',tt.translations?.[lang]?.q||''));return m};
   const myMsg=(text,status,extra)=>{const m=node('li','lc-msg lc-msg-me lc-'+(status||'draft'));const p=nl(node('p','',text));m.appendChild(p);if(status){const s=node('span','lc-status',ICON[status]||'');s.setAttribute('aria-hidden','true');m.appendChild(s)}if(extra)m.appendChild(extra);return m};
   turns.slice(0,state.index).forEach((tt,i)=>{const r=state.replies[i];chat.appendChild(coachMsg(tt,i,false));chat.appendChild(r.skipped?myMsg(t('skippedItem'),null):myMsg(r.text,r.status))});
   if(turn&&state.stage!=='summary'){chat.appendChild(coachMsg(turn,state.index,true));if(state.stage==='feedback'&&state.pending)chat.appendChild(myMsg(state.pending.original,state.pending.status))}
   box.appendChild(chat);
   if(state.stage==='summary')summary();
   else if(turn&&state.stage==='question')question();
   else if(turn&&state.stage==='feedback')feedback();
   const foot=node('p','lp-caption lc-limits',t('limits'));box.appendChild(foot);root.appendChild(box);
   if(model.lastSaved!==null)root.appendChild(node('p','lp-caption lc-saved',t(model.lastSaved?'saved':'memory')));
   // Keep the newest message (or the feedback) in view; read the new coach line aloud when the learner asked for it.
   const gen=generation;setTimeout(()=>{if(gen!==generation)return;const el=box.querySelector?.('.lc-feedback')||box.querySelector?.('.lc-bubble')||box.querySelector?.('.lc-summary');if(state.index>0||state.stage!=='question')el?.scrollIntoView?.({block:'center',behavior:'smooth'});
    if(prefs.auto&&turn&&state.stage==='question'&&spoken!==token){spoken=token;bridge.speak(turn.q,undefined,undefined,prefs.rate)}},0);
   function question(){
    const hints=node('div','lc-hints');
    for(let i=1;i<=3;i++){const b=button(t('hint'+i),()=>{model.hint(i);message='';rerender()},'lc-chip');b.setAttribute('aria-expanded',String(state.hint>=i));hints.appendChild(b)}
    hints.appendChild(button(t('skip'),()=>{cancel();model.skip(token);message='';rerender()},'lc-chip lc-skip'));
    box.appendChild(hints);
    if(state.hint>=1&&state.hint<=3){const help=node('div','lc-help');help.appendChild(nl(node('p','',turn.stem)));if(state.hint>=2){const row=node('div','lc-msg-row');row.append(nl(node('p','',turn.sample)),listenBtn(turn.sample));help.appendChild(row)}if(state.hint>=3&&turn.translations?.[lang])help.appendChild(node('p','lp-caption',turn.translations[lang].sample));box.appendChild(help)}
    addForm();
   }
   function feedback(){
    const p=state.pending,fb=node('div','lc-feedback lc-fb-'+p.status);fb.setAttribute('role','status');
    const s=p.status,ctx=p.reason==='note';
    const head=s==='correct'?'correct':s==='correct_with_minor_errors'?(ctx?'context':'minor'):s==='off_topic'?'offTopic':s==='unverified'?'unverified':p.reason==='negation'?'negation':p.reason==='not_target'?'notTarget':'clarify';
    fb.appendChild(node('strong','',t(head)));
    if(p.corrected&&s!=='needs_clarification'&&s!=='off_topic'){const row=node('div','lc-msg-row');row.append(node('span','lp-caption',ctx?'':t('better')),nl(node('p','lc-reply',p.corrected)),listenBtn(p.corrected));fb.appendChild(row)}
    if(p.rule&&api.RULES[p.rule])fb.appendChild(node('p','lp-caption',api.RULES[p.rule].explain[li]||''));
    if(p.ai){fb.appendChild(node('p','lp-caption lc-ai',t('aiChecked')+(p.ai.feedback?': '+p.ai.feedback:'')));if(p.ai.suggestedAnswer&&!p.corrected){const row=node('div','lc-msg-row');row.append(nl(node('p','lc-reply',p.ai.suggestedAnswer)),listenBtn(p.ai.suggestedAnswer));fb.appendChild(row)}}
    if(s==='unverified'&&p.aiState==='pending')fb.appendChild(node('p','lp-caption lc-ai',t('aiChecking')));
    if(s==='unverified'&&p.aiState==='failed')fb.appendChild(node('p','lp-caption lc-ai',t('aiFailed')));
    if(p.short&&s==='correct'){fb.appendChild(node('p','lp-caption',t('shortTip')));const row=node('div','lc-msg-row');row.append(nl(node('p','lc-reply',turn.sample)),listenBtn(turn.sample));fb.appendChild(row)}
    if(p.echo&&s!=='needs_clarification')fb.appendChild(node('p','lp-caption',t('echoTip')));
    box.appendChild(fb);
    const actions=node('div','lc-actions');
    if(api.ACCEPTED.includes(s))actions.appendChild(button(t('next')+' →',()=>{cancel();model.next(token);message='';rerender()},'lp-primary'));
    actions.appendChild(button(t('retry'),()=>{model.retry();message='';rerender()},api.ACCEPTED.includes(s)?'':'lp-primary'));
    if(!api.ACCEPTED.includes(s))actions.appendChild(button(t('skip'),()=>{cancel();model.skip(token);message='';rerender()}));
    box.appendChild(actions);
    maybeAi(lang);
   }
   function summary(){
    const st=model.stats();box.appendChild(node('h3','',t('finished')));
    const list=node('dl','lc-summary');
    for(const [key,n] of [['independent',st.independent],['assisted',st.assisted],['examples',st.examples],['minorCount',st.minor],['unverifiedCount',st.unverified],['skipped',st.skipped]])if(n||key==='independent')list.append(node('dt','',t(key)),node('dd','',String(n)));
    box.appendChild(list);
    const used=(bridge.lessonWords?.(state.lesson)||[]).filter(w=>{const k=api.canon(w).replace(/\s*\.\.\.\s*|\s*…\s*/g,' ').trim();return k&&state.replies.some(r=>!r.skipped&&(' '+api.canon(r.text)+' ').includes(' '+k.split(' ').filter(x=>x.length>1).join(' ')+' '))});
    if(used.length){box.appendChild(node('h4','lc-sub',t('wordsUsed')));box.appendChild(nl(node('p','lc-words',used.join(' · '))))}
    const review=state.replies.map((r,i)=>({r,tt:turns[i]})).filter(({r})=>r.skipped||r.status==='correct_with_minor_errors'||r.example);
    if(review.length){box.appendChild(node('h4','lc-sub',t('review')));const ol=node('ul','lc-review');for(const {r,tt} of review){const item=node('li');item.append(nl(node('span','',tt.q+' → ')),nl(node('strong','',r.corrected||tt.sample)));ol.appendChild(item)}box.appendChild(ol)}
    box.append(node('p','lp-caption',t('noXp')));
    const actions=node('div','lc-actions');
    actions.append(button(t('continue'),()=>{model.pause();bridge.nextLesson()},'lp-primary'),button(t('again'),()=>{model.begin(state.lesson);message='';rerender()}));
    if(bridge.ai)actions.appendChild(button(t('ai'),()=>bridge.ai(model.lesson().chapter)));
    box.appendChild(actions);
   }
   function addForm(){
    const form=node('form','lc-form'),input=nl(node('textarea'));input.rows=2;input.maxLength=300;input.value=state.draft;input.placeholder=t('answer');input.setAttribute('aria-label',t('answer'));input.autocomplete='off';input.spellcheck=false;input.setAttribute('autocapitalize','sentences');input.oninput=()=>model.draft(input.value);input.onfocus=()=>setTimeout(()=>form.scrollIntoView?.({block:'end',behavior:'smooth'}),350); // above the phone keyboard
    const status=node('p','lp-caption lc-status-line');status.setAttribute('role','status');status.textContent=message?t(message):'';
    const row=node('div','lc-input-row'),send=node('button','lp-button lp-primary lc-send',t('send'));send.type='submit';
    form.onsubmit=e=>{e.preventDefault();if(!input.value.trim()||recording)return;cancel();if(model.submit(input.value,token,{voice:message==='recognized'||message==='echoHeard'})){message='';rerender()}};
    input.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();form.requestSubmit?form.requestSubmit():form.onsubmit(e)}};
    row.append(input);
    if(bridge.canListen()){
     const mic=button('🎤',()=>{
      if(recording){cancel();mic.textContent='🎤';mic.classList.remove('rec');send.disabled=false;status.textContent='';return}
      if(globalThis.navigator&&navigator.onLine===false){message='micOffline';status.textContent=t('micOffline');return}
      bridge.stop?.(); // the coach's voice must not reach the recogniser
      const micGeneration=++generation;recording=true;mic.textContent='⏹';mic.classList.add('rec');mic.setAttribute('aria-label',t('stop'));send.disabled=true;status.textContent=t('recording');
      bridge.listen(alts=>{if(generation!==micGeneration)return;recording=false;let text=Array.isArray(alts)?alts.find(x=>typeof x==='string'&&x.trim()):'';
        if(text){const q=api.canon(turn.q),c=api.canon(text);let fits=false;try{fits=new RegExp(turn.accept,'u').test(c)}catch{}let m='recognized';if(fits){}else if(q&&c.startsWith(q+' ')){const words=text.trim().split(/\s+/);text=words.slice(q.split(' ').length).join(' ');m='echoHeard'}else if(q&&c===q&&!fits){text='';m='echoHeard'}model.draft(text.slice(0,300));message=m}else message='micError';rerender()},
       err=>{if(generation!==micGeneration)return;recording=false;const code=typeof err==='string'?err:err?.code||err?.error;message=code==='not-allowed'||code==='service-not-allowed'||code==='micDenied'?'micDenied':code==='network'?'micOffline':'micError';rerender()});
     },'lc-icon lc-mic');mic.setAttribute('aria-label',t('mic'));mic.title=t('mic');row.appendChild(mic);
    }
    row.appendChild(send);form.append(row,status);box.appendChild(form);
   }
  }
  return {render,cancel,clear(){message=''}};
 }
 Object.assign(api,{tr,createView});
})();
