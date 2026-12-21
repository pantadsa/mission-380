const sources=["https://nec.edu.np/upload/syllabus/2_1_Calculus_11306.pdf#page=1","https://www.nec.edu.np/upload/syllabus/2_1_Database%20Management%20System_21681.pdf#page=1","https://www.nec.edu.np/upload/syllabus/2_1_Operating%20Systems_17710.pdf#page=1","https://nec.edu.np/upload/syllabus/2_1_Computer%20Graphics_47525.pdf#page=1","https://www.studocu.com/row/document/pokhara-university/electrical-and-electronics-engineering/digital-logic-syllabus-elx-110-bachelor-program/145096138","https://cybersamir.com/wp-content/uploads/2025/06/Advanced-Programming-with-JAVA.pdf#page=1"]
const data=`Multiple integrals|Regions and multiple integration|Double integrals, Fubini, reversing order, Jacobians and polar form|Triple integrals in Cartesian, cylindrical and spherical coordinates, Dirichlet integral|Calculate areas and volumes
Series solutions|Solve an ODE by power series|Legendre equation and polynomials, plot P₁ to P₃|Frobenius method, Bessel equation, properties and graphs of J₁ and J₂
Laplace transforms|Direct and inverse transforms, existence, uniqueness, linearity and s-shift|Transform derivatives and integrals|Differentiate and integrate a transform|Step and periodic functions, t-shift|Use convolution to invert a transform|Solve initial value problems
Vector calculus|Differentiate vector functions|Scalar and vector fields, gradient, directional derivative, divergence and curl|Evaluate and interpret path integrals|Potentials and path independence|Apply Green’s theorem|Compute surface integrals|Apply Stokes’ theorem|Apply Gauss’s divergence theorem
Fourier series|Periodicity and symmetry|Expand over any 2π interval|General period 2L|Sine and cosine expansions for odd and even functions
Partial differential equations|Recognize a PDE|Solve linear equations with constant coefficients|Conservation laws, breaking time, shocks, nonlinear transport and traffic
#
Database foundations|Why use a DBMS?|Compare files with databases|Abstraction levels and data independence|Schema versus instance|Distinguish DDL, DML and DCL|System architecture and two-tier vs three-tier apps
ER and relational models|Read an ER model|Draw entities, attributes, roles, relationships and cardinality, model specialization, generalization and aggregation|Identify keys and weak entities|Understand relations|Convert an ER diagram into tables|Draw schemas with keys|Work through relational algebra
SQL|Define and manipulate data|Write queries with filters, aliases, strings, ordering, sets, NULL and aggregates|Use subqueries|Choose natural, conditional or outer joins|Insert, update and delete rows|Create views and procedures
Schema design|Enforce domain, entity and reference rules, assertions and triggers|Spot design problems|Dependencies and Armstrong’s rules|Compute dependency and attribute closures|Normalize through 1NF, 2NF, 3NF and BCNF|When to denormalize
Security|Identify integrity and security breaches|Control access|Grant and revoke permissions|Restrict data with views
Query optimization|Trace query processing|Rewrite equivalent expressions|Estimate execution costs|Choose efficient queries|Read execution plans
Storage and indexing|Fixed and variable records|Compare heap, sequential and indexed layouts|Index with B+ trees|Index by hashing
Transactions|Define transactions|Draw state transitions|Explain ACID|Test conflict and view serializability|Compare SQL isolation levels|Apply locking and graph protocols
Recovery|Classify failures|Commit logs, checkpoints, undo and redo|Trace rollback, restart and commit optimization|Plan remote backups
New database models|Compare NoSQL categories and benefits|Object databases and ORM|Distributed data|Ledgers, blockchain properties and cryptocurrency
#
OS foundations|Why an OS is needed|Processes, files, shell and system calls|Monolithic, layered, VM, client-server, microkernel and exokernel designs|OS history and types
Processes and threads|Process states, PCB, concurrency and parallelism|IPC, races, critical sections, Dekker, Peterson, TSL, sleep and wakeup, semaphores, monitors, messages, classic synchronization problems, locks and timestamps|Compare preemptive and nonpreemptive scheduling, compute FCFS, SJF, SPN, SRTN and RR, review priority, real-time, fair share, guaranteed and lottery|Thread models, benefits, user vs kernel threads and processes
Memory management|Storage hierarchy|Contiguous vs scattered allocation, physical vs logical memory|Partitions, addresses and fragmentation|Relocation and protection|Swapping, bitmaps, linked lists and management without swapping|Contiguous allocation strategies, internal vs external waste|Paging and hierarchical, hashed, inverted and shared tables|Virtual addresses, direct and block mapping, TLB, demand paging and thrashing|Trace FIFO, NRU, optimal, second chance, LRU, clock, working set and WSClock|Segmentation with and without paging|Coalescing and compaction
Kernel|Kernel designs and types|Context switches, execution modes and implementation
I/O management|Interrupt handling|Controllers, memory-mapped devices and DMA|Polling, interrupts, interfaces, drivers and I/O layers|Resource types and deadlock prevention|Banker’s algorithm, resource graphs, detection and recovery|RAID levels|RAM disks
File systems|Blocking, buffering, descriptors, file structures, attributes and operations|Directory trees, paths and operations|Sequential and direct access, permissions and ACLs|Contiguous, linked and inode storage|Secure files and handle multimedia
Modern systems|Real-time systems|Distributed systems|Cloud systems|Mobile systems|Deployment and security|Memory wall and performance limits
#
Graphics systems|What graphics does, applications and trends|Interactive input hardware|Screens, colour displays and print devices|Compare raster and random scanning architectures|Video controller functions|DAC and frame buffer layout|Graphics software and GPUs
Scan conversion|Convert shapes to pixels|Draw lines using DDA and Bresenham|Rasterize circles|Rasterize ellipses|Fill polygons by scanline, boundary or flood fill
2D transformations and viewing|Move, rotate, scale, shear and reflect|Use transformation matrices|Work in homogeneous coordinates|Combine transformations|Windowing and viewing stages|Map a window to a viewport|Clip lines with Cohen–Sutherland|Clip polygons with Sutherland–Hodgman
3D graphics|3D axes and coordinates|Translate, rotate, resize and reflect in 3D|Model polygons, cubic splines, Bézier curves and surfaces, fractals|Build a viewing pipeline|Compare parallel and perspective views|Clip in three dimensions
Visual realism|Remove hidden surfaces via back faces, Z-buffer, A-buffer, scanline and depth sorting|Ambient, diffuse and specular light, flat, Gouraud, Phong and fast Phong shading|Compare RGB and CMYK
Standards and formats|Why portable graphics languages matter|Compare GKS and PHIGS|Software standards and language bindings|Recognize image formats|Visualize datasets
OpenGL|Explain the OpenGL architecture|Use libraries for primitives, polygons, callbacks, input, transforms, projections and lighting
#
Digital fundamentals|Compare analog and digital signals|Compare continuous and digital systems|Represent numerical values|Understand digital bases
Bases and codes|Decimal, binary, octal and hex|Convert between bases|Radix and diminished complements|Subtract with complements|BCD, 84−2−1, 2421, Excess-3 and Gray codes|Encode characters and instructions
Boolean logic|Boolean rules, axioms and identities|Gates, functions and truth tables|Duality and complementation|Build functions from gates|Prove NAND and NOR universality
Simplifying functions|Use Venn diagrams|Canonical vs standard expressions|K-maps with up to five inputs|Minimize gate count|Use don’t-care cells|Reduce SOP and POS with maps
Combinational circuits|Follow a design procedure|Build adders and subtractors|Design code converters|Analyze a circuit|Implement using NAND or NOR|Build multilevel gate networks|Generate and check parity
MSI and LSI|Integration scales|Parallel addition and subtraction|BCD addition|Compare magnitudes|Select and route data with MUX and DEMUX|Encode and decode|Program ROM and PLA
Sequential logic|Clocked vs asynchronous circuits|Compare latches with RS, JK, D and T flip-flops, derive truth tables, excitation tables and equations|Trigger flip-flops|Draw state tables and diagrams|Reduce states and assign binary codes|Design and analyze clocked circuits|Master-slave operation
Registers and counters|Registers and shift modes|Design synchronous counters up to four bits|Build asynchronous BCD ripple and mod counters|Ring counters|Identify races and output hazards
#
Java essentials|Architecture, classpath and a first program|Instantiate classes and use constructors|Packages and types|Branch with conditions|Choose access levels|Handle exceptions|Use collections
Object-oriented Java|Review OOP principles|Parent and child classes and member visibility|Compare inheritance forms|Use extends and super|Overload vs override|Restrict classes and methods with final|Use abstract classes and methods|Cast up and down|Implement interfaces
Desktop interfaces|AWT, applets, Swing hierarchy, containers and components|Arrange layouts|Add controls|Build menus and tooltips|Open frames and dialogs|Register event listeners|Respond to actions|Compare Swing with JavaFX|Arrange JavaFX layouts|Use JavaFX controls
Network programming|IP, ports, TCP and UDP|Work with sockets|Use URL and URLConnection|Send mail with JavaMail|Explain RMI components|Run an RMI example|Explain CORBA components|Compare CORBA with RMI|Write IDL and a CORBA example
JDBC|Trace JDBC components|Configure driver types|Manage statements and connections|Read results and handle errors|Execute DDL and DML|Prevent injection with prepared queries|Use RowSet and transactions|Apply escape syntax
Servlets and JSP|Web apps and JSP basics|HTTP verbs and responses|Servlet lifecycle|Build with servlet APIs|Read form data|Process GET and POST|Connect servlets to a database|Maintain sessions and cookies
Advanced Java|Map objects to tables|Use Hibernate|Explore web frameworks|Start with Spring Boot|Threads and concurrency|Singleton, Factory and Abstract Factory`.split('\n#\n').map(s=>s.split('\n').map(u=>u.split('|')))
;
const periods=['07:00','08:30','10:00','10:40','12:10','13:40','13:50','15:20']
const week=[
 [],
 ['1L LXP','5L SDL','break','3P SRS|2P ASV','2L ASV','break','3L SRS'],
 ['5P SDL|1P LXP','1L LXP','break','3L SRS','0L TKT','break','4L YOD'],
 ['5L SDL','4L YOD','break','0L TKT','2P ASV|4P YOD','break','3L SRS'],
 ['1L LXP','1P LXP|5P SDL','break','2L ASV','0L TKT','break','4P YOD|3P SRS'],
 ['2L ASV','5L SDL','break','4L YOD','0L TKT'],[]
]
function go(i,selectedDate=today()){if(!ready)return;if(tab===15&&i!==15){if(!flushNote())return;if(draft){draft=null;noteKey=null}}tab=wsNav.some(n=>n.id===i)?i:3;day=selectedDate;wsCloseDrawer();render();document.getElementById("view")?.focus({preventScroll:true});scrollTo(0,0)}
function navigation(){workspaceNavigation()}
const fmt=(d,opts)=>new Date(d+'T12:00:00Z').toLocaleDateString('en-US',{...opts,timeZone:'UTC'})
const offset=(d,i)=>new Date(Date.parse(d)+i*86400000).toISOString().slice(0,10)
const clock=()=>new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Kathmandu',hour:'2-digit',minute:'2-digit'})
function classes(w){
 return week[w].map((a,i)=>{
 if(a==='break')return [periods[i],periods[i+1],i===2?'Lunch break':'Break']
 let [id,type,,...staff]=a.split('|')[state.group==='B'?1:0]||a.split('|')[0]
 return [periods[i],periods[i+1],names[id],(type==='L'?'Lecture':'Practical')+' · '+staff.join(''),colors[id]]
 })
}

const bsMonths=[['2026-11-17','Mangsir 2083',29],['2026-12-16','Poush 2083',30],['2027-01-15','Magh 2083',29]]
const holidays={'2026-12-24':'Udhauli / Yomari Punhi','2026-12-25':'Christmas Day','2026-12-30':'Tamu Lhosar','2027-01-11':'Prithvi Jayanti','2027-01-15':'Maghe Sankranti'}
const festivals={'2026-12-16':'Dhanu Sankranti','2026-12-20':'Mokshada Ekadashi','2027-01-01':'New Year / Topi Diwas','2027-02-11':'Saraswati Puja'}
const nep=n=>String(n).replace(/[0-9]/g,d=>'०१२३४५६७८९'[d])
function monthFor(d){
 const bs=bsMonths.find(([a,,n])=>d>=a&&d<offset(a,n))
 if(bs)return [...bs,true]
 const first=d.slice(0,7)+'-01', next=new Date(Date.UTC(+d.slice(0,4),+d.slice(5,7),1)).toISOString().slice(0,10)
 const a=first<'2027-02-13'&&d>='2027-02-13'?'2027-02-13':first
 const end=next>'2026-11-17'&&d<'2026-11-17'?'2026-11-17':next
 return [a,fmt(d,{month:'long',year:'numeric'}),(Date.parse(end)-Date.parse(a))/86400000,false]
}
function moveMonth(n){const [a,,len]=monthFor(day);day=offset(a,n<0?-1:len);render()}
function pickDate(d){day=d;render()}
function refreshSchedule(){
 const date=today(),stamp=date+clock()
 if(!ready||last===stamp)return
 const midnight=last&&last.slice(0,10)!==date
 if(midnight&&day===last.slice(0,10))day=date
 last=stamp
 if(tab===3)updateCollegePeriods()
 if(([13,14].includes(tab)||midnight&&![11,15].includes(tab))&&!document.querySelector('dialog[open],#view :focus'))render()
}
setInterval(refreshSchedule,15000)
document.addEventListener('visibilitychange',refreshSchedule)
const defaults=()=>['15:30 Assignments and notes','20:00 Study one new topic','21:45 Practise questions and revise'].map((t,i)=>[t,false,'base'+i])
let base,owner,records={},pending={},revision=0,busy=false,ready=false,legacy=false
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
function encode(s){
 const out={}
 for(const [k,v] of Object.entries(s.extras||{}))out['x:'+k]=v
 for(const [k,v] of Object.entries(s.done))out['d:'+k]=v
 s.exams.forEach((row,i)=>row.forEach((v,j)=>{if(v!=null&&v!==base.exams[i][j])out['e:'+i+':'+j]=v}))
 if(s.group)out.group=s.group
 for(const [date,list] of Object.entries(s.tasks)){
  const prefix='t:'+date+':', initial=defaults()
  for(const [t,,id] of initial)out[prefix+id]=false
  for(const item of list){
   const [text,checked]=item
   item[2]??=initial.find(([t,,id])=>t===text&&out[prefix+id]===false)?.[2]||crypto.randomUUID()
   out[prefix+item[2]]=item[3]?[text,checked,item[3]]:[text,checked]
  }
  for(const [t,,id] of initial)if(same(out[prefix+id],[t,false]))delete out[prefix+id]
 }
 return out
}
function decode(data){
 const s=structuredClone(base)
 for(const [key,v] of Object.entries(data)){
  const [type,a,b]=key.split(':')
  if(type==='x')(s.extras??={})[key.slice(2)]=v
  if(type==='d')s.done[a]=v
  if(type==='group')s.group=v
  if(type==='e')s.exams[a][b]=v
  if(type==='t'){
   const list=s.tasks[a]??=defaults()
   const i=list.findIndex(t=>t[2]===b)
   if(i>=0)list.splice(i,1)
   if(v)list.push([v[0],v[1],b,v[2]])
  }
 }
 return s
}
function status(msg,alert=false){
 if($('#sync').textContent!==msg)$('#sync').textContent=msg
 if(typeof noteKey!=='undefined'&&noteKey&&!draft&&extras()[noteKey])noteStatus(alert?'Sync pending':msg.includes('Synced')?'Saved · '+hoursLocal(extras()[noteKey].updated)+' NPT':msg)
 $('#sync').classList.toggle('pending',alert)
}
// Keep timer changes independent of the larger progress queue. A reload can
// interrupt the acknowledgement of an earlier action while a newer one waits.
let timerFlight=null, previousFlight=null
function timerStorage(){
 const stores=[]
 try{stores.push(localStorage)}catch{}
 try{stores.push(sessionStorage)}catch{}
 return stores
}
function checkpointTimer(){
 const timer=pending.liveTimer
 if(!timer)return
 const entry=JSON.stringify({timer,flight:timerFlight||previousFlight,
  session:timer.finished?extras()['session-'+timer.finished]:null})
 for(const store of timerStorage()){
  try{store.setItem('m380.timer.pending.'+owner,entry)}catch{}
 }
}
function clearCheckpoint(id){
 for(const store of timerStorage()){
  try{
   const key='m380.timer.pending.'+owner
   if(JSON.parse(store.getItem(key)||'null')?.timer?.id===id)store.removeItem(key)
  }catch{}
 }
 previousFlight=null
}
function loadCheckpoint(){
 for(const store of timerStorage()){
  try{
   const entry=JSON.parse(store.getItem('m380.timer.pending.'+owner)||'null')
   if(!entry?.timer?.id)continue
   if(pending.liveTimer && pending.liveTimer.id!==entry.timer.id && pending.liveTimer.id!==entry.flight)continue
   pending.liveTimer=entry.timer
   previousFlight=entry.flight
   if(entry.timer.finished&&entry.session)pending['x:session-'+entry.timer.finished]=entry.session
   return
  }catch{}
 }
}
function cache(){
 try{localStorage.setItem('m380.queue.'+owner,JSON.stringify(pending))}
 catch{$('#warn').textContent='Browser storage unavailable. Keep this tab open until synced.'}
}
function save(){
 if(!ready)return
 const before=encode(decode(records)),after=encode(state)
 for(const k of new Set([...Object.keys(before),...Object.keys(after)])){
  if(same(before[k],after[k]))continue
  const [type,a,b]=k.split(':')
  records[k]=pending[k]=after[k]??(type==='e'?base.exams[a][b]??'':b?.startsWith('base')?[defaults().find(t=>t[2]===b)[0],false]:false)
 }
 cache()
 status('Saving…')
 syncNow()
}
function refresh(initial=false){
 const open=Array.from(document.querySelectorAll('details'),d=>d.open)
 state=decode(records)
 forestRestore()
 if(initial)restoreWorkspaceView()
 render()
 document.querySelectorAll('details').forEach((d,i)=>{if(i<open.length)d.open=open[i]})
}
let watchStarted=false,checkAgain=false
function listenForTimer(){
 if(watchStarted||!window.watchTimer)return
 watchStarted=true
 window.watchTimer(owner,id=>{
  if(id===records.liveTimer?.id)return
  if(busy)checkAgain=true
  else syncNow()
 }).catch(()=>console.warn('Using regular timer sync.'))
}
async function syncNow(){
 if(busy)return
 busy=true
 try{
  for(let tries=0;tries<6;tries++){
   if(!ready||!Object.keys(pending).length||tries>0){
    const response=await accountFetch('/api/progress',{cache:'no-store',signal:AbortSignal.timeout(12000)})
    if(!response.ok)throw Error()
    const remote=await response.json()
    if(!remote.owner||owner&&remote.owner!==owner){location.reload();return}
    owner=remote.owner
    if(!ready){
     try{
      pending=JSON.parse(localStorage.getItem('m380.queue.'+owner)||'{}')
      const old=localStorage.getItem('m380')
      if(window.missionAccount?.legacyOwner===true&&old&&!localStorage.getItem('m380.imported')){
       const previous=encode(JSON.parse(old))
       for(const [k,v] of Object.entries(previous))if(!(k in remote.records)&&!(k in pending))pending[k]=v
       cache()
       legacy=true
      }
     }catch{$('#warn').textContent='Could not read old progress on this device.'}
    }
    if(!ready)loadCheckpoint()
    // A stale pause, reset or automatic finish must never revive a replaced timer.
    const cloud=remote.records.liveTimer
    const queued=pending.liveTimer
    if(queued && cloud?.id && cloud.id===previousFlight){
     queued.parent=cloud.id
     previousFlight=null
     checkpointTimer()
    }
    if(queued && queued.id!==cloud?.id && queued.parent!==(cloud?.id||null)){
     if(queued.finished && (cloud?.run?.id===queued.finished || remote.records['x:session-'+queued.finished]!==undefined))
      delete pending['x:session-'+queued.finished]
     clearCheckpoint(queued.id)
     delete pending.liveTimer
     cache()
    }
    const next={...remote.records,...pending}
    const timerChanged=next.liveTimer?.id!==records.liveTimer?.id
    const changed=!same(next,records)
    if(ready&&changed&&document.querySelector('dialog[open],#view input:focus,#view textarea:focus,#view select:focus')&&!Object.keys(pending).length&&(!timerChanged||tab!==4)){
     // Keep the draft and its original revision until a full refresh is safe.
     if(timerChanged){
      records.liveTimer=next.liveTimer
      forestRestore()
      wsLiveUpdate()
     }
     status('Update waiting')
     return
    }
    records=next
    revision=remote.revision
    const initial=!ready
    ready=true
    if(initial||changed)refresh(initial)
    if(initial)window.classroomRestore?.(remote)
    listenForTimer()
    $('#view').inert=false
    $('#warn').querySelector('a')?.remove()
   }
   if(!Object.keys(pending).length){
    if(legacy){try{localStorage.setItem('m380.imported','yes')}catch{} legacy=false}
    status('Synced')
    return
   }
   const patch={...pending}
   if(patch.liveTimer){
    timerFlight=patch.liveTimer.id
    checkpointTimer()
   }
   const res=await accountFetch('/api/progress',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({owner,revision,patch}),keepalive:JSON.stringify(patch).length<50000,signal:AbortSignal.timeout(12000)})
   timerFlight=null
   if(res.status===409){previousFlight=null;continue}
   if(!res.ok)throw Error()
   revision=(await res.json()).revision
   // A second action may have been queued while the first write was in flight.
   if(patch.liveTimer && pending.liveTimer && patch.liveTimer.id!==pending.liveTimer.id){
    pending.liveTimer.parent=patch.liveTimer.id
    previousFlight=null
    checkpointTimer()
   }
   for(const k in patch)if(same(patch[k],pending[k]))delete pending[k]
   cache()
   if(patch.liveTimer&&!pending.liveTimer)clearCheckpoint(patch.liveTimer.id)
   if(!Object.keys(pending).length){if(legacy){try{localStorage.setItem('m380.imported','yes')}catch{}legacy=false}status('Synced');return}
  }
  throw Error()
 }catch{
  if(timerFlight){previousFlight=timerFlight;timerFlight=null}
  status('Retry sync',true)
  if(!ready)$('#warn').innerHTML='<a href="/">Reload to reconnect</a>'
 }finally{busy=false;if(checkAgain){checkAgain=false;queueMicrotask(syncNow)}}
}
function startSync(){
 base=structuredClone(state)
 $('#view').inert=true
 syncNow()
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncNow()})
 addEventListener('online',syncNow)
 addEventListener('focus',syncNow)
 setInterval(()=>{if(!document.hidden)syncNow()},20000)
}
;
const $=s=>document.querySelector(s),names=['Calculus II','DBMS','Operating Systems','Computer Graphics','Digital Logic','Java'],full=[names[0],'Database Management System',...names.slice(2,5),'Advanced Programming with Java'],codes=['MTH 210','CMP 222','CMP 232','CMP 234','ELX 110','CMP 228'],colors=['#b599ff','#62b7ff','#ffbe70','#55e6b4','#ff90a6','#88d4f4'],icons=['∫','▤','⚙','◇','01','☕'],today=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Kathmandu'}),types=['Unit test','Pre-board','University board']
let state={done:{},tasks:{},exams:[['2026-12-28','2026-12-29','2026-12-31','2027-01-01','2027-01-04','2027-01-05'],[],[]]},tab=3,s=3,day=today(),exam=0
const unit=(i,j)=>i===0&&j===5?7:j+1,keys=data.map((a,i)=>a.map((u,j)=>u.slice(1).map((_,k)=>i+'-'+j+'-'+k))),count=a=>a.filter(k=>state.done[k]).length,pct=(n,t)=>Math.round(1000*n/t)/10,rem=a=>pct(a.length-count(a),a.length)+'%',escapeText=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;'),bar=a=>'<div class=bar><i style="width:'+pct(count(a),a.length)+'%"></i></div>'
// Remember navigation only for this authenticated UID and this browser tab.
function rememberWorkspaceView(){
 if(!ready||!owner)return
 try{sessionStorage.setItem('m380.view.'+owner,JSON.stringify({tab,day,anchor:today(),s,exam}))}catch{}
}
function restoreWorkspaceView(){
 try{
  const v=JSON.parse(sessionStorage.getItem('m380.view.'+owner)||'null')
  if(!v||!wsNav.some(n=>n.id===v.tab))return
  tab=v.tab
  if(typeof v.day==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v.day)&&Number.isFinite(Date.parse(v.day)))day=v.day===v.anchor?today():v.day
  if(Number.isInteger(v.s)&&v.s>=0&&v.s<names.length)s=v.s
  if(Number.isInteger(v.exam)&&v.exam>=0&&v.exam<types.length)exam=v.exam
 }catch{}
}
function render(){
 rememberWorkspaceView()
 const oldCal=document.querySelector('.calgrid'),oldScroll=oldCal?.scrollLeft,oldMonth=oldCal?.dataset.month;
 navigation();forestTheme();
 const views={0:wsSubjectsPage,1:wsTasks,2:wsExams,3:wsDashboard,4:wsFocus,5:()=>wsHead('Google Classroom','Access your connected college courses and resources.')+classroomView(),6:()=>wsHead('AI Tools Hub','Your directory of external study and productivity tools.')+aiHub(),7:wsAchievements,8:wsTracker,9:wsAnalytics,15:wsNotes,10:wsHistoryPage,11:wsSettings,12:agenda,13:wsTimetable,14:wsRoutinePage};
 if(tab===17 && window.StudyPlanner){window.StudyPlanner.mount($('#view'));wsLiveUpdate();return}
 if(tab===16 && window.RevisionHub){window.RevisionHub.mount($('#view'));wsLiveUpdate();return}
 $('#view').innerHTML=(views[tab]||wsDashboard)();
 const newCal=document.querySelector('.calgrid');if(newCal&&oldMonth===newCal.dataset.month&&oldScroll!=null)newCal.scrollLeft=oldScroll;
 wsLiveUpdate();
}
function toggleTopic(key,value){let list=[...document.querySelectorAll('details')].map(x=>x.open),y=scrollY;state.done[key]=value;extras()['topicDate-'+key]=value?today():null;save();render();document.querySelectorAll('details').forEach((x,i)=>x.open=list[i]);scrollTo(0,y)}
function tasks(){return state.tasks[day]??=defaults()}
let last=today()+clock()
startSync()

function focusFullscreen(){if(document.getElementById('forestDigits')&&window.missionFlipClock){window.missionFlipClock.open();return}const el=document.getElementById('focusroom');if(document.fullscreenElement)document.exitFullscreen?.();else el?.requestFullscreen?.().catch(()=>{})}
function classroomView(){return '<section class="classroom-panel"><h2>Connected courses</h2><div class="classroom-actions"><button onclick="classroomConnect()">Connect college account</button><button onclick="classroomRefresh()">Refresh</button><button onclick="if(confirm(&quot;Disconnect Classroom and clear cached materials?&quot;))classroomDisconnect()">Disconnect</button></div><p id="classroomStatus">Read-only access. Connect your college Google account.</p><input type="search" placeholder="Search courses and materials" aria-label="Search Classroom" oninput="classroomDraw(this.value)" style="width:100%;margin:15px 0"><button id="pendingToggle" aria-pressed="false" onclick="classroomPending()">Pending assignments</button><div id="classroomResults"></div></section>'}

function taskEsc(v){return String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")}
function taskMeta(t){return t[3]||{title:t[0].replace(/^\d\d:\d\d /,''),time:t[0].match(/^\d\d:\d\d/)?.[0]||'20:00',category:'Personal',priority:'Medium'}}
function orderedTasks(){return tasks().map((t,i)=>({t,i,m:taskMeta(t)})).sort((a,b)=>(a.m.order??999999)-(b.m.order??999999)||a.t[0].localeCompare(b.t[0]))}
function taskMove(i,delta){const a=orderedTasks(),p=a.findIndex(x=>x.i===i),q=p+delta;if(q<0||q>=a.length)return;[a[p],a[q]]=[a[q],a[p]];a.forEach((x,j)=>x.t[3]={...x.m,order:j});save();render()}
let taskEdit=null;
function taskEditor(i){if(!ready)return;const t=i==null?null:tasks()[i],m=t?taskMeta(t):{},d=document.getElementById('taskModal');taskEdit=t?{date:day,id:t[2]}:null;const cats=[...new Set(['College','Work','Personal','Gym','Learning',...Object.values(state.tasks).flat().map(t=>t[3]?.category).filter(Boolean)])];d.innerHTML=`<form onsubmit="event.preventDefault();taskSubmit(this)"><div class="row"><div class="grow"><h2>${t?'Edit task':'Create task'}</h2><p>Plan your time and priorities.</p></div><button type="button" aria-label="Close" onclick="this.closest('dialog').close()">×</button></div><label>Task title<input name="titleText" required maxlength="200" value="${taskEsc(m.title)}" placeholder="What do you need to do?"></label><div class="task-form-grid"><label>Start date<input name="startDate" type="date" required value="${day}"></label><label>Start time<input name="startTime" type="time" required value="${taskEsc(m.time||'20:00')}"></label></div><details ${t?'open':''}><summary>More options · category, priority, subtasks</summary><label>Description<textarea name="description" maxlength="3000">${taskEsc(m.description)}</textarea></label><div class="task-form-grid"><label>Category<select name="category">${cats.map(c=>`<option ${c===(m.category||'Personal')?'selected':''}>${taskEsc(c)}</option>`).join('')}</select></label><label>Custom category<input name="customCategory" maxlength="60" placeholder="Optional new category"></label><label>Subject<select name="subject"><option value="">None</option>${studyTaskSubjectOptions(m.subject)}</select></label><label>Priority<select name="priority">${['High','Medium','Low'].map(p=>`<option ${p===(m.priority||'Medium')?'selected':''}>${p}</option>`).join('')}</select></label><label>Deadline<input type="date" name="deadline" value="${taskEsc(m.deadline)}"></label><label>Estimated minutes<input type="number" name="duration" min="1" max="1440" value="${taskEsc(m.duration)}"></label><label>Reminder (minutes before)<input type="number" name="reminder" min="0" max="10080" value="${taskEsc(m.reminder)}" placeholder="None"></label><label>Repeat<select name="repeat"><option value="none">Does not repeat</option><option value="daily">Daily for 7 days</option><option value="weekly">Weekly for 4 weeks</option></select></label></div><label>Subtasks · one per line<textarea name="subtasks" maxlength="3000">${taskEsc((m.subtasks||[]).map(s=>s.text).join('\n'))}</textarea></label><label>Additional notes<textarea name="notes" maxlength="3000">${taskEsc(m.notes)}</textarea></label></details><div class="row"><button type="button" onclick="this.closest('dialog').close()">Cancel</button><button class="action grow">${t?'Save changes':'Add task'}</button></div></form>`;d.showModal();d.querySelector('[name=titleText]').focus()}
function taskSubmit(f){if(!ready)return;const v=n=>f.elements[n].value, title=v('titleText').trim(),date=v('startDate');if(!title)return;if(v('deadline')&&v('deadline')<date){alert('Deadline must not be before the start date.');return}const old=taskEdit?(state.tasks[taskEdit.date]||[]).find(t=>t[2]===taskEdit.id):null;if(taskEdit&&!old){alert('This task changed on another device. Reopen it.');return}const m={...old?.[3],title,time:v('startTime'),category:v('customCategory').trim()||v('category'),subject:v('subject'),priority:v('priority'),description:v('description'),deadline:v('deadline'),duration:v('duration'),reminder:v('reminder'),notes:v('notes'),subtasks:v('subtasks').split('\n').map(s=>s.trim()).filter(Boolean).map(text=>({text,done:old?.[3]?.subtasks?.find(s=>s.text===text)?.done||false}))};if(old?.[3]?.order!=null)m.order=old[3].order;if(old){const list=state.tasks[taskEdit.date];list.splice(list.indexOf(old),1)}const repeat=old?'none':v('repeat'),total=repeat==='daily'?7:repeat==='weekly'?4:1;for(let i=0;i<total;i++){const d=offset(date,i*(repeat==='weekly'?7:1)),list=state.tasks[d]??=defaults();list.push([m.time+' '+title,old?.[1]||false,old?.[2]||crypto.randomUUID(),{...m,deadline:m.deadline?offset(m.deadline,i*(repeat==='weekly'?7:1)):''}])}day=date;if(tab===1){wsTaskFilter=date===today()?"today":"date";taskQuery=taskPriority=""}save();document.getElementById('taskModal').close();render()}
const taskReminded=new Set();setInterval(()=>{if(!ready||extras().remindersOff)return;const d=today(),now=clock();for(const t of state.tasks[d]||[]){const m=t[3];if(!m||t[1]||m.reminder===''||m.reminder==null)continue;const mins=s=>Number(s.slice(0,2))*60+Number(s.slice(3,5));const delta=mins(m.time)-mins(now),key=d+t[2];if(delta>=0&&delta<=Number(m.reminder)&&!taskReminded.has(key)){taskReminded.add(key);const el=document.createElement('div');el.className='task-toast';el.textContent='Reminder: '+m.title+' at '+m.time;document.body.append(el);setTimeout(()=>el.remove(),12000)}}},30000);

function extras(){return state.extras??={}}
function setExtra(k,v){extras()[k]=v;save();render()}
const aiDefaults=[{id:'chatgpt',name:'ChatGPT',url:'https://chatgpt.com/',domain:'chatgpt.com',desc:'Brainstorm, explain concepts, write and code.',cats:['Writing','Coding','Learning','Productivity']},{id:'claude',name:'Claude',url:'https://claude.ai/',domain:'claude.ai',desc:'Analyze documents, reason through problems and write.',cats:['Writing','Coding','Research']},{id:'gemini',name:'Google Gemini',url:'https://gemini.google.com/',domain:'gemini.google.com',desc:'Explore ideas, learn and research with multimodal assistance.',cats:['Learning','Research','Productivity']},{id:'perplexity',name:'Perplexity',url:'https://www.perplexity.ai/',domain:'perplexity.ai',desc:'Research questions and discover cited sources.',cats:['Research','Learning']}];
let aiQuery='',aiFilter='All';
function aiList(){return [...aiDefaults,...Object.entries(extras()).filter(([k,v])=>k.startsWith('tool-')&&v).map(([k,v])=>v)].filter(t=>!extras()['hide-'+t.id])}
function aiHub(){return '<section class="ai-hub"><div class="row wrap"><div class="grow"><h2>Tool directory</h2><p>Search and launch your favorite external tools.</p></div><button class="action" onclick="customTool()">+ Add tool</button></div><div class="row wrap ai-controls"><input class="grow" type="search" aria-label="Search AI tools" placeholder="Search AI tools" value="'+taskEsc(aiQuery)+'" oninput="aiQuery=this.value;drawAI()"><select aria-label="Tool category" onchange="aiFilter=this.value;drawAI()">'+['All','Favorites','Recently opened','Research','Coding','Writing','Learning','Productivity'].map(c=>'<option '+(aiFilter===c?'selected':'')+'>'+c+'</option>').join('')+'</select></div><div id="aiCards">'+aiCards()+'</div><p class="ai-disclaimer">External websites open in a new tab. No API integration or account connection. Follow each provider’s age requirements and account policies.</p><button onclick="restoreTools()">Restore default tools</button></section>'}
function drawAI(){const e=document.getElementById('aiCards');if(e)e.innerHTML=aiCards()}
function aiCards(){let a=aiList().filter(t=>(t.name+' '+t.desc+' '+t.cats.join(' ')).toLowerCase().includes(aiQuery.toLowerCase())&&(aiFilter==='All'||aiFilter==='Favorites'&&extras()['fav-'+t.id]||aiFilter==='Recently opened'&&extras()['opened-'+t.id]||t.cats.includes(aiFilter)));if(aiFilter==='Recently opened')a.sort((a,b)=>String(extras()['opened-'+b.id]).localeCompare(String(extras()['opened-'+a.id])));return '<div class="ai-grid">'+(a.map(t=>'<article class="ai-card"><div class="row"><div class="ai-logo">'+(aiDefaults.some(x=>x.id===t.id)?'<img alt="" src="https://www.google.com/s2/favicons?sz=64&domain='+taskEsc(t.domain)+'">':taskEsc(t.name.slice(0,1)))+'</div><h2 class="grow">'+taskEsc(t.name)+'</h2><button aria-label="Toggle favorite" onclick="setExtra(\'fav-'+t.id+'\',!extras()[\'fav-'+t.id+'\'])">'+wsIcon('star',extras()['fav-'+t.id]?'ws-star-active':'')+'</button></div><p>'+taskEsc(t.desc)+'</p><div class="task-tags">'+t.cats.map(c=>'<span>'+taskEsc(c)+'</span>').join('')+'</div><div class="row"><button class="action grow" onclick="launchAI(\''+t.id+'\')">Open tool ↗</button><button onclick="if(confirm(\'Remove this tool?\'))setExtra(\'hide-'+t.id+'\',true)">Remove</button></div></article>').join('')||'<p>No matching tools.</p>')+'</div>'}
function launchAI(id){const t=aiList().find(x=>x.id===id);if(!t)return;const u=new URL(t.url);if(u.protocol!=='https:')return;window.open(u.href,'_blank','noopener,noreferrer');setExtra('opened-'+id,new Date().toISOString())}
function restoreTools(){aiDefaults.forEach(t=>extras()['hide-'+t.id]=false);save();render()}
function customTool(){const d=document.getElementById('hubModal');d.innerHTML='<form onsubmit="event.preventDefault();addTool(this)"><h2>Add custom AI tool</h2><label>Name<input name="toolName" required maxlength="80"></label><label>HTTPS website<input name="url" type="url" required></label><label>Description<textarea name="desc" maxlength="500"></textarea></label><label>Category<select name="cat">'+['Research','Coding','Writing','Learning','Productivity'].map(c=>'<option>'+c+'</option>').join('')+'</select></label><div class="row"><button type="button" onclick="this.closest(\'dialog\').close()">Cancel</button><button class="action">Add tool</button></div></form>';d.showModal()}
function addTool(f){let u;try{u=new URL(f.url.value);if(u.protocol!=='https:')throw Error()}catch{alert('Enter a valid HTTPS website.');return}const id=crypto.randomUUID();extras()['tool-'+id]={id,name:f.toolName.value.trim(),url:u.href,desc:f.desc.value,cats:[f.cat.value]};save();document.getElementById('hubModal').close();render()}
function completedOn(d){return (state.tasks[d]||[]).filter(t=>t[1]).length}
function activitySummary(){const dates=Object.keys(state.tasks).filter(d=>completedOn(d)>0).sort(),week=Array.from({length:7},(_,i)=>offset(today(),i-6)),total=dates.reduce((n,d)=>n+completedOn(d),0);let streak=0,d=completedOn(today())?today():offset(today(),-1);while(completedOn(d)>0){streak++;d=offset(d,-1)}return {dates,week,total,streak,weekly:week.reduce((n,d)=>n+completedOn(d),0),topics:count(keys.flat(2))}}
const forestActivities=['Studying','Making Notes','Assignment','Lab Report','Revision'];
let forestActivity='Studying';
let forestRun=null,forestSubject=0,forestMinutes=25,forestMode='countdown';
// Keep a finite compatibility limit for stopwatch sessions so older open tabs
// can restore them without prematurely completing them.
const FOREST_STOPWATCH_LIMIT=Number.MAX_SAFE_INTEGER;
function forestTimerMode(){return forestRun ? (forestRun.mode==='stopwatch'?'stopwatch':'countdown') : forestMode}
function forestSetMode(mode){
 if(!ready||!['countdown','stopwatch'].includes(mode))return
 forestRestore()
 if(forestRun||forestBreak||forestMode===mode)return
 forestMode=mode
 forestSummary=null
 render()
 document.getElementById(mode==='stopwatch'?'forestModeStopwatch':'forestModeCountdown')?.focus()
}
function forestClock(){
 const run=forestRun,br=forestBreak,complete=!run&&!br&&!!forestSummary,mode=forestTimerMode(),stopwatch=!br&&mode==='stopwatch'
 const elapsed=forestElapsed(),total=br?br.total:stopwatch?0:run?.limit??forestMinutes*60
 const seconds=br?Math.ceil(forestBreakRemaining()):stopwatch?Math.floor(complete?forestSummary.seconds:elapsed):complete?0:Math.max(0,Math.ceil(total-elapsed))
 const fraction=complete?1:stopwatch?0:Math.max(0,Math.min(1,1-seconds/total))
 return {mode,stopwatch,complete,elapsed,total,seconds,fraction,forceHours:stopwatch||total>=3600,label:br?'Break remaining':stopwatch?'Elapsed time':'Time remaining'}
}
function forestSessions(){return Object.entries(extras()).filter(([k,v])=>k.startsWith('session-')&&v&&Number.isFinite(v.seconds)).map(([k,v])=>v)}
function forestSeconds(d,subject){return forestSessions().filter(s=>s.date===d&&(subject==null||s.subject===subject)).reduce((a,s)=>a+s.seconds,0)}
function forestTime(s){return s>0&&s<60?Math.floor(s)+'s':Math.floor(s/3600)+'h '+Math.floor(s%3600/60)+'m'}
function forestTarget(){return Number(extras().studyTarget)||180}
function forestElapsed(){
 if(!forestRun)return 0
 const elapsed=forestRun.elapsed+(forestRun.started?Math.max(0,Date.now()-forestRun.started)/1000:0)
 return forestRun.mode==='stopwatch'?elapsed:Math.min(forestRun.limit,elapsed)
}
function forestToggle(){
 if(!ready)return
 forestRestore()
 forestSummary=null
 document.getElementById('forestSummary')?.remove()
 if(forestBreak){
  if(forestBreak.started){forestBreak.left=forestBreakRemaining();forestBreak.started=0}
  else forestBreak.started=Date.now()
  forestPersist();forestUpdate();return
 }
 if(!forestRun){
  forestRun={id:crypto.randomUUID(),subject:forestSubject,activity:forestActivity,mode:forestMode,
   limit:forestMode==='stopwatch'?FOREST_STOPWATCH_LIMIT:forestMinutes*60,countdownMinutes:forestMinutes,
   elapsed:0,started:Date.now(),date:today(),start:new Date().toISOString(),goal:forestGoal,notes:forestNotes,topic:forestTopic,breakSeconds:0}
 }else if(forestRun.started){forestRun.elapsed=forestElapsed();forestRun.started=0}
 else forestRun.started=Date.now()
 forestPersist();forestUpdate()
}
function forestFinish(){
 if(forestBreak){forestEndBreak();return}
 if(!forestRun||!ready)return
 const s=Math.floor(forestElapsed()),r=forestRun
 if(!s)return
 forestRun=null
 forestMode=r.mode==='stopwatch'?'stopwatch':'countdown'
 if(s>0&&!extras()['session-'+r.id]){
  const end=r.mode==='stopwatch'?Date.now():r.started?Math.min(Date.now(),r.started+Math.max(0,r.limit-r.elapsed)*1000):Date.now()
  const record={date:r.date,subject:r.subject,seconds:s,start:r.start,finished:new Date(end).toISOString(),type:forestActivities.includes(r.activity)?r.activity:'Focus',mode:forestMode,topic:r.topic||'',breakSeconds:r.breakSeconds,goal:r.goal||'',notes:[r.goal,r.notes].filter(Boolean).join(' · ')}
  extras()['session-'+r.id]=record;forestSummary=record
  queueMicrotask(()=>window.RevisionHub?.sessionFinished(r.id,record))
 }
 forestPersist(r.id)
 if(typeof tab==='undefined'||![1,11,15].includes(tab))render()
 else{wsLiveUpdate();feedback('Session finished · '+wsDuration(s))}
}
function forestUpdate(){
 if(!ready)return
 forestRestore()
 const controls=document.getElementById('break-controls')
 if(controls)controls.classList.toggle('resting',!!forestBreak)
 if(forestBreak&&forestBreakRemaining()<=0){forestEndBreak();return}
 if(!forestBreak&&forestRun&&forestRun.mode!=='stopwatch'&&forestElapsed()>=forestRun.limit){forestFinish();return}
 const c=forestClock(),run=forestRun,br=forestBreak
 const t=document.getElementById('forestDigits'),label=document.getElementById('forestClockLabel')
 if(t){t.classList.toggle('long',c.forceHours);t.textContent=wsClockTime(c.seconds,c.forceHours);t.setAttribute('aria-label',c.label)}
 if(label)label.textContent=c.label.toUpperCase()
 const ring=document.getElementById('forestRing')
 if(ring)ring.style.setProperty('--angle',360*c.fraction+'deg')
 const btn=document.getElementById('forestStart')
 if(btn)btn.textContent=br?(br.started?'Pause break':'Resume break'):run?.started?'Pause':run?'Resume':'Start session'
 const live=document.getElementById('forestLive')
 if(live)live.textContent=br?'Break · study time paused':run?(run.started?'Focusing':'Paused')+' · '+forestTime(Math.floor(c.elapsed)):forestSummary?'Completed':'Ready to study'
 const subject=document.getElementById('forestCurrent')
 if(subject)subject.textContent=studySubjectName(run?.subject??(c.complete?forestSummary.subject:forestSubject))
 const finish=document.getElementById('forestFinish')
 if(finish){finish.disabled=!!br||!run||c.elapsed<1;finish.textContent='Finish & save'}
 for(const id of ['forestSubject','forestActivity','forestTopic','forestGoal','forestNotes']){
  const el=document.getElementById(id);if(el)el.disabled=!!run
 }
 for(const [id,mode] of [['forestModeCountdown','countdown'],['forestModeStopwatch','stopwatch']]){
  const el=document.getElementById(id);if(el){el.disabled=!!(run||br);el.setAttribute('aria-pressed',String(c.mode===mode))}
 }
 const duration=document.getElementById('forestDurationSetup')
 if(duration)duration.hidden=c.mode==='stopwatch'
 const durationInput=document.getElementById('forestMinutes')
 if(durationInput)durationInput.disabled=c.mode==='stopwatch'
}
let timerStamp='';
function updateClocks(){
 if(!ready)return;
 const stamp=Math.floor(Date.now()/1000);
 if(stamp===timerStamp)return;
 timerStamp=stamp;
 if(forestRun||forestBreak||tab===4){forestUpdate();window.missionFlipClock?.refresh();wsLiveUpdate()}
}
setInterval(updateClocks,250);
document.addEventListener('visibilitychange',updateClocks);
function forestTheme(){const a=extras().accent;document.documentElement.style.setProperty('--forest-accent',['#73977D','#0766ce','#c6a46a','#a3b18a','#10b981','#38bdf8','#a78bfa','#f59e0b'].includes(a)?a:'#73977D');document.body.classList.toggle('forest-compact',!!extras().compact)}
function forestCommand(){wsCommand()}
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&ready){e.preventDefault();const d=document.getElementById('forestModal');if(document.querySelector('dialog[open]'))return;forestCommand()}});

let hoursPeriod=7,hoursDate=null,hoursFilter='all';
function hoursEntries(){return Object.entries(extras()).filter(([k,v])=>k.startsWith('session-')&&v&&Number.isFinite(v.seconds)&&v.seconds>0&&typeof v.date==='string')}
function hoursSum(a){return a.reduce((n,[k,s])=>n+s.seconds,0)}
function hoursRange(a,b,subject){return hoursEntries().filter(([k,s])=>s.date>=a&&s.date<=b&&(subject==null||s.subject===subject))}
function hoursGoal(k,fallback){return Number(extras()['goal-'+k])||fallback}
function hoursWeek(d){return offset(d,-((new Date(d+'T00:00:00Z').getUTCDay()+6)%7))}
function hoursMonth(d){return d.slice(0,7)+'-01'}
function hoursMonthEnd(d){const x=new Date(d.slice(0,7)+'-01T00:00:00Z');x.setUTCMonth(x.getUTCMonth()+1);x.setUTCDate(0);return x.toISOString().slice(0,10)}
function hoursLocal(iso){if(!iso)return '';const d=new Date(iso);return Number.isFinite(+d)?new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kathmandu',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(d):''}
function hoursEditor(k){if(!ready)return;const s=extras()[k]||{},d=document.getElementById('forestModal');d.innerHTML='<form onsubmit="event.preventDefault();hoursSave(this,'+wsArg(k||'')+')"><h2>'+(k?'Edit':'Add')+' study session</h2><label>Subject<select name="subject">'+studySubjectOptions(s.subject??forestSubject)+'</select></label><label>Date<input name="date" type="date" required max="'+today()+'" value="'+(s.date||today())+'"></label><label>Start time (optional)<input name="start" type="time" value="'+hoursLocal(s.start)+'"></label><label>End time (optional)<input name="end" type="time" value="'+hoursLocal(s.finished)+'"></label><label>Active minutes (exclude breaks)<input name="minutes" type="number" min="0.01" max="1440" step="any" required value="'+(s.seconds?s.seconds/60:25)+'"></label><label>Session type<select name="kind">'+[...new Set(['Focus',...forestActivities,'Practice','Lecture','Other'])].map(n=>'<option '+(s.type===n?'selected':'')+'>'+n+'</option>').join('')+'</select></label><label>Notes<textarea name="notes" maxlength="1000">'+taskEsc(s.notes||'')+'</textarea></label><p id="hoursError" role="alert"></p><div class="row"><button type="button" onclick="this.closest(\'dialog\').close()">Cancel</button><button class="action">Save session</button></div></form>';d.showModal()}
function hoursSave(f,k){if(!ready)return;const old=extras()[k],v=n=>f.elements[n].value,date=v('date'),unchanged=old&&old.date===date&&v('start')===hoursLocal(old.start)&&v('end')===hoursLocal(old.finished),seconds=Math.round(Number(v('minutes'))*60),start=v('start')?new Date(date+'T'+v('start')+':00+05:45'):null,end=v('end')?new Date(date+'T'+v('end')+':00+05:45'):null;if(!Number.isFinite(seconds)||seconds<=0||seconds>86400||!date||date>today()||(!unchanged&&start&&end&&(+end<=+start||seconds>(+end-+start)/1000+59))){document.getElementById('hoursError').textContent='Check the date, times and active duration. End must follow start on the same day.';return}extras()[k||'session-'+crypto.randomUUID()]={...old,date,subject:Number(v('subject')),seconds,start:unchanged?old.start:start?.toISOString()||null,finished:unchanged?old.finished:end?.toISOString()||null,type:v('kind'),notes:v('notes')};save();document.getElementById('forestModal').close();render()}
function hoursDelete(k){if(ready&&confirm('Delete this study session?')){delete extras()[k];save();render()}}
function hoursGoals(i){if(!ready)return;const d=document.getElementById('forestModal'),fields=i==null?[['studyTarget','Daily',forestTarget()],['goal-week','Weekly',hoursGoal('week',1260)],['goal-month','Monthly',hoursGoal('month',5400)],['goal-semester','Semester',hoursGoal('semester',21600)]]:[['goal-day-'+i,'Daily',hoursGoal('day-'+i,30)],['goal-week-'+i,'Weekly',hoursGoal('week-'+i,210)]];d.innerHTML='<form onsubmit="event.preventDefault();hoursSaveGoals(this)"><h2>'+taskEsc(i==null?'Study goals':studySubjectName(i)+' targets')+'</h2>'+fields.map(([k,n,v])=>'<label>'+n+' target (minutes)<input name="'+k+'" type="number" min="1" max="525600" required value="'+v+'"></label>').join('')+(i==null?'<label>Semester start<input name="semesterStart" type="date" max="'+today()+'" required value="'+(extras().semesterStart||'2026-09-01')+'"></label>':'')+'<button class="action">Save targets</button></form>';d.showModal()}
function hoursSaveGoals(f){for(const [k,v] of new FormData(f))extras()[k]=k==='semesterStart'?v:Number(v);save();document.getElementById('forestModal').close();render()}
function hoursReport(n){const d=today(),start=n===7?hoursWeek(d):hoursMonth(d),quote=v=>'"'+String(v??'').replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"',rows=[['Subject','Date','Start (Nepal)','End (Nepal)','Active minutes','Type','Notes','Topic','Break seconds'],...hoursRange(start,d).map(([k,s])=>[studySubjectName(s.subject),s.date,hoursLocal(s.start),hoursLocal(s.finished),s.seconds/60,s.type||'Focus',s.notes,s.topic,s.breakSeconds])],blob=new Blob([rows.map(r=>r.map(quote).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='mission-study-'+start+'-to-'+d+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}

let forestBreak=null;
function forestEdit(m){if(forestTimerMode()==='stopwatch')return;if(!Number.isFinite(m)||m<1||m>720)return;const limit=Math.round(m*60);if(forestRun&&limit<=forestElapsed()){alert('Choose a duration longer than the elapsed study time.');return}forestMinutes=limit/60;if(forestRun){forestRun.limit=limit;forestRun.countdownMinutes=forestMinutes}else forestSummary=null;const input=document.getElementById('forestMinutes');if(input)input.value=forestMinutes;forestPersist();forestUpdate()}
function forestAdd(m){if(forestTimerMode()==='stopwatch')return;forestEdit((forestRun?forestRun.limit/60:forestMinutes)+m)}
function forestBreakRemaining(){return Math.max(0,forestBreak.left-(forestBreak.started?(Date.now()-forestBreak.started)/1000:0))}
function forestStartBreak(m){if(forestBreak)return;if(forestRun?.started){forestRun.elapsed=forestElapsed();forestRun.started=0}forestBreak={left:m*60,total:m*60,started:Date.now()};forestPersist();forestUpdate()}
function forestEndBreak(){if(!forestBreak)return;if(forestRun)forestRun.breakSeconds=(forestRun.breakSeconds||0)+Math.round(Math.max(0,forestBreak.total-forestBreakRemaining()));forestBreak=null;forestPersist();forestUpdate()}
function forestReset(){if((forestRun||forestBreak)&&!confirm('Reset and discard unsaved study time?'))return;forestRun=null;forestBreak=null;forestSummary=null;document.getElementById('forestSummary')?.remove();forestPersist();forestUpdate()}

let forestGoal='',forestTopic='',forestNotes='',forestSummary=null,forestRestoredOwner=null;
let appliedTimer=null
function forestPersist(finished=null){
 if(!ready||!owner)return
 if(!forestRun&&!forestBreak&&!finished&&!records.liveTimer?.run&&!records.liveTimer?.break)return
 const parent=pending.liveTimer ? pending.liveTimer.parent : records.liveTimer?.id||null
 const value=structuredClone({id:crypto.randomUUID(),parent,mode:forestTimerMode(),run:forestRun,break:forestBreak,finished})
 appliedTimer=value.id
 records.liveTimer=pending.liveTimer=value
 checkpointTimer()
 // Include the history entry and the stopped timer in one conditional write.
 save()
}
function forestRestore(){
 if(!ready||!owner)return
 const initial=forestRestoredOwner!==owner
 forestRestoredOwner=owner
 const value=records.liveTimer
 if(!initial&&appliedTimer===(value?.id||null))return
 appliedTimer=value?.id||null
 if(initial){forestMinutes=studyDefaultMinutes();forestMode='countdown'}
 let x=value&&structuredClone(value)
 const key='m380.focus.'+owner
 if(!value&&initial){
  try{x=JSON.parse(localStorage.getItem(key)||'null')}catch{}
 }
 forestRun=forestBreak=null
 forestSummary=value?.finished?extras()['session-'+value.finished]||null:null
 if(forestSummary)forestMode=forestSummary.mode==='stopwatch'?'stopwatch':'countdown'
 else if(x?.break&&x.mode==='stopwatch')forestMode='stopwatch'
 if(x?.run&&typeof x.run.id==='string'&&Number.isFinite(x.run.limit)&&!extras()['session-'+x.run.id]){
  forestRun=x.run
  forestSubject=x.run.subject
  forestActivity=forestActivities.includes(x.run.activity)?x.run.activity:'Studying'
  forestMode=x.run.mode==='stopwatch'?'stopwatch':'countdown'
  forestMinutes=forestMode==='stopwatch'?(Number.isFinite(x.run.countdownMinutes)&&x.run.countdownMinutes>=1&&x.run.countdownMinutes<=720?x.run.countdownMinutes:studyDefaultMinutes()):x.run.limit/60
  forestTopic=x.run.topic||''
  forestGoal=x.run.goal||''
  forestNotes=x.run.notes||''
 }
 if(x?.break&&Number.isFinite(x.break.left))forestBreak=x.break
 if(!value&&initial&&(forestRun||forestBreak)){
  forestPersist()
  try{if(localStorage.getItem('m380.timer.pending.'+owner))localStorage.removeItem(key)}catch{}
 }
 if(initial&&(forestRun||forestBreak))tab=4
 // Only retire a legacy copy once its own session has been accounted for.
 if(initial&&value){
  try{
   const old=JSON.parse(localStorage.getItem(key)||'null')
   if(old?.run?.id && (old.run.id===forestRun?.id||extras()['session-'+old.run.id]))localStorage.removeItem(key)
   else if(old?.run?.id&&!forestRun&&!forestBreak&&Number.isFinite(old.run.limit)&&
      confirm('A study timer from before live sync is still on this device. Restore it with its original start time?')){
    forestRun=old.run
    forestBreak=old.break||null
    forestSubject=forestRun.subject
    forestMode=forestRun.mode==='stopwatch'?'stopwatch':'countdown'
    forestMinutes=forestMode==='stopwatch'?(Number.isFinite(forestRun.countdownMinutes)&&forestRun.countdownMinutes>=1&&forestRun.countdownMinutes<=720?forestRun.countdownMinutes:studyDefaultMinutes()):forestRun.limit/60
    forestActivity=forestActivities.includes(forestRun.activity)?forestRun.activity:'Studying'
    forestTopic=forestRun.topic||''
    forestGoal=forestRun.goal||''
    forestNotes=forestRun.notes||''
    tab=4
    forestPersist()
    if(localStorage.getItem('m380.timer.pending.'+owner))localStorage.removeItem(key)
   }
  }catch{}
 }
}
function forestStudyStreak(){const dates=new Set(forestSessions().filter(x=>x.seconds>0).map(x=>x.date));let d=dates.has(today())?today():offset(today(),-1),n=0;while(dates.has(d)){n++;d=offset(d,-1)}return n}


