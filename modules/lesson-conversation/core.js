/* Persisted guided conversations (Conversation Engine 2.0, release 292); practice, never a pronunciation score.
   State v2: any number of turns (the lesson's own dialogue or its chapter's), the learner's real answers kept apart from the
   sample answer, statuses from engine.js, skip without a penalty, and AI checks for answers the app cannot judge.
   A v1 state (release ≤ 290) is migrated: finished lessons, the review list and an unfinished conversation are kept.
   «Saved» is reported only after storage.setItem succeeded (lastSaved); a failed write leaves the conversation in memory. */
(() => {
 'use strict';
 const api=globalThis.LerenLessonConversation,KEY='leren_path_talk_v1';
 const ACCEPTED=['correct','correct_with_minor_errors','unverified'],ALL=['correct','correct_with_minor_errors','needs_clarification','off_topic','unverified'];
 function create(course,storage){
  const lessons=new Map(course.lessons.map(l=>[l.id,l]));let persistent=true,lastSaved=null;
  const dialog=(id,v=0)=>api.dialogVariant?api.dialogVariant(lessons.get(id),v):api.dialogFor?api.dialogFor(lessons.get(id)):(lessons.has(id)&&api.SCENARIOS[lessons.get(id).chapter]?{turns:api.SCENARIOS[lessons.get(id).chapter]}:null);
  const count=id=>dialog(id)?.turns.length||0;
  const blank=()=>({version:2,lesson:null,variant:0,prefs:{auto:false,rate:1},open:false,index:0,stage:'question',hint:0,example:false,draft:'',pending:null,replies:[],corrections:[],completed:[]});
  let state=blank(),raw,value;try{value=storage.getItem(KEY)}catch{persistent=false}try{raw=JSON.parse(value||'null')}catch{}
  const obj=x=>x&&typeof x==='object'&&!Array.isArray(x),short=x=>typeof x==='string'&&x.length<=300,bool=x=>x===true;
  const validFix=x=>obj(x)&&short(x.original)&&short(x.corrected)&&(x.rule==null||Object.hasOwn(api.RULES,x.rule));
  const cleanReply=x=>obj(x)&&short(x.text)?{text:x.text,status:ALL.includes(x.status)?x.status:(x.skipped?'unverified':'correct'),assisted:bool(x.assisted),hints:Number.isInteger(x.hints)&&x.hints>=0&&x.hints<=3?x.hints:0,example:bool(x.example),skipped:bool(x.skipped),ai:bool(x.ai),...(short(x.corrected)&&x.corrected?{corrected:x.corrected}:{})}:null;
  const cleanPending=p=>obj(p)&&short(p.original)&&ALL.includes(p.status)?{status:p.status,original:p.original,reason:typeof p.reason==='string'?p.reason.slice(0,30):undefined,...(short(p.corrected)&&p.corrected?{corrected:p.corrected}:{}),...(p.rule&&Object.hasOwn(api.RULES,p.rule)?{rule:p.rule}:{}),...(obj(p.fix)&&short(p.fix.from)&&short(p.fix.to)?{fix:{from:p.fix.from,to:p.fix.to}}:{}),echo:bool(p.echo),short:bool(p.short),assisted:bool(p.assisted),hints:Number.isInteger(p.hints)?Math.min(3,Math.max(0,p.hints)):0,example:bool(p.example),ai:obj(p.ai)?api.validateAi?.(p.ai)||undefined:undefined,aiState:['pending','done','failed','off'].includes(p.aiState)?(p.aiState==='pending'?'failed':p.aiState):undefined}:null;
  if(obj(raw)&&(raw.version===1||raw.version===2)){
   if(obj(raw.prefs))state.prefs={auto:raw.prefs.auto===true,rate:[0.7,0.85,1].includes(raw.prefs.rate)?raw.prefs.rate:1};
   if(Array.isArray(raw.completed))state.completed=[...new Set(raw.completed.filter(id=>lessons.has(id)))];
   if(Array.isArray(raw.corrections))state.corrections=raw.corrections.filter(x=>validFix(x)&&lessons.has(x.lesson)&&Number.isInteger(x.turn)&&x.turn>=0&&x.turn<count(x.lesson)).slice(-30).map(x=>({lesson:x.lesson,turn:x.turn,original:x.original,corrected:x.corrected,...(x.rule?{rule:x.rule}:{}),practised:x.practised===true}));
   const n=lessons.has(raw.lesson)?count(raw.lesson):0,replies=Array.isArray(raw.replies)?raw.replies.map(cleanReply):[];
   if(n&&Number.isInteger(raw.index)&&raw.index>=0&&raw.index<=n&&replies.length===raw.index&&replies.every(Boolean)){
    state.lesson=raw.lesson;state.variant=Number.isInteger(raw.variant)&&raw.variant>=0&&raw.variant<10?raw.variant:0;state.index=raw.index;state.open=raw.open===true;state.replies=replies;state.draft=short(raw.draft)?raw.draft:'';
    state.hint=Number.isInteger(raw.hint)&&raw.hint>=0&&raw.hint<=3?raw.hint:0;state.example=raw.example===true;
    if(raw.index===n)state.stage='summary';
    else if(raw.version===2&&raw.stage==='feedback'&&cleanPending(raw.pending)){state.pending=cleanPending(raw.pending);state.stage='feedback'}
    // v1 feedback/repeat/transfer stages: the answer is asked again (the old pending kinds do not map onto statuses).
   }
  }
  function save(){try{storage.setItem(KEY,JSON.stringify(state));lastSaved=true;persistent=true}catch{persistent=false;lastSaved=false}return lastSaved}
  const lesson=()=>lessons.get(state.lesson),turns=()=>dialog(state.lesson,state.variant)?.turns||[],current=()=>turns()[state.index],token=()=>state.lesson+':'+state.index;
  // A repeated run of a finished lesson takes the next variant of its dialogue (other coach lines), when it has one.
  function begin(id){if(!count(id))return false;const {corrections,completed,prefs}=state,n=dialog(id)?.variants||1,variant=completed.includes(id)&&n>1?((state.lesson===id?state.variant:0)+1)%n:0;state={...blank(),lesson:id,variant,prefs,open:true,corrections,completed};save();return true}
  function submit(text,expected,opts={}){
   const value=String(text||'').trim().slice(0,300),turn=current();
   if(state.stage!=='question'||!turn||token()!==expected||!value)return false;
   const r=api.evaluate(turn,value,{others:turns().filter(t=>t!==turn)});
   const example=state.example&&api.canon(value)===api.canon(turn.sample);
   state.draft=value;state.pending={...r,assisted:state.hint>0||state.example,hints:state.hint,example,voice:opts.voice===true};
   if(r.corrected&&r.reason!=='note'){
    const item={lesson:state.lesson,turn:state.index,original:r.original,corrected:r.corrected,...(r.rule?{rule:r.rule}:{}),practised:false};
    if(!state.corrections.some(x=>x.lesson===item.lesson&&x.turn===item.turn&&x.original===item.original))state.corrections.push(item);
    state.corrections=state.corrections.slice(-30);
   }
   state.stage='feedback';save();return true;
  }
  // The AI verdict for an «unverified» answer. Ignored if the learner already moved on (token) or the answer changed.
  function applyAi(expected,original,result){
   const p=state.pending;if(state.stage!=='feedback'||token()!==expected||!p||p.original!==original||p.status!=='unverified')return false;
   const ok=result&&api.validateAi(result);
   if(!ok){p.aiState='failed';save();return false}
   p.ai=ok;p.aiState='done';p.status=ok.status;
   if(ok.suggestedAnswer&&ok.status==='correct_with_minor_errors')p.corrected=ok.suggestedAnswer;
   save();return true;
  }
  function aiState(expected,s){const p=state.pending;if(!p||token()!==expected||!['pending','failed','off'].includes(s))return false;p.aiState=s;save();return true}
  function hint(n){if(state.stage!=='question'||![1,2,3].includes(n))return false;state.hint=Math.max(state.hint,n);if(n>=2)state.example=true;save();return true}
  // Continue after an accepted answer (correct, small error, or one the app could not judge — never a penalty).
  function next(expected){
   const p=state.pending;if(state.stage!=='feedback'||!p||token()!==expected||!ACCEPTED.includes(p.status))return false;
   state.replies.push({text:p.original,status:p.status,assisted:!!p.assisted,hints:p.hints||0,example:!!p.example,skipped:false,ai:p.aiState==='done',...(p.corrected?{corrected:p.corrected}:{})});
   return advance();
  }
  // Skip a turn: stored as skipped (no answer), never as the sample.
  function skip(expected){
   if(!current()||token()!==expected||!['question','feedback'].includes(state.stage))return false;
   state.replies.push({text:'',status:'unverified',assisted:state.hint>0,hints:state.hint,example:false,skipped:true,ai:false});
   return advance();
  }
  function advance(){
   state.index++;state.hint=0;state.example=false;state.draft='';state.pending=null;
   state.stage=state.index===turns().length?'summary':'question';
   if(state.stage==='summary'&&!state.completed.includes(state.lesson))state.completed.push(state.lesson);
   save();return true;
  }
  function retry(){if(state.stage!=='feedback')return false;state.pending=null;state.stage='question';save();return true}
  function stats(){
   const r=state.replies,answered=r.filter(x=>!x.skipped);
   return {turns:r.length,total:turns().length,independent:answered.filter(x=>!x.assisted&&(x.status==='correct'||x.status==='correct_with_minor_errors')).length,
    assisted:answered.filter(x=>x.hints>0).length,examples:answered.filter(x=>x.example).length,minor:answered.filter(x=>x.status==='correct_with_minor_errors').length,
    unverified:answered.filter(x=>x.status==='unverified').length,skipped:r.filter(x=>x.skipped).length,
    corrections:state.corrections.filter(x=>x.lesson===state.lesson).length};
  }
  return {get state(){return state},get persistent(){return persistent},get lastSaved(){return lastSaved},begin,submit,applyAi,aiState,hint,next,skip,retry,current,token,lesson,save,turns,dialog:()=>dialog(state.lesson,state.variant),stats,count,
   // Per-device listening preferences: the coach line read aloud automatically, speech speed 0.7 / 0.85 / 1.
   setPrefs(p){state.prefs={auto:typeof p.auto==='boolean'?p.auto:state.prefs.auto,rate:[0.7,0.85,1].includes(p.rate)?p.rate:state.prefs.rate};save()},
   draft(text){state.draft=String(text||'').slice(0,300);save()},
   pause(){state.open=false;save()},resume(){if(!lesson())return false;state.open=true;save();return true},
   unfinished(){return !!lesson()&&state.index<turns().length&&!state.completed.includes(state.lesson)}
  };
 }
 Object.assign(api,{KEY,create,ACCEPTED});
})();
