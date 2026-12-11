// TEST-051 · playable demo lesson «Привітання» (Dutch A1.1, chapter 1, lesson 1) with the new lesson flow:
// start → new word (big picture, automatic pronunciation) ×5 → listening → choice → writing → right / wrong answers with
// explanation → conversation with Lexi → summary. Local only: no AI, no network calls except the app's own files.
// The demo never writes the real progress (XP, lessons, daily plan): its score lives in sessionStorage.
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const A = window.LerenAudio;
  const IMG = id => ({avif: `../../img/catalog/${id}-360.avif 360w, ../../img/catalog/${id}-720.avif 720w`, webp: `../../img/catalog/${id}-360.webp 360w, ../../img/catalog/${id}-720.webp 720w`, src: `../../img/catalog/${id}-720.webp`});
  const LEXI = s => `../../img/lexi/states/${({greeting: 'greeting', explaining: 'explaining', listening: 'thinking', thinking: 'thinking', correct: 'correct', gentle: 'support', hint: 'hint', support: 'support', end: 'correct'})[s] || 'greeting'}.webp`;

  // The five words (same texts as the course: app.js DATA.phrases phr_1…phr_5) and their catalog concepts.
  const WORDS = [
    {id: 'phr_1', nl: 'hallo', img: 'greeting.hello', uk: 'привіт', en: 'hello', fr: 'bonjour / salut', ar: 'مرحبا', ex: 'Hallo, hoe gaat het?'},
    {id: 'phr_2', nl: 'goedemorgen', img: 'time.morning', uk: 'доброго ранку', en: 'good morning', fr: 'bonjour (le matin)', ar: 'صباح الخير', ex: 'Goedemorgen, meneer.'},
    {id: 'phr_3', nl: 'goedemiddag', img: 'time.afternoon', uk: 'добрий день', en: 'good afternoon', fr: 'bon après-midi', ar: 'نهارك سعيد', ex: 'Goedemiddag, mevrouw.'},
    {id: 'phr_4', nl: 'goedenavond', img: 'time.evening', uk: 'добрий вечір', en: 'good evening', fr: 'bonsoir', ar: 'مساء الخير', ex: 'Goedenavond, mevrouw.'},
    {id: 'phr_5', nl: 'goedenacht', img: 'time.night', uk: 'на добраніч', en: 'good night', fr: 'bonne nuit', ar: 'تصبح على خير', ex: 'Goedenacht en slaap lekker.'}
  ];
  const W = id => WORDS.find(w => w.id === id);

  const T = {
    uk: {start: 'Почати урок', title: 'Привітання', intro: 'П’ять слів, щоб привітатися в будь-яку пору дня. Близько 4 хвилин.', hi: 'Привіт! Я Lexi. Слухай і повторюй уголос — я підкажу.',
      newWord: 'Нове слово', listen: 'Послухай і вибери переклад', choose: 'Як це нідерландською?', write: 'Напиши нідерландською', check: 'Перевірити', next: 'Далі', cont: 'Продовжити',
      right: ['Так! Чудово.', 'Правильно!', 'Саме так!'], wrongT: 'Майже. Правильно:', wrongLexi: 'Нічого страшного — послухай ще раз і запам’ятай.', explainStudy: 'Послухай, повтори вголос і натисни «Далі».',
      listening: 'Слухаю разом з тобою…', thinking: 'Подумай — без поспіху.', hint: 'Підказка: подивись, яка пора дня.', play: 'Слухати', replay: 'Ще раз', stop: 'Стоп', playing: 'Звучить…', paused: 'Готово',
      speed: 'Швидкість', autoNext: 'Далі автоматично…', talk: 'Розмова з Lexi', talkIntro: 'Тепер поговорімо! Вибери відповідь.', talkDone: 'Чудова розмова!',
      summary: 'Урок завершено!', correctN: 'правильно', xp: 'бали (демо)', time: 'хвилини', learned: 'Ти вивчив(-ла):', again: 'Пройти ще раз', endLexi: 'Ти молодець! Завтра повторимо ці слова.',
      gate: 'Браузер вимкнув автоматичний звук. Торкнися, щоб чути слова.', gateBtn: '🔊 Увімкнути звук', settings: 'Звук і урок', autoAudio: 'Автоматична вимова', autoAdvance: 'Автоматично далі після правильної відповіді',
      answerSounds: 'Звуки правильної й неправильної відповіді', lexiVoice: 'Голос Lexi в розмові', language: 'Мова інтерфейсу', theme: 'Тема', themeAuto: 'Як у системі', themeLight: 'Світла', themeDark: 'Темна', close: 'Готово',
      exit: 'Вийти з уроку', placeholder: 'Наприклад: goed…', example: 'Приклад', demo: 'Демо-урок TEST-051 · прогрес не зберігається в застосунку', typeHelp: 'Регістр і пробіли не важливі.'},
    en: {start: 'Start lesson', title: 'Greetings', intro: 'Five words to say hello at any time of day. About 4 minutes.', hi: 'Hi! I’m Lexi. Listen and repeat aloud — I’ll help.',
      newWord: 'New word', listen: 'Listen and pick the translation', choose: 'How do you say it in Dutch?', write: 'Write it in Dutch', check: 'Check', next: 'Next', cont: 'Continue',
      right: ['Yes! Great.', 'Correct!', 'Exactly!'], wrongT: 'Almost. The answer is:', wrongLexi: 'No problem — listen once more and remember it.', explainStudy: 'Listen, repeat aloud and tap «Next».',
      listening: 'Listening with you…', thinking: 'Take your time.', hint: 'Hint: look at the time of day.', play: 'Listen', replay: 'Again', stop: 'Stop', playing: 'Playing…', paused: 'Ready',
      speed: 'Speed', autoNext: 'Moving on…', talk: 'Talk with Lexi', talkIntro: 'Let’s talk! Pick your answer.', talkDone: 'Great conversation!',
      summary: 'Lesson complete!', correctN: 'correct', xp: 'points (demo)', time: 'minutes', learned: 'You learned:', again: 'Do it again', endLexi: 'Well done! We’ll review these words tomorrow.',
      gate: 'The browser blocked automatic sound. Tap to hear the words.', gateBtn: '🔊 Turn on sound', settings: 'Sound & lesson', autoAudio: 'Automatic pronunciation', autoAdvance: 'Move on automatically after a right answer',
      answerSounds: 'Right / wrong sounds', lexiVoice: 'Lexi’s voice in the conversation', language: 'Interface language', theme: 'Theme', themeAuto: 'System', themeLight: 'Light', themeDark: 'Dark', close: 'Done',
      exit: 'Leave the lesson', placeholder: 'For example: goed…', example: 'Example', demo: 'TEST-051 demo lesson · progress is not saved in the app', typeHelp: 'Capitals and spaces don’t matter.'},
    fr: {start: 'Commencer la leçon', title: 'Salutations', intro: 'Cinq mots pour saluer à toute heure. Environ 4 minutes.', hi: 'Salut ! Je suis Lexi. Écoute et répète à voix haute — je t’aide.',
      newWord: 'Nouveau mot', listen: 'Écoute et choisis la traduction', choose: 'Comment le dire en néerlandais ?', write: 'Écris-le en néerlandais', check: 'Vérifier', next: 'Suivant', cont: 'Continuer',
      right: ['Oui ! Bravo.', 'Correct !', 'Exactement !'], wrongT: 'Presque. La réponse :', wrongLexi: 'Pas grave — écoute encore une fois et retiens-le.', explainStudy: 'Écoute, répète à voix haute et touche « Suivant ».',
      listening: 'J’écoute avec toi…', thinking: 'Prends ton temps.', hint: 'Indice : regarde le moment de la journée.', play: 'Écouter', replay: 'Encore', stop: 'Stop', playing: 'Lecture…', paused: 'Prêt',
      speed: 'Vitesse', autoNext: 'On continue…', talk: 'Discussion avec Lexi', talkIntro: 'Parlons ! Choisis ta réponse.', talkDone: 'Belle conversation !',
      summary: 'Leçon terminée !', correctN: 'justes', xp: 'points (démo)', time: 'minutes', learned: 'Tu as appris :', again: 'Recommencer', endLexi: 'Bravo ! On révisera ces mots demain.',
      gate: 'Le navigateur a bloqué le son automatique. Touche pour entendre les mots.', gateBtn: '🔊 Activer le son', settings: 'Son et leçon', autoAudio: 'Prononciation automatique', autoAdvance: 'Passer automatiquement après une bonne réponse',
      answerSounds: 'Sons bonne / mauvaise réponse', lexiVoice: 'Voix de Lexi dans la discussion', language: 'Langue de l’interface', theme: 'Thème', themeAuto: 'Système', themeLight: 'Clair', themeDark: 'Sombre', close: 'OK',
      exit: 'Quitter la leçon', placeholder: 'Par exemple : goed…', example: 'Exemple', demo: 'Leçon de démo TEST-051 · la progression n’est pas enregistrée', typeHelp: 'Majuscules et espaces sans importance.'},
    ar: {start: 'ابدأ الدرس', title: 'التحيات', intro: 'خمس كلمات للتحية في أي وقت من اليوم. نحو 4 دقائق.', hi: 'مرحبًا! أنا ليكسي. استمع وكرّر بصوت عالٍ — سأساعدك.',
      newWord: 'كلمة جديدة', listen: 'استمع واختر الترجمة', choose: 'كيف تقولها بالهولندية؟', write: 'اكتبها بالهولندية', check: 'تحقّق', next: 'التالي', cont: 'متابعة',
      right: ['نعم! رائع.', 'صحيح!', 'تمامًا!'], wrongT: 'تقريبًا. الإجابة:', wrongLexi: 'لا بأس — استمع مرة أخرى وتذكّرها.', explainStudy: 'استمع وكرّر بصوت عالٍ ثم المس «التالي».',
      listening: 'أستمع معك…', thinking: 'خذ وقتك.', hint: 'تلميح: انظر إلى وقت اليوم.', play: 'استمع', replay: 'مرة أخرى', stop: 'إيقاف', playing: 'يُشغَّل…', paused: 'جاهز',
      speed: 'السرعة', autoNext: 'ننتقل…', talk: 'محادثة مع ليكسي', talkIntro: 'لنتحدث! اختر إجابتك.', talkDone: 'محادثة رائعة!',
      summary: 'اكتمل الدرس!', correctN: 'صحيحة', xp: 'نقاط (تجريبي)', time: 'دقائق', learned: 'تعلّمت:', again: 'أعد الدرس', endLexi: 'أحسنت! سنراجع هذه الكلمات غدًا.',
      gate: 'أوقف المتصفح الصوت التلقائي. المس لسماع الكلمات.', gateBtn: '🔊 تشغيل الصوت', settings: 'الصوت والدرس', autoAudio: 'النطق التلقائي', autoAdvance: 'الانتقال تلقائيًا بعد الإجابة الصحيحة',
      answerSounds: 'أصوات الإجابة الصحيحة والخاطئة', lexiVoice: 'صوت ليكسي في المحادثة', language: 'لغة الواجهة', theme: 'المظهر', themeAuto: 'حسب النظام', themeLight: 'فاتح', themeDark: 'داكن', close: 'تم',
      exit: 'الخروج من الدرس', placeholder: 'مثال: goed…', example: 'مثال', demo: 'درس تجريبي TEST-051 · لا يُحفظ التقدّم في التطبيق', typeHelp: 'الأحرف الكبيرة والمسافات لا تهم.'}
  };
  const store = {get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v) } catch (e) { return d } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) {} }};
  let lang = new URLSearchParams(location.search).get('ui') || store.get('poly_ui', 'uk'); if (!T[lang]) lang = 'uk';
  const t = k => T[lang][k];
  const tr = w => w[lang] || w.uk;

  // The lesson plan. Pictures are shown when a word is taught and in the answer feedback, never in a question (they would
  // give the answer away): data/image-catalog.json → "quiz": "hide".
  const STEPS = [{k: 'start'}, ...WORDS.map(w => ({k: 'study', id: w.id})),
    {k: 'listen', id: 'phr_5', opts: ['phr_5', 'phr_2', 'phr_4', 'phr_1']}, {k: 'listen', id: 'phr_2', opts: ['phr_3', 'phr_2', 'phr_5', 'phr_4']},
    {k: 'choose', id: 'phr_4', opts: ['phr_3', 'phr_5', 'phr_4', 'phr_2']}, {k: 'write', id: 'phr_3'}, {k: 'choose', id: 'phr_1', opts: ['phr_1', 'phr_4', 'phr_3', 'phr_5']},
    {k: 'talk'}, {k: 'summary'}];
  const TALK = [ // Lexi's line (Dutch, recorded), the right reply among chips, what it means
    {say: 'Hallo, hoe gaat het?', means: {uk: 'Привіт, як справи?', en: 'Hi, how are you?', fr: 'Salut, ça va ?', ar: 'مرحبًا، كيف حالك؟'}, opts: ['goed, dank je', 'goedenacht', 'Goedemiddag, mevrouw.'], ok: 0},
    {say: 'Hoe heet je?', means: {uk: 'Як тебе звати?', en: 'What’s your name?', fr: 'Comment tu t’appelles ?', ar: 'ما اسمك؟'}, opts: ['tot ziens', 'Ik heet Anna.', 'hallo'], ok: 1},
    {say: 'Goedenacht en slaap lekker.', means: {uk: 'На добраніч і приємних снів.', en: 'Good night and sleep well.', fr: 'Bonne nuit et dors bien.', ar: 'تصبح على خير ونومًا هنيئًا.'}, opts: ['goedemorgen', 'goedenacht', 'goedemiddag'], ok: 1}
  ];
  const S = {i: 0, score: 0, total: 0, xp: 0, t0: Date.now(), answered: null, talk: {i: 0, log: []}, timer: null};

  // ---------- audio: the app's recorded clips (audio/nl, same hashes as app.js) and the shared manager ----------
  const clips = new Set();
  const hash = s => { let h = 0x811c9dc5; s = String(s || '').trim().replace(/\s+/g, ' ').toLowerCase(); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0 } return h.toString(16).padStart(8, '0') };
  fetch('../../audio/nl/manifest.json').then(r => r.ok ? r.json() : []).then(a => a.forEach(h => clips.add(h))).catch(() => {});
  A.configure({recorded: (text, l) => l === 'nl' && clips.has(hash(text)) ? `../../audio/nl/${hash(text)}.m4a` : null});
  const say = (text, o = {}) => A.play(text, Object.assign({lang: 'nl'}, o));
  A.subscribe(st => {
    document.querySelectorAll('.player').forEach(p => { const on = st.status === 'playing' && p.dataset.text === st.text; p.classList.toggle('is-playing', on); const s = p.querySelector('.state'); if (s) s.textContent = on ? t('playing') : t('paused'); const b = p.querySelector('.play'); if (b) { b.textContent = on ? '■' : '▶'; b.setAttribute('aria-label', on ? t('stop') : t('play') + ' · ' + p.dataset.text) } });
    $('soundGate').hidden = !(st.blocked && st.status === 'blocked');
  });
  $('gateBtn').onclick = () => { A.unlock(); $('soundGate').hidden = true };

  // ---------- small DOM helpers ----------
  const h = (tag, attrs = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) { if (k === 'class') e.className = v; else if (k.startsWith('on')) e[k] = v; else if (v != null && v !== false) e.setAttribute(k, v) } for (const c of kids.flat()) if (c != null) e.append(c.nodeType ? c : document.createTextNode(c)); return e };
  const picture = (id, alt, cls = 'photo', eager = false) => { const i = IMG(id); return h('figure', {class: cls}, h('picture', {}, h('source', {type: 'image/avif', srcset: i.avif, sizes: '(min-width:900px) 720px, 100vw'}), h('source', {type: 'image/webp', srcset: i.webp, sizes: '(min-width:900px) 720px, 100vw'}), h('img', {src: i.src, alt, width: 720, height: 540, loading: eager ? 'eager' : 'lazy', decoding: 'async'}))) };
  const altOf = id => (window.__CATALOG?.[id]?.alt?.[lang]) || '';
  function player(text, kind = 'word') {
    const p = h('div', {class: 'player', 'data-text': text});
    const play = h('button', {class: 'play', type: 'button', 'aria-label': t('play') + ' · ' + text, onclick: () => { if (p.classList.contains('is-playing')) A.stop(); else say(text, {kind}) }}, '▶');
    const rate = A.prefs.rate, speed = h('button', {class: 'speed', type: 'button', 'aria-label': t('speed'), onclick: () => { const r = A.prefs.rate === 1 ? 0.85 : A.prefs.rate === 0.85 ? 0.7 : 1; A.set('rate', r); document.querySelectorAll('.speed').forEach(b => b.textContent = r + '×'); say(text, {kind}) }}, rate + '×');
    p.append(play, h('div', {class: 'wave', 'aria-hidden': 'true'}, h('i'), h('i'), h('i'), h('i'), h('i')), h('span', {class: 'state', 'aria-live': 'polite'}, t('paused')), speed);
    return p;
  }
  function lexi(state, text, sub, tone) {
    return h('aside', {class: 'lexi', 'data-state': state, 'data-tone': tone || '', 'aria-live': 'polite'},
      h('div', {class: 'lexi-pic'}, h('img', {src: LEXI(state), alt: '', width: 240, height: 270})), h('p', {class: 'bubble'}, text, sub ? h('small', {}, sub) : null));
  }
  const stage = $('stage'), bottom = $('bottom');
  function frame(lx, task, actions) { clearTimeout(S.timer); stage.replaceChildren(lx, task); bottom.replaceChildren(...[].concat(actions || [])); progress(); stage.focus({preventScroll: true}); window.scrollTo({top: 0, behavior: 'instant'}) }
  function progress() { const n = STEPS.length - 1, v = Math.round(Math.min(S.i, n) / n * 100); $('bar').style.width = v + '%'; $('bar').parentElement.setAttribute('aria-valuenow', v); $('xp').textContent = S.xp }
  const primary = (label, fn, disabled) => h('button', {class: 'btn primary', type: 'button', onclick: fn, disabled: disabled || null, 'data-primary': ''}, label);
  const next = () => { A.stop(); S.answered = null; S.i++; render() };

  // ---------- screens ----------
  function start() {
    document.title = 'LerenBe · ' + t('title');
    const task = h('section', {class: 'task hero'}, h('p', {class: 'kicker'}, 'A1.1 · 1'), h('h1', {}, t('title')), h('p', {}, t('intro')), h('p', {class: 'kicker'}, t('demo')));
    // «Почати урок» is the tap that unlocks sound for the whole lesson (Safari / iOS / Samsung Internet).
    frame(lexi('greeting', t('hi')), task, primary(t('start'), () => { A.unlock(); S.t0 = Date.now(); next() }));
  }
  function study(w) {
    const task = h('section', {class: 'task'}, h('p', {class: 'kicker'}, t('newWord') + ' · ' + (WORDS.indexOf(w) + 1) + ' / ' + WORDS.length), picture(w.img, altOf(w.img), 'photo', true),
      h('div', {class: 'word-row'}, h('p', {class: 'word', lang: 'nl', dir: 'ltr'}, w.nl)), h('p', {class: 'meaning'}, tr(w)), player(w.nl),
      h('details', {}, h('summary', {}, t('example')), h('p', {lang: 'nl', dir: 'ltr'}, w.ex), player(w.ex, 'phrase')));
    frame(lexi('explaining', t('explainStudy')), task, primary(t('next'), next));
    setTimeout(() => say(w.nl, {auto: true, kind: 'word'}), 350); // automatic pronunciation of each new word
    preload(STEPS[S.i + 1]);
  }
  function question(step) {
    const w = W(step.id), listen = step.k === 'listen', write = step.k === 'write';
    const task = h('section', {class: 'task'}, h('p', {class: 'kicker'}, t(listen ? 'listen' : write ? 'write' : 'choose')));
    if (listen) task.append(player(w.nl, 'listen')); else task.append(h('p', {class: 'word'}, tr(w)));
    const fb = h('div', {'aria-live': 'assertive'});
    let lx = lexi(listen ? 'listening' : 'thinking', t(listen ? 'listening' : 'thinking'));
    if (write) {
      const input = h('input', {type: 'text', lang: 'nl', dir: 'ltr', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': t('write'), placeholder: t('placeholder')});
      const go = primary(t('check'), () => answer(norm(input.value) === norm(w.nl), w, fb, go, [input]), true);
      input.oninput = () => go.disabled = !input.value.trim();
      input.onkeydown = e => { if (e.key === 'Enter' && input.value.trim() && !S.answered) { e.preventDefault(); go.click() } };
      task.append(h('div', {class: 'write'}, input), h('p', {class: 'kicker'}, t('typeHelp')), fb);
      frame(lx, task, go); setTimeout(() => input.focus(), 50); return;
    }
    const opts = h('div', {class: 'options', role: 'group'});
    const buttons = step.opts.map((id, n) => { const o = W(id); const b = h('button', {class: 'opt', type: 'button', lang: listen ? lang : 'nl', dir: listen ? null : 'ltr'}, h('kbd', {'aria-hidden': 'true'}, String(n + 1)), listen ? tr(o) : o.nl);
      b.onclick = () => { if (S.answered) return; b.classList.add(id === w.id ? 'right' : 'wrong'); answer(id === w.id, w, fb, null, buttons) }; return b });
    opts.append(...buttons); task.append(opts, fb);
    frame(lx, task, primary(t('next'), next, true));
    if (listen) setTimeout(() => say(w.nl, {auto: true, kind: 'listen'}), 400); // the listening task starts with the sound
  }
  const norm = s => String(s || '').toLowerCase().replace(/[\s.!?,]+/g, '');
  function answer(ok, w, fb, checkBtn, controls) {
    S.answered = {ok}; S.total++; if (ok) { S.score++; S.xp += 5 }
    controls.forEach(c => { c.disabled = true; if (!ok && c.tagName === 'BUTTON' && c.textContent.endsWith(c.lang === 'nl' ? w.nl : tr(w))) c.classList.add('right') });
    A.tone(ok);
    const lx = stage.querySelector('.lexi'); const L = ok ? lexi('correct', T[lang].right[S.total % 3], null, 'right') : lexi('gentle', t('wrongLexi'), null, 'wrong'); lx.replaceWith(L);
    const card = h('div', {class: 'feedback ' + (ok ? 'right' : 'wrong')}, h('h3', {}, ok ? T[lang].right[S.total % 3] : t('wrongT')),
      h('div', {class: 'answer'}, picture(w.img, altOf(w.img), 'photo'), h('div', {}, h('p', {class: 'word', lang: 'nl', dir: 'ltr'}, w.nl), h('p', {class: 'meaning'}, tr(w)))), player(w.nl, 'answer'));
    fb.replaceChildren(card);
    const go = primary(t('next'), next); bottom.replaceChildren(go); progress(); go.focus({preventScroll: true});
    if (!ok) { setTimeout(() => say(w.nl, {auto: true, kind: 'answer'}), 450); card.scrollIntoView({block: 'center'}); return } // wait: the learner reads the explanation
    // a right answer: move on by itself after a moment the learner can see (any tap here keeps them on this screen)
    if (A.prefs.autoAdvance) {
      const ms = 1800, bar = h('div', {class: 'autobar', 'aria-hidden': 'true'}, h('span', {style: `animation-duration:${ms}ms`}));
      card.append(h('small', {}, t('autoNext')), bar);
      S.timer = setTimeout(() => { if (S.answered && document.visibilityState === 'visible' && !$('settings').open) next() }, ms);
      const keep = () => { clearTimeout(S.timer); bar.remove() }; card.addEventListener('pointerdown', keep, {capture: true});
    }
  }
  function talk() {
    const c = TALK[S.talk.i]; const chat = h('div', {class: 'chat', 'aria-live': 'polite'});
    for (const m of S.talk.log) chat.append(m.me ? h('p', {class: 'msg me', lang: 'nl', dir: 'ltr'}, m.text) : h('p', {class: 'msg lexi-msg'}, h('span', {lang: 'nl', dir: 'ltr'}, m.text), h('small', {}, m.means)));
    if (!c) { // the end of the conversation
      frame(lexi('correct', t('talkDone'), null, 'right'), h('section', {class: 'task'}, h('p', {class: 'kicker'}, t('talk')), chat), primary(t('cont'), next));
      say('tot ziens', {auto: true, kind: 'lexi'}); return;
    }
    const line = h('p', {class: 'msg lexi-msg'}, h('span', {lang: 'nl', dir: 'ltr'}, c.say), h('button', {class: 'mini', type: 'button', 'aria-label': t('replay'), onclick: () => say(c.say, {kind: 'lexi'})}, '🔊'), h('small', {}, c.means[lang]));
    chat.append(line);
    const opts = h('div', {class: 'options'}), fb = h('div', {'aria-live': 'assertive'});
    c.opts.forEach((o, n) => { const b = h('button', {class: 'opt', type: 'button', lang: 'nl', dir: 'ltr'}, h('kbd', {'aria-hidden': 'true'}, String(n + 1)), o);
      b.onclick = () => {
        if (n === c.ok) { A.tone(true); S.talk.log.push({text: c.say, means: c.means[lang]}, {me: true, text: o}); S.talk.i++; S.score++; S.total++; S.xp += 5; say(o, {kind: 'phrase', onDone: () => setTimeout(talk, 300)}); b.classList.add('right'); opts.querySelectorAll('button').forEach(x => x.disabled = true) }
        else { A.tone(false); b.classList.add('wrong'); b.disabled = true; stage.querySelector('.lexi').replaceWith(lexi('hint', t('hint'), null, 'wrong')) }
      }; opts.append(b) });
    frame(lexi('explaining', S.talk.i ? T[lang].right[S.talk.i % 3] : t('talkIntro')), h('section', {class: 'task'}, h('p', {class: 'kicker'}, t('talk')), chat, opts, fb), primary(t('next'), next, true));
    setTimeout(() => say(c.say, {auto: true, kind: 'lexi'}), 350);
  }
  function summary() {
    const min = Math.max(1, Math.round((Date.now() - S.t0) / 60000));
    try { sessionStorage.setItem('leren_proto051_last', JSON.stringify({score: S.score, total: S.total, xp: S.xp})) } catch (e) {}
    const list = h('ul', {class: 'learned'}, WORDS.map(w => h('li', {}, h('img', {src: IMG(w.img).src.replace('-720', '-360'), alt: '', width: 64, height: 48, loading: 'lazy'}), h('span', {}, h('b', {lang: 'nl', dir: 'ltr'}, w.nl), ' — ', tr(w)), player(w.nl))));
    const task = h('section', {class: 'task summary'}, h('h1', {}, t('summary')),
      h('div', {class: 'stats'}, h('div', {class: 'stat'}, h('b', {}, S.score + ' / ' + S.total), t('correctN')), h('div', {class: 'stat'}, h('b', {}, '+' + S.xp), t('xp')), h('div', {class: 'stat'}, h('b', {}, min), t('time'))),
      h('p', {class: 'kicker'}, t('learned')), list);
    frame(lexi('end', t('endLexi'), null, 'right'), task, [h('button', {class: 'btn', type: 'button', onclick: () => { Object.assign(S, {i: 0, score: 0, total: 0, xp: 0, talk: {i: 0, log: []}}); render() }}, t('again'))]);
    A.tone(true);
  }
  function preload(step) { if (!step || !step.id) return; const w = W(step.id); if (w && step.k === 'study') { const l = new Image(); l.src = IMG(w.img).src } }
  function render() { const s = STEPS[S.i]; if (!s) return; if (s.k === 'start') start(); else if (s.k === 'study') study(W(s.id)); else if (s.k === 'talk') talk(); else if (s.k === 'summary') summary(); else question(s) }

  // ---------- chrome: exit, settings, keyboard, language, theme ----------
  $('exit').onclick = () => { A.stop(); Object.assign(S, {i: 0, score: 0, total: 0, xp: 0, talk: {i: 0, log: []}}); render() }; // leaving the lesson stops every sound
  function applyLang() {
    document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-t]').forEach(e => e.textContent = t(e.dataset.t)); $('setTitle').textContent = t('settings');
    $('gateText').textContent = t('gate'); $('gateBtn').textContent = t('gateBtn'); $('exit').setAttribute('aria-label', t('exit')); $('settingsBtn').setAttribute('aria-label', t('settings'));
  }
  $('settingsBtn').onclick = () => {
    const p = A.prefs; document.querySelectorAll('[data-pref]').forEach(i => { i.checked = !!p[i.dataset.pref] });
    document.querySelectorAll('input[name=rate]').forEach(r => r.checked = +r.value === p.rate); $('uiLang').value = lang; $('theme').value = store.get('leren_proto051_theme', 'auto'); $('settings').showModal();
  };
  document.querySelectorAll('[data-pref]').forEach(i => i.onchange = () => A.set(i.dataset.pref, i.checked));
  document.querySelectorAll('input[name=rate]').forEach(r => r.onchange = () => { A.set('rate', +r.value); document.querySelectorAll('.speed').forEach(b => b.textContent = r.value + '×') });
  $('uiLang').onchange = e => { lang = e.target.value; applyLang(); render() };
  const theme = v => { if (v === 'auto') document.documentElement.removeAttribute('data-theme'); else document.documentElement.dataset.theme = v };
  $('theme').onchange = e => { store.set('leren_proto051_theme', e.target.value); theme(e.target.value) };
  theme(new URLSearchParams(location.search).get('theme') || store.get('leren_proto051_theme', 'auto'));
  document.addEventListener('keydown', e => {
    if ($('settings').open || e.target.tagName === 'INPUT' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (/^[1-4]$/.test(e.key)) { const b = stage.querySelectorAll('.opt')[+e.key - 1]; if (b && !b.disabled) { e.preventDefault(); b.click() } }
    else if (e.key === 'r' || e.key === 'R') { const p = stage.querySelector('.player'); if (p) say(p.dataset.text) }
    else if (e.key === 'Escape') A.stop();
  });

  // the catalog's alt texts (small JSON, fetched once; pictures still load per screen)
  fetch('../../data/image-catalog.json').then(r => r.json()).then(c => { window.__CATALOG = Object.fromEntries(c.concepts.map(x => [x.id, x])); document.querySelectorAll('.photo img').forEach(img => { const id = (img.getAttribute('src') || '').match(/catalog\/(.+)-\d+\.webp/); if (id && !img.alt) img.alt = altOf(id[1]) }) }).catch(() => {});
  window.__lesson = {S, STEPS, render, go: i => { S.i = i; render() }}; // for the Playwright checks
  applyLang(); render();
})();
