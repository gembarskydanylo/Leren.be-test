/* TEST-057A · Local grammar rules, mnemonics and three mini-lessons (hebben/zijn, inversion, the clock) used by the
   mistakes notebook and the daily plan. Pure data + one tagger; no AI, no network. Ukrainian and English texts;
   French and Arabic interfaces show the English text until a teacher-checked translation exists (see the report).
   Every exercise has exactly one right option; options are shuffled at display time by LerenSmart.shuffle. */
(()=>{'use strict';
 const R={
  omdat:{uk:{rule:'Після omdat дієслово йде в кінець речення.',mn:'omdat «кидає» дієслово в кінець, як катапульта.'},en:{rule:'After omdat the verb goes to the end of the clause.',mn:'omdat throws the verb to the end, like a catapult.'},ex:'Ik blijf thuis, omdat ik ziek ben.'},
  want:{uk:{rule:'Після want звичайний порядок: підмет + дієслово.',mn:'want нічого не змінює: «want ik ben ziek».'},en:{rule:'After want the word order stays normal: subject + verb.',mn:'want changes nothing: «want ik ben ziek».'},ex:'Ik blijf thuis, want ik ben ziek.'},
  inversie:{uk:{rule:'Дієслово завжди на другому місці. Якщо речення починається не з підмета (час, місце), підмет стає після дієслова.',mn:'V2: дієслово — завжди друге, як віце-президент.'},en:{rule:'The verb is always second. When the sentence starts with something else (time, place), the subject comes after the verb.',mn:'V2: the verb always stands second.'},ex:'Morgen ga ik naar Gent.'},
  perfectum:{uk:{rule:'Perfectum = hebben/zijn + дієприкметник (ge…t / ge…d / ge…en) у кінці речення.',mn:'«’t kofschip»: якщо основа закінчується на t, k, f, s, ch, p — ge…t, інакше ge…d.'},en:{rule:'Perfectum = hebben/zijn + past participle (ge…t / ge…d / ge…en) at the end.',mn:'«’t kofschip»: stem ending in t, k, f, s, ch, p → ge…t, otherwise ge…d.'},ex:'Ik heb gisteren gewerkt.'},
  hebzijn:{uk:{rule:'zijn — з рухом до мети і зміною стану (gaan, komen, worden, blijven); hebben — майже всі інші.',mn:'Пішов, приїхав, став, лишився → zijn.'},en:{rule:'zijn with movement to a place and change of state (gaan, komen, worden, blijven); hebben with almost all others.',mn:'Went, came, became, stayed → zijn.'},ex:'Ik ben naar huis gegaan. Ik heb gegeten.'},
  modaal:{uk:{rule:'Модальне дієслово (kunnen, moeten, willen, mogen) на другому місці, інфінітив — у кінці.',mn:'Модальне — друге, головне — в кінці.'},en:{rule:'The modal verb (kunnen, moeten, willen, mogen) is second, the infinitive goes to the end.',mn:'Modal second, main verb last.'},ex:'Ik moet morgen vroeg werken.'},
  scheidbaar:{uk:{rule:'Відокремлюваний префікс іде в кінець: opbellen → Ik bel je morgen op.',mn:'Префікс «відпадає» і чекає в кінці.'},en:{rule:'The separable prefix moves to the end: opbellen → Ik bel je morgen op.',mn:'The prefix falls off and waits at the end.'},ex:'Ik sta om zeven uur op.'},
  adjectief:{uk:{rule:'Прикметник перед іменником отримує -e: de/het + прикм. + -e. Виняток: een + het-слово → без -e.',mn:'een klein huis, але het kleine huis.'},en:{rule:'An adjective before a noun takes -e after de/het. Exception: een + het-word → no -e.',mn:'een klein huis, but het kleine huis.'},ex:'het witte brood, een wit brood'},
  dehet:{uk:{rule:'Зменшувальні (-je) і більшість слів на -isme, -ment — het; множина завжди de.',mn:'Усі -je — het: het huisje.'},en:{rule:'Diminutives (-je) and most words in -isme, -ment are het; plurals are always de.',mn:'Every -je is het: het huisje.'},ex:'het meisje, de meisjes'},
  klok:{uk:{rule:'half vier = 3:30 (пів до четвертої). kwart over drie = 3:15, kwart voor vier = 3:45.',mn:'half рахує до НАСТУПНОЇ години.'},en:{rule:'half vier = 3:30 (half towards four). kwart over drie = 3:15, kwart voor vier = 3:45.',mn:'half counts towards the NEXT hour.'},ex:'Het is half vier.'},
  meervoud:{uk:{rule:'Множина: -en (boek → boeken) або -s після -el, -er, -em, -je (tafel → tafels).',mn:'Короткий голосний — подвій приголосний: bus → bussen.'},en:{rule:'Plural: -en (boek → boeken) or -s after -el, -er, -em, -je (tafel → tafels).',mn:'Short vowel: double the consonant: bus → bussen.'},ex:'twee fietsen, drie tafels'},
  klinkers:{uk:{rule:'Довгий голосний у відкритому складі пишеться одною літерою: maan → manen.',mn:'Відкритий склад — одна літера.'},en:{rule:'A long vowel in an open syllable is written with one letter: maan → manen.',mn:'Open syllable — one letter.'},ex:'de maan, de manen'},
  woord:{uk:{rule:'Слово з уроку: повтори вимову і приклад вголос.',mn:'Склади з цим словом власне речення про себе.'},en:{rule:'A lesson word: say it and its example aloud.',mn:'Make your own sentence about yourself with it.'},ex:''}
 };
 // The topic of a mistake from what is stored with it (no AI): the mode it came from, then the Dutch text.
 const SRC={ks:'perfectum',klinkers:'klinkers',om:'omdat',klok:'klok',clock:'klok'};
 function tag(m){if(!m)return 'woord';if(m.tag&&R[m.tag])return m.tag;if(m.src&&SRC[m.src])return SRC[m.src];const t=' '+String(m.ok||m.nl||'').toLowerCase()+' ';
  if(/\bomdat\b/.test(t))return 'omdat';if(/\bwant\b/.test(t))return 'want';if(/\b(half|kwart)\s+(over|voor)?\s*\w+|\buur\b/.test(t))return 'klok';
  if(/\b(ben|bent|is|zijn|was|waren)\b.*\bge\w+(n|d|t)\b/.test(t))return 'hebzijn';if(/\b(heb|hebt|heeft|hebben|had)\b.*\bge\w+(n|d|t)\b/.test(t))return 'perfectum';
  if(/\b(kan|kun|kunt|moet|moeten|wil|wilt|mag|mogen)\b\s.+\s\w+en[.!?]?\s$/.test(t))return 'modaal';if(/^\s*(morgen|vandaag|gisteren|nu|dan|daarna|om|in|op)\b\s\w+\s(ik|je|jij|hij|zij|we|wij|u)\b/.test(t))return 'inversie';
  return 'woord'}
 const text=(k,lang)=>{const x=R[k]||R.woord;return x[lang==='uk'?'uk':'en']};
 /* Mini-lessons. Each: title, rule key, 5 exercises {q, options:[right, …wrong], why}. The right option is always first
    here and is shuffled at display time; ok-mapping travels with the option object. */
 const LESSONS={
  hebzijn:{t:{uk:'hebben чи zijn?',en:'hebben or zijn?'},rule:'hebzijn',ex:[
   {q:'Ik ___ naar Brussel gegaan.',o:['ben','heb'],why:'gaan — рух до мети → zijn'},
   {q:'Wij ___ pizza gegeten.',o:['hebben','zijn'],why:'eten → hebben'},
   {q:'Zij ___ thuis gebleven.',o:['is','heeft'],why:'blijven → zijn'},
   {q:'Hij ___ dokter geworden.',o:['is','heeft'],why:'worden — зміна стану → zijn'},
   {q:'Jij ___ hard gewerkt.',o:['hebt','bent'],why:'werken → hebben'}]},
  inversie:{t:{uk:'Дієслово на другому місці',en:'The verb comes second'},rule:'inversie',ex:[
   {q:'Morgen …',o:['ga ik naar de markt.','ik ga naar de markt.'],why:'Morgen (1) — ga (2) — ik'},
   {q:'Om acht uur …',o:['begint de les.','de les begint.'],why:'Om acht uur (1) — begint (2)'},
   {q:'In Gent …',o:['woont mijn zus.','mijn zus woont.'],why:'In Gent (1) — woont (2)'},
   {q:'Ik blijf thuis, omdat …',o:['ik ziek ben.','ben ik ziek.'],why:'omdat → дієслово в кінець'},
   {q:'Ik blijf thuis, want …',o:['ik ben ziek.','ik ziek ben.'],why:'want → звичайний порядок'}]},
  klok:{t:{uk:'Котра година?',en:'What time is it?'},rule:'klok',ex:[
   {q:'15:30',o:['half vier','half drie'],why:'half рахує до наступної години'},
   {q:'09:15',o:['kwart over negen','kwart voor negen'],why:'15 хв після → over'},
   {q:'18:45',o:['kwart voor zeven','kwart over zes'],why:'15 хв до сьомої → voor'},
   {q:'07:30',o:['half acht','half zeven'],why:'half acht = 7:30'},
   {q:'12:00',o:['twaalf uur','half twaalf'],why:'рівно → uur'}]}
 };
 // Belgian Dutch: register (standard / belgian / colloquial) and a usage note, shown after an answer (wordNote in app.js).
 const REG={uk:{standard:'стандартне',belgian:'бельгійське',colloquial:'розмовне'},en:{standard:'standard',belgian:'Belgian',colloquial:'colloquial'}};
 const BE={
  'goeiendag':{reg:'belgian',uk:'Вітання у Фландрії. Нейтрально й скрізь: Goedendag, Goedemiddag.',en:'A Flemish greeting. Neutral everywhere: Goedendag, Goedemiddag.'},
  'amai':{reg:'colloquial',uk:'Розмовний вигук у Фландрії (здивування). Не для листів і офіційних розмов.',en:'A colloquial Flemish exclamation (surprise). Not for letters or formal talk.'},
  'plezant':{reg:'belgian',uk:'Так кажуть у Бельгії. У Нідерландах частіше leuk або gezellig.',en:'Used in Belgium. In the Netherlands people say leuk or gezellig.'},
  'het ziekenfonds':{reg:'belgian',uk:'У Бельгії: het ziekenfonds або de mutualiteit. У Нідерландах — de zorgverzekeraar.',en:'In Belgium: het ziekenfonds or de mutualiteit. In the Netherlands: de zorgverzekeraar.'},
  'bancontact':{reg:'belgian',uk:'Бельгійська платіжна картка. У магазині питають: Kan ik met Bancontact betalen?',en:'The Belgian debit card. In a shop: Kan ik met Bancontact betalen?'},
  'de nmbs':{reg:'belgian',uk:'Бельгійська залізниця (французькою SNCB). У Нідерландах — NS.',en:'The Belgian railways (SNCB in French). In the Netherlands: NS.'},
  'de gemeente':{reg:'standard',uk:'Стандартне слово в Бельгії й Нідерландах. Будівля — het gemeentehuis.',en:'Standard in Belgium and the Netherlands. The building: het gemeentehuis.'},
  'de huisarts':{reg:'standard',uk:'Стандартне слово. У розмові в Бельгії часто просто de dokter.',en:'Standard. In everyday Belgian speech often just de dokter.'}
 };
 function belgian(nl,lang){const k=String(nl||'').toLowerCase().replace(/[!?.]+$/,'').trim(),x=BE[k];if(!x)return '';const L=lang==='uk'?'uk':'en';return REG[L][x.reg]+': '+x[L]}
 globalThis.LerenSmartRules={R,LESSONS,tag,text,BE,belgian};
})();
