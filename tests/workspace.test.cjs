const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),{randomUUID,webcrypto}=require('node:crypto');
const htmlRoot={};
class E{
 constructor(tag='div',id=''){this.tagName=tag.toUpperCase();this.id=id;this.dataset={};this.hidden=false;this.inert=false;this.disabled=false;this.className='';this.attrs={};this.children=[];this._html='';this._text='';this.style={setProperty(){}};this.events={};this.isConnected=true;this.open=false;this.value='';this.scrollLeft=0;this.classList={contains:x=>this.className.split(/\s+/).includes(x),add:x=>{if(!this.classList.contains(x))this.className+=' '+x},remove:x=>{this.className=this.className.split(/\s+/).filter(y=>y!==x).join(' ')},toggle:(x,b)=>{b??=!this.classList.contains(x);b?this.classList.add(x):this.classList.remove(x);return b}}}
 set innerHTML(s){this._html=String(s);this.children=[];this._text=''}
 get innerHTML(){return this._html}
 set textContent(s){this._text=String(s);this._html='';this.children=[]}
 get textContent(){return this._text||this._html.replace(/<[^>]*>/g,'')}
 getAttribute(k){return this.attrs[k]??null}
 setAttribute(k,v){this.attrs[k]=String(v)}
 focus(){doc.activeElement=this}
 showModal(){this.open=true}
 close(){this.open=false}
 querySelector(sel){if(sel==='a')return null;if(sel==='[name=titleText]')return new E('input');return null}
 querySelectorAll(){return []}
 addEventListener(n,cb){(this.events[n]??=[]).push(cb)}
 append(...els){this.children.push(...els)}
 remove(){}
}
const ids=['gate','tracker','view','workspace-nav','ws-page-label','ws-profile-name','ws-avatar','ws-mobile-nav','ws-menu','ws-command-results','ws-command-search','sync','warn','account','taskModal','hubModal','forestModal','forestDigits','forestStart','forestLive','forestRing','forestCurrent','forestSubject','forestMinutes','forestFinish','forestModeCountdown','forestModeStopwatch','forestClockLabel','forestDurationSetup','forestGoal','forestNotes','ws-live-status','ws-live-time','ws-settings-notice','ws-subject-error','ws-goal-error','hoursError'];
const els=Object.fromEntries(ids.map(id=>[id,new E('div',id)]));els.account.textContent='test@example.invalid';
const doc={body:new E('body'),documentElement:new E('html'),activeElement:null,hidden:false,title:'',events:{},getElementById:id=>els[id]||null,querySelector(s){if(s.startsWith('#'))return els[s.slice(1)]||null;return null},querySelectorAll:s=>[],addEventListener(n,cb){(this.events[n]??=[]).push(cb)},createElement:t=>new E(t),createDocumentFragment:()=>new E('fragment')};
let classroomBoot;
let now=Date.parse('2026-12-19T10:00:00+05:45'),revision=1,writes=0,remote={};
const seedDate='2026-12-18';
remote={'x:session-seed1':{date:seedDate,subject:2,seconds:3600,start:'2026-12-18T12:00:00Z',finished:'2026-12-18T13:00:00Z',type:'Focus',goal:'Study OS',notes:'Paging'},'x:session-seed2':{date:'2026-12-19',subject:1,seconds:1800,start:'2026-12-19T02:00:00Z',finished:'2026-12-19T02:30:00Z',type:'Revision',notes:'DBMS'},'x:studyTarget':180,'d:0-0-0':true,'group':'A'};
const store={}, sessionStore={ 'm380.view.test-owner':JSON.stringify({tab:12,day:seedDate,anchor:'2026-12-19',s:2,exam:1}) };
const accountFetch=async(_,opts={})=>{if(opts.method==='POST'){const x=JSON.parse(opts.body);if(x.revision!==revision)return Response.json({}, {status:409});Object.assign(remote,x.patch);revision++;writes++;return Response.json({revision})}return Response.json({owner:'test-owner',revision,records:remote})};
const ctx=vm.createContext({console,document:doc,Date:class extends Date{constructor(...a){super(...a.length?a:[now])}static now(){return now}},structuredClone,Response,AbortSignal,URL,Blob,Math,Set,Map,crypto:{randomUUID,getRandomValues:a=>webcrypto.getRandomValues(a)},accountFetch,localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>{store[k]=v},removeItem:k=>delete store[k]},sessionStorage:{getItem:k=>sessionStore[k]??null,setItem:(k,v)=>{sessionStore[k]=v}},setInterval:()=>0,setTimeout:()=>0,clearTimeout:()=>{},addEventListener:()=>{},scrollTo:()=>{},queueMicrotask:fn=>fn(),matchMedia:()=>({matches:false}),confirm:()=>true,alert:(e)=>{throw Error(e)},window:null});ctx.window=ctx;ctx.globalThis=ctx;ctx.classroomRestore=remote=>{classroomBoot=remote};
const run=s=>vm.runInContext(s,ctx);
const wait=()=>new Promise(r=>setImmediate(r));
vm.runInContext(fs.readFileSync('public/workspace.js','utf8'),ctx,{filename:'workspace.js'});
vm.runInContext(fs.readFileSync('public/tracker.js','utf8'),ctx,{filename:'tracker.js'});
(async()=>{
 for(let i=0;i<25&&!run('ready');i++)await wait();
 assert(run('ready'), 'initial account sync failed: '+els.sync.textContent);assert.equal(classroomBoot.owner,'test-owner');assert.equal(classroomBoot.records['group'],'A');
 assert.equal(run('tab'),12);assert.equal(run('day'),seedDate);assert.equal(run('s'),2);assert.equal(run('exam'),1);
 run('go(3)');assert.equal(JSON.parse(sessionStore['m380.view.test-owner']).tab,3);
 run("sessionStorage.setItem('m380.view.other-owner',JSON.stringify({tab:17}));restoreWorkspaceView()");assert.equal(run('tab'),3);
 run('s=3;exam=0;render()');
 console.log('PASS refresh resumes last page and date for the current UID');
 assert.equal(run('wsTotals().total'),5400);
 assert.equal(run('wsTotals().daily'),1800);
 assert.equal(run('wsTotals().count'),2);
 assert.equal(run('wsTotals().streak'),2);
 assert.equal(run('wsLongestStudyStreak()'),2);
 // The college day is a Nepal civil date, independent of the device timezone.
 assert.equal(run("collegeDate('2026-04-14')"),'BAISAKH 1');
 assert.equal(run("collegeDate('2026-12-25')"),'POUSH 10');
 assert.equal(run("collegeDate('2026-12-27')"),'POUSH 12');
 assert.equal(run("collegeDate('2027-01-15')"),'MAGH 1');
 assert.match(run("collegePeriods('2026-12-25')"),/Christmas Day · No classes/);
 assert.match(run("collegePeriods('2026-12-27')"),/No classes scheduled/);
 const savedNow=now;
 now=Date.parse('2026-12-28T08:29:59+05:45');
 assert.match(run("collegePeriods(today())"),/lesson current[^]*?DBMS[^]*?>Now<[^]*?Java[^]*?>Next</);
 assert.match(run("collegePanel()"),/Lab · SRS/);
 assert.match(run("collegePanel()"),/Lecture · LXP/);
 assert.match(run("collegePanel()"),/Computer Graphics<\/strong><small class="period-details">Lab · SRS/);
 if(process.env.WRITE_FIXTURES){fs.mkdirSync('rendered',{recursive:true});fs.writeFileSync('rendered/college-day.html','<section id="college-day">'+run('collegePanel()')+'</section>');}
 run("state.group='B'");
 assert.match(run("collegePanel()"),/Lab · ASV/);
 assert.match(run("collegePanel()"),/Operating Systems<\/strong><small class="period-details">Lab · ASV/);
 run("state.group='A'");
 now+=1000;
 assert.match(run("collegePeriods(today())"),/lesson current[^]*?08:30–10:00[^]*?Java[^]*?>Now</);
 assert.doesNotMatch(run("collegePeriods('2026-12-29')"),/period-flag/);
 now=savedNow;
 if(process.env.WRITE_FIXTURES)fs.mkdirSync('rendered',{recursive:true});
 const headings={0:'Subjects',1:'Tasks &amp; Goals',2:'Exam Schedule',3:'Good morning',4:'Study Timer',5:'Google Classroom',6:'AI Tools Hub',7:'Achievements',8:'Study Tracker',10:'Study History',11:'Settings',9:'Study Analytics',12:'Calendar',13:'College Routine',14:'Daily Routine',15:'Notes'};
 for(let i=0;i<=15;i++){
   run('go('+i+')');
   const html=els.view.innerHTML;
   assert(html.includes(headings[i]),'missing heading '+i+': '+html.slice(0,200));
   assert(!html.includes('undefined'), 'undefined output in page '+i);
   if(process.env.WRITE_FIXTURES)fs.writeFileSync('rendered/page-'+i+'.html', html);
   console.log('PASS page',i,headings[i],html.length+' chars');
 }
 run("wsToggleRoutine(today(),0,true)");
 assert(run("wsRoutineDone(today(),0)"));
 for(let i=0;i<25&&run('busy');i++)await wait();
 assert.equal(remote['x:routine-2026-12-19'][0],true);
 assert(run("wsNav.some(n=>n.id===9)"));
 run('go(9)');assert.equal(run('tab'),9);assert.equal(run('periodStats(7).total'),5400);assert.equal(run('periodStats(7).days'),2);
 // actual state operations and account persistence (isolated records)
 run("wsSubjectSave({elements:{subjectName:{value:'Data Structures'},code:{value:'DS 101'}}},null)");
 const custom=run("studySubjects().find(x=>x.name==='Data Structures').id");
 assert(custom>=1000);
 for(let i=0;i<25&&run('busy');i++)await wait();
 assert(remote['x:custom-subject-'+custom].name==='Data Structures');
 assert(run('studySubjectOptions('+custom+')').includes('Data Structures'));
 run("forestSubject="+custom+";forestEdit(25);forestToggle()");
 const id=run('forestRun.id');
 now+=90*1000;run('forestUpdate()');
 assert.equal(run('Math.floor(forestElapsed())'),90);
 run('forestToggle()');now+=80*1000;assert.equal(run('Math.floor(forestElapsed())'),90);
 run('forestToggle()');now+=30*1000;run('forestStartBreak(5)');
 assert.equal(run('Math.floor(forestElapsed())'),120);
 now+=100*1000;run('forestEndBreak()');assert.equal(run('Math.floor(forestElapsed())'),120);
 run('forestToggle()');now+=30*1000;run('forestFinish()');
 assert.equal(run("extras()['session-"+id+"'].seconds"),150);
 assert.equal(run("extras()['session-"+id+"'].subject"),custom);
 assert.equal(run('forestSessions().length'),3);
 run('forestFinish()');assert.equal(run('forestSessions().length'),3);
 for(let i=0;i<25&&run('busy');i++)await wait();
 assert.equal(remote['x:session-'+id].seconds,150);
 // Weekly goal and tasks persist via encode/decode.
 run("wsGoalSave({elements:{goalTitle:{value:'Revise trees'},week:{value:'2026-12-14'},due:{value:'2026-12-20'},subject:{value:'"+custom+"'},priority:{value:'High'}}},'')");
 const key=run("Object.keys(extras()).find(k=>k.startsWith('weekly-task-goal-'))");
 assert(key);
 run("wsGoalToggle("+JSON.stringify(key)+",true)");
 for(let i=0;i<25&&run('busy');i++)await wait();
 assert.equal(remote['x:'+key].done,true);
 run("wsToggleTask(today(),0,true)");
 for(let i=0;i<25&&run('busy');i++)await wait();
 assert.equal(run('completedOn(today())'),1);
 assert.equal(remote['t:2026-12-19:base0'][1],true);
 // Manual records, filtering, notes and original goal metadata.
 run("hoursSave({elements:{date:{value:'2026-12-19'},minutes:{value:'10'},start:{value:''},end:{value:''},subject:{value:'"+custom+"'},kind:{value:'Practice'},notes:{value:'Notes'}}},'')");
 for(let i=0;i<25&&run('busy');i++)await wait();
 assert.equal(run('wsTotals().count'),4);
 run("wsHistory('2026-12-19',"+custom+")");
 assert(els.view.innerHTML.includes('Data Structures')&&els.view.innerHTML.includes('Notes'));
 // Archive retains actual records.
 run("wsArchiveSubject("+custom+")");
 assert(run("studySubjects().find(x=>x.id==="+custom+").archived"));
 assert(!run("studySubjects(false).some(x=>x.id==="+custom+")"));
 assert.equal(run('wsTotals().count'),4);
 for(let i=0;i<25&&run('busy');i++)await wait();
 assert.equal(remote['x:session-seed1'].seconds,3600);
 assert.equal(remote['x:session-seed2'].seconds,1800);
 // Original study subject IDs and syllabus keys intact, goals/settings persisted.
 assert.equal(run('names.length'),6);
 assert.equal(run('state.done["0-0-0"]'),true);
 run("wsSaveSettings({elements:{displayName:{value:'Aashish'},target:{value:'200'},weekly:{value:'1400'},semester:{value:'2026-09-01'},focusMinutes:{value:'50'},shortBreak:{value:'7'},longBreak:{value:'15'},accent:{value:'#10b981'},quote:{value:'Focus'},compact:{checked:false},motivation:{checked:true},reminders:{checked:false},group:{value:'B'}}})");
 for(let i=0;i<25&&run('busy');i++)await wait();
 assert.equal(remote['x:studyTarget'],200);assert.equal(remote['x:remindersOff'],true);assert.equal(remote.group,'B');assert.equal(run('studyDefaultMinutes()'),50);assert.equal(run("studyBreakMinutes('short')"),7);
 console.log('PASS Firebase-compatible mock read/write, custom subject archive, exact timer duration/paused time/breaks, duplicate prevention, weekly goal, task completion, manual session and settings; writes:',writes);
 for(let i=0;i<=15;i++){run('go('+i+')');assert(!els.view.innerHTML.includes('undefined'),'post-change page '+i);if(process.env.WRITE_FIXTURES)fs.writeFileSync('rendered/post-'+i+'.html',els.view.innerHTML)}
 // Floating timer integration: fake the browser API, but use real tracker and sync.
 vm.runInContext(fs.readFileSync('public/floating-timer.js','utf8'),ctx,{filename:'floating-timer.js'});
 els.feedback=new E();
 run('go(4)');
 assert.match(els.view.innerHTML,/missionFloatingTimer\.open\(\)/);
 await run('missionFloatingTimer.open()');
 assert.match(els.feedback.textContent,/desktop Chrome/);
 let opens=0, pip, notifications=0, notesPlayed=0, focusCalls=0;
 ctx.focus=()=>focusCalls++;
 ctx.Notification=class {static permission='default';static async requestPermission(){this.permission='granted';return 'granted'}constructor(){notifications++}close(){}};
 ctx.AudioContext=class {
   state='running';currentTime=0;destination={};
   resume(){return Promise.resolve()}close(){this.state='closed';return Promise.resolve()}
   createOscillator(){return {frequency:{},connect(){},start(){notesPlayed++},stop(){}}}
   createGain(){return {gain:{setValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){}}}
 };
 function openPiP(){
   const elements={}, listeners={}; let timer=null;
   const doc={head:new E('head'),body:new E('body'),createElement(tag){
     const el=new E(tag);
     if(tag==='main')el.querySelector=sel=>elements[sel]??=new E();
     return el;
   }};
   return {document:doc,elements,closed:false,focus(){focusCalls++},setInterval(fn){timer=fn;return 1},clearInterval(){timer=null},addEventListener(k,fn){listeners[k]=fn},tick(){timer?.()},close(){this.closed=true;listeners.pagehide?.()},click(id){const el=elements['#'+id];if(!el.disabled)return Promise.all((el.events.click||[]).map(fn=>fn()))}};
 }
 ctx.documentPictureInPicture={async requestWindow(opts){opens++;assert(opts.width>=300);return pip=openPiP()}};
 run('forestReset();forestSubject=3;forestEdit(1)');
 await run('missionFloatingTimer.open()');
 const el=id=>pip.elements['#'+id];
 assert.equal(el('time').textContent,'01:00');assert.equal(el('subject').textContent,'Computer Graphics');
 await run('missionFloatingTimer.open()');assert.equal(opens,1);
 await pip.click('notifications');assert.equal(el('notifications').textContent,'Desktop alerts on');
 run('forestToggle()');pip.tick();
 const floatId=run('forestRun.id');
 assert.equal(el('status').textContent,'Focusing');
 now+=10000;pip.tick();assert.equal(el('time').textContent,'00:50');
 await pip.click('toggle');assert.equal(el('status').textContent,'Paused');now+=30000;pip.tick();assert.equal(el('time').textContent,'00:50');
 await pip.click('toggle');run('forestStartBreak(1)');pip.tick();assert.equal(el('status').textContent,'Break');
 now+=15000;pip.tick();assert.equal(el('time').textContent,'00:45');
 await pip.click('finish');assert.equal(el('status').textContent,'Paused');assert.equal(el('time').textContent,'00:50');
 await pip.click('toggle');run('go(3)');doc.hidden=true;
 now+=51000;pip.tick();assert.equal(el('time').textContent,'00:00');assert.equal(el('status').textContent,'Completed');
 assert.equal(notifications,1);assert.equal(notesPlayed,3);
 assert.equal(run("extras()['session-"+floatId+"'].seconds"),60);
 pip.tick();assert.equal(notifications,1);
 for(let i=0;i<25&&run('busy');i++)await wait();
 assert.equal(remote['x:session-'+floatId].seconds,60);
 assert.equal(run("forestSessions().filter(s=>s.seconds===60).length"),1);
 pip.close();assert(pip.closed);
 doc.hidden=false;await run('missionFloatingTimer.open()');assert.equal(el('status').textContent,'Completed');assert.equal(notifications,1);
 await pip.click('toggle');const continued=run('forestRun.id');
 await pip.click('return');assert.equal(run('tab'),4);assert(focusCalls>0);
 ctx.confirm=()=>false;await pip.click('reset');assert.equal(run('forestRun.id'),continued);
 ctx.confirm=()=>true;await pip.click('reset');assert.equal(run('forestRun'),null);
 await pip.click('toggle');const stillRunning=run('forestRun.id');pip.close();assert.equal(run('forestRun.id'),stillRunning);
 run('forestReset()');
 ctx.documentPictureInPicture={requestWindow:async()=>{throw Error('blocked')}};
 await run('missionFloatingTimer.open()');assert.match(els.feedback.textContent,/Could not open/);
 console.log('PASS floating timer API mock: unsupported browser, single window, start, pause, resume, breaks, cross-page countdown, exact completion, one notification/chime, sync once, cancelled reset, return, close without stopping, rejected API.');
 // Stopwatch uses the SAME records and timer checkpoints, with no auto-finish.
 const beforeTotal=run('wsTotals().total'),beforeCount=run('forestSessions().length');
 run("go(4);forestEdit(1);forestSetMode('stopwatch');forestSubject=3;forestActivity='Making Notes';forestGoal='OOP notes';forestNotes='Inheritance'");
 assert.match(els.view.innerHTML,/id="forestModeStopwatch" aria-pressed="true"/);
 assert.match(els.view.innerHTML,/id="forestDurationSetup" hidden/);
 assert.equal(els.forestClockLabel.textContent,'ELAPSED TIME');
 assert.equal(els.forestDigits.textContent,'00:00:00');
 ctx.documentPictureInPicture={async requestWindow(){return pip=openPiP()}};
 await run('missionFloatingTimer.open()');
 assert.equal(el('time').textContent,'00:00:00');
 await pip.click('toggle');
 const stopwatchId=run('forestRun.id');
 assert.equal(run('forestRun.mode'),'stopwatch');
 assert.equal(els.forestModeCountdown.disabled,true);
 run("forestSetMode('countdown');forestEdit(1);forestAdd(5)");
 assert.equal(run('forestTimerMode()'),'stopwatch');
 now+=125000;pip.tick();assert.equal(run('forestRun.id'),stopwatchId);assert.equal(el('time').textContent,'00:02:05');
 assert.equal(els.forestDigits.textContent,'00:02:05');
 await pip.click('toggle');now+=40000;pip.tick();assert.equal(el('time').textContent,'00:02:05');
 for(let i=0;i<25&&run('busy');i++)await wait();
 assert.equal(remote.liveTimer.run.mode,'stopwatch');assert.equal(remote.liveTimer.run.elapsed,125);assert.equal(remote.liveTimer.run.started,0);
 // Simulate reopening the app with the saved cloud timer.
 run("forestRun=null;forestMode='countdown';forestRestoredOwner=null;appliedTimer=null;forestRestore();forestUpdate()");pip.tick();
 assert.equal(run('forestRun.id'),stopwatchId);assert.equal(run('forestTimerMode()'),'stopwatch');assert.equal(el('time').textContent,'00:02:05');
 await pip.click('toggle');now+=15000;pip.tick();run('forestStartBreak(1)');pip.tick();
 now+=30000;pip.tick();assert.equal(el('time').textContent,'00:30');assert.equal(run('forestElapsed()'),140);
 await pip.click('finish');assert.equal(el('time').textContent,'00:02:20');
 await pip.click('toggle');run('go(3)');doc.hidden=true;
 now+=3665000;pip.tick();assert.equal(el('time').textContent,'01:03:25');
 assert.equal(els['ws-live-time'].textContent,'01:03:25');
 assert.equal(run('forestSessions().length'),beforeCount);assert.equal(run('forestRun.id'),stopwatchId);
 await pip.click('finish');assert.equal(el('status').textContent,'Completed');assert.equal(el('time').textContent,'01:03:25');
 assert.equal(notifications,1,'manual stopwatch finish must not trigger countdown alert');
 assert.equal(run('forestSessions().length'),beforeCount+1);assert.equal(run('wsTotals().total'),beforeTotal+3805);
 for(let i=0;i<25&&run('busy');i++)await wait();
 const stopwatchRecord=remote['x:session-'+stopwatchId];
 assert.equal(stopwatchRecord.seconds,3805);assert.equal(stopwatchRecord.mode,'stopwatch');assert.equal(stopwatchRecord.breakSeconds,30);assert.equal(stopwatchRecord.subject,3);assert.equal(stopwatchRecord.type,'Making Notes');assert.equal(stopwatchRecord.notes,'OOP notes · Inheritance');
 assert.equal(remote.liveTimer.run,null);assert.equal(remote.liveTimer.finished,stopwatchId);
 pip.tick();run('forestFinish()');assert.equal(run('forestSessions().length'),beforeCount+1);
 doc.hidden=false;pip.close();run("hoursDate=null;hoursFilter='all';wsHistoryQuery='';go(10)");assert.match(els.view.innerHTML,/Making Notes · Stopwatch · Completed/);
 run("go(4);forestSetMode('countdown')");assert.equal(els.forestDigits.textContent,'01:00');assert.equal(els.forestDurationSetup.hidden,false);
 run('forestToggle()');now+=61000;run('forestUpdate()');assert.equal(run('forestRun'),null);assert.equal(run('forestSummary.seconds'),60);
 console.log('PASS Stopwatch: selectable mode, duration hidden, no auto-finish, pause/break exclusion, cloud restore, cross-tab count-up, hours, exact save, history/totals, countdown unchanged.');
})().catch(e=>{console.error(e);process.exitCode=1});
