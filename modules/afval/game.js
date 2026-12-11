/* «In welke bak?» — sort Belgian household waste (Flanders, the new blue bag since 2021).
 * One item on the screen; drag it onto a bin or tap a bin (keys 1–8 work too). Right: +10 ★ and why. Wrong: «Fout! GAS-boete»,
 * the right bin, why, the real fine range, and the virtual fine counter grows. Level 1–2: four bins; level 3 adds glass,
 * recyclagepark (KGA), textile and the pharmacy. Layout from the owner's approved mockup; items and pictures from the owner's
 * game (modules/afval/art.js). Offline, no network, no AI. The only thing saved is the best score per level on this device.
 * Host: {lang(), head(title, sub) → card, bar(0..1), say(text, {auto}), tone(ok)?, mistake(text), done(xp), home()} */
(() => {
 'use strict';
 const KEY = 'leren_afval_v1', LANGS = ['uk', 'en', 'fr', 'ar'];
 const pick = (o, l) => o[l] || o.uk;
 const T = {
  uk: {sub: 'Куди викинути? Сортуй сміття, як у Бельгії', levels: 'Рівні', l1: 'Рівень 1 · Основне', l1s: 'PMD, GFT, папір, решта', l2: 'Рівень 2 · Хитрі правила', l2s: 'Плівка, капсули, папір для випічки…', l3: 'Рівень 3 · Скло, KGA, одяг, ліки', l3s: 'Вісім контейнерів', best: 'Рекорд', rules: 'Правила коротко', listen: 'Послухати', hint: 'Перетягни предмет у бак або натисни на бак.', binsLabel: 'Контейнери', good: 'Goed zo! +10', bad: 'Fout! GAS-boete', badSub: 'Неправильно — штраф', fineAdd: f => 'віртуальний штраф +€' + f, belongs: 'Правильно:', next: 'Volgende →', ok: 'Begrepen →', end: 'Klaar!', score: (c, t) => c + ' з ' + t + ' правильно', fines: f => 'Віртуальні штрафи: € ' + f, noFines: 'Жодного штрафу!', mistakes: 'Повтори', again: 'Opnieuw', nextLevel: 'Наступний рівень', games: '← Ігри', tip: 'Сумніваєшся? Перевір на betersorteren.be або в календарі сміття своєї громади.', fineBox: 'У Бельгії за неправильно виставлене сміття громада може дати штраф (GAS-boete): у громадах Noordrand — від €50, за сміття на вулиці — до €500. Сума залежить від громади.', book: 'У старій книжечці (стор. 19) це ще huisvuil. З 2021 року діє нова синя торба — тепер це PMD.', y21: 'Нове правило з 2021 року (нова синя торба).', of: (i, n) => i + ' / ' + n, stars: 'Зірки', fine: 'Штрафи', drop: b => 'Покласти в ' + b},
  en: {sub: 'Where does it go? Sort waste the Belgian way', levels: 'Levels', l1: 'Level 1 · Basics', l1s: 'PMD, GFT, paper, residual', l2: 'Level 2 · Tricky rules', l2s: 'Film, capsules, baking paper…', l3: 'Level 3 · Glass, KGA, clothes, medicines', l3s: 'Eight containers', best: 'Best', rules: 'Rules in short', listen: 'Listen', hint: 'Drag the item onto a bin or tap a bin.', binsLabel: 'Containers', good: 'Goed zo! +10', bad: 'Fout! GAS-boete', badSub: 'Wrong — fine', fineAdd: f => 'virtual fine +€' + f, belongs: 'Right bin:', next: 'Volgende →', ok: 'Begrepen →', end: 'Klaar!', score: (c, t) => c + ' of ' + t + ' right', fines: f => 'Virtual fines: € ' + f, noFines: 'Not a single fine!', mistakes: 'Go over', again: 'Opnieuw', nextLevel: 'Next level', games: '← Games', tip: 'Not sure? Check betersorteren.be or your municipality’s waste calendar.', fineBox: 'In Belgium the municipality can fine you for wrongly presented waste (GAS-boete): in the Noordrand municipalities from €50, for litter on the street up to €500. The amount depends on the municipality.', book: 'The old booklet (p. 19) still says huisvuil. Since 2021 the new blue bag applies — now it’s PMD.', y21: 'New rule since 2021 (the new blue bag).', of: (i, n) => i + ' / ' + n, stars: 'Stars', fine: 'Fines', drop: b => 'Put in ' + b},
  fr: {sub: 'Ça va où ? Trie tes déchets à la belge', levels: 'Niveaux', l1: 'Niveau 1 · L’essentiel', l1s: 'PMD, GFT, papier, résiduel', l2: 'Niveau 2 · Règles piège', l2s: 'Film, capsules, papier cuisson…', l3: 'Niveau 3 · Verre, KGA, vêtements, médicaments', l3s: 'Huit conteneurs', best: 'Record', rules: 'Les règles en bref', listen: 'Écouter', hint: 'Glisse l’objet dans un bac ou touche un bac.', binsLabel: 'Conteneurs', good: 'Goed zo! +10', bad: 'Fout! GAS-boete', badSub: 'Faux — amende', fineAdd: f => 'amende virtuelle +' + f + ' €', belongs: 'Le bon bac :', next: 'Volgende →', ok: 'Begrepen →', end: 'Klaar!', score: (c, t) => c + ' sur ' + t + ' justes', fines: f => 'Amendes virtuelles : ' + f + ' €', noFines: 'Aucune amende !', mistakes: 'À revoir', again: 'Opnieuw', nextLevel: 'Niveau suivant', games: '← Jeux', tip: 'Un doute ? Vérifie sur betersorteren.be ou dans le calendrier des collectes de ta commune.', fineBox: 'En Belgique, la commune peut infliger une amende pour des déchets mal présentés (GAS-boete / amende SAC) : dans les communes du Noordrand dès 50 €, pour des déchets jetés dans la rue jusqu’à 500 €. Le montant dépend de la commune.', book: 'Le vieux livret (p. 19) dit encore huisvuil. Depuis 2021, avec le nouveau sac bleu, c’est PMD.', y21: 'Nouvelle règle depuis 2021 (le nouveau sac bleu).', of: (i, n) => i + ' / ' + n, stars: 'Étoiles', fine: 'Amendes', drop: b => 'Mettre dans ' + b},
  ar: {sub: 'أين تُرمى؟ افرز النفايات على الطريقة البلجيكية', levels: 'المستويات', l1: 'المستوى 1 · الأساسيات', l1s: 'PMD وGFT والورق والباقي', l2: 'المستوى 2 · قواعد مخادعة', l2s: 'أغلفة، كبسولات، ورق خبز…', l3: 'المستوى 3 · زجاج، KGA، ملابس، أدوية', l3s: 'ثماني حاويات', best: 'أفضل نتيجة', rules: 'القواعد باختصار', listen: 'استمع', hint: 'اسحب الشيء إلى حاوية أو اضغط على حاوية.', binsLabel: 'الحاويات', good: 'Goed zo! +10', bad: 'Fout! GAS-boete', badSub: 'خطأ — غرامة', fineAdd: f => 'غرامة افتراضية +' + f + ' €', belongs: 'الحاوية الصحيحة:', next: 'Volgende →', ok: 'Begrepen →', end: 'Klaar!', score: (c, t) => c + ' من ' + t + ' صحيحة', fines: f => 'الغرامات الافتراضية: ' + f + ' €', noFines: 'ولا غرامة واحدة!', mistakes: 'راجِع', again: 'Opnieuw', nextLevel: 'المستوى التالي', games: '← الألعاب', tip: 'غير متأكد؟ راجع betersorteren.be أو تقويم النفايات في بلديتك.', fineBox: 'في بلجيكا يمكن للبلدية فرض غرامة على النفايات الموضوعة بشكل خاطئ (GAS-boete): في بلديات Noordrand من 50 يورو، وعلى رمي النفايات في الشارع حتى 500 يورو. يعتمد المبلغ على البلدية.', book: 'الكتيّب القديم (ص 19) ما زال يقول huisvuil. منذ 2021 ومع الكيس الأزرق الجديد صار PMD.', y21: 'قاعدة جديدة منذ 2021 (الكيس الأزرق الجديد).', of: (i, n) => i + ' / ' + n, stars: 'النجوم', fine: 'الغرامات', drop: b => 'ضعه في ' + b}
 };
 // Bins: Dutch name (what the learner sees on the street), a short line in the UI language, and how a Dutch sentence ends.
 const BINS = {
  pmd: {name: 'PMD', nl: 'blauwe zak', s: {uk: 'синій мішок', en: 'blue bag', fr: 'sac bleu', ar: 'الكيس الأزرق'}, v: 'hoort', to: 'in de blauwe zak', yes: {uk: 'пластикова й металева упаковка, пакети з-під напоїв, плівка, пакетики', en: 'plastic and metal packaging, drink cartons, film, bags', fr: 'emballages en plastique et en métal, briques de boisson, films, sachets', ar: 'التغليف البلاستيكي والمعدني وعلب المشروبات والأغلفة والأكياس'}, no: {uk: 'іграшки, зубні щітки, плівка з рулону, усе з піктограмою небезпеки', en: 'toys, toothbrushes, cling film from a roll, anything with a hazard symbol', fr: 'jouets, brosses à dents, film en rouleau, tout ce qui porte un pictogramme de danger', ar: 'الألعاب وفراشي الأسنان وغلاف الطعام من اللفافة وكل ما عليه رمز خطر'}},
  gft: {name: 'GFT', nl: 'groene bak', s: {uk: 'органіка', en: 'organic waste', fr: 'déchets organiques', ar: 'نفايات عضوية'}, v: 'hoort', to: 'in de gft-bak', yes: {uk: 'очищення, фрукти, залишки їжі, шкаралупа, кавова гуща, кухонний папір', en: 'peel, fruit, food leftovers, eggshells, coffee grounds, kitchen paper', fr: 'épluchures, fruits, restes de repas, coquilles, marc de café, essuie-tout', ar: 'القشور والفاكهة وبقايا الطعام وقشر البيض وتفل القهوة ومناديل المطبخ'}, no: {uk: 'підгузки, котячий наповнювач, попіл', en: 'nappies, cat litter, ash', fr: 'langes, litière, cendres', ar: 'الحفاضات ورمل القطط والرماد'}},
  papier: {name: 'Papier-karton', nl: 'papier en karton', s: {uk: 'папір і картон', en: 'paper & cardboard', fr: 'papiers-cartons', ar: 'ورق وكرتون'}, v: 'hoort', to: 'bij papier en karton', yes: {uk: 'чистий і сухий папір, газети, буклети, коробки', en: 'clean dry paper, newspapers, leaflets, boxes', fr: 'papier propre et sec, journaux, dépliants, boîtes', ar: 'الورق النظيف الجاف والصحف والمنشورات والصناديق'}, no: {uk: 'жирний картон, папір для випічки, серветки', en: 'greasy cardboard, baking paper, tissues', fr: 'carton gras, papier cuisson, mouchoirs', ar: 'الكرتون الدهني وورق الخبز والمناديل'}},
  rest: {name: 'Restafval', nl: 'huisvuilzak', s: {uk: 'решта сміття', en: 'residual waste', fr: 'déchets résiduels', ar: 'النفايات المتبقية'}, v: 'hoort', to: 'bij het restafval', yes: {uk: 'підгузки, наповнювач, зубні щітки, плівка з рулону, питне скло', en: 'nappies, litter, toothbrushes, cling film, drinking glasses', fr: 'langes, litière, brosses à dents, film alimentaire, verres à boire', ar: 'الحفاضات ورمل القطط وفراشي الأسنان وغلاف الطعام وأكواب الشرب'}, no: {uk: 'усе, що сортується окремо, батарейки, хімія', en: 'anything sorted separately, batteries, chemicals', fr: 'tout ce qui se trie à part, piles, produits chimiques', ar: 'كل ما يُفرز وحده والبطاريات والمواد الكيميائية'}},
  glas: {name: 'Glasbol', nl: 'glasbol', s: {uk: 'скляна тара', en: 'glass bank', fr: 'bulle à verre', ar: 'حاوية الزجاج'}, v: 'hoort', to: 'in de glasbol', yes: {uk: 'порожні скляні пляшки й банки без кришок', en: 'empty glass bottles and jars without lids', fr: 'bouteilles et bocaux en verre vides, sans couvercle', ar: 'الزجاجات والمرطبانات الفارغة بلا أغطية'}, no: {uk: 'склянки, дзеркала, кераміка', en: 'drinking glasses, mirrors, ceramics', fr: 'verres à boire, miroirs, céramique', ar: 'أكواب الشرب والمرايا والسيراميك'}},
  kga: {name: 'Recyclagepark', nl: 'recyclagepark', s: {uk: 'KGA · небезпечне', en: 'KGA · hazardous', fr: 'KGA · dangereux', ar: 'KGA · خطِر'}, v: 'moet', to: 'naar het recyclagepark', yes: {uk: 'фарба, хімія, батарейки, лампи, пінопласт, дзеркала', en: 'paint, chemicals, batteries, bulbs, polystyrene, mirrors', fr: 'peinture, produits chimiques, piles, ampoules, frigolite, miroirs', ar: 'الطلاء والمواد الكيميائية والبطاريات والمصابيح والبوليسترين والمرايا'}, no: {uk: 'звичайне сміття', en: 'ordinary household waste', fr: 'déchets ménagers ordinaires', ar: 'النفايات المنزلية العادية'}},
  textiel: {name: 'Textiel', nl: 'textielcontainer', s: {uk: 'одяг і взуття', en: 'clothes & shoes', fr: 'vêtements, chaussures', ar: 'ملابس وأحذية'}, v: 'hoort', to: 'in de textielcontainer', yes: {uk: 'чистий сухий одяг у закритому пакеті, взуття парами', en: 'clean dry clothes in a closed bag, shoes in pairs', fr: 'vêtements propres et secs dans un sac fermé, chaussures par paires', ar: 'الملابس النظيفة الجافة في كيس مغلق والأحذية أزواجًا'}, no: {uk: 'мокрий або брудний текстиль', en: 'wet or dirty textiles', fr: 'textiles mouillés ou sales', ar: 'المنسوجات المبللة أو المتسخة'}},
  apotheek: {name: 'Apotheek', nl: 'apotheek', s: {uk: 'ліки', en: 'medicines', fr: 'médicaments', ar: 'أدوية'}, v: 'moet', to: 'terug naar de apotheek', yes: {uk: 'прострочені й непотрібні ліки, сиропи, мазі', en: 'expired or unused medicines, syrups, ointments', fr: 'médicaments périmés ou inutilisés, sirops, pommades', ar: 'الأدوية المنتهية أو غير المستعملة والشراب والمراهم'}, no: {uk: 'коробка й інструкція — у папір', en: 'the box and leaflet go with paper', fr: 'la boîte et la notice vont avec les papiers', ar: 'العلبة والنشرة مع الورق'}}
 };
 const FOUR = ['pmd', 'gft', 'papier', 'rest'], EIGHT = ['pmd', 'gft', 'papier', 'rest', 'glas', 'kga', 'textiel', 'apotheek'];
 // [id, art, Dutch with article, bin, fine €, note ('book' = the booklet still says huisvuil, 'y21' = new since 2021, '' = none), plural, {uk,en,fr,ar} name, {uk,en,fr,ar} why]
 const I = (id, art, nl, bin, fine, note, pl, tr, why) => ({id, art, nl, bin, fine, note, pl, tr, why});
 const W = (uk, en, fr, ar) => ({uk, en, fr, ar});
 const LEVELS = {
  1: [
   I('yoghurtpotje', 'yoghurt', 'het yoghurtpotje', 'pmd', 50, 'book', 0, W('баночка з-під йогурту', 'yoghurt pot', 'pot de yaourt', 'علبة زبادي'), W('Пластикова баночка — це упаковка. З 2021 року вся пластикова упаковка йде в синій мішок PMD. Лише спорожни її.', 'A plastic pot is packaging. Since 2021 all plastic packaging goes in the blue PMD bag — just empty it first.', 'Un pot en plastique est un emballage. Depuis 2021, tous les emballages en plastique vont dans le sac bleu PMD — vide-le d’abord.', 'العلبة البلاستيكية تغليف. منذ 2021 يذهب كل تغليف بلاستيكي إلى الكيس الأزرق PMD — أفرغها فقط.')),
   I('eierschaal', 'eggshell', 'de eierschaal', 'gft', 50, '', 0, W('яєчна шкаралупа', 'eggshell', 'coquille d’œuf', 'قشر البيض'), W('Шкаралупа — кухонні органічні відходи, тому в GFT.', 'Eggshells are kitchen waste, so they go in GFT (the green bin).', 'Les coquilles d’œufs sont des déchets de cuisine : elles vont dans le GFT (bac vert).', 'قشر البيض فضلات مطبخ عضوية، لذلك يذهب إلى GFT (الحاوية الخضراء).')),
   I('eierdoos', 'eggbox', 'de eierdoos', 'papier', 50, '', 0, W('картонна коробка з-під яєць', 'cardboard egg box', 'boîte à œufs en carton', 'علبة بيض كرتونية'), W('Картонна коробка з-під яєць — у папір і картон. Пластикова — у PMD.', 'A cardboard egg box goes with paper and cardboard. A plastic one goes in PMD.', 'Une boîte à œufs en carton va avec les papiers-cartons. En plastique : PMD.', 'علبة البيض الكرتونية مع الورق والكرتون. أما البلاستيكية ففي PMD.')),
   I('melkpak', 'milk', 'het melkpak', 'pmd', 50, '', 0, W('пакет з-під молока', 'milk carton', 'brique de lait', 'علبة حليب كرتونية'), W('Пакети з-під напоїв (drankkartons) — це «D» у слові PMD.', 'Drink cartons (drankkartons) are the “D” in PMD.', 'Les briques de boisson (drankkartons) sont le « D » de PMD.', 'علب المشروبات الكرتونية (drankkartons) هي حرف «D» في PMD.')),
   I('verpakkingsfolie', 'foil', 'de verpakkingsfolie', 'pmd', 50, 'book', 0, W('пакувальна плівка', 'packaging film', 'film d’emballage', 'غلاف بلاستيكي للتعبئة'), W('Плівка навколо пляшок, журналів чи товарів — упаковка, тож у PMD. Харчова плівка з рулону — ні, вона в restafval.', 'Film wrapped around bottles, magazines or goods is packaging, so PMD. Cling film from a roll is not — that goes in restafval.', 'Le film autour des bouteilles, magazines ou produits est un emballage : PMD. Le film alimentaire en rouleau, non : restafval.', 'الغلاف حول الزجاجات أو المجلات أو البضائع تغليف، لذلك PMD. أما غلاف الطعام من اللفافة فيذهب إلى restafval.')),
   I('luier', 'diaper', 'de luier', 'rest', 50, '', 0, W('підгузок', 'nappy', 'lange', 'حفاضة'), W('Підгузки не переробляються і не підходять для GFT — тільки restafval.', 'Nappies can’t be recycled and don’t belong in GFT — restafval only.', 'Les langes ne se recyclent pas et n’ont pas leur place dans le GFT : restafval.', 'الحفاضات لا يُعاد تدويرها ولا توضع في GFT — فقط restafval.')),
   I('botervlootje', 'butter', 'het botervlootje', 'pmd', 50, 'book', 0, W('пластикова маслянка (лоток з-під масла)', 'butter tub', 'barquette de beurre', 'علبة زبدة بلاستيكية'), W('Пластиковий лоток з-під масла чи маргарину разом із кришкою — у PMD.', 'A plastic butter or margarine tub, lid included, goes in PMD.', 'Une barquette de beurre ou de margarine en plastique, avec son couvercle : PMD.', 'علبة الزبدة أو المارغرين البلاستيكية مع غطائها تذهب إلى PMD.')),
   I('plasticzakje', 'bag', 'het plastic zakje', 'pmd', 50, 'book', 0, W('пластиковий пакетик', 'plastic bag', 'sachet en plastique', 'كيس بلاستيكي صغير'), W('Порожні пластикові пакети й пакетики (від хліба, макаронів, заморозки) — у PMD.', 'Empty plastic bags (bread, pasta, frozen food) go in PMD.', 'Les sachets en plastique vides (pain, pâtes, surgelés) vont dans le PMD.', 'الأكياس البلاستيكية الفارغة (خبز، معكرونة، مجمدات) تذهب إلى PMD.')),
   I('conservenblik', 'can', 'het conservenblik', 'pmd', 50, '', 0, W('консервна бляшанка', 'tin can', 'boîte de conserve', 'علبة معلبات'), W('Металева упаковка — це «M» у слові PMD. Порожню бляшанку — у синій мішок.', 'Metal packaging is the “M” in PMD. Empty tins go in the blue bag.', 'Les emballages métalliques sont le « M » de PMD. Boîte vide : sac bleu.', 'التغليف المعدني هو حرف «M» في PMD. العلبة الفارغة إلى الكيس الأزرق.')),
   I('bananenschil', 'banana', 'de bananenschil', 'gft', 50, '', 0, W('бананова шкірка', 'banana peel', 'peau de banane', 'قشرة موز'), W('Шкірка від фруктів — органіка, тому GFT.', 'Fruit peel is organic waste, so GFT.', 'Les épluchures de fruits sont organiques : GFT.', 'قشور الفاكهة عضوية، لذلك GFT.')),
   I('krant', 'newspaper', 'de krant', 'papier', 50, '', 0, W('газета', 'newspaper', 'journal', 'جريدة'), W('Газети й журнали — у папір і картон.', 'Newspapers and magazines go with paper and cardboard.', 'Journaux et magazines vont avec les papiers-cartons.', 'الصحف والمجلات مع الورق والكرتون.')),
   I('tandenborstel', 'toothbrush', 'de oude tandenborstel', 'rest', 50, '', 0, W('стара зубна щітка', 'old toothbrush', 'vieille brosse à dents', 'فرشاة أسنان قديمة'), W('Зубна щітка — пластик, але не упаковка. У PMD лише упаковка, тож щітка йде в restafval.', 'A toothbrush is plastic but not packaging. PMD takes packaging only, so it goes in restafval.', 'Une brosse à dents est en plastique mais n’est pas un emballage. Le PMD ne prend que les emballages : restafval.', 'الفرشاة بلاستيكية لكنها ليست تغليفًا. PMD للتغليف فقط، لذلك تذهب إلى restafval.'))
  ],
  2: [
   I('pizzadoos', 'pizzabox', 'de vette pizzadoos', 'rest', 50, '', 0, W('жирна коробка з-під піци', 'greasy pizza box', 'boîte à pizza grasse', 'علبة بيتزا دهنية'), W('Жирний або брудний картон не переробляється — у restafval. Чисту кришку можна відірвати й покласти в папір.', 'Greasy or dirty cardboard can’t be recycled — restafval. A clean lid can go with paper.', 'Le carton gras ou sale ne se recycle pas : restafval. Un couvercle propre peut aller avec les papiers.', 'الكرتون الدهني أو المتسخ لا يُعاد تدويره — restafval. يمكن وضع الغطاء النظيف مع الورق.')),
   I('chipszak', 'chips', 'de chipszak', 'pmd', 50, 'y21', 0, W('пачка з-під чипсів', 'crisp packet', 'paquet de chips', 'كيس رقائق البطاطس'), W('Пачка з-під чипсів — м’яка упаковка. З 2021 року вона йде в PMD.', 'A crisp packet is soft packaging. Since 2021 it goes in PMD.', 'Un paquet de chips est un emballage souple. Depuis 2021 : PMD.', 'كيس الرقائق تغليف ليّن. منذ 2021 يذهب إلى PMD.')),
   I('koffiecapsule', 'capsule', 'de koffiecapsule', 'pmd', 50, 'y21', 0, W('кавова капсула', 'coffee capsule', 'capsule de café', 'كبسولة قهوة'), W('Пластикові й алюмінієві кавові капсули з 2021 року йдуть у PMD.', 'Plastic and aluminium coffee capsules go in PMD since 2021.', 'Les capsules de café en plastique ou en aluminium vont dans le PMD depuis 2021.', 'كبسولات القهوة البلاستيكية والألومنيوم تذهب إلى PMD منذ 2021.')),
   I('keukenpapier', 'kitchenpaper', 'het gebruikte keukenpapier', 'gft', 50, '', 0, W('використаний паперовий рушник', 'used kitchen paper', 'essuie-tout usagé', 'مناديل مطبخ مستعملة'), W('Брудний паперовий рушник не годиться для паперу, але він органічний — у GFT.', 'Dirty kitchen paper can’t go with paper, but it’s organic — GFT.', 'L’essuie-tout sale ne va pas avec les papiers, mais il est organique : GFT.', 'مناديل المطبخ المتسخة لا تذهب مع الورق، لكنها عضوية — GFT.')),
   I('bakpapier', 'bakingpaper', 'het gebruikte bakpapier', 'rest', 50, '', 0, W('використаний папір для випічки', 'used baking paper', 'papier cuisson usagé', 'ورق خبز مستعمل'), W('Папір для випічки має силіконове покриття: це не папір і не GFT — у restafval.', 'Baking paper has a silicone coating: not paper, not GFT — restafval.', 'Le papier cuisson est enduit de silicone : ni papier ni GFT — restafval.', 'ورق الخبز مغطّى بالسيليكون: ليس ورقًا ولا GFT — restafval.')),
   I('spuitbus', 'deodorant', 'de lege spuitbus deodorant', 'pmd', 50, '', 0, W('порожній балончик дезодоранту', 'empty deodorant spray', 'spray déodorant vide', 'بخاخ مزيل عرق فارغ'), W('Порожні балончики від косметики й харчових продуктів — металева упаковка, у PMD. Із піктограмою небезпеки — у recyclagepark.', 'Empty cosmetic and food aerosols are metal packaging — PMD. With a hazard symbol — recyclagepark.', 'Les aérosols vides de cosmétiques et d’alimentation sont des emballages métalliques : PMD. Avec un pictogramme de danger : recyclagepark.', 'بخاخات التجميل والطعام الفارغة تغليف معدني — PMD. إن كان عليها رمز خطر — recyclagepark.')),
   I('kattenbakvulling', 'catlitter', 'de kattenbakvulling', 'rest', 50, '', 0, W('наповнювач котячого туалету', 'cat litter', 'litière pour chat', 'رمل القطط'), W('Котячий наповнювач не можна в GFT — тільки restafval.', 'Cat litter is not allowed in GFT — restafval only.', 'La litière n’est pas admise dans le GFT : restafval uniquement.', 'رمل القطط غير مسموح في GFT — فقط restafval.')),
   I('vershoudfolie', 'clingfilmroll', 'de vershoudfolie', 'rest', 50, '', 0, W('харчова плівка з рулону', 'cling film (from a roll)', 'film alimentaire (en rouleau)', 'غلاف طعام بلاستيكي (من لفافة)'), W('Плівку з рулону купують як товар, а не як упаковку, тому вона йде в restafval.', 'Cling film from a roll is a product you buy, not packaging, so it goes in restafval.', 'Le film en rouleau est un produit acheté, pas un emballage : restafval.', 'غلاف الطعام من اللفافة منتج تشتريه وليس تغليفًا، لذلك restafval.')),
   I('etensresten', 'foodscraps', 'de etensresten', 'gft', 50, '', 1, W('залишки їжі', 'food leftovers', 'restes de repas', 'بقايا الطعام'), W('Залишки їжі — органіка, у GFT (без великої кількості рідини).', 'Food leftovers are organic — GFT (without lots of liquid).', 'Les restes de repas sont organiques : GFT (sans trop de liquide).', 'بقايا الطعام عضوية — GFT (دون الكثير من السوائل).')),
   I('aluschaaltje', 'alutray', 'het aluminium schaaltje', 'pmd', 50, '', 0, W('алюмінієвий лоток', 'aluminium tray', 'barquette en aluminium', 'صينية ألومنيوم'), W('Алюмінієві лотки й тарілочки — металева упаковка, у PMD.', 'Aluminium trays and dishes are metal packaging — PMD.', 'Barquettes et raviers en aluminium : emballages métalliques, PMD.', 'صواني الألومنيوم تغليف معدني — PMD.')),
   I('reclamefolder', 'flyer', 'de reclamefolder', 'papier', 50, '', 0, W('рекламний буклет', 'advertising leaflet', 'dépliant publicitaire', 'منشور إعلاني'), W('Рекламні буклети — у папір. Спершу зніми пластикову плівку: вона йде в PMD.', 'Leaflets go with paper. Take off the plastic film first: that goes in PMD.', 'Les dépliants vont avec les papiers. Enlève d’abord le film plastique : il va dans le PMD.', 'المنشورات مع الورق. انزع الغلاف البلاستيكي أولًا: فهو يذهب إلى PMD.'))
  ],
  3: [
   I('glazenfles', 'glassbottle', 'de glazen fles', 'glas', 50, '', 0, W('скляна пляшка', 'glass bottle', 'bouteille en verre', 'زجاجة'), W('Порожні скляні пляшки — у glasbol, без кришки й корка. Прозоре скло окремо від кольорового.', 'Empty glass bottles go in the glasbol, without caps or corks. Clear glass apart from coloured.', 'Les bouteilles en verre vides vont dans la bulle à verre, sans bouchon. Verre blanc séparé du coloré.', 'الزجاجات الفارغة إلى حاوية الزجاج (glasbol) بلا غطاء أو سدادة. الشفاف منفصل عن الملوّن.')),
   I('confituurpot', 'glassjar', 'de lege confituurpot', 'glas', 50, '', 0, W('порожня банка з-під варення', 'empty jam jar', 'pot de confiture vide', 'مرطبان مربى فارغ'), W('Скляні банки — теж у glasbol. Металеву кришку зніми: вона йде в PMD.', 'Glass jars go in the glasbol too. Remove the metal lid: it goes in PMD.', 'Les bocaux en verre vont aussi dans la bulle à verre. Le couvercle métallique va dans le PMD.', 'المرطبانات الزجاجية أيضًا إلى glasbol. انزع الغطاء المعدني: يذهب إلى PMD.')),
   I('batterij', 'battery', 'de lege batterij', 'kga', 100, '', 0, W('розряджена батарейка', 'dead battery', 'pile usagée', 'بطارية فارغة'), W('Батарейки — небезпечні відходи. Здавай у коробку Bebat у магазині або в recyclagepark.', 'Batteries are hazardous waste. Drop them in a Bebat box in a shop or at the recyclagepark.', 'Les piles sont des déchets dangereux : boîte Bebat en magasin ou recyclagepark.', 'البطاريات نفايات خطرة. ضعها في صندوق Bebat في المتجر أو في recyclagepark.')),
   I('spaarlamp', 'bulb', 'de kapotte spaarlamp', 'kga', 100, '', 0, W('перегоріла енергоощадна лампа', 'broken energy-saving bulb', 'ampoule économique hors d’usage', 'مصباح موفّر للطاقة تالف'), W('Енергоощадна лампа містить ртуть — у магазин або в recyclagepark.', 'An energy-saving bulb contains mercury — take it to a shop or the recyclagepark.', 'Une ampoule économique contient du mercure : magasin ou recyclagepark.', 'المصباح الموفّر يحتوي على الزئبق — إلى المتجر أو recyclagepark.')),
   I('verfpot', 'paint', 'de verfpot met resten', 'kga', 100, '', 0, W('банка із залишками фарби', 'paint tin with leftovers', 'pot de peinture avec des restes', 'علبة طلاء فيها بقايا'), W('Фарба, лак і розчинники — KGA (klein gevaarlijk afval). Тільки в recyclagepark.', 'Paint, varnish and solvents are KGA (small hazardous waste). Recyclagepark only.', 'Peinture, vernis et solvants : KGA (petits déchets dangereux). Recyclagepark uniquement.', 'الطلاء والورنيش والمذيبات من KGA (نفايات خطرة صغيرة). فقط recyclagepark.')),
   I('medicijnen', 'medicines', 'de vervallen medicijnen', 'apotheek', 100, '', 1, W('прострочені ліки', 'expired medicines', 'médicaments périmés', 'أدوية منتهية الصلاحية'), W('Прострочені ліки повертай в аптеку — безкоштовно. Картонну коробку й інструкцію — у папір.', 'Return expired medicines to the pharmacy — free. The box and leaflet go with paper.', 'Rapporte les médicaments périmés à la pharmacie, gratuitement. La boîte et la notice vont avec les papiers.', 'أعد الأدوية المنتهية إلى الصيدلية مجانًا. العلبة الكرتونية والنشرة مع الورق.')),
   I('isomo', 'isomo', 'het blok isomo', 'kga', 50, '', 0, W('блок пінопласту (isomo)', 'polystyrene block (isomo)', 'bloc de frigolite (isomo)', 'قطعة بوليسترين (isomo)'), W('Великі блоки пінопласту від техніки — у recyclagepark, в окремий контейнер для isomo.', 'Big polystyrene blocks from appliances go to the recyclagepark, in the isomo container.', 'Les gros blocs de frigolite d’appareils vont au recyclagepark, conteneur isomo.', 'قطع البوليسترين الكبيرة من الأجهزة إلى recyclagepark، في حاوية isomo.')),
   I('spiegel', 'mirror', 'de kapotte spiegel', 'kga', 50, '', 0, W('розбите дзеркало', 'broken mirror', 'miroir cassé', 'مرآة مكسورة'), W('Дзеркало — не тара, у glasbol його не можна. Віднеси в recyclagepark (плоске скло).', 'A mirror is not a glass container — not in the glasbol. Take it to the recyclagepark (flat glass).', 'Un miroir n’est pas un emballage en verre : pas dans la bulle. Recyclagepark (verre plat).', 'المرآة ليست عبوة زجاجية — لا توضع في glasbol. خذها إلى recyclagepark (زجاج مسطّح).')),
   I('gevaarfles', 'hazardbottle', 'de fles met gevarenpictogram', 'kga', 100, '', 0, W('пляшка зі знаком небезпеки', 'bottle with a hazard symbol', 'flacon avec pictogramme de danger', 'قارورة عليها رمز خطر'), W('Пляшка з піктограмою небезпеки (наприклад, засіб для труб) — KGA, у recyclagepark, а не в PMD.', 'A bottle with a hazard symbol (drain cleaner, for example) is KGA — recyclagepark, not PMD.', 'Un flacon avec pictogramme de danger (déboucheur, par exemple) : KGA, recyclagepark, pas PMD.', 'القارورة ذات رمز الخطر (منظّف مجارٍ مثلًا) من KGA — إلى recyclagepark لا PMD.')),
   I('winterjas', 'jacket', 'de oude winterjas', 'textiel', 50, '', 0, W('стара зимова куртка', 'old winter coat', 'vieux manteau d’hiver', 'معطف شتوي قديم'), W('Чистий і сухий одяг — у текстильний контейнер, у закритому пакеті.', 'Clean, dry clothes go in the textile container, in a closed bag.', 'Les vêtements propres et secs vont dans la bulle à textile, dans un sac fermé.', 'الملابس النظيفة والجافة إلى حاوية النسيج في كيس مغلق.')),
   I('schoenen', 'shoes', 'de versleten schoenen', 'textiel', 50, '', 1, W('зношене взуття', 'worn-out shoes', 'chaussures usées', 'أحذية بالية'), W('Взуття — теж у текстиль, але зв’язане парами.', 'Shoes go in the textile container too — tied together in pairs.', 'Les chaussures aussi, attachées par paires.', 'الأحذية أيضًا إلى حاوية النسيج، مربوطة أزواجًا.')),
   I('drinkglas', 'drinkglass', 'het kapotte drinkglas', 'rest', 50, '', 0, W('розбита склянка', 'broken drinking glass', 'verre à boire cassé', 'كوب زجاجي مكسور'), W('Питне скло плавиться інакше, ніж тара, тому не в glasbol. Загорни уламки й поклади в restafval.', 'Drinking glass melts differently from glass packaging, so not in the glasbol. Wrap the pieces and put them in restafval.', 'Le verre à boire ne fond pas comme les emballages : pas dans la bulle. Emballe les morceaux : restafval.', 'زجاج الأكواب ينصهر بشكل مختلف عن العبوات، لذلك لا يوضع في glasbol. لفّ القطع وضعها في restafval.')),
   I('klokhuis', 'applecore', 'het klokhuis', 'gft', 50, '', 0, W('серцевина яблука', 'apple core', 'trognon de pomme', 'لبّ التفاحة'), W('Серцевина яблука — органіка, у GFT.', 'An apple core is organic — GFT.', 'Un trognon de pomme est organique : GFT.', 'لبّ التفاحة عضوي — GFT.')),
   I('doos', 'cardboard', 'de kartonnen doos', 'papier', 50, '', 0, W('картонна коробка', 'cardboard box', 'boîte en carton', 'صندوق كرتون'), W('Чистий картон склади пласко — у папір і картон. Скотч і плівку зніми.', 'Fold clean cardboard flat — paper and cardboard. Remove tape and film.', 'Plie le carton propre à plat : papiers-cartons. Enlève l’adhésif et le film.', 'اطوِ الكرتون النظيف مسطّحًا — مع الورق والكرتون. انزع الشريط والغلاف.'))
  ]
 };
 const binsOf = level => level === 3 ? EIGHT : FOUR;
 const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
 // «Het yoghurtpotje hoort in de blauwe zak.» / «De vervallen medicijnen moeten terug naar de apotheek.»
 const sentence = it => { const b = BINS[it.bin], v = it.pl ? (b.v === 'moet' ? 'moeten' : 'horen') : b.v; return cap(it.nl) + ' ' + v + ' ' + b.to + '.' };
 const tr = l => T[LANGS.includes(l) ? l : 'uk'];
 const load = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || '{}'); return v && typeof v === 'object' ? v : {} } catch (e) { return {} } };
 const save = v => { try { localStorage.setItem(KEY, JSON.stringify(v)) } catch (e) {} };
 const shuffle = a => { const c = a.slice(); for (let i = c.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [c[i], c[j]] = [c[j], c[i]] } return c };
 function el(tag, cls, text) { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n }
 function btn(text, cls, on) { const b = el('button', cls, text); b.type = 'button'; if (on) b.onclick = on; return b }
 const nlSpan = (text, cls) => { const s = el('span', cls, text); s.lang = 'nl'; s.dir = 'ltr'; return s };
 const art = (key, cls) => { const d = el('div', cls); d.setAttribute('aria-hidden', 'true'); const A = globalThis.LerenAfvalArt; d.innerHTML = A && A.ART[key] || ''; return d };
 const binArt = id => { const d = el('span', 'afv-bin-pic'); d.setAttribute('aria-hidden', 'true'); const A = globalThis.LerenAfvalArt; d.innerHTML = A ? A.bin(id) : ''; return d };
 let keyHandler = null;
 const unbindKeys = () => { if (keyHandler) document.removeEventListener('keydown', keyHandler); keyHandler = null };

 function start(host) {
  const lang = host.lang(), u = tr(lang), dir = lang === 'ar' ? 'rtl' : 'ltr';
  const say = (text, auto) => { try { host.say && host.say(text, {auto: !!auto}) } catch (e) {} };
  const tone = ok => { try { host.tone && host.tone(ok) } catch (e) {} };
  menu();

  function frame(sub) { unbindKeys(); const card = host.head('In welke bak?', sub); const box = el('section', 'afv'); box.dir = dir; card.appendChild(box); return box }

  function menu() {
   const box = frame(u.sub); host.bar(0); const st = load();
   const intro = el('div', 'afv-intro'); intro.append(el('p', 'afv-sub', u.sub)); box.appendChild(intro);
   const list = el('div', 'afv-levels'); list.setAttribute('role', 'list');
   [1, 2, 3].forEach(n => {
    const b = btn('', 'afv-level', () => play(n)); b.dataset.level = String(n); b.setAttribute('role', 'listitem');
    const pics = el('span', 'afv-level-bins'); binsOf(n).forEach(id => pics.appendChild(binArt(id)));
    const copy = el('span', 'afv-level-copy'); copy.append(el('strong', '', u['l' + n]), el('small', '', u['l' + n + 's']));
    const best = st.best && st.best[n]; if (best != null) copy.appendChild(el('small', 'afv-best', u.best + ': ★ ' + best + ' / ' + LEVELS[n].length * 10));
    b.append(pics, copy); list.appendChild(b);
   });
   box.appendChild(list);
   const rules = el('details', 'afv-rules'); rules.appendChild(el('summary', '', u.rules));
   const dl = el('dl', 'afv-rule-list');
   EIGHT.forEach(id => { const b = BINS[id], dt = el('dt'); dt.append(binArt(id), nlSpan(b.name, 'afv-rule-name'), el('span', 'afv-rule-s', ' · ' + pick(b.s, lang)));
    const dd = el('dd'); dd.append(el('span', 'afv-yes', '✓ ' + pick(b.yes, lang)), el('span', 'afv-no', '✗ ' + pick(b.no, lang))); dl.append(dt, dd) });
   rules.append(dl, el('p', 'afv-fine-box', u.fineBox), el('p', 'afv-tip', u.tip)); box.appendChild(rules);
  }

  function play(level) {
   const items = shuffle(LEVELS[level]), bins = binsOf(level);
   const s = {i: 0, stars: 0, correct: 0, fine: 0, wrong: [], phase: 'item'};
   const box = frame(u['l' + level]);
   const hud = el('div', 'afv-hud');
   const count = el('span', 'afv-count'), stars = el('span', 'afv-stars'), fines = el('span', 'afv-fines');
   stars.title = u.stars; fines.title = u.fine; const chips = el('span', 'afv-chips'); chips.append(stars, fines);
   hud.append(count, chips); box.appendChild(hud);
   const stage = el('div', 'afv-stage'); stage.setAttribute('aria-live', 'polite'); box.appendChild(stage);
   const grid = el('div', 'afv-bins' + (bins.length > 4 ? ' afv-bins-8' : '')); grid.setAttribute('role', 'group'); grid.setAttribute('aria-label', u.binsLabel);
   const binBtn = {};
   bins.forEach((id, k) => {
    const b = BINS[id], x = btn('', 'afv-bin afv-' + id, () => answer(id)); x.dataset.bin = id;
    x.setAttribute('aria-label', u.drop(b.name) + ' (' + pick(b.s, lang) + ')'); x.setAttribute('aria-keyshortcuts', String(k + 1));
    x.append(binArt(id), nlSpan(b.name, 'afv-bin-name'), el('span', 'afv-bin-s', pick(b.s, lang)), el('kbd', 'afv-key', String(k + 1)));
    binBtn[id] = x; grid.appendChild(x);
   });
   box.appendChild(grid);
   keyHandler = e => {
    if (!box.isConnected) { unbindKeys(); return }
    if (e.altKey || e.ctrlKey || e.metaKey || /^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || '')) return;
    const n = Number(e.key); if (s.phase === 'item' && n >= 1 && n <= bins.length) { e.preventDefault(); answer(bins[n - 1]) }
   };
   document.addEventListener('keydown', keyHandler);
   const hudUpdate = () => { count.textContent = u.of(Math.min(s.i + 1, items.length), items.length); stars.textContent = '★ ' + s.stars; fines.textContent = '€ ' + s.fine; fines.classList.toggle('has-fine', s.fine > 0) };
   const lock = on => { grid.classList.toggle('is-locked', on); bins.forEach(id => { binBtn[id].disabled = on; binBtn[id].classList.remove('is-right', 'is-wrong') }) };

   function showItem() {
    s.phase = 'item'; lock(false); hudUpdate(); host.bar(s.i / items.length);
    const it = items[s.i]; stage.replaceChildren();
    const card = el('div', 'afv-item'); card.dataset.item = it.id;
    const pic = art(it.art, 'afv-item-pic');
    const word = nlSpan(it.nl, 'afv-word'), trn = el('span', 'afv-tr', pick(it.tr, lang));
    const listen = btn('', 'afv-listen', () => say(it.nl)); listen.append(el('span', '', '🔊 '), document.createTextNode(u.listen)); listen.setAttribute('aria-label', u.listen + ': ' + it.nl);
    card.append(pic, word, trn, listen, el('p', 'afv-hint', u.hint));
    stage.appendChild(card); drag(card, pic);
    say(it.nl, true);
   }

   // Drag the picture onto a bin (pointer events: mouse, pen, finger). A short tap on the picture does nothing; bins are buttons.
   function drag(card, pic) {
    let ghost = null, sx = 0, sy = 0, over = null, pid = null;
    const binAt = (x, y) => { const n = document.elementFromPoint(x, y); const b = n && n.closest && n.closest('.afv-bin'); return b && grid.contains(b) && !b.disabled ? b : null };
    const end = commit => {
     if (pid == null) return; try { pic.releasePointerCapture(pid) } catch (e) {} pid = null;
     if (over) over.classList.remove('is-over'); const target = commit ? over : null; over = null;
     if (ghost) { ghost.remove(); ghost = null } card.classList.remove('is-dragging');
     if (target) answer(target.dataset.bin);
    };
    pic.addEventListener('pointerdown', e => {
     if (s.phase !== 'item' || (e.pointerType === 'mouse' && e.button !== 0)) return;
     pid = e.pointerId; sx = e.clientX; sy = e.clientY; try { pic.setPointerCapture(pid) } catch (er) {}
    });
    pic.addEventListener('pointermove', e => {
     if (pid !== e.pointerId) return;
     if (!ghost) { if (Math.hypot(e.clientX - sx, e.clientY - sy) < 8) return; ghost = art(items[s.i].art, 'afv-ghost'); document.body.appendChild(ghost); card.classList.add('is-dragging') }
     e.preventDefault(); ghost.style.left = e.clientX + 'px'; ghost.style.top = e.clientY + 'px';
     const b = binAt(e.clientX, e.clientY); if (b !== over) { if (over) over.classList.remove('is-over'); over = b; if (b) b.classList.add('is-over') }
    });
    pic.addEventListener('pointerup', () => end(true));
    pic.addEventListener('pointercancel', () => end(false));
    pic.addEventListener('lostpointercapture', () => end(false));
   }

   function answer(id) {
    if (s.phase !== 'item') return;
    const it = items[s.i], ok = it.bin === id; s.phase = 'feedback';
    if (ok) { s.stars += 10; s.correct++ } else { s.fine += it.fine; s.wrong.push(it); try { host.mistake && host.mistake(it.nl) } catch (e) {} }
    tone(ok); lock(true); hudUpdate(); binBtn[it.bin].classList.add('is-right'); if (!ok && binBtn[id]) binBtn[id].classList.add('is-wrong');
    const b = BINS[it.bin]; stage.replaceChildren();
    const fb = el('div', 'afv-feedback ' + (ok ? 'is-good' : 'is-bad'));
    if (ok) fb.appendChild(el('strong', 'afv-fb-title', u.good));
    else { const top = el('div', 'afv-fb-top'); const coin = el('span', 'afv-coin', '€'); coin.setAttribute('aria-hidden', 'true'); const t = el('div'); t.append(el('strong', 'afv-fb-title', u.bad), el('span', 'afv-fb-sub', u.badSub + ' · ' + u.fineAdd(it.fine))); top.append(coin, t); fb.appendChild(top) }
    const line = el('p', 'afv-fb-line'); line.appendChild(art(it.art, 'afv-fb-pic')); const lt = el('span'); lt.append(nlSpan(sentence(it), 'afv-fb-nl'), el('small', 'afv-fb-tr', pick(it.tr, lang) + ' → ' + b.name + ' (' + pick(b.s, lang) + ')')); line.appendChild(lt); fb.appendChild(line);
    fb.appendChild(el('p', 'afv-why', pick(it.why, lang)));
    if (it.note) fb.appendChild(el('p', 'afv-note', '2021 · ' + u[it.note]));
    if (!ok) fb.appendChild(el('p', 'afv-fine-box', u.fineBox));
    const go = btn(ok ? u.next : u.ok, 'btn primary afv-next', next); go.lang = 'nl'; fb.appendChild(go);
    stage.appendChild(fb);
    try { go.focus({preventScroll: true}) } catch (e) {}
    say(ok ? it.nl : sentence(it), true);
   }

   function next() {
    if (s.phase !== 'feedback') return;
    s.i++; if (s.i >= items.length) { finish(); return } showItem();
   }

   function finish() {
    s.phase = 'end'; unbindKeys(); host.bar(1); hudUpdate(); lock(true); grid.remove(); stage.replaceChildren();
    const st = load(); st.best = st.best || {}; const first = st.best[level] == null; if (first || s.stars > st.best[level]) st.best[level] = s.stars; save(st);
    const end = el('div', 'afv-end');
    end.append(el('strong', 'afv-end-title', u.end), el('p', 'afv-end-score', u.score(s.correct, items.length) + ' · ★ ' + s.stars), el('p', 'afv-end-fines' + (s.fine ? '' : ' is-zero'), s.fine ? u.fines(s.fine) : u.noFines));
    if (s.wrong.length) { end.appendChild(el('h3', 'afv-end-h', u.mistakes)); const ul = el('ul', 'afv-end-list'); s.wrong.forEach(it => { const li = el('li'); li.append(art(it.art, 'afv-end-pic'), nlSpan(sentence(it), 'afv-end-nl'), el('small', '', pick(it.tr, lang))); ul.appendChild(li) }); end.appendChild(ul) }
    end.appendChild(el('p', 'afv-tip', u.tip));
    const row = el('div', 'row afv-end-row');
    row.appendChild(btn(u.games, 'btn', () => host.home()));
    const again = btn(u.again, 'btn' + (level < 3 && s.correct === items.length ? '' : ' primary'), () => play(level)); again.lang = 'nl'; row.appendChild(again);
    if (level < 3) row.appendChild(btn(u.nextLevel, 'btn' + (s.correct === items.length ? ' primary' : ''), () => play(level + 1)));
    end.appendChild(row); stage.appendChild(end);
    try { host.done && host.done(s.correct) } catch (e) {}
   }

   showItem();
  }
 }

 // Titles for the games list, in the UI language (the game itself is Dutch-only content).
 const TILE = {uk: 'Сортуй сміття, як у Бельгії: PMD, GFT, папір, скло', en: 'Sort waste the Belgian way: PMD, GFT, paper, glass', fr: 'Trie tes déchets à la belge : PMD, GFT, papier, verre', ar: 'افرز النفايات على الطريقة البلجيكية: PMD وGFT والورق والزجاج'};
 globalThis.LerenAfval = {start, LEVELS, BINS, T, TILE, KEY, sentence, binsOf, stop: unbindKeys};
})();
