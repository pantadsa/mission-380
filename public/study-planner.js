/* Mission Study planner — local scheduling and UID-scoped progress records. */
(() => {
  'use strict';
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const dayDiff = (a,b) => Math.round((Date.parse(a)-Date.parse(b))/86400000);
  const mins = s => {const [h,m] = String(s).split(':').map(Number);return h*60+m};
  const time = m => String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
  const duration = m => (m>=60?Math.floor(m/60)+'h ':'')+(m%60?m%60+'m':m<60?'0m':'');
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  const dateLabel=d=>fmt(d,{weekday:'short',month:'short',day:'numeric'});
  const dayKey=d=>'sp-day-'+d;
  const prefKey='sp-preferences';
  const entries=()=>extras();
  const plan=d=>(entries()[dayKey(d)]?.sessions||[]).filter(x=>x&&names[x.subject]&&typeof x.id==='string');
  const snapshot=p=>({id:p.id,date:p.date,subject:p.subject,topic:p.topic,phase:p.phase,start:p.start,end:p.end,priority:p.priority});
  const resultKey=id=>'sp-result-'+id;
  const status=s=>entries()[resultKey(s.id)]?.status||'planned';
  const allResults=()=>Object.values(Object.fromEntries(Object.entries(entries()).filter(([k,v])=>k.startsWith('sp-result-')&&v?.session)));
  const preferences=()=>({minutes:clamp(Number(forestTarget())||180,0,360),start:'20:00',end:'23:00',focus:[],overrides:{},...entries()[prefKey]});
  const validTime=x=>typeof x==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(x);
  const todaySlots=()=>clock();
  const methods={Learn:'Read or watch a short explanation, write concise notes, then recall without looking.',Practice:'Solve questions without notes; check the answers and record mistakes.',Revision:'Use active recall and review your weak areas in Revision Hub.',Mock:'Attempt timed questions like an exam; mark your answers afterward.','Final review':'Recall formulas, definitions and mistakes; avoid starting large new topics.'};
  const topics=i=>data[i].flatMap((c,j)=>c.slice(1).map((title,k)=>({key:keys[i][j][k],chapter:c[0],title})));
  const topicInfo=s=>topics(s.subject).find(t=>t.key===s.topic)||{chapter:'Subject review',title:'Mixed questions and key concepts'};
  const upcoming=()=>wsExamRecords().filter(e=>e.d>=today());
  const examFor=(i,d)=>wsExamRecords().find(e=>e.i===i&&e.d>=d);
  const assessments=()=>names.map((_,i)=>{
    const all=topics(i),covered=all.filter(t=>state.done[t.key]).length;
    const evidence=window.RevisionHub?.plannerEvidence?.(i)||{mastery:null,count:0};
    const mastery=Number.isFinite(evidence.mastery)?clamp(evidence.mastery,0,100):null;
    const syllabus=all.length?Math.round(100*covered/all.length):null;
    return {i,covered,total:all.length,syllabus,mastery,count:evidence.count||0,
      readiness:mastery===null||syllabus===null?null:Math.round(syllabus*.6+mastery*.4)};
  });
  const actualMinutes=(d,i)=>Math.round(hoursRange(d,d,i).reduce((n,[,r])=>n+(Number(r.seconds)||0),0)/60);
  function persist(changes){
    if(!ready)throw Error('Your workspace is not connected.');
    const bag=entries(),previous=Object.fromEntries(Object.keys(changes).map(k=>[k,bag[k]]));
    try{
      Object.assign(bag,changes);
      const bytes=new TextEncoder().encode(JSON.stringify({...records,...encode(state)})).length;
      const ownBytes=new TextEncoder().encode(JSON.stringify(Object.fromEntries(Object.entries(bag).filter(([k])=>k.startsWith('sp-'))))).length;
      if(bytes>820000||ownBytes>180000)throw Error('Planner storage is nearly full. Your existing records were not changed.');
      save();
    }catch(e){for(const [k,v] of Object.entries(previous))if(v===undefined)delete bag[k];else bag[k]=v;throw e}
  }
  function dayPrefs(d,p=preferences()){
    const local=p.overrides?.[d]||{};
    return {...p,...local,minutes:clamp(Number(local.minutes??p.minutes)||0,0,360)};
  }
  function blocked(d){
    const items=wsClassesFor(d);
    const list=items.length?[[mins(items[0][0]),mins(items.at(-1)[1])]]:[];
    for(const [a,title,note] of wsRoutineFor(d)){
      if(!validTime(a)||/study|revision|practice/i.test(title)&&!/gym|class|college/i.test(title))continue;
      const end=String(note).match(/(?:until|to|–)\s*(\d{2}:\d{2})/i)?.[1];
      const start=mins(a);
      list.push([start,end&&validTime(end)&&mins(end)>start?mins(end):start+(/gym/i.test(title)?90:/assignments/i.test(title)?60:30)]);
    }
    if(wsExamRecords().some(e=>e.d===d&&e.j===0))list.push([720,900]);
    return list;
  }
  function fixed(d,old,now){
    const saved=new Map();
    for(const s of old)if(['complete','skipped','missed'].includes(status(s)))saved.set(s.id,s);
    for(const r of allResults())if(r.session.date===d)saved.set(r.session.id,r.session);
    // Keep a running timer session and never move its scheduled identity.
    for(const [k,v] of Object.entries(entries()))if(k.startsWith('sp-timer-')&&v?.session?.date===d&&forestRun?.id===k.slice(9))saved.set(v.session.id,v.session);
    return [...saved.values()];
  }
  function buildDay(d,p,old,counts,scores,now=clock()){
    const config=dayPrefs(d,p), kept=fixed(d,old,now);
    const used=kept.filter(x=>!['skipped','missed'].includes(status(x))).reduce((n,s)=>n+(s.end-s.start),0);
    const logged=d===today()?actualMinutes(d):0;
    let budget=Math.max(0,config.minutes-Math.max(used,logged));
    const start=Math.max(mins(config.start),d===today()?Math.ceil(mins(now)/5)*5:0),end=mins(config.end);
    const obstacles=[...blocked(d),...kept.filter(x=>!['skipped','missed'].includes(status(x))).map(x=>[x.start,x.end])];
    let cursor=start,index=0;
    const sessions=kept.slice(),daily=new Map();
    const recent=names.map((_,i)=>Math.round(hoursRange(offset(d,-7),offset(d,-1),i).reduce((n,[,r])=>n+(Number(r.seconds)||0),0)/60));
    const hasExams=upcoming().length>0;
    while(budget>=15&&cursor+15<=end&&index<12){
      const hit=obstacles.find(([a,b])=>cursor>=a&&cursor<b);
      if(hit){cursor=hit[1];continue}
      const limit=Math.min(end,...obstacles.filter(([a])=>a>cursor).map(([a])=>a));
      const length=Math.min(45,budget,limit-cursor);
      if(length<15){cursor=Math.max(cursor+5,limit);continue}
      const ranked=scores.map(r=>{
        const exam=wsExamRecords().find(e=>e.i===r.i&&(e.d>d||e.d===d&&e.j===0&&cursor<720)),days=exam?dayDiff(exam.d,d):null;
        const ts=topics(r.i);
        const strength=(r.mastery===null?0:(100-r.mastery)/5);
        const value=(days===null?0:70/(1+days*.42))+(100-(r.syllabus??0))/10+strength+(config.focus.includes(r.i)?25:0)-Math.min(10,recent[r.i]/45)-(daily.get(r.i)||0)*50;
        return {...r,exam,days,ts,value};
      }).filter(r=>!hasExams||r.exam||config.focus.includes(r.i)).sort((a,b)=>b.value-a.value||a.i-b.i);
      if(!ranked.length)break;
      const r=ranked[0],unfinished=r.ts.filter(t=>!state.done[t.key]);
      let phase=r.days!==null&&r.days<=1?'Final review':r.days!==null&&r.days<=3?'Mock':r.days!==null&&r.days<=5?'Practice':unfinished.length?'Learn':'Revision';
      // Rotate through real topics across the horizon, including already learned topics when practicing.
      const pool=phase==='Learn'?unfinished: r.ts;
      const selected=pool.slice().sort((a,b)=>(counts.get(a.key)||0)-(counts.get(b.key)||0)||Number(!state.done[a.key])-Number(!state.done[b.key]))[0];
      if(selected)counts.set(selected.key,(counts.get(selected.key)||0)+1);
      const priority=r.days!==null&&r.days<=5||config.focus.includes(r.i)||r.mastery!==null&&r.mastery<60?'High':'Normal';
      const session={id:crypto.randomUUID(),date:d,subject:r.i,topic:selected?.key||'',phase,start:cursor,end:cursor+length,priority};
      sessions.push(session);budget-=length;cursor+=length+10;index++;daily.set(r.i,(daily.get(r.i)||0)+1);
    }
    return sessions.sort((a,b)=>a.start-b.start);
  }
  function fingerprint(d,p=preferences()){
    // Track source changes but not mere clock ticks. Changes in syllabus,
    // outcomes, priorities, calendar and study availability trigger replanning.
    const config=dayPrefs(d,p);const str=JSON.stringify([config.minutes,config.start,config.end,config.focus,Object.keys(state.done).filter(k=>state.done[k]).sort(),wsExamRecords(),blocked(d),assessments().map(r=>[r.i,r.mastery,r.count])]);let hash=2166136261;for(let i=0;i<str.length;i++)hash=Math.imul(hash^str.charCodeAt(i),16777619);return (hash>>>0).toString(36);
  }
  function generate(first,last,p=preferences(),extra={},force=true){
    const changes={...extra},counts=new Map(),scores=assessments();
    for(const r of allResults())if(r.status==='complete'&&r.session.topic)counts.set(r.session.topic,(counts.get(r.session.topic)||0)+1);
    // Include the preceding scheduled days when only a single day is regenerated.
    for(let d=offset(first,-30);d<first;d=offset(d,1))for(const s of plan(d))if(status(s)==='planned'&&s.topic)counts.set(s.topic,(counts.get(s.topic)||0)+1);
    for(let d=first;d<=last;d=offset(d,1)){
      if(d<today()||dayDiff(d,today())>60)continue;
      const old=plan(d),fp=fingerprint(d,p);
      if(!force&&entries()[dayKey(d)])continue;
      const sessions=buildDay(d,p,old,counts,scores);
      changes[dayKey(d)]={sessions,fingerprint:fp};
    }
    if(Object.keys(changes).length)persist(changes);
  }
  function ensureToday(){
    const d=today(),existing=entries()[dayKey(d)],old=plan(d),now=mins(clock());
    const doneChanges={};
    for(const [k,v] of Object.entries(entries())){
      if(!k.startsWith('sp-timer-')||!v?.session||status(v.session)!=='planned')continue;
      const logged=entries()['session-'+k.slice(9)];
      if(logged?.seconds>=(v.session.end-v.session.start)*60)doneChanges[resultKey(v.session.id)]={session:v.session,status:'complete',date:d};
    }
    if(Object.keys(doneChanges).length)persist(doneChanges);
    const missed=old.filter(s=>status(s)==='planned'&&s.end<=now&&!(forestRun&&entries()['sp-timer-'+forestRun.id]?.session?.id===s.id));
    if(missed.length)persist(Object.fromEntries(missed.map(s=>[resultKey(s.id),{session:snapshot(s),status:'missed',date:d}])));
    if(!existing||existing.fingerprint!==fingerprint(d)||missed.length){generate(d,d);return true}
    return Object.keys(doneChanges).length>0;
  }
  function setStatus(s,value){
    persist({[resultKey(s.id)]:{session:snapshot(s),status:value,date:today()}});
    // Replace a skipped session with a later feasible topic, if time remains.
    if(value==='skipped'&&s.date>=today())generate(s.date,s.date);
  }
  function startSession(s){
    forestRestore();
    if(forestRun||forestBreak){message='A timer or break is already running. Finish or reset it before starting another session.';draw();return}
    forestSubject=s.subject;forestMode='countdown';forestMinutes=s.end-s.start;
    forestActivity=s.phase==='Learn'?'Studying':'Revision';forestTopic=topicInfo(s).title.slice(0,200);forestGoal=topicInfo(s).chapter.slice(0,200);forestNotes='';
    go(4);forestToggle();
    if(forestRun)persist({['sp-timer-'+forestRun.id]:{session:snapshot(s)}});
  }
  function parseInstruction(value,p=preferences()){
    const q=value.toLowerCase(),changed={...p,focus:[...p.focus],overrides:{...p.overrides}};
    const word={one:1,two:2,three:3,four:4,five:5,six:6,half:.5};
    const match=q.match(/(\d+(?:\.\d+)?|one|two|three|four|five|six|half)\s*(hours?|hrs?|h\b|minutes?|mins?|m\b)/);
    const noTime=/\b(no time|zero hours|0 hours|rest day)\b/.test(q);
    const aliases=['calculus|maths?','dbms|database','operating systems|\\bos\\b','computer graphics|\\bcg\\b','digital logic|\\bdl\\b','java'];
    const focus=aliases.map((a,i)=>new RegExp(a,'i').test(q)?i:-1).filter(i=>i>=0);
    let applied=false;
    if(match||noTime){const count=noTime?0:Number(word[match[1]]??match[1]);const m=noTime?0:clamp(Math.round(count*(/^h/.test(match[2])?60:1)),0,360);changed.overrides[today()]={...changed.overrides[today()],minutes:m};applied=true}
    if(focus.length&&/weak|focus|prioriti|more|struggl/i.test(q)){changed.focus=[...new Set([...changed.focus,...focus])];applied=true}
    const roadmap=/exam|roadmap|preparation plan/.test(q);if(roadmap)applied=true;
    return {p:changed,applied,roadmap};
  }
  let root,screen='today',selected,weekStart,message='',ownerId,aiText='',aiBusy=false,aiRequest=0,coachDraft='';
  const btn=(action,label,cls='',arg='')=>'<button type="button" class="sp-btn '+cls+'" data-sp="'+action+'" data-arg="'+esc(arg)+'">'+esc(label)+'</button>';
  const card=(title,content)=>'<section class="sp-card"><h2>'+esc(title)+'</h2>'+content+'</section>';
  const badge=(t,cls='')=>'<span class="sp-badge '+cls+'">'+esc(t)+'</span>';
  const total=s=>s.filter(x=>!['skipped','missed'].includes(status(x))).reduce((n,x)=>n+x.end-x.start,0);
  const complete=s=>s.filter(x=>status(x)==='complete').reduce((n,x)=>n+x.end-x.start,0);
  const subjectStyle=i=>'--sp-sub:'+colors[i];
  const current=()=>root?.isConnected&&tab===17;
  function mount(el){
    if(!el)return;
    if(ownerId!==owner){ownerId=owner;screen='today';selected=today();weekStart=today();message=aiText=coachDraft='';aiBusy=false;aiRequest++}
    if(!selected)selected=today();
    if(!el.querySelector('#study-planner')){
      el.innerHTML='<div id="study-planner" class="sp"></div>';root=el.firstElementChild;
      root.addEventListener('click',click);root.addEventListener('submit',submit);root.addEventListener('input',e=>{if(e.target.id==='sp-instruction')coachDraft=e.target.value});
    }else root=el.firstElementChild;
    if(root.contains(document.activeElement)&&/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName))return;
    try{ensureToday()}catch(e){message=e.message}
    draw();
  }
  function timeline(d){
    const rows=plan(d);
    return '<div class="sp-timeline">'+(rows.length?rows.map(s=>{
      const info=topicInfo(s),st=status(s),can=d>=today()&&st==='planned'&&!(forestRun&&entries()['sp-timer-'+forestRun.id]?.session?.id===s.id);
      const exam=examFor(s.subject,d),reason=exam?'Exam '+dateLabel(exam.d)+' · '+(s.priority==='High'?'priority preparation':'build understanding'):'Build consistent syllabus coverage';
      return '<article class="sp-session '+(st==='complete'?'is-complete':'')+'" style="'+subjectStyle(s.subject)+'"><div class="sp-time"><strong>'+time(s.start)+'</strong><small>'+time(s.end)+'</small></div><div class="sp-node"></div><div class="sp-session-body"><div class="sp-session-head"><span class="sp-subject">'+esc(names[s.subject])+'</span>'+badge(st==='planned'?s.priority+' priority':st,st==='complete'?'done':'')+'</div><h3>'+esc(info.chapter)+'</h3><p class="sp-topic">'+esc(info.title)+'</p><div class="sp-session-meta">'+badge(s.phase)+badge(duration(s.end-s.start))+'</div><p class="sp-method">'+esc(methods[s.phase]||methods.Revision)+'</p><small>'+esc(reason)+'</small>'+(can?'<div class="sp-actions">'+(d===today()?btn('start','Start studying','primary',s.id):'')+btn('complete','Complete','',s.id)+btn('skip','Skip','',s.id)+btn('edit','Edit / reschedule','',s.id)+'</div>':'')+'</div></article>';
    }).join(''):'<div class="sp-empty"><strong>No sessions scheduled.</strong><p>Choose available study time or generate a plan for this day.</p>'+ (d>=today()?btn('generate','Generate plan','primary'):'')+'</div>')+'</div>';
  }
  function dayPage(){
    const d=selected,rows=plan(d),planned=total(rows),done=complete(rows),percent=planned?Math.round(done/planned*100):0,p=dayPrefs(d),exam=upcoming()[0];
    const goal=duration(p.minutes);
    const quote=['Small steps today. Big results tomorrow.','Consistency turns effort into confidence.','Learn with purpose, revise with patience.'][new Date(d).getUTCDay()%3];
    const greet=mins(clock())<720?'Good morning':mins(clock())<1020?'Good afternoon':'Good evening';
    return '<div class="sp-hero"><div><div class="sp-eyebrow">MISSION 3.80 · '+esc(dateLabel(d))+'</div><h2>'+esc(d===today()?greet+', '+wsProfileName().split(' ')[0]:'Your study mission')+'</h2><p>'+esc(quote)+'</p><div class="sp-actions">'+btn('replan','Replan my day','primary')+btn('settings','Study availability')+'</div></div><div class="sp-ring" style="--progress:'+percent+'%"><div><strong>'+percent+'%</strong><small>Plan complete</small></div></div></div>'+
      '<div class="sp-metrics">'+[['Study target',goal,'Available study time'],['Planned',duration(planned),rows.filter(s=>status(s)==='planned').length+' sessions remaining'],['Study logged',duration(actualMinutes(d)), 'From Study Tracker'],['Next exam',exam?dayDiff(exam.d,today())+' days':'—',exam?names[exam.i]:'No upcoming exam']].map(([l,v,sub])=>'<div class="sp-metric"><small>'+esc(l)+'</small><strong>'+esc(v)+'</strong><span>'+esc(sub)+'</span></div>').join('')+'</div>'+
      '<div class="sp-main-grid">'+card('Study timeline','<div class="sp-datebar">'+btn('prev','‹')+'<strong>'+esc(dateLabel(d))+'</strong>'+btn('next','›')+btn('today','Today')+'</div>'+timeline(d))+'<div class="sp-side">'+card("Today's priorities",rows.filter(s=>status(s)==='planned').slice(0,3).map(s=>'<div class="sp-priority" style="'+subjectStyle(s.subject)+'"><strong>'+esc(names[s.subject])+'</strong><small>'+esc(topicInfo(s).chapter)+' · '+esc(s.phase)+'</small></div>').join('')||'<p>All clear. Select another day or adjust your availability.</p>')+card('DASH AI recommendations','<p>'+esc(rows.find(s=>status(s)==='planned')?'Start with '+names[rows.find(s=>status(s)==='planned').subject]+'. '+methods[rows.find(s=>status(s)==='planned').phase]:'Take a break or adjust your availability for the next study block.')+'</p><p class="sp-muted">Plans use your real progress and upcoming exams. GPA 3.80 is a goal, not a predicted grade.</p>'+btn('coach','Open DASH AI coach','primary'))+'</div></div>';
  }
  function readiness(){
    return '<div class="sp-readiness">'+assessments().map(r=>'<section class="sp-card" style="'+subjectStyle(r.i)+'"><h3>'+esc(names[r.i])+'</h3><strong class="sp-ready-value">'+(r.readiness===null?'Not assessed':r.readiness+'%')+'</strong><small>Estimated exam readiness</small><div class="sp-bar"><i style="width:'+(r.syllabus??0)+'%"></i></div><p>Syllabus: '+r.covered+'/'+r.total+' topics · '+r.syllabus+'%</p><p>Revision performance: '+(r.mastery===null?'No measured practice yet':r.mastery+'% · '+r.count+' assessed topics')+'</p></section>').join('')+'</div><p class="sp-muted">Readiness is an estimate (60% syllabus completion, 40% measured Revision Hub recall and practice). It is not shown until practice evidence is available.</p>';
  }
  function weekPage(){
    const dates=Array.from({length:7},(_,i)=>offset(weekStart,i)),all=dates.flatMap(plan);
    return '<div class="sp-page-title"><div><h2>Weekly planner</h2><p>'+esc(dateLabel(dates[0])+' — '+dateLabel(dates[6]))+' · '+duration(total(all))+' planned · '+duration(complete(all))+' completed</p></div><div class="sp-actions">'+btn('weekprev','Previous')+btn('weeknext','Next')+btn('weekgen','Generate week','primary')+'</div></div><div class="sp-week">'+dates.map(d=>'<button class="sp-day '+(d===today()?'is-today':'')+'" data-sp="day" data-arg="'+d+'"><strong>'+esc(fmt(d,{weekday:'short',day:'numeric'}))+'</strong><small>'+duration(total(plan(d)))+' planned</small>'+plan(d).filter(s=>!['skipped','missed'].includes(status(s))).map(s=>'<span class="sp-week-event" style="'+subjectStyle(s.subject)+'">'+esc(names[s.subject])+' · '+time(s.start)+(status(s)==='complete'?' ✓':'')+'</span>').join('')+'<span>'+duration(complete(plan(d)))+' complete</span></button>').join('')+'</div>'+card('Subject-wise targets','<div class="sp-targets">'+names.map((n,i)=>'<div style="'+subjectStyle(i)+'"><span>'+esc(n)+'</span><strong>'+duration(total(all.filter(s=>s.subject===i)))+'</strong><div class="sp-bar"><i style="width:'+(total(all)?Math.round(total(all.filter(s=>s.subject===i))/total(all)*100):0)+'%"></i></div></div>').join('')+'</div>');
  }
  function roadEnd(){const e=upcoming().at(-1)?.d;return e&&e<offset(today(),60)?e:offset(today(),60)}
  function roadmap(){
    const exams=upcoming(),end=roadEnd(),days=Array.from({length:Math.max(0,dayDiff(end,today())+1)},(_,i)=>offset(today(),i));
    return '<div class="sp-page-title"><div><h2>Exam preparation roadmap</h2><p>Learn → Practice → Mock → Final review</p></div>'+btn('roadgen','Build preparation plan','primary')+'</div><div class="sp-exams">'+(exams.length?exams.map(e=>'<div style="'+subjectStyle(e.i)+'"><strong>'+esc(names[e.i])+'</strong><span>'+esc(dateLabel(e.d))+'</span><b>'+dayDiff(e.d,today())+'d</b></div>').join(''):'<p>No upcoming examination dates. Add dates in Exam Schedule.</p>')+'</div>'+ (exams.length?'<p class="sp-muted">Daily plans are limited to your availability and the next 60 days. Known unit-test hours are blocked.</p>':'')+'<div class="sp-road">'+(exams.length?days.map(d=>{let rows=plan(d).filter(s=>!['skipped','missed'].includes(status(s)));return '<button class="sp-road-day" data-sp="day" data-arg="'+d+'"><strong>'+esc(dateLabel(d))+'</strong><span>'+esc(exams.filter(e=>e.d===d).map(e=>names[e.i]+' exam').join(' · ')|| (rows.length?rows.map(s=>names[s.subject]+' · '+s.phase).join(' / '):'Not planned'))+'</span><b>'+duration(total(rows))+'</b></button>'}).join(''):'')+'</div>'+card('Exam readiness',readiness());
  }
  function coach(){
    return card('DASH AI coach','<p>Tell the planner what you need. Common schedule changes are applied instantly without an AI request.</p><form class="sp-coach-form" data-form="coach"><label for="sp-instruction">Your instruction</label><textarea id="sp-instruction" name="instruction" rows="3" maxlength="350" placeholder="I only have two hours today. Focus more on DBMS." required>'+esc(coachDraft)+'</textarea><div class="sp-actions"><button class="sp-btn primary" type="submit">Apply instruction</button></div></form><div class="sp-suggestions">'+btn('example','I only have two hours today','','I only have two hours today')+btn('example','Focus more on DBMS','','Focus more on DBMS')+btn('example','I am weak in Calculus II','','I am weak in Calculus II')+btn('example','Plan until my exams','','Create my preparation plan until my examinations')+'</div><div class="sp-ai"><h3>Advanced DASH AI advice</h3><p>Optional: sends your instruction, subject-level progress, exam dates and available hours to Puter and its AI provider. Provider sign-in and usage limits may apply. No paid billing is enabled by this planner.</p><div class="sp-actions">'+btn('connect',window.DashRevisionAI?.connected()?'Puter connected':'Connect Puter')+btn('ai',aiBusy?'Cancel request':'Ask DASH AI','primary')+'</div><div class="sp-ai-response" role="status">'+esc(aiText)+'</div></div>');
  }
  function draw(){
    if(!current())return;
    const pages={today:dayPage,week:weekPage,roadmap,coach,readiness};
    root.innerHTML='<div class="sp-heading"><div><h1>AI Study Planner</h1><p>Powered by DASH AI · Nepal time</p></div>'+btn('settings','Availability')+'</div><nav class="sp-tabs" aria-label="Planner navigation">'+[['today','Today'],['week','Week'],['roadmap','Exams'],['readiness','Readiness'],['coach','AI coach']].map(([k,l])=>'<button type="button" data-sp="screen" data-arg="'+k+'" aria-current="'+(screen===k?'page':'false')+'">'+esc(l)+'</button>').join('')+'</nav><div class="sp-notice" role="status">'+esc(message)+'</div>'+pages[screen]();
  }
  function dialog(content){const d=document.getElementById('forestModal');d.innerHTML=content;d.showModal();return d}
  function settings(){
    const p=preferences(),dp=dayPrefs(today());
    const d=dialog('<form class="sp-dialog" id="sp-settings-form"><h2>Study availability</h2><p>Set a realistic daily study window. The planner respects college, routine blocks, and known exam hours.</p><label>Daily target (minutes)<input name="minutes" type="number" min="0" max="360" step="5" value="'+p.minutes+'" required></label><div class="sp-fields"><label>Study starts<input name="start" type="time" value="'+esc(p.start)+'" required></label><label>Study ends<input type="time" name="end" value="'+esc(p.end)+'" required></label></div><label>Today only (minutes)<input name="todayMinutes" type="number" min="0" max="360" step="5" value="'+dp.minutes+'" required></label><fieldset><legend>Focus subjects</legend>'+names.map((n,i)=>'<label class="sp-check"><input type="checkbox" name="focus" value="'+i+'" '+(p.focus.includes(i)?'checked':'')+'>'+esc(n)+'</label>').join('')+'</fieldset><div class="sp-actions"><button type="button" onclick="this.closest(\'dialog\').close()">Cancel</button><button type="submit" class="action">Save & replan</button></div><p data-error role="alert"></p></form>');
    d.querySelector('form').onsubmit=e=>{e.preventDefault();const f=e.currentTarget.elements;try{
      if(mins(f.end.value)<=mins(f.start.value))throw Error('End time must be later than start time.');
      const next={...p,minutes:Number(f.minutes.value),start:f.start.value,end:f.end.value,focus:[...e.currentTarget.querySelectorAll('input[name=focus]:checked')].map(x=>Number(x.value)),overrides:{...p.overrides,[today()]:{minutes:Number(f.todayMinutes.value)}}};
      generate(today(),today(),next,{[prefKey]:next});d.close();message='Availability saved. Today has been replanned.';draw();
    }catch(err){d.querySelector('[data-error]').textContent=err.message}};
  }
  function edit(s){
    const all=topics(s.subject);
    const d=dialog('<form class="sp-dialog"><h2>Edit / reschedule</h2><p>'+esc(names[s.subject])+'</p><label>Topic<select name="topic">'+all.map(t=>'<option value="'+esc(t.key)+'" '+(s.topic===t.key?'selected':'')+'>'+esc(t.chapter+' · '+t.title)+'</option>').join('')+'</select></label><label>Study method<select name="phase">'+Object.keys(methods).map(k=>'<option '+(k===s.phase?'selected':'')+'>'+esc(k)+'</option>').join('')+'</select></label><label>Date<input name="date" type="date" min="'+today()+'" max="'+offset(today(),60)+'" value="'+s.date+'" required></label><div class="sp-fields"><label>Start<input name="start" type="time" value="'+time(s.start)+'" required></label><label>Minutes<input name="duration" type="number" min="15" max="90" value="'+(s.end-s.start)+'" required></label></div><div class="sp-actions"><button type="button" onclick="this.closest(\'dialog\').close()">Cancel</button><button class="action" type="submit">Save session</button></div><p role="alert" data-error></p></form>');
    d.querySelector('form').onsubmit=e=>{e.preventDefault();const f=e.currentTarget.elements;try{
      const date=f.date.value,start=mins(f.start.value),end=start+Number(f.duration.value),cfg=dayPrefs(date);
      if(date<today()||date>offset(today(),60)||start<mins(cfg.start)||end>mins(cfg.end)||date===today()&&start<mins(clock()))throw Error('Choose a future time inside your availability.');
      if([...blocked(date),...plan(date).filter(x=>x.id!==s.id&&!['skipped','missed'].includes(status(x))).map(x=>[x.start,x.end])].some(([a,b])=>start<b&&end>a))throw Error('This time overlaps another session, college, routine or exam.');
      const target=plan(date).filter(x=>x.id!==s.id);
      if(total(target)+end-start>cfg.minutes)throw Error('This would exceed the daily study target.');
      const next={...s,date,start,end,topic:f.topic.value,phase:f.phase.value};
      const changes={[dayKey(date)]:{sessions:[...target,next].sort((a,b)=>a.start-b.start),fingerprint:fingerprint(date)}};
      if(date!==s.date)changes[dayKey(s.date)]={sessions:plan(s.date).filter(x=>x.id!==s.id),fingerprint:fingerprint(s.date)};
      persist(changes);d.close();selected=date;message='Session updated.';draw();
    }catch(err){d.querySelector('[data-error]').textContent=err.message}};
  }
  function instruction(q){
    const result=parseInstruction(q);
    if(!result.applied){message='Try adding available hours or a subject to prioritize, or use advanced DASH AI advice.';draw();return}
    const end=result.roadmap?roadEnd():today();
    generate(today(),end,result.p,{[prefKey]:result.p});
    message='Plan updated with your instruction.';screen=result.roadmap?'roadmap':'today';selected=today();draw();
  }
  let aiAbort=null;
  async function advanced(){
    if(aiBusy){aiAbort?.abort();return}
    const q=root.querySelector('#sp-instruction')?.value.trim();
    if(!q){message='Enter an instruction before requesting AI advice.';draw();return}
    if(!window.DashRevisionAI?.connected()){message='Connect Puter first. Local planning is available without it.';draw();return}
    const request=++aiRequest,uid=ownerId;aiBusy=true;aiText='DASH AI is preparing advice…';const ctl=aiAbort=new AbortController();
    const timeout=setTimeout(()=>ctl.abort(),12000);draw();
    try{
      const p=dayPrefs(today());
      const context={subjects:assessments().map(x=>({name:names[x.i],syllabus:x.syllabus,mastery:x.mastery})),exams:upcoming().map(e=>({subject:names[e.i],date:e.d})),minutes:p.minutes,goal:3.8};
      const result=await window.DashRevisionAI.generate('Give a concise, actionable student study planning recommendation. Do not invent scores or promise grades. Respect available time. Return plain text, under 150 words. Context: '+JSON.stringify(context)+' Instruction: '+JSON.stringify(q),{maxTokens:450,signal:ctl.signal});
      if(request===aiRequest&&uid===ownerId)aiText=result.text.slice(0,2000);
    }catch(e){if(request===aiRequest&&uid===ownerId)aiText='AI advice is unavailable or cancelled. Your local plan still works; try the instant instructions.'}
    finally{clearTimeout(timeout);if(request===aiRequest&&uid===ownerId){aiBusy=false;aiAbort=null;draw()}}
  }
  function click(e){
    const b=e.target.closest('[data-sp]');if(!b||!root.contains(b))return;
    const a=b.dataset.sp,arg=b.dataset.arg,s=plan(selected).find(x=>x.id===arg);message='';
    try{
      switch(a){
        case 'screen':screen=arg;if(arg==='today')selected=today();if(arg==='week')generate(weekStart<today()?today():weekStart,offset(weekStart,6),preferences(),{},false);break;
        case 'day':selected=arg;screen='today';if(selected>=today()&&selected<=offset(today(),60)&&entries()[dayKey(selected)]?.fingerprint!==fingerprint(selected))generate(selected,selected);break;
        case 'today':selected=today();break;
        case 'prev':selected=offset(selected,-1);break;
        case 'next':if(selected<offset(today(),60))selected=offset(selected,1);break;
        case 'weekprev':weekStart=offset(weekStart,-7);break;
        case 'weeknext':weekStart=offset(weekStart,7);break;
        case 'generate':case 'replan':if(selected>=today()){generate(selected,selected);message='Plan updated. Completed sessions were preserved.'}else message='Past plans cannot be regenerated.';break;
        case 'weekgen':generate(weekStart<today()?today():weekStart,offset(weekStart,6));message='Weekly plan generated.';break;
        case 'roadgen':if(!upcoming().length){message='Add examination dates first.';break}generate(today(),roadEnd());message='Preparation roadmap created.';break;
        case 'settings':settings();return;
        case 'start':if(s&&status(s)==='planned')startSession(s);return;
        case 'complete':if(s&&status(s)==='planned')setStatus(s,'complete');break;
        case 'skip':if(s&&status(s)==='planned')setStatus(s,'skipped');break;
        case 'edit':if(s&&status(s)==='planned')edit(s);return;
        case 'coach':screen='coach';break;
        case 'example':coachDraft=arg;root.querySelector('#sp-instruction').value=arg;return;
        case 'ai':advanced();return;
        case 'connect':window.DashRevisionAI?.connect().then(()=>{message='Puter connected.';draw()},()=>{message='Could not connect Puter. Local planning still works.';draw()});return;
      }
    }catch(err){message=err.message}
    draw();
  }
  function submit(e){if(e.target.dataset.form!=='coach')return;e.preventDefault();try{instruction(e.target.elements.instruction.value)}catch(err){message=err.message;draw()}}
  setInterval(()=>{if(!current()||!ready||document.querySelector('dialog[open]')||root.contains(document.activeElement)&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;try{if(ensureToday())draw()}catch(e){message=e.message;draw()}},60000);
  window.StudyPlanner=Object.freeze({mount});
})();
