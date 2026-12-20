// Runs the production module in a fixture with no account or network access.
const {readFileSync}=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const {webcrypto}=require('node:crypto');
const state={extras:{sentinel:{keep:true}},done:{'5-1-0':true},exams:[['2026-12-28','2026-12-29','2026-12-31','2027-01-01','2027-01-04','2027-01-05'],[],[]]};
const calls=[];
const sandbox={window:{},document:{addEventListener(){},getElementById(){return null}},state,ready:true,tab:16,records:{},names:['Calculus II','DBMS','Operating Systems','Computer Graphics','Digital Logic','Java'],data:Array.from({length:6},()=>[['Chapter','first topic','other']]),types:['Unit test','Pre-board','University board'],today:()=> '2026-12-20',offset:(d,n)=>new Date(Date.parse(d)+n*86400000).toISOString().slice(0,10),extras:()=>state.extras,encode:()=>state.extras,save:()=>calls.push('save'),crypto:webcrypto,TextEncoder,performance,AbortController,setTimeout,clearTimeout,console};
const expose="window._test={nextReview,parseAI,persist,hashConfig,phases,createRevision,getPack,cardState,topicScores,mastery,esc,configFromDraft,packs,activity,plans};";
const source=readFileSync('public/revision-hub.js','utf8').replace(/\}\)\(\);\s*$/,expose+'})();');
vm.createContext(sandbox);vm.runInContext(source,sandbox);
const t=sandbox.window._test;
(async()=>{
  const schedule=[];let r={level:0,reviews:0};
  for(let i=0;i<5;i++){r=t.nextReview(r,'good','Easy',null,'2026-12-20');schedule.push(r.due)}
  assert.deepEqual(schedule,['2026-12-21','2026-12-23','2026-12-27','2027-01-03','2027-01-19']);
  assert.equal(t.nextReview(r,'again','Easy',null,'2026-12-20').due,'2026-12-20');
  assert.equal(t.nextReview(r,'hard','Easy',null,'2026-12-20').due,'2026-12-21');
  assert.equal(t.nextReview(r,'good','Advanced','2026-12-22','2026-12-20').due,'2026-12-21');
  assert.equal(t.esc('<img onerror="x">'),'&lt;img onerror=&quot;x&quot;&gt;');
  assert.throws(()=>t.parseAI('quiz',JSON.stringify([{q:'Q',type:'mcq',options:['A','B'],answer:'C',explanation:'E',topic:'first topic'}]),['first topic']));
  assert.throws(()=>t.parseAI('cards','not json',['first topic']));
  assert.equal(t.parseAI('cards','[{"q":"Q","a":"A","topic":"first topic"}]',['first topic'])[0].a,'A');
  assert.equal(await t.hashConfig({a:1}),await t.hashConfig({a:1}));
  assert.notEqual(await t.hashConfig({a:1}),await t.hashConfig({a:2}));
  t.persist({'rh-test':{hello:'world'}});assert.equal(state.extras['rh-test'].hello,'world');
  assert.throws(()=>t.persist({'rh-large':{value:'a'.repeat(350000)}}),/storage/);
  assert.equal(state.extras['rh-large'],undefined);assert.equal(state.extras.sentinel.keep,true);
  const aiCalls=[];
  sandbox.window.DashRevisionAI={connected:()=>true,generate:async(prompt,opts)=>{
    aiCalls.push(prompt);opts.onChunk('first');return {model:'fixture',text:prompt.includes('flashcards with string')?'[{"q":"Q","a":"A","topic":"first topic"}]':prompt.includes('array of 6 to 10 questions')?'[{"q":"Q","type":"mcq","options":["A","B"],"answer":"A","explanation":"E","topic":"first topic"}]':prompt.includes('directed relationships')?'[{"from":"X","relation":"derives","to":"Y"}]':'Summary and notes'};}};
  const cfg={subject:5,chapter:'Chapter',topics:['first topic'],notes:'',difficulty:'Easy',mode:'Quick Revision',language:'English',duration:10,materials:['summary','cards','quiz','map']};
  await t.createRevision(cfg,'timer-test');
  const id=await t.hashConfig(cfg);
  assert.equal(aiCalls.length,4);assert.equal(t.getPack(id).complete,true);
  assert.equal(state.extras['rh-link-timer-test'].id,id);
  assert.equal(t.getPack(id).parts.quiz[0].answer,'A');
  await t.createRevision(cfg,null);assert.equal(aiCalls.length,4);
  console.log('PASS: 1/3/7/14/30-day schedule, rating adjustments, exam cap, escaping, schema rejection, cache identity, storage cap rollback, progressive generation, session link, no duplicate AI requests.');
})().catch(e=>{console.error(e);process.exitCode=1});
