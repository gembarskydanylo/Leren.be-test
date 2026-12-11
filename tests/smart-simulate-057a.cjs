// TEST-057A · simulation invariants (tools/smart-simulate.cjs, synthetic learners, 30 and 90 days). Not a teaching-effect
// claim: it only guards engine behaviour — mastered words are never planned, guessers do not reach long-term mastery,
// slow-but-right learners are not treated as failing, new words stop while a failing learner has much to repair.
const assert=require('node:assert/strict'),{simulate}=require('../tools/smart-simulate.cjs');
for(const days of [30,90]){const r=Object.fromEntries(['p0','p25','p100','random','slowRight','hintHeavy','weakGrammar','improving','memory'].map(n=>[n,simulate(n,days,days*31+n.length*7)]));
 for(const x of Object.values(r))assert.equal(x.masteredInPlan,0,x.profile+' '+days+'d: mastered words planned');
 assert(r.random.stages.long<=1,'random tapping is not long-term mastery ('+days+'d)');assert(r.p100.stages.long>r.p25.stages.long+20);
 assert(r.slowRight.stages.long>=0.6*r.p100.stages.long,'slow but right still reaches long-term mastery ('+days+'d)');
 assert(r.p0.newWords<=12,'no flood of new words for a learner who gets nothing right');assert(r.weakGrammar.grammarPlanned,'weak grammar topic reaches the plan');
 assert(r.hintHeavy.hintedWords>0&&r.hintHeavy.stages.long<r.slowRight.stages.long,'hints slow down mastery compared with unaided right answers')}
console.log('PASS smart-simulate-057a: 30 and 90 days, invariants hold (synthetic learners, not a teaching-effect claim)');
