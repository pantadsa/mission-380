const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
class Elem {
  constructor(tag='div'){this.tagName=tag.toUpperCase();this.children=[];this.parentElement=null;this.attrs={};this.dataset={};this.events={};this.hidden=false;this.inert=false;this.isConnected=true;this.className='';this._text='';this.style={setProperty(){}};this.classList={add:(v)=>{if(!this.className.split(/\s+/).includes(v))this.className+=' '+v},remove:(v)=>{this.className=this.className.split(/\s+/).filter(x=>x!==v).join(' ')},contains:(v)=>this.className.split(/\s+/).includes(v),toggle:(v,b)=>{b??=!this.classList.contains(v);b?this.classList.add(v):this.classList.remove(v)}};}
  set textContent(v){this._text=String(v);this.children=[]}
  get textContent(){return this._text+this.children.map(c=>c.textContent).join('')}
  set innerHTML(s){this.children=[];this._text='';const st=[this];for(const m of s.matchAll(/<\/?[\w-]+[^>]*>|[^<]+/g)){const t=m[0];if(t.startsWith('</')){st.pop();continue}if(t.startsWith('<')){const name=t.match(/^<([\w-]+)/)[1],el=new Elem(name);for(const a of t.matchAll(/([\w-]+)="([^"]*)"/g))el.setAttribute(a[1],a[2]);if(/\shidden(?:[\s>])/.test(t))el.hidden=true;st.at(-1).append(el);if(!t.endsWith('/>'))st.push(el)}else st.at(-1)._text+=t;}}
  get innerHTML(){return ''}
  setAttribute(k,v){if(k==='class')this.className=v;else if(k==='id')this.id=v;this.attrs[k]=String(v)}
  getAttribute(k){return this.attrs[k]??null}
  append(...nodes){for(const n of nodes){if(n.tagName==='FRAGMENT'){this.append(...n.children);continue;}n.parentElement=this;this.children.push(n)}}
  replaceChildren(...nodes){this.children=[];this.append(...nodes)}
  remove(){if(this.parentElement)this.parentElement.children=this.parentElement.children.filter(n=>n!==this)}
  contains(el){return el===this||this.children.some(x=>x.contains(el))}
  matches(sel){if(sel===':focus-visible')return false;if(sel.includes(':not([hidden])')&&this.hidden)return false;const simplified=sel.replace(/:not\([^)]+\)/g,'');if(simplified.startsWith('.'))return simplified.slice(1).split('.').every(x=>this.classList.contains(x));return this.tagName.toLowerCase()===simplified}
  querySelectorAll(sel){const all=[];const parts=sel.split(' ');function walk(el){for(const c of el.children){if(c.matches(parts.at(-1))&&(parts.length===1||c.parentElement.matches(parts[0])))all.push(c);walk(c)}}walk(this);return all}
  querySelector(sel){return this.querySelectorAll(sel)[0]||null}
  closest(sel){if(sel==='[hidden]'&&this.hidden)return this;if(this.matches(sel))return this;return this.parentElement?.closest(sel)??null}
  addEventListener(name,cb){(this.events[name]??=[]).push(cb)}
  fire(name,e={}){for(const cb of this.events[name]||[])cb(e)}
  focus(){doc.activeElement=this;this.fire('focusin')}
}
const body=new Elem('body'),tracker=new Elem(),button=new Elem('button');
tracker.id='tracker';button.setAttribute('onclick','focusFullscreen()');tracker.append(button);body.append(tracker);
const nodes={tracker};for(const id of ['forestDigits','forestStart','forestLive','forestRing','forestCurrent','forestSubject','forestMinutes','forestFinish','forestGoal','forestNotes']) {const x=new Elem();x.id=id;nodes[id]=x;tracker.append(x)}
const doc={body,activeElement:button,fullscreenElement:null,hidden:false,events:{},createElement:t=>new Elem(t),createDocumentFragment:()=>new Elem('fragment'),getElementById(id){return nodes[id]??body.children.find(e=>e.id===id)??null},addEventListener(n,cb){(this.events[n]??=[]).push(cb)},fire(n,e={}){for(const cb of this.events[n]||[])cb(e)},exitFullscreen(){this.fullscreenElement=null;this.fire('fullscreenchange');return Promise.resolve()}};
let now=1000000000000,timeoutID=0, timers=new Map(),saved=0,rendered=0;
const store={};const ctx=vm.createContext({document:doc,structuredClone,Date:class extends Date{constructor(...a){super(...a.length?a:[now])}static now(){return now}},crypto:{randomUUID:()=> 's1'},localStorage:{setItem(k,v){store[k]=v},getItem(k){return store[k]??null},removeItem(k){delete store[k]}},matchMedia:()=>({matches:false}),setTimeout:(f,ms)=>{timers.set(++timeoutID,{f,at:now+ms});return timeoutID},clearTimeout:i=>timers.delete(i),alert(){},confirm:()=>true,console});ctx.window=ctx;
const src=fs.readFileSync('public/tracker.js','utf8');
vm.runInContext("let ready=true,owner='test',state={extras:{}},records={},pending={},names=['Calculus II','DBMS','Operating Systems','Computer Graphics','Digital Logic','Java'];function extras(){return state.extras}function today(){return '2026-12-19'}function save(){globalThis.saved=Object.values(extras()).filter(Boolean).length}function checkpointTimer(){localStorage.setItem('m380.timer.pending.'+owner,JSON.stringify({timer:pending.liveTimer}))}function render(){globalThis.rendered=(globalThis.rendered||0)+1}function go(i){globalThis.pageIndex=i}function studySubjectName(i){return names[i]||extras()['custom-subject-'+i]?.name||'Study session'}function studyBreakMinutes(kind){return kind==='long'?15:5}function studyDefaultMinutes(){return 25}function wsClockTime(s,forceHours=false){s=Math.max(0,Math.ceil(s));const p=n=>String(n).padStart(2,'0');return s>=3600||forceHours?p(Math.floor(s/3600))+':'+p(Math.floor(s/60)%60)+':'+p(s%60):p(Math.floor(s/60))+':'+p(s%60)}",ctx);
// Load the actual multi-line tracker implementation; persistence networking is
// mocked here (workspace.test.cjs covers conditional cloud writes).
vm.runInContext([
 src.slice(src.indexOf('const forestActivities='),src.indexOf("let timerStamp=")),
 src.slice(src.indexOf('let forestBreak=null;'),src.indexOf('function forestStudyStreak(')),
 src.split('\n').find(l=>l.startsWith('function focusFullscreen('))
].join('\n'),ctx);
vm.runInContext(fs.readFileSync('public/flip-clock.js','utf8'),ctx);
const evalc=s=>vm.runInContext(s,ctx);
const tick=(ms)=>{now+=ms;for(const [id,t] of [...timers])if(t.at<=now){timers.delete(id);t.f()}evalc('forestUpdate();missionFlipClock.refresh()')};
const root=()=>doc.getElementById('mission-flip-clock');
const find=s=>root().querySelector('.m380-flip-'+s);
const time=()=>find('digits').getAttribute('aria-label');
const status=()=>find('status').textContent;
const click=s=>find(s).fire('click');
evalc("forestSubject=3;forestGoal='Chapter 2';focusFullscreen()");
assert.equal(time(),'25:00');assert.equal(status(),'Ready');assert.equal(find('subject').textContent,'Computer Graphics');assert.equal(find('goal').textContent,'Chapter 2');assert.equal(tracker.inert,true);
tick(3300);assert(root().classList.contains('is-idle'));root().fire('pointermove');assert(!root().classList.contains('is-idle'));
click('toggle');assert.equal(status(),'Focusing');assert.equal(evalc('forestRun.id'),'s1');
tick(1200);assert.equal(time(),'24:59');assert(root().querySelectorAll('.m380-leaf').length>0);
tick(800);assert.equal(time(),'24:58');
click('toggle');assert.equal(status(),'Paused');const t=time();tick(7000);assert.equal(time(),t);
click('exit');assert(root().hidden && !tracker.inert);assert.equal(evalc('forestRun.id'),'s1');assert.equal(nodes.forestDigits.textContent,t);
evalc('focusFullscreen()');assert.equal(time(),t);click('toggle');tick(1500);
click('break5');assert.equal(status(),'Break');assert.equal(time(),'05:00');const elapsed=evalc('forestElapsed()');tick(1800);assert.equal(time(),'04:59');assert.equal(evalc('forestElapsed()'),elapsed);click('toggle');assert.equal(status(),'Break · Paused');const b=time();tick(5000);assert.equal(time(),b);click('toggle');assert.equal(status(),'Break');click('finish');assert.equal(status(),'Paused');assert.equal(evalc('forestElapsed()'),elapsed);
click('toggle');tick(1500*1000);assert.equal(status(),'Session completed');assert.equal(time(),'00:00');assert.equal(find('recorded').textContent,'25m 0s recorded');assert.equal(find('recorded').hidden,false);assert.equal(find('goal').hidden,true);assert.equal(find('dashboard').hidden,false);assert.equal(find('break-options').hidden,true);assert.equal(find('subject').textContent,'Computer Graphics');assert.equal(evalc('forestSessions().length'),1);assert.equal(evalc('forestSessions()[0].seconds'),1500);assert.equal(ctx.saved,1);tick(1500);assert.equal(ctx.saved,1);
assert.equal(root().hidden,false);assert.equal(find('toggle').dataset.label,'New session');click('dashboard');assert.equal(ctx.pageIndex,3);assert(root().hidden&&!tracker.inert);
evalc('forestReset();forestEdit(90);focusFullscreen()');assert.equal(time(),'01:30:00');assert(find('digits').classList.contains('with-hours'));click('toggle');tick(2000);assert.equal(time(),'01:29:58');
const persisted=JSON.parse(store['m380.timer.pending.test']).timer;assert.equal(persisted.run.limit,5400);assert.equal(persisted.run.id,'s1');
doc.fire('keydown',{key:'Escape',preventDefault(){},stopPropagation(){}});assert(root().hidden&&!tracker.inert);
assert.equal(evalc('forestRun.id'),'s1');
assert.equal(find('wordmark').textContent,'MISSION STUDY');
assert.equal(find('mode').textContent,'FOCUS MODE');
// Early finish must display actual elapsed seconds, not planned duration.
evalc("extras()['session-s1']=null; forestRun.id='s2'; focusFullscreen()");
tick(65000);click('finish');assert.equal(status(),'Session completed');assert.equal(find('recorded').textContent,'1m 7s recorded');assert.equal(evalc("extras()['session-s2'].seconds"),67);
click('toggle');assert.equal(status(),'Focusing');assert.equal(find('recorded').hidden,true);assert.equal(find('dashboard').hidden,true);assert.equal(time(),'01:30:00');
click('exit');
// Native fullscreen exit must also navigate back to the right page on completion.
evalc("extras()['session-s1']=null;forestRun.id='s3';focusFullscreen()");
doc.fullscreenElement=root();doc.fire('fullscreenchange');
tick(1234);click('finish');assert.equal(status(),'Session completed');assert.equal(find('recorded').textContent,'1s recorded');click('dashboard');assert.equal(ctx.pageIndex,3);assert(root().hidden&&!tracker.inert);
// Open-ended mode retains the exact duration and displays it when saved.
evalc("forestSetMode('stopwatch');focusFullscreen()");
assert.equal(time(),'00:00:00');assert.equal(find('mode').textContent,'STOPWATCH');
click('toggle');evalc("forestRun.id='s4'");tick(7204000);assert.equal(time(),'02:00:04');assert.equal(status(),'Focusing');
click('toggle');tick(5000);assert.equal(time(),'02:00:04');click('toggle');tick(2000);
click('finish');assert.equal(status(),'Session completed');assert.equal(time(),'02:00:06');assert.equal(evalc("extras()['session-s4'].seconds"),7206);
assert.equal(evalc("extras()['session-s4'].mode"),'stopwatch');click('dashboard');assert(root().hidden);
console.log('PASS fullscreen stopwatch: count-up, over preset duration, pause, resume, exact saved seconds and completed display.');
console.log('PASS actual tracker functions + fullscreen view: Ready, Focusing, Paused, Break, completion with exact duration, flips, 6-digit clock, idle controls, Escape, timestamp countdown, local persistence, single saved record, new session, and native/fallback dashboard return (mock DOM / storage).');
