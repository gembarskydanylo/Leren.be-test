/* TEST-057A · Smart learning UI: «Мої помилки» notebook, «Робота над помилками» personal lesson, the personal plan card on
   «Сьогодні з Lexi», and the local mini-lessons. Everything is built on the device from the learner's own data; nothing
   here calls the AI or the network. All text is set with textContent (stored strings are never parsed as HTML).
   The app passes an api object (app.js smartApi): lang, get/set (localStorage JSON), say(text), items(), state(id),
   answer(id, ok) (the app's own answer path: same XP and schedule as a lesson), level, topics(), day(). */
(()=>{'use strict';
 const T={
  uk:{nb:'Мої помилки',none:'Помилок поки немає. Вони з’являться тут з усіх уроків, тестів та ігор.',work:'Робота над помилками',times:n=>n>1?'помилок: '+n:'1 помилка',right:'Правильно',mean:'Значення',yours:'Твоя відповідь',rule:'Правило',ex:'Приклад',mn:'Підказка',listen:'🔊 Послухати',again:'Повторити',done:'Вивчено ✓',keep:'Запам’ятовувати мої відповіді (лише на цьому пристрої)',keepNote:'Твої відповіді не надсилаються в акаунт, резервну копію чи Lexi.',
   next:'Далі',finish:'Готово',score:(a,b)=>'Правильно '+a+' з '+b,wrongIs:'Правильна відповідь:',plan:'Твій план на сьогодні',planNote:'План складено з твоїх відповідей на цьому пристрої.',count:n=>n+' завд.',
   sec:{unfinished:'Закінчи розпочатий урок',forgetting:'Слова, які ти забуваєш',mistakes:'Часті помилки',grammar:'Граматика, яку варто підтягнути',due:'Повторення за розкладом',check:'Перевір: знаєш чи вгадав?',new:'Нові слова твого рівня'},
   start:'Почати',lesson:'Міні-урок',empty:'Сьогодні все повторено. Можна взяти новий урок.',more:n=>'і ще '+n,q:'Обери правильний варіант'},
  en:{nb:'My mistakes',none:'No mistakes yet. They will appear here from every lesson, test and game.',work:'Work on my mistakes',times:n=>n>1?n+' mistakes':'1 mistake',right:'Correct',mean:'Meaning',yours:'Your answer',rule:'Rule',ex:'Example',mn:'Tip',listen:'🔊 Listen',again:'Practise',done:'Learned ✓',keep:'Remember my answers (on this device only)',keepNote:'Your answers are not sent to your account, a backup or Lexi.',
   next:'Next',finish:'Done',score:(a,b)=>a+' of '+b+' right',wrongIs:'The right answer:',plan:'Your plan for today',planNote:'Built from your answers on this device.',count:n=>n+(n===1?' task':' tasks'),
   sec:{unfinished:'Finish the lesson you started',forgetting:'Words you are forgetting',mistakes:'Frequent mistakes',grammar:'Grammar to work on',due:'Reviews due today',check:'Check: do you know it or did you guess?',new:'New words for your level'},
   start:'Start',lesson:'Mini-lesson',empty:'Everything is reviewed for today. Take a new lesson.',more:n=>'and '+n+' more',q:'Choose the right option'},
  fr:{nb:'Mes erreurs',none:'Pas encore d’erreurs. Elles apparaîtront ici depuis toutes les leçons, tests et jeux.',work:'Travailler mes erreurs',times:n=>n>1?n+' erreurs':'1 erreur',right:'Correct',mean:'Sens',yours:'Ta réponse',rule:'Règle',ex:'Exemple',mn:'Astuce',listen:'🔊 Écouter',again:'Réviser',done:'Appris ✓',keep:'Mémoriser mes réponses (sur cet appareil seulement)',keepNote:'Tes réponses ne sont envoyées ni au compte, ni à une sauvegarde, ni à Lexi.',
   next:'Suivant',finish:'Terminé',score:(a,b)=>a+' sur '+b+' justes',wrongIs:'La bonne réponse :',plan:'Ton plan du jour',planNote:'Construit à partir de tes réponses sur cet appareil.',count:n=>n+(n===1?' tâche':' tâches'),
   sec:{unfinished:'Termine la leçon commencée',forgetting:'Mots que tu oublies',mistakes:'Erreurs fréquentes',grammar:'Grammaire à travailler',due:'Révisions du jour',check:'Vérifie : tu sais ou tu as deviné ?',new:'Nouveaux mots de ton niveau'},
   start:'Commencer',lesson:'Mini-leçon',empty:'Tout est révisé pour aujourd’hui. Prends une nouvelle leçon.',more:n=>'et '+n+' de plus',q:'Choisis la bonne réponse'},
  ar:{nb:'أخطائي',none:'لا أخطاء بعد. ستظهر هنا من كل الدروس والاختبارات والألعاب.',work:'العمل على أخطائي',times:n=>n>1?'عدد الأخطاء: '+n:'خطأ واحد',right:'الصحيح',mean:'المعنى',yours:'إجابتك',rule:'القاعدة',ex:'مثال',mn:'نصيحة',listen:'🔊 استمع',again:'تدرّب',done:'تعلّمته ✓',keep:'تذكّر إجاباتي (على هذا الجهاز فقط)',keepNote:'لا تُرسل إجاباتك إلى الحساب أو النسخة الاحتياطية أو Lexi.',
   next:'التالي',finish:'تم',score:(a,b)=>a+' صحيحة من '+b,wrongIs:'الإجابة الصحيحة:',plan:'خطتك لليوم',planNote:'مبنية على إجاباتك على هذا الجهاز.',count:n=>n+' مهام',
   sec:{unfinished:'أكمل الدرس الذي بدأته',forgetting:'كلمات بدأت تنساها',mistakes:'أخطاء متكررة',grammar:'قواعد تحتاج إلى تدريب',due:'مراجعات اليوم',check:'تحقّق: هل تعرفها أم خمّنت؟',new:'كلمات جديدة لمستواك'},
   start:'ابدأ',lesson:'درس قصير',empty:'راجعت كل شيء اليوم. خذ درساً جديداً.',more:n=>'و'+n+' أخرى',q:'اختر الإجابة الصحيحة'}
 };
 const tr=lang=>T[lang]||T.uk,rulesLang=lang=>lang==='uk'?'uk':'en';
 const node=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=String(text);return e};
 const btn=(label,fn,cls='btn')=>{const b=node('button',cls,label);b.type='button';b.onclick=fn;return b};
 const nl=e=>{e.lang='nl';e.dir='ltr';return e};
 function css(){if(document.getElementById('smartCss'))return;const l=document.createElement('link');l.id='smartCss';l.rel='stylesheet';l.href='./modules/smart/style.css?v=1';document.head.appendChild(l)}
 const S=()=>globalThis.LerenSmart,RU=()=>globalThis.LerenSmartRules;

 /* ---- Practice runner: a list of exercises {prompt, options:[{text,ok}], why?, onAnswer?(ok)} shown one by one in `box`.
    Options were shuffled once when the exercise was made; this runner never reorders them. */
 function run(box,exercises,api,{title='',onEnd}={}){
  const t=tr(api.lang);let i=0,right=0;css();
  const wrap=node('section','sm-run');wrap.setAttribute('aria-live','polite');box.replaceChildren(wrap);
  function draw(){
   wrap.replaceChildren();if(title)wrap.appendChild(node('h3','sm-run-title',title));
   if(i>=exercises.length){wrap.append(node('p','sm-score',t.score(right,exercises.length)),btn(t.finish,()=>onEnd&&onEnd({right,total:exercises.length}),'btn primary'));return}
   const ex=exercises[i],pr=node('p','sm-prompt',ex.prompt||t.q);if(ex.promptNl)nl(pr);wrap.append(node('p','sm-step',(i+1)+' / '+exercises.length),pr);
   const opts=node('div','sm-opts');let answered=false;
   for(const o of ex.options){const b=(ex.optLang&&ex.optLang!=='nl'?(x=>x):nl)(btn(o.text,()=>{if(answered)return;answered=true;if(o.ok)right++;
     opts.querySelectorAll('button').forEach(x=>{x.disabled=true});b.classList.add(o.ok?'correct':'incorrect');
     const ok=ex.options.find(x=>x.ok);[...opts.children].forEach((x,k)=>{if(ex.options[k].ok)x.classList.add('correct')});
     const fb=node('div','sm-fb');if(!o.ok)fb.append(node('strong','',t.wrongIs+' '),nl(node('span','',ok.text)));if(ex.why)fb.appendChild(node('p','',ex.why));
     try{ex.onAnswer&&ex.onAnswer(o.ok,o.text)}catch(e){}
     wrap.append(fb,btn(t.next,()=>{i++;draw()},'btn primary sm-next'));try{api.say&&api.say(ok.text)}catch(e){}},'opt sm-opt'));opts.appendChild(b)}
   wrap.appendChild(opts);
  }
  draw();
 }

 // ---- Mini-lesson for a grammar topic: rule + mnemonic + 5 exercises (or the rule alone for topics without one).
 function miniLesson(box,key,api,onEnd){
  const R=RU(),L=R&&R.LESSONS[key],x=R&&R.text(key,rulesLang(api.lang)),t=tr(api.lang);if(!R||!x)return;
  const head=node('div','sm-rule');head.append(node('p','sm-k',t.rule),node('p','',x.rule),node('p','sm-k',t.mn),node('p','',x.mn));if(R.R[key]&&R.R[key].ex)head.appendChild(nl(node('p','sm-ex',R.R[key].ex)));
  if(!L){box.replaceChildren(head,btn(t.finish,()=>onEnd&&onEnd(),'btn primary'));return}
  const exercises=L.ex.map(e=>({prompt:e.q,promptNl:!/^\d/.test(e.q),why:api.lang==='uk'?e.why:'',options:S().shuffle(e.o.map((text,k)=>({text,ok:k===0})))}));
  const inner=node('div');box.replaceChildren(head,inner);
  run(inner,exercises,api,{title:(L.t[rulesLang(api.lang)]||L.t.en),onEnd:r=>{if(api.slip)try{api.slip(key,r)}catch(e){}onEnd&&onEnd(r)}});
 }

 // ---- «Робота над помилками»: personal lesson from the notebook. A right answer lowers the count; at zero the entry
 // leaves the notebook (fixed). Uses only local data.
 function mistakesLesson(box,api,onEnd){
  const list=api.get('leren_mistakes',[]),pool=api.items().slice(0,400);
  const L=S().mistakeLesson(list,pool,{n:8,tr:m=>m.why?m.why:''}).filter(e=>e.kind==='choose');
  if(!L.length){box.replaceChildren(node('p','sm-note',tr(api.lang).none));return}
  const R=RU();
  run(box,L.map(e=>({prompt:e.prompt||tr(api.lang).q,options:e.options,why:R?R.text(R.tag(e.m),rulesLang(api.lang)).rule:'',
   onAnswer:ok=>{const cur=api.get('leren_mistakes',[]);if(!Array.isArray(cur))return;const i=cur.findIndex(m=>m&&m.nl===e.m.nl);if(i<0)return;
    if(ok){const n=(cur[i].n||1)-1;if(n<=0)cur.splice(i,1);else cur[i]={...cur[i],n}}else cur[i]={...cur[i],n:Math.min(999,(cur[i].n||1)+1)};api.set('leren_mistakes',cur);if(e.m.id&&api.answer)api.answer(e.m.id,ok)}})),
   api,{title:tr(api.lang).work,onEnd});
 }

 // ---- The notebook (progress screen).
 function notebook(box,api){
  css();const t=tr(api.lang),R=RU(),list=S().mistakesRanked(api.get('leren_mistakes',[])),answers=api.get('leren_mistake_answers',{})||{};
  box.replaceChildren(node('h3','',t.nb));box.classList.add('sm-nb');
  if(!list.length){box.appendChild(node('p','st-own',t.none));return}
  const work=btn(t.work+' ('+Math.min(8,list.length)+')',()=>{const area=node('div','sm-area');box.replaceChildren(node('h3','',t.nb),area);mistakesLesson(area,api,()=>notebook(box,api))},'btn primary sm-work');
  box.appendChild(work);
  const ul=node('div','sm-list');
  for(const m of list.slice(0,30)){
   const d=node('details','sm-item'),s=node('summary');s.append(nl(node('strong','',m.nl)),node('span','sm-n',t.times(m.n||1)));d.appendChild(s);
   const body=node('div','sm-body'),row=(k,v,isNl)=>{if(!v)return;const p=node('p');p.append(node('span','sm-k',k+': '));const val=node('span','',v);if(isNl)nl(val);p.appendChild(val);body.appendChild(p)};
   const key=R?R.tag(m):'woord',rt=R?R.text(key,rulesLang(api.lang)):null;
   row(t.right,m.ok||m.nl,true);row(t.mean,m.why);if(typeof answers[m.nl]==='string')row(t.yours,answers[m.nl],true);
   if(rt&&key!=='woord')row(t.rule,rt.rule);row(t.ex,m.ex||(R&&R.R[key]&&R.R[key].ex),true);if(rt)row(t.mn,rt.mn);
   const acts=node('div','sm-acts');acts.append(btn(t.listen,()=>api.say(m.ok||m.nl),'btn'),
    btn(t.again,()=>{const area=node('div','sm-area');d.appendChild(area);if(R&&R.LESSONS[key]){miniLesson(area,key,api,()=>area.remove())}else{mistakesLessonOne(area,m,api,()=>area.remove())}},'btn'),
    btn(t.done,()=>{api.set('leren_mistakes',S().mistakeRemove(api.get('leren_mistakes',[]),m.nl));const a=api.get('leren_mistake_answers',{});if(a&&a[m.nl]!=null){delete a[m.nl];api.set('leren_mistake_answers',a)}notebook(box,api)},'btn'));
   body.appendChild(acts);d.appendChild(body);ul.appendChild(d)}
  box.appendChild(ul);
  const keepRow=node('label','sm-keep'),cb=node('input');cb.type='checkbox';cb.checked=api.get('leren_mistake_answers_on',false)===true;
  cb.onchange=()=>{api.set('leren_mistake_answers_on',cb.checked);if(!cb.checked)api.set('leren_mistake_answers',{})};
  keepRow.append(cb,node('span','',t.keep));box.append(keepRow,node('p','sm-note',t.keepNote));
 }
 function mistakesLessonOne(area,m,api,onEnd){const L=S().mistakeLesson([m],api.items().slice(0,400),{n:1,tr:x=>x.why||''});if(!L.length||L[0].kind!=='choose'){api.say(m.ok||m.nl);onEnd();return}
  run(area,[{prompt:L[0].prompt||tr(api.lang).q,options:L[0].options}],api,{onEnd})}

 // ---- Plan card on Today. Practice for word sections goes through api.answer (the app's own answer path).
 let planOpen=false;
 function plan(root,api,{unfinished=null}={}){
  if(!S())return;css();const t=tr(api.lang),items=api.items(),now=Date.now();
  const p=S().dailyPlan({items,state:api.state,mistakes:api.get('leren_mistakes',[]),unfinished,topics:api.topics(),level:api.level,now});
  let sec0=root.querySelector('#smartPlan');if(!sec0){sec0=node('section','sm-plan');sec0.id='smartPlan';sec0.setAttribute('aria-labelledby','smartPlanTitle');const home=root.querySelector('.td-home')||root;home.appendChild(sec0)}
  // Folded by default so «Сьогодні» stays one short screen (TEST-050 budget: ≤ 1.6 screens at 320×640); the open state
  // survives the re-render after a practice round.
  const box=node('details','sm-plan-d'),sum=node('summary','sm-plan-sum'),h=node('h2','sm-plan-title',t.plan);h.id='smartPlanTitle';
  sum.appendChild(h);box.appendChild(sum);sec0.replaceChildren(box);
  if(!p.empty)sum.appendChild(node('span','sm-plan-n',t.count(p.sections.reduce((n,x)=>n+(x.items?x.items.length:x.topics?x.topics.length:1),0))));
  // The body is built only while the card is open: a folded card adds nothing to the page but its title line.
  let card=null;const fill=()=>{if(card)return;card=node('div','sm-plan-body');box.appendChild(card);body(card)};
  box.addEventListener('toggle',()=>{planOpen=box.open;if(box.open)fill()});if(planOpen){box.open=true;fill()}
  function body(card){
  if(p.empty){card.appendChild(node('p','sm-note',t.empty));return}
  const byId=new Map(items.map(x=>[x.id,x])),area=node('div','sm-area');
  for(const sec of p.sections){
   const s=node('div','sm-sec');s.dataset.kind=sec.kind;s.appendChild(node('h3','',t.sec[sec.kind]));
   if(sec.kind==='unfinished'){if(sec.label)s.appendChild(nl(node('p','sm-chip-row',sec.label)));card.appendChild(s);continue}
   if(sec.kind==='grammar'){const R=RU();for(const tp of sec.topics){const key=tp.tag==='perfectum'&&R&&R.LESSONS.hebzijn?'hebzijn':tp.tag;s.appendChild(btn(t.lesson+': '+tp.tag+' · '+Math.round(tp.acc*100)+'%',()=>miniLesson(area,R&&R.R[key]?key:'woord',api,()=>plan(root,api,{unfinished})),'btn sm-chip'))}card.appendChild(s);continue}
   if(sec.kind==='mistakes'){const r=node('div','sm-chip-row');for(const x of sec.items)r.appendChild(nl(node('span','sm-chip',x.nl)));s.append(r,btn(t.work,()=>mistakesLesson(area,api,()=>plan(root,api,{unfinished})),'btn sm-go'));card.appendChild(s);continue}
   const r=node('div','sm-chip-row');for(const x of sec.items.slice(0,5))r.appendChild(nl(node('span','sm-chip',x.nl)));
   const go=btn(t.start,()=>{const pool=items.filter(y=>y.tr);const ex=sec.items.map(x=>{const w=byId.get(x.id)||x,right=w.tr||'';const others=S().shuffle(pool.filter(y=>y.id!==w.id&&y.tr&&y.tr!==right)).slice(0,3).map(y=>y.tr);
      return right&&others.length?{prompt:w.nl,promptNl:true,optLang:api.lang,options:S().shuffle([{text:right,ok:true},...others.map(text=>({text,ok:false}))]),onAnswer:ok=>api.answer(w.id,ok)}:null}).filter(Boolean);
     if(ex.length)run(area,ex,api,{title:t.sec[sec.kind],onEnd:()=>plan(root,api,{unfinished})})},'btn sm-go');
   s.append(r,go);card.appendChild(s)}
  card.append(area,node('p','sm-note',t.planNote));
  }
 }
 globalThis.LerenSmartUI={tr,run,miniLesson,mistakesLesson,notebook,plan};
})();
