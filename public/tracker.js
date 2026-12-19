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
const glyphs=[
'M3 10L12 3L21 10V21H15V14H9V21H3Z',
'M4 5H10Q12 5 12 7Q12 5 14 5H21V20H14L12 21L10 20H3V5Z M12 7V21',
'M3 6L5 8L9 3M12 6H21M3 16L5 18L9 13M12 16H21',
'M4 5H20V21H4ZM4 10H20M8 3V7M16 3V7M9 15L11 17L15 13']
function go(i){calendarOpen=false;calendarMonth=null;tab=i;day=today();render();scrollTo(0,0)}
function navigation(){
 document.body.dataset.page=tab
 if(tab!==3)$('#welcome').innerHTML=''
 $('nav').innerHTML=[3,0,1,2,4,8,5,6,7].map((i,k)=>`<button class="${i===tab?'on':''}" onclick="go(${i})"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${glyphs[k]||'M12 8v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18'}"/></svg>${['Today','Syllabus','Tasks','Exams','Focus','Study Hours','Classroom','AI Tools Hub','Achievements'][k]}</button>`).join('')
}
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
let calendarOpen=false, calendarMonth=null
function toggleCalendar(){calendarOpen=!calendarOpen;calendarMonth=day;render()}
function pickDate(d){day=d;calendarOpen=false;calendarMonth=null;render()}
function browseCalendar(n){const [a,,len]=monthFor(calendarMonth||day);calendarMonth=offset(a,n<0?-1:len);render()}
function monthly(exams){
 const [a,title,len,bs]=monthFor(calendarMonth||day),pad=new Date(a).getUTCDay()
 const cells=Array.from({length:len},(_,i)=>{const d=offset(a,i),e=exams.filter(x=>x.d===d),holiday=holidays[d],event=holiday||festivals[d],sat=new Date(d).getUTCDay()===6
 return '<button class="calday '+(sat||holiday?'off ':'')+(d===today()?'today ':'')+'" aria-pressed="'+(day===d)+'" aria-label="'+fmt(d,{weekday:'long',month:'long',day:'numeric',year:'numeric'})+(event?' · '+event:'')+(e.length?' · '+e.map(x=>names[x.i]).join(', '):'')+'" onclick="pickDate(\''+d+'\')"><strong>'+(bs?i+1:+d.slice(-2))+'</strong><small>'+fmt(d,{month:'short',day:'numeric'})+'</small><span class="calmarks">'+(e.length?'<i class="examdot"></i>':'')+(event?'<i class="eventdot"></i>':'')+'</span></button>'}).join('')
 const panel='<div class="monthcal"><div class="row calhead"><button aria-label="Previous month" onclick="browseCalendar(-1)">‹</button><div class="grow"><h2>'+title+'</h2><small>'+fmt(a,{month:'short',day:'numeric'})+' – '+fmt(offset(a,len-1),{month:'short',day:'numeric',year:'numeric'})+(bs?'':' · AD calendar')+'</small></div><button aria-label="Next month" onclick="browseCalendar(1)">›</button></div><div class="calgrid" data-month="'+a+'">'+['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(x=>'<span class="weekday">'+x+'</span>').join('')+'<span></span>'.repeat(pad)+cells+'</div><div class="row wrap calfoot"><small><i class="examdot"></i> Exam &nbsp; <i class="eventdot"></i> Festival / holiday</small><button onclick="pickDate(today())">Today</button><a href="https://www.hamropatro.com/calendar/2083/9" target="_blank" rel="noopener">Hamro Patro ↗</a></div></div>'; 
 const [start,month,,isBS]=monthFor(day),bsDate=isBS?month.split(' ')[0]+' '+((Date.parse(day)-Date.parse(start))/86400000+1)+', '+month.split(' ')[1]:'';
 return '<div class="schedulepicker"><div class="row"><div class="grow"><small>YOUR SCHEDULE</small><h2>'+fmt(day,{weekday:'long',month:'short',day:'numeric'})+'</h2><p>'+bsDate+'</p></div><button class="calendartrigger" aria-label="Toggle monthly calendar" aria-expanded="'+calendarOpen+'" onclick="toggleCalendar()">▦ '+(calendarOpen?'⌃':'⌄')+'</button></div><div class="row datecontrols"><button aria-label="Previous day" onclick="pickDate(offset(day,-1))">‹</button><button class="grow" onclick="pickDate(today())">Today</button><button aria-label="Next day" onclick="pickDate(offset(day,1))">›</button></div>'+(calendarOpen?panel:'')+'</div><div class="selecteddate"><strong>'+' '+'</strong>'+(holidays[day]||festivals[day]?'<p>'+ (holidays[day]||festivals[day])+'</p>':'')+'</div>'
}

function agenda(){
 const w=new Date(day).getUTCDay(),now=clock(),current=day===today(),list=holidays[day]?[]:classes(w)
 const exams=state.exams.flatMap((set,j)=>set.map((d,i)=>({d,j,i}))).filter(x=>x?.d).sort((a,b)=>a.d.localeCompare(b.d))
 const next=exams.find(x=>x.d>=today()),active=list.findIndex(([a,b])=>now<b)
 const routine=[['06:00','Breakfast','Milk and sattu'],['10:00','Lunch','Dal, bhat and tarkari'],['15:30',w&&w<6?'Home · Assignments and notes':'Assignments and notes',''],...w===6?[]:[['16:30','Pre-workout','Egg, soya chunks, banana and coffee'],['17:20','Gym','Until 18:50']],['20:00','Dinner and study',([0,3,5].includes(w)?'Chicken · ':'')+'Revision at 21:45 · Finish at 23:00']]
 const todo=tasks()
 $('#welcome').innerHTML=`<div class="intro row wrap"><div class=grow><p>${fmt(today(),{weekday:'long',month:'long',day:'numeric'})} · Nepal time</p><h1>Good ${now<'12'?'morning':now<'17'?'afternoon':'evening'}, Aashish</h1></div>
 ${next?`<button class=next onclick="exam=${next.j};go(2)"><span>${types[next.j]} · ${fmt(next.d,{month:'short',day:'numeric'})}</span><strong>${names[next.i]} · ${next.d===today()?'Today':(Date.parse(next.d)-Date.parse(today()))/86400000+' days left'}</strong></button>`:''}</div>
 `;return forestDashboard(exams)+`<div class=agenda><section>
 <div class=row><div class=grow><h2>College routine</h2><p>CE-III · Morning · Fall 2026</p></div><div class=groups>${['A','B'].map(g=>`<button aria-label="Group ${g}" aria-pressed="${(state.group||'A')===g}" onclick="state.group='${g}';save();render()">${g}</button>`).join('')}</div></div>
 ${monthly(exams)}
 ${exams.filter(x=>x.d===day).map(x=>`<div class=alert>${names[x.i]} · ${types[x.j]} ${x.j===0?'12:00–15:00':''}</div>`).join('')}
 ${list.map(([a,b,t,info,c],i)=>`<div class="slot ${info?'':'pause'} ${current&&active===i?'live':''}" style="--tone:${c||'#94a9bc'}"><time>${a}<small>${b}</small></time><div class=grow><strong>${t}</strong>${info?`<p>${info}</p>`:''}</div>${current&&active===i?`<b>${now<a?'Next':'Now'}</b>`:''}</div>`).join('')||'<div class=free>'+(holidays[day]?'Public holiday · confirm college notice':'No classes scheduled')+'</div>'}
 </section><div><section class=personal><div class=row><h2 class=grow>Daily routine</h2><small>${current?'Today':fmt(day,{weekday:'long'})}</small></div>
 ${routine.map(([time,t,note])=>`<div class=habit><time>${time}</time><div>${t}<p>${note}</p></div></div>`).join('')}
 <button class=tasklink onclick="tab=1;render();scrollTo(0,0)">View tasks <span>${todo.filter(t=>t[1]).length} / ${todo.length} done</span></button></section></div></div>`
}
let last=''
setInterval(()=>{let stamp=today()+clock();if(stamp!==last){if(last&&day===last.slice(0,10))day=today();last=stamp;if(ready&&tab===3)render()}},15000)
;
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
 $('#sync').textContent=msg
 $('#sync').classList.toggle('pending',alert)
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
function refresh(){
 const open=Array.from(document.querySelectorAll('details'),d=>d.open)
 state=decode(records)
 render()
 document.querySelectorAll('details').forEach((d,i)=>{if(i<open.length)d.open=open[i]})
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
      if(old&&!localStorage.getItem('m380.imported')){
       const previous=encode(JSON.parse(old))
       for(const [k,v] of Object.entries(previous))if(!(k in remote.records)&&!(k in pending))pending[k]=v
       cache()
       legacy=true
      }
     }catch{$('#warn').textContent='Could not read old progress on this device.'}
    }
    const next={...remote.records,...pending}
    const changed=!same(next,records)
    if(ready&&changed&&$('#view form input[name=task]')?.value&&!Object.keys(pending).length){status('Update waiting');return}
    records=next
    revision=remote.revision
    if(!ready||changed)refresh()
    ready=true
    $('#view').inert=false
    $('#warn').querySelector('a')?.remove()
   }
   if(!Object.keys(pending).length){
    if(legacy){try{localStorage.setItem('m380.imported','yes')}catch{} legacy=false}
    status('✓ Synced')
    return
   }
   const patch={...pending}
   const res=await accountFetch('/api/progress',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({owner,revision,patch}),keepalive:JSON.stringify(patch).length<50000,signal:AbortSignal.timeout(12000)})
   if(res.status===409)continue
   if(!res.ok)throw Error()
   revision=(await res.json()).revision
   for(const k in patch)if(same(patch[k],pending[k]))delete pending[k]
   cache()
   if(!Object.keys(pending).length){if(legacy){try{localStorage.setItem('m380.imported','yes')}catch{}legacy=false}status('✓ Synced');return}
  }
  throw Error()
 }catch{
  status('Retry sync',true)
  if(!ready)$('#warn').innerHTML='<a href="/">Reload to reconnect</a>'
 }finally{busy=false}
}
function startSync(){
 base=structuredClone(state)
 $('#view').inert=true
 syncNow()
 addEventListener('online',syncNow)
 addEventListener('focus',syncNow)
 setInterval(()=>{if(!document.hidden)syncNow()},20000)
}
;
const $=s=>document.querySelector(s),names=['Calculus II','DBMS','Operating Systems','Computer Graphics','Digital Logic','Java'],full=[names[0],'Database Management System',...names.slice(2,5),'Advanced Programming with Java'],codes=['MTH 210','CMP 222','CMP 232','CMP 234','ELX 110','CMP 228'],colors=['#b599ff','#62b7ff','#ffbe70','#55e6b4','#ff90a6','#88d4f4'],icons=['∫','▤','⚙','◇','01','☕'],today=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Kathmandu'}),types=['Unit test','Pre-board','University board']
let state={done:{},tasks:{},exams:[['2026-12-28','2026-12-29','2026-12-31','2027-01-01','2027-01-04','2027-01-05'],[],[]]},tab=3,s=3,day=today(),exam=0
const unit=(i,j)=>i===0&&j===5?7:j+1,keys=data.map((a,i)=>a.map((u,j)=>u.slice(1).map((_,k)=>i+'-'+j+'-'+k))),count=a=>a.filter(k=>state.done[k]).length,pct=(n,t)=>Math.round(1000*n/t)/10,rem=a=>pct(a.length-count(a),a.length)+'%',escapeText=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;'),bar=a=>'<div class=bar><i style="width:'+pct(count(a),a.length)+'%"></i></div>'
function render(){
const oldCal=document.querySelector('.calgrid'),oldScroll=oldCal?.scrollLeft,oldMonth=oldCal?.dataset.month;
let all=keys.flat(2),n=count(all)
$('#total').textContent=rem(all)+' remaining'
$('#stats').textContent=n+' of '+all.length+' topics complete  ·  '+(all.length-n)+' left across 6 subjects'
$('#fill').style.width=pct(n,all.length)+'%'
navigation()
forestTheme()
$('#view').innerHTML=tab===0?syllabus():tab===1?daily():tab===2?dates():tab===4?forestFocus():tab===5?classroomView():tab===6?aiHub():tab===7?achievementPage():tab===8?hoursPage():agenda()
const newCal=document.querySelector('.calgrid');if(newCal){if(oldMonth===newCal.dataset.month&&oldScroll!=null)newCal.scrollLeft=oldScroll;else {const selected=newCal.querySelector('[aria-pressed=true]');if(selected)newCal.scrollLeft=selected.offsetLeft-newCal.offsetLeft-newCal.clientWidth/2+selected.offsetWidth/2;}}
if(tab===0){let a=$('.subject.on');a.parentElement.scrollLeft=a.offsetLeft-a.parentElement.offsetLeft-10}
}
function syllabus(){
let a=keys[s].flat()
return `<div class=grid><div><h2>My subjects</h2><article>${names.map((t,i)=>{let b=keys[i].flat();return `<button class="subject ${i===s?'on':''}" style="--c:${colors[i]}" onclick="s=${i};render()"><span class=icon>${icons[i]}</span><div class=grow><strong>${t}</strong>${bar(b)}</div><small><b>${rem(b)}</b><br>left</small></button>`}).join('')}</article></div>
<section><div class=row><span class=grow><small>${codes[s]} · ${data[s].length} units</small><h2>${full[s]}</h2></span><a target=_blank rel=noopener href="${sources[s]}">Source ↗</a></div>
<div class=bar style="height:7px;margin-top:16px"><i style="width:${pct(count(a),a.length)}%"></i></div>
<div class=row><small class=grow>${count(a)} / ${a.length} complete</small><b>${rem(a)} left</b></div>
${data[s].map(([title,...items],j)=>{let b=keys[s][j],u=unit(s,j);return `<details ${j===0?'open':''}><summary><code>${String(u).padStart(2,'0')}</code><span class=grow>${title}</span><small>${count(b)}/${b.length} · ${rem(b)} left</small></summary>${items.map((t,k)=>`<label><input type=checkbox ${state.done[b[k]]?'checked':''} onchange="toggleTopic('${b[k]}',this.checked)"><code>${u}.${k+1}</code><span>${t}</span></label>`).join('')}</details>`}).join('')}
<p style="margin-top:16px">Nested material is grouped by section. ${['The outline labels partial differential equations as Unit VII after V.','Section numbers combine each unit and its item number.','Bullets are numbered in order. Threads is shown as 2.4 because the outline repeats 2.3.','','Section numbers follow the order of the course outline.',''][s]}</p></section></div>`
}
function toggleTopic(key,value){let list=[...document.querySelectorAll('details')].map(x=>x.open),y=scrollY;state.done[key]=value;save();render();document.querySelectorAll('details').forEach((x,i)=>x.open=list[i]);scrollTo(0,y)}
function tasks(){return state.tasks[day]??=defaults()}
function daily(){return taskPage()}
function dates(){return `<section><div class="row wrap"><h2 class=grow>Exam schedule</h2><select aria-label="Exam type" onchange="exam=this.selectedIndex;render()">${types.map((v,i)=>'<option '+(exam===i?'selected':'')+'>'+v+'</option>').join('')}</select></div><p>${exam===0?'12 PM – 3 PM · Nepal time':'Add dates when announced'}</p>${names.map((t,i)=>{let d=state.exams[exam][i]||'',days=(Date.parse(d)-Date.parse(today()))/86400000;return `<div class="line row wrap"><div class=grow><strong>${t}</strong><p>${rem(keys[i].flat())} of course left</p></div><b>${!d?'Unscheduled':days<0?'Past':days===0?'Today':days+'d left'}</b><input type=date aria-label="${t} date" value="${d}" onchange="state.exams[exam][${i}]=this.value;save();render()"></div>`}).join('')}</section>`}
startSync()

let focusDuration=1500,focusLeft=1500,focusEnd=0,focusMode='timer',focusLast=''
function focusView(){return '<section id="focusroom"><div class="row wrap"><h2 class="grow">Focus room</h2><button onclick="focusMode=focusMode===\'timer\'?\'clock\':\'timer\';render()">'+(focusMode==='timer'?'Live clock':'Study timer')+'</button><button onclick="focusFullscreen()">Fullscreen</button></div><div class="focuscenter"><p class="tag">'+(focusMode==='timer'?'FOCUS SESSION':'NEPAL TIME')+'</p><div id="flipdigits" class="flipdigits"></div><p id="focusstatus">Stay focused. One session at a time.</p>'+(focusMode==='timer'?'<div class="row wrap focuscontrols"><button onclick="focusSet(25)">25 min</button><button onclick="focusSet(50)">50 min</button><button onclick="focusSet(5)">5 min break</button><input id="focuscustom" type="number" min="1" max="720" value="25" aria-label="Custom minutes"><button onclick="focusSet(Number(document.getElementById(\'focuscustom\').value))">Set</button></div><div class="row focuscontrols"><button class="action" id="focusstart" onclick="focusToggle()">Start focus</button><button onclick="focusSet(focusDuration/60)">Reset</button></div>':'')+'</div></section>'}
function focusSet(m){if(!Number.isFinite(m)||m<1||m>720)return;focusDuration=Math.round(m*60);focusLeft=focusDuration;focusEnd=0;focusTick()}
function focusToggle(){if(focusEnd){focusLeft=Math.max(0,Math.ceil((focusEnd-Date.now())/1000));focusEnd=0}else{if(!focusLeft)focusLeft=focusDuration;focusEnd=Date.now()+focusLeft*1000}focusTick()}
function focusFullscreen(){if(document.getElementById('forestDigits')&&window.missionFlipClock){window.missionFlipClock.open();return}const el=document.getElementById('focusroom');if(document.fullscreenElement)document.exitFullscreen?.();else el?.requestFullscreen?.().catch(()=>{})}
function focusTick(){if(focusEnd){focusLeft=Math.max(0,Math.ceil((focusEnd-Date.now())/1000));if(!focusLeft){focusEnd=0;try{const a=new AudioContext(),o=a.createOscillator(),g=a.createGain();o.connect(g);g.connect(a.destination);g.gain.value=.12;o.frequency.value=660;o.start();o.stop(a.currentTime+.5);o.onended=()=>a.close()}catch{}}}const el=document.getElementById('flipdigits');if(!el)return;const p=n=>String(n).padStart(2,'0');const vals=focusMode==='clock'?new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kathmandu',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).format(new Date()).split(':'):[p(Math.floor(focusLeft/60)),p(focusLeft%60)];if(el.dataset.value!==vals.join(':')){el.dataset.value=vals.join(':');el.innerHTML=vals.map(v=>'<span class="flipnumber">'+v+'</span>').join('<span class="flipcolon">:</span>')}const btn=document.getElementById('focusstart');if(btn)btn.textContent=focusEnd?'Pause':focusLeft===focusDuration?'Start focus':'Resume';const st=document.getElementById('focusstatus');if(st)st.textContent=focusMode==='clock'?'Stay present. Stay focused.':!focusLeft?'Session complete. Take a break.':focusEnd?'Focus session in progress':'Stay focused. One session at a time.'}
setInterval(focusTick,150)

function classroomView(){return '<section class="classroom-panel"><h2>Google Classroom</h2><div class="classroom-actions"><button onclick="classroomConnect()">Connect college account</button><button onclick="classroomRefresh()">Refresh</button><button onclick="classroomDisconnect()">Disconnect</button></div><p id="classroomStatus">Read-only access. Connect your college Google account.</p><input type="search" placeholder="Search courses and materials" aria-label="Search Classroom" oninput="classroomDraw(this.value)" style="width:100%;margin:15px 0"><button id="pendingToggle" aria-pressed="false" onclick="classroomPending()">Pending assignments</button><div id="classroomResults"></div></section>'}

function studyOverview(exams){
 const a=state.tasks[today()]||defaults(),done=a.filter(t=>t[1]).length,all=keys.flat(2),n=count(all),week=Array.from({length:7},(_,i)=>{const d=offset(today(),i-6);return {d,n:(state.tasks[d]||[]).filter(t=>t[1]).length}}),sum=week.reduce((s,x)=>s+x.n,0),max=Math.max(1,...week.map(x=>x.n)),next=exams.find(x=>x.d>=today());
 return `<div class="study-metrics"><section><small>Today</small><strong>${done} / ${a.length}</strong><p>Daily tasks completed</p><div class="study-ring" style="--progress:${a.length?100*done/a.length:0}%"></div></section><section><small>Semester progress</small><strong>${pct(n,all.length)}%</strong><p>${n} of ${all.length} topics complete</p></section><section><small>This week</small><strong>${sum}</strong><p>Completed tasks · last 7 days</p></section><section><small>Next exam</small><strong class="exam-value">${next?names[next.i]:'Not scheduled'}</strong><p>${next?fmt(next.d,{month:'short',day:'numeric'}):'Add an exam date'}</p></section></div><div class="study-panels"><section><div class="row"><h2 class="grow">Last 7 days</h2><b>${sum} tasks</b></div><div class="study-chart">${week.map(x=>`<button title="${x.d}: ${x.n} completed" onclick="go(1);day='${x.d}';render()"><small>${x.n}</small><div class="study-track"><i style="height:${100*x.n/max}%"></i></div><small>${fmt(x.d,{weekday:'short'})}</small></button>`).join('')}</div></section><section><div class="row"><h2 class="grow">Today's tasks</h2><button class="textlink" onclick="go(1)">View all</button></div>${a.slice(0,5).map((t,i)=>`<label class="study-task"><input type="checkbox" ${t[1]?'checked':''} onchange="day=today();tasks()[${i}][1]=this.checked;save();render()"><span>${escapeText(t[0])}</span></label>`).join('')||'<p>No tasks planned.</p>'}<button class="study-start" onclick="go(4)">▶ Start focus</button></section></div>`
}

function taskEsc(v){return String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")}
function taskMeta(t){return t[3]||{title:t[0].replace(/^\d\d:\d\d /,''),time:t[0].match(/^\d\d:\d\d/)?.[0]||'20:00',category:'Personal',priority:'Medium'}}
function orderedTasks(){return tasks().map((t,i)=>({t,i,m:taskMeta(t)})).sort((a,b)=>(a.m.order??999999)-(b.m.order??999999)||a.t[0].localeCompare(b.t[0]))}
function taskPage(){const a=orderedTasks(),n=a.filter(x=>x.t[1]).length;return `<section class="task-page"><div class="row wrap"><div class="grow"><h2>Daily plan</h2><p>${n} of ${a.length} complete · Nepal time</p></div><input aria-label="Plan date" type="date" value="${day}" onchange="if(this.value){day=this.value;render()}"><button class="action" onclick="taskEditor()">+ Add task</button></div><div class="bar"><i style="width:${a.length?100*n/a.length:0}%"></i></div>${a.map(({t,i,m})=>`<div class="task-item"><input type="checkbox" aria-label="Complete task" ${t[1]?'checked':''} onchange="tasks()[${i}][1]=this.checked;save();render()"><div class="grow"><strong class="${t[1]?'task-done':''}">${taskEsc(m.title)}</strong><div class="task-tags"><span>${taskEsc(m.time)}</span><span>${taskEsc(m.category)}</span><span class="priority-${['High','Medium','Low'].includes(m.priority)?m.priority:'Medium'}">${taskEsc(m.priority)}</span>${m.subject?'<span>'+taskEsc(m.subject)+'</span>':''}${m.duration?'<span>'+taskEsc(m.duration)+' min</span>':''}</div>${m.description?'<p>'+taskEsc(m.description)+'</p>':''}${m.deadline?'<p>Due '+taskEsc(m.deadline)+'</p>':''}${(m.subtasks||[]).map((s,j)=>`<label class="subtask"><input type="checkbox" ${s.done?'checked':''} onchange="tasks()[${i}][3].subtasks[${j}].done=this.checked;save();render()"><span>${taskEsc(s.text)}</span></label>`).join('')}</div><div class="task-actions"><button onclick="taskEditor(${i})">Edit</button><button aria-label="Move up" onclick="taskMove(${i},-1)">↑</button><button aria-label="Move down" onclick="taskMove(${i},1)">↓</button><button aria-label="Delete task" onclick="if(confirm('Delete this task?')){tasks().splice(${i},1);save();render()}">×</button></div></div>`).join('')||'<p>No tasks planned for this date.</p>'}</section>`}
function taskMove(i,delta){const a=orderedTasks(),p=a.findIndex(x=>x.i===i),q=p+delta;if(q<0||q>=a.length)return;[a[p],a[q]]=[a[q],a[p]];a.forEach((x,j)=>x.t[3]={...x.m,order:j});save();render()}
let taskEdit=null;
function taskEditor(i){if(!ready)return;const t=i==null?null:tasks()[i],m=t?taskMeta(t):{},d=document.getElementById('taskModal');taskEdit=t?{date:day,id:t[2]}:null;const cats=[...new Set(['College','Work','Personal','Gym','Learning',...Object.values(state.tasks).flat().map(t=>t[3]?.category).filter(Boolean)])];d.innerHTML=`<form onsubmit="event.preventDefault();taskSubmit(this)"><div class="row"><div class="grow"><h2>${t?'Edit task':'Create task'}</h2><p>Plan your time and priorities.</p></div><button type="button" onclick="this.closest('dialog').close()">×</button></div><label>Task title<input name="titleText" required maxlength="200" value="${taskEsc(m.title)}" placeholder="What do you need to do?"></label><div class="task-form-grid"><label>Start date<input name="startDate" type="date" required value="${day}"></label><label>Start time<input name="startTime" type="time" required value="${taskEsc(m.time||'20:00')}"></label></div><details ${t?'open':''}><summary>More options · category, priority, subtasks</summary><label>Description<textarea name="description" maxlength="3000">${taskEsc(m.description)}</textarea></label><div class="task-form-grid"><label>Category<select name="category">${cats.map(c=>`<option ${c===(m.category||'Personal')?'selected':''}>${taskEsc(c)}</option>`).join('')}</select></label><label>Custom category<input name="customCategory" maxlength="60" placeholder="Optional new category"></label><label>Subject<select name="subject"><option value="">None</option>${names.map(n=>`<option ${m.subject===n?'selected':''}>${taskEsc(n)}</option>`).join('')}</select></label><label>Priority<select name="priority">${['High','Medium','Low'].map(p=>`<option ${p===(m.priority||'Medium')?'selected':''}>${p}</option>`).join('')}</select></label><label>Deadline<input type="date" name="deadline" value="${taskEsc(m.deadline)}"></label><label>Estimated minutes<input type="number" name="duration" min="1" max="1440" value="${taskEsc(m.duration)}"></label><label>Reminder (minutes before)<input type="number" name="reminder" min="0" max="10080" value="${taskEsc(m.reminder)}" placeholder="None"></label><label>Repeat<select name="repeat"><option value="none">Does not repeat</option><option value="daily">Daily for 7 days</option><option value="weekly">Weekly for 4 weeks</option></select></label></div><label>Subtasks · one per line<textarea name="subtasks" maxlength="3000">${taskEsc((m.subtasks||[]).map(s=>s.text).join('\n'))}</textarea></label><label>Additional notes<textarea name="notes" maxlength="3000">${taskEsc(m.notes)}</textarea></label></details><div class="row"><button type="button" onclick="this.closest('dialog').close()">Cancel</button><button class="action grow">${t?'Save changes':'Add task'}</button></div></form>`;d.showModal();d.querySelector('[name=titleText]').focus()}
function taskSubmit(f){if(!ready)return;const v=n=>f.elements[n].value, title=v('titleText').trim(),date=v('startDate');if(!title)return;if(v('deadline')&&v('deadline')<date){alert('Deadline must not be before the start date.');return}const old=taskEdit?(state.tasks[taskEdit.date]||[]).find(t=>t[2]===taskEdit.id):null;if(taskEdit&&!old){alert('This task changed on another device. Reopen it.');return}const m={title,time:v('startTime'),category:v('customCategory').trim()||v('category'),subject:v('subject'),priority:v('priority'),description:v('description'),deadline:v('deadline'),duration:v('duration'),reminder:v('reminder'),notes:v('notes'),subtasks:v('subtasks').split('\n').map(s=>s.trim()).filter(Boolean).map(text=>({text,done:old?.[3]?.subtasks?.find(s=>s.text===text)?.done||false}))};if(old?.[3]?.order!=null)m.order=old[3].order;if(old){const list=state.tasks[taskEdit.date];list.splice(list.indexOf(old),1)}const repeat=old?'none':v('repeat'),total=repeat==='daily'?7:repeat==='weekly'?4:1;for(let i=0;i<total;i++){const d=offset(date,i*(repeat==='weekly'?7:1)),list=state.tasks[d]??=defaults();list.push([m.time+' '+title,old?.[1]||false,old?.[2]||crypto.randomUUID(),{...m,deadline:m.deadline?offset(m.deadline,i*(repeat==='weekly'?7:1)):''}])}day=date;save();document.getElementById('taskModal').close();render()}
const taskReminded=new Set();setInterval(()=>{if(!ready)return;const d=today(),now=clock();for(const t of state.tasks[d]||[]){const m=t[3];if(!m||t[1]||m.reminder===''||m.reminder==null)continue;const mins=s=>Number(s.slice(0,2))*60+Number(s.slice(3,5));const delta=mins(m.time)-mins(now),key=d+t[2];if(delta>=0&&delta<=Number(m.reminder)&&!taskReminded.has(key)){taskReminded.add(key);const el=document.createElement('div');el.className='task-toast';el.textContent='Reminder: '+m.title+' at '+m.time;document.body.append(el);setTimeout(()=>el.remove(),12000)}}},30000);

function extras(){return state.extras??={}}
function setExtra(k,v){extras()[k]=v;save();render()}
const aiDefaults=[{id:'chatgpt',name:'ChatGPT',url:'https://chatgpt.com/',domain:'chatgpt.com',desc:'Brainstorm, explain concepts, write and code.',cats:['Writing','Coding','Learning','Productivity']},{id:'claude',name:'Claude',url:'https://claude.ai/',domain:'claude.ai',desc:'Analyze documents, reason through problems and write.',cats:['Writing','Coding','Research']},{id:'gemini',name:'Google Gemini',url:'https://gemini.google.com/',domain:'gemini.google.com',desc:'Explore ideas, learn and research with multimodal assistance.',cats:['Learning','Research','Productivity']},{id:'perplexity',name:'Perplexity',url:'https://www.perplexity.ai/',domain:'perplexity.ai',desc:'Research questions and discover cited sources.',cats:['Research','Learning']}];
let aiQuery='',aiFilter='All';
function aiList(){return [...aiDefaults,...Object.entries(extras()).filter(([k,v])=>k.startsWith('tool-')&&v).map(([k,v])=>v)].filter(t=>!extras()['hide-'+t.id])}
function aiHub(){return '<section class="ai-hub"><div class="row wrap"><div class="grow"><h2>AI Tools Hub</h2><p>Your workspace for discovering and launching AI tools.</p></div><button class="action" onclick="customTool()">+ Add tool</button></div><div class="row wrap ai-controls"><input class="grow" type="search" placeholder="Search AI tools" value="'+taskEsc(aiQuery)+'" oninput="aiQuery=this.value;drawAI()"><select onchange="aiFilter=this.value;drawAI()">'+['All','Favorites','Recently opened','Research','Coding','Writing','Learning','Productivity'].map(c=>'<option '+(aiFilter===c?'selected':'')+'>'+c+'</option>').join('')+'</select></div><div id="aiCards">'+aiCards()+'</div><p class="ai-disclaimer">External websites open in a new tab. No API integration or account connection. Follow each provider’s age requirements and account policies.</p><button onclick="restoreTools()">Restore default tools</button></section>'}
function drawAI(){const e=document.getElementById('aiCards');if(e)e.innerHTML=aiCards()}
function aiCards(){let a=aiList().filter(t=>(t.name+' '+t.desc+' '+t.cats.join(' ')).toLowerCase().includes(aiQuery.toLowerCase())&&(aiFilter==='All'||aiFilter==='Favorites'&&extras()['fav-'+t.id]||aiFilter==='Recently opened'&&extras()['opened-'+t.id]||t.cats.includes(aiFilter)));if(aiFilter==='Recently opened')a.sort((a,b)=>String(extras()['opened-'+b.id]).localeCompare(String(extras()['opened-'+a.id])));return '<div class="ai-grid">'+(a.map(t=>'<article class="ai-card"><div class="row"><div class="ai-logo">'+(aiDefaults.some(x=>x.id===t.id)?'<img alt="" src="https://www.google.com/s2/favicons?sz=64&domain='+taskEsc(t.domain)+'">':taskEsc(t.name.slice(0,1)))+'</div><h2 class="grow">'+taskEsc(t.name)+'</h2><button aria-label="Toggle favorite" onclick="setExtra(\'fav-'+t.id+'\',!extras()[\'fav-'+t.id+'\'])">'+(extras()['fav-'+t.id]?'★':'☆')+'</button></div><p>'+taskEsc(t.desc)+'</p><div class="task-tags">'+t.cats.map(c=>'<span>'+taskEsc(c)+'</span>').join('')+'</div><div class="row"><button class="action grow" onclick="launchAI(\''+t.id+'\')">Open tool ↗</button><button onclick="if(confirm(\'Remove this tool?\'))setExtra(\'hide-'+t.id+'\',true)">Remove</button></div></article>').join('')||'<p>No matching tools.</p>')+'</div>'}
function launchAI(id){const t=aiList().find(x=>x.id===id);if(!t)return;const u=new URL(t.url);if(u.protocol!=='https:')return;window.open(u.href,'_blank','noopener,noreferrer');setExtra('opened-'+id,new Date().toISOString())}
function restoreTools(){aiDefaults.forEach(t=>extras()['hide-'+t.id]=false);save();render()}
function customTool(){const d=document.getElementById('hubModal');d.innerHTML='<form onsubmit="event.preventDefault();addTool(this)"><h2>Add custom AI tool</h2><label>Name<input name="toolName" required maxlength="80"></label><label>HTTPS website<input name="url" type="url" required></label><label>Description<textarea name="desc" maxlength="500"></textarea></label><label>Category<select name="cat">'+['Research','Coding','Writing','Learning','Productivity'].map(c=>'<option>'+c+'</option>').join('')+'</select></label><div class="row"><button type="button" onclick="this.closest(\'dialog\').close()">Cancel</button><button class="action">Add tool</button></div></form>';d.showModal()}
function addTool(f){let u;try{u=new URL(f.url.value);if(u.protocol!=='https:')throw Error()}catch{alert('Enter a valid HTTPS website.');return}const id=crypto.randomUUID();extras()['tool-'+id]={id,name:f.toolName.value.trim(),url:u.href,desc:f.desc.value,cats:[f.cat.value]};save();document.getElementById('hubModal').close();render()}
function completedOn(d){return (state.tasks[d]||[]).filter(t=>t[1]).length}
function activitySummary(){const dates=Object.keys(state.tasks).filter(d=>completedOn(d)>0).sort(),week=Array.from({length:7},(_,i)=>offset(today(),i-6)),total=dates.reduce((n,d)=>n+completedOn(d),0);let streak=0,d=completedOn(today())?today():offset(today(),-1);while(completedOn(d)>0){streak++;d=offset(d,-1)}return {dates,week,total,streak,weekly:week.reduce((n,d)=>n+completedOn(d),0),topics:count(keys.flat(2))}}
function inspiration(exams){if(extras().motivationOff)return '<button class="motivation-toggle" onclick="setExtra(\'motivationOff\',false)">Show inspiration</button>';const a=activitySummary(),next=exams.find(x=>x.d>=today()),quotes=['Small steps create lasting progress.','Consistency matters more than perfection.','Make today count, one task at a time.','Focus on what you can finish today.','Progress is built through practice.','Keep showing up for your goals.','One focused hour can change your day.'],q=quotes[new Date(today()).getUTCDay()];return '<section class="inspiration"><div class="row"><h2 class="grow">Today’s inspiration</h2><button onclick="setExtra(\'motivationOff\',true)">Hide</button></div><blockquote>'+q+'</blockquote><p>'+ (completedOn(today())?'You have completed '+completedOn(today())+' tasks today. Keep going!':'Your mission: complete one planned task today.')+'</p><div class="motivation-stats"><div><small>GPA goal</small><strong>3.80</strong></div><div><small>Weekly wins</small><strong>'+a.weekly+' tasks</strong></div><div><small>Active streak</small><strong>'+a.streak+' days</strong></div><div><small>Next exam</small><strong>'+ (next?Math.round((Date.parse(next.d)-Date.parse(today()))/86400000)+' days':'Not scheduled')+'</strong></div></div><button onclick="go(7)">View your journey ↗</button></section>'}
function achievementPage(){const a=activitySummary(),badges=[['First step',a.total>=1,'Complete your first task'],['Ten wins',a.total>=10,'Complete 10 tasks'],['Consistent learner',a.streak>=3,'Complete tasks on 3 consecutive days'],['Syllabus starter',a.topics>=1,'Complete your first syllabus topic'],['Topic master',a.topics>=25,'Complete 25 syllabus topics']];const days=Array.from({length:84},(_,i)=>offset(today(),i-83));return '<section class="achievement-page"><h2>Your productivity journey</h2><p>Based on saved task and syllabus activity.</p><div class="motivation-stats"><div><small>Completed tasks</small><strong>'+a.total+'</strong></div><div><small>Last 7 days</small><strong>'+a.weekly+'</strong></div><div><small>Active streak</small><strong>'+a.streak+' days</strong></div><div><small>Topics completed</small><strong>'+a.topics+'</strong></div></div><h2>Activity heatmap</h2><p>Last 84 days · select a day to view tasks</p><div class="heatmap">'+days.map(d=>'<button class="heat-'+Math.min(4,completedOn(d))+'" title="'+d+': '+completedOn(d)+' completed tasks" aria-label="'+d+': '+completedOn(d)+' completed tasks" onclick="go(1);day=\''+d+'\';render()"></button>').join('')+'</div><h2>Achievements</h2><div class="achievement-grid">'+badges.map(([n,ok,desc])=>'<div class="'+(ok?'earned':'locked')+'"><strong>'+(ok?'✓ ':'○ ')+n+'</strong><p>'+desc+'</p><small>'+(ok?'Earned':'Not yet earned')+'</small></div>').join('')+'</div><h2>Weekly recap</h2>'+a.week.map(d=>'<div class="line row"><span class="grow">'+fmt(d,{weekday:'long',month:'short',day:'numeric'})+'</span><b>'+completedOn(d)+' tasks</b></div>').join('')+'<h2>Personal timeline</h2>'+ (a.dates.slice(-20).reverse().map(d=>'<div class="line row"><span class="grow">'+d+'</span><span>'+completedOn(d)+' completed tasks</span></div>').join('')||'<p>Your journey will appear as you complete tasks.</p>')+'</section>'}

let forestRun=null,forestSubject=0,forestMinutes=25;
function forestSessions(){return Object.entries(extras()).filter(([k,v])=>k.startsWith('session-')&&v&&Number.isFinite(v.seconds)).map(([k,v])=>v)}
function forestSeconds(d,subject){return forestSessions().filter(s=>s.date===d&&(subject==null||s.subject===subject)).reduce((a,s)=>a+s.seconds,0)}
function forestTime(s){return s>0&&s<60?Math.floor(s)+'s':Math.floor(s/3600)+'h '+Math.floor(s%3600/60)+'m'}
function forestTarget(){return Number(extras().studyTarget)||180}
function forestElapsed(){return forestRun?Math.min(forestRun.limit,forestRun.elapsed+(forestRun.started?Math.max(0,Date.now()-forestRun.started)/1000:0)):0}
function forestToggle(){if(!ready)return;forestRestore();forestSummary=null;if(forestBreak){if(forestBreak.started){forestBreak.left=forestBreakRemaining();forestBreak.started=0}else forestBreak.started=Date.now();forestPersist();forestUpdate();return;}if(!forestRun){forestRun={id:crypto.randomUUID(),subject:forestSubject,limit:forestMinutes*60,elapsed:0,started:Date.now(),date:today(),start:new Date().toISOString(),goal:forestGoal,notes:forestNotes}}else if(forestRun.started){forestRun.elapsed=forestElapsed();forestRun.started=0}else forestRun.started=Date.now();forestPersist();forestUpdate()}
function forestFinish(){if(forestBreak){forestEndBreak();return}if(!forestRun||!ready)return;const s=Math.floor(forestElapsed()),r=forestRun;forestRun=null;if(s>0&&!extras()['session-'+r.id]){const end=r.started?Math.min(Date.now(),r.started+Math.max(0,r.limit-r.elapsed)*1000):Date.now();const record={date:r.date,subject:r.subject,seconds:s,start:r.start,finished:new Date(end).toISOString(),type:'Focus',goal:r.goal||'',notes:[r.goal,r.notes].filter(Boolean).join(' · ')};extras()['session-'+r.id]=record;save();forestSummary=record}forestPersist();render()}
function forestUpdate(){if(!ready)return;forestRestore();if(forestBreak){const left=forestBreakRemaining();if(left<=0){forestEndBreak();return}const p=n=>String(n).padStart(2,'0'),t=document.getElementById('forestDigits'),btn=document.getElementById('forestStart'),st=document.getElementById('forestLive'),ring=document.getElementById('forestRing');if(t)t.textContent=p(Math.floor(Math.ceil(left)/60))+':'+p(Math.ceil(left)%60);if(btn)btn.textContent=forestBreak.started?'Pause break':'Resume break';if(st)st.textContent='Break · study time paused';if(ring)ring.style.setProperty('--angle',360*(1-left/forestBreak.total)+'deg');return}const e=forestElapsed();if(forestRun&&e>=forestRun.limit&&ready){forestFinish();return}const left=Math.max(0,Math.ceil((forestRun?.limit||forestMinutes*60)-e)),p=n=>String(n).padStart(2,'0');const t=document.getElementById('forestDigits');if(t)t.textContent=p(Math.floor(left/60))+':'+p(left%60);const ring=document.getElementById('forestRing');if(ring)ring.style.setProperty('--angle',360*e/(forestRun?.limit||forestMinutes*60)+'deg');const btn=document.getElementById('forestStart');if(btn)btn.textContent=forestRun?.started?'Pause':forestRun?'Resume':'Start session';const live=document.getElementById('forestLive');if(live)live.textContent=forestRun?(forestRun.started?'Focusing':'Paused')+' · '+forestTime(Math.floor(e)):forestSummary?'Completed':'Ready to study';const select=document.getElementById('forestSubject');if(select)select.disabled=!!forestRun;const duration=document.getElementById('forestMinutes');if(duration)duration.disabled=false;const subject=document.getElementById('forestCurrent');if(subject)subject.textContent=names[forestRun?.subject??forestSubject];const finish=document.getElementById('forestFinish');if(finish)finish.disabled=!forestRun;for(const id of ['forestGoal','forestNotes']){const el=document.getElementById(id);if(el)el.disabled=!!forestRun}}
setInterval(()=>{forestUpdate();window.missionFlipClock?.refresh()},250);
function forestChart(){const a=Array.from({length:7},(_,i)=>{const d=offset(today(),i-6);return {d,s:forestSeconds(d)}}),max=Math.max(3600,...a.map(x=>x.s));return '<div class="forest-chart">'+a.map(x=>'<button title="'+x.d+' · '+forestTime(x.s)+'" onclick="go(1);day=\''+x.d+'\';render()"><small>'+Math.round(x.s/60)+'m</small><div><i style="height:'+100*x.s/max+'%"></i></div><small>'+fmt(x.d,{weekday:'short'})+'</small></button>').join('')+'</div>'}
function forestSubjects(){const a=names.map((n,i)=>({n,s:forestSessions().filter(x=>x.subject===i&&x.date>=offset(today(),-6)&&x.date<=today()).reduce((a,x)=>a+x.seconds,0)})),max=Math.max(1,...a.map(x=>x.s));return a.map(x=>'<div class="forest-sub"><div class="row"><span class="grow">'+taskEsc(x.n)+'</span><b>'+forestTime(x.s)+'</b></div><div class="forest-track"><i style="width:'+100*x.s/max+'%"></i></div></div>').join('')}
function forestFocus(){forestRestore();if(forestRun){forestSubject=forestRun.subject;forestMinutes=forestRun.limit/60}queueMicrotask(forestUpdate);const s=forestSeconds(today()),target=forestTarget()*60;return '<div class="forest-heading"><small>STUDY WORKSPACE</small><h1>Focus room</h1><p>One subject. One session. Real progress.</p></div><div class="forest-focus-grid"><section class="forest-timer focus-premium"><div class="row"><h2 class="grow">Study session</h2><button onclick="focusFullscreen()">Fullscreen</button></div><div id="focusroom"><div id="forestRing" class="forest-ring"><div><small>TIME REMAINING</small><strong id="forestDigits">--:--</strong><span id="forestCurrent">'+taskEsc(names[forestSubject])+'</span><span id="forestLive">Ready to study</span></div></div><div class="forest-timer-fields"><label>Subject<select id="forestSubject" onchange="forestSubject=Number(this.value);forestUpdate()">'+names.map((n,i)=>'<option value="'+i+'" '+(i===forestSubject?'selected':'')+'>'+taskEsc(n)+'</option>').join('')+'</select></label><label>Minutes<input id="forestMinutes" type="number" min="1" max="720" value="'+forestMinutes+'" onchange="forestEdit(Number(this.value));this.value=forestMinutes"></label></div><div class="focus-details"><label>Session goal<input id="forestGoal" maxlength="160" placeholder="What will you accomplish?" value="'+taskEsc(forestRun?.goal||forestGoal)+'" oninput="forestGoal=this.value"></label><label>Notes (optional)<textarea id="forestNotes" maxlength="1000" placeholder="Session notes" oninput="forestNotes=this.value">'+taskEsc(forestRun?.notes||forestNotes)+'</textarea></label></div><div class="row wrap focus-presets"><button onclick="forestEdit(25)">25 min</button><button onclick="forestEdit(50)">50 min</button><button onclick="forestEdit(90)">90 min</button><button onclick="forestAdd(5)">+5 min</button><button onclick="forestAdd(15)">+15 min</button></div><div class="row"><button class="action grow" id="forestStart" onclick="forestToggle()">Start session</button><button id="forestFinish" onclick="forestFinish()">Finish & save</button></div><div class="row wrap" style="margin-top:12px"><button onclick="forestStartBreak(5)">5 min break</button><button onclick="forestStartBreak(15)">15 min break</button><button onclick="forestEndBreak()">End break</button><button onclick="forestReset()">Reset</button></div>'+(forestSummary?'<div class="focus-summary"><strong>Session completed</strong><p>'+taskEsc(names[forestSummary.subject])+' · '+forestTime(forestSummary.seconds)+' recorded</p><button onclick="go(8)">View study history →</button></div>':'')+'</div></section><section><h2>Today’s study goal</h2><div class="forest-big">'+forestTime(s)+'</div><p>Target '+forestTime(target)+' · '+forestTime(Math.max(0,target-s))+' remaining</p><div class="forest-track"><i style="width:'+Math.min(100,s/target*100)+'%"></i></div><div class="focus-streak">Study streak · '+forestStudyStreak()+' days</div><h2>Subjects · last 7 days</h2>'+forestSubjects()+'</section></div><section><h2>Weekly study hours</h2>'+forestChart()+'</section><section><h2>Recent study sessions</h2>'+ (forestSessions().sort((a,b)=>String(b.finished||'').localeCompare(String(a.finished||''))).slice(0,10).map(s=>'<div class="line row"><span class="grow">'+taskEsc(names[s.subject]||'Study')+' · '+s.date+'</span><b>'+forestTime(s.seconds)+'</b></div>').join('')||'<p>Finish your first study session to see your history.</p>')+'</section>'}
function forestDashboard(exams){const a=state.tasks[today()]||defaults(),done=a.filter(t=>t[1]).length,score=a.length?Math.round(done/a.length*100):0,s=forestSeconds(today()),next=exams.find(x=>x.d>=today()),week=Array.from({length:7},(_,i)=>forestSeconds(offset(today(),i-6))).reduce((a,b)=>a+b,0);const tasksHtml=a.map((t,i)=>({t,i,m:taskMeta(t)})).filter(x=>!x.t[1]).sort((a,b)=>({High:0,Medium:1,Low:2}[a.m.priority]??1)-({High:0,Medium:1,Low:2}[b.m.priority]??1)).slice(0,3).map(({t,i,m})=>'<label class="forest-priority"><input type="checkbox" onchange="day=today();tasks()['+i+'][1]=this.checked;save();render()"><span class="grow">'+taskEsc(m.title)+'</span><small>'+taskEsc(m.time)+'</small></label>').join('');return '<div class="forest-dashboard"><div class="forest-hero"><div><small>YOUR ACADEMIC WORKSPACE</small><h2>Make today count.</h2><p>'+ (extras().motivationOff?'Your plan is ready.':taskEsc(extras().personalQuote||'Small steps create lasting progress.'))+'</p><button class="action" onclick="go(4)">Start studying →</button></div><div class="forest-score" style="--angle:'+score*3.6+'deg"><div><strong>'+score+'%</strong><small>Task completion</small></div></div></div><div class="forest-metrics"><section><small>STUDY TODAY</small><strong>'+forestTime(s)+'</strong><p id="forestLive">Saved sessions</p></section><section><small>LAST 7 DAYS</small><strong>'+forestTime(week)+'</strong><p>Recorded study time</p></section><section><small>NEXT EXAM</small><strong>'+taskEsc(next?names[next.i]:'Not scheduled')+'</strong><p>'+(next?Math.round((Date.parse(next.d)-Date.parse(today()))/86400000)+' days remaining':'Add exam dates')+'</p></section></div><div class="forest-focus-grid"><section><div class="row"><h2 class="grow">Today’s priorities</h2><button onclick="go(1);taskEditor()">+ Add task</button></div>'+ (tasksHtml||'<p>All planned priorities complete.</p>')+'<button onclick="go(1)">View daily plan →</button></section><section><div class="row"><h2 class="grow">Study activity</h2><button onclick="go(4)">Details</button></div>'+forestChart()+'</section></div>'+ (extras().motivationOff?'': '<div class="forest-mini"><span>🔥 '+activitySummary().streak+' day task streak</span><span>'+activitySummary().weekly+' weekly task wins</span><button onclick="go(7)">Your achievements →</button></div>')+'</div>'}
function forestTheme(){const a=extras().accent;document.documentElement.style.setProperty('--forest-accent',['#10b981','#38bdf8','#a78bfa','#f59e0b'].includes(a)?a:'#10b981');document.body.classList.toggle('forest-compact',!!extras().compact)}
function forestSettings(){const d=document.getElementById('forestModal');d.innerHTML='<form onsubmit="event.preventDefault();forestSaveSettings(this)"><h2>Workspace preferences</h2><label>Daily study target (minutes)<input name="target" type="number" min="15" max="1440" required value="'+forestTarget()+'"></label><label>Accent<select name="accent">'+[['#10b981','Emerald'],['#38bdf8','Sky'],['#a78bfa','Violet'],['#f59e0b','Amber']].map(([v,n])=>'<option value="'+v+'" '+(extras().accent===v?'selected':'')+'>'+n+'</option>').join('')+'</select></label><label>Personal quote<input name="quote" maxlength="200" value="'+taskEsc(extras().personalQuote)+'"></label><label><input type="checkbox" name="hide" '+(extras().motivationOff?'checked':'')+'> Hide motivation</label><label><input type="checkbox" name="compact" '+(extras().compact?'checked':'')+'> Compact layout</label><div class="row"><button type="button" onclick="this.closest(\'dialog\').close()">Cancel</button><button class="action">Save preferences</button></div></form>';d.showModal()}
function forestSaveSettings(f){Object.assign(extras(),{studyTarget:Number(f.target.value),accent:f.accent.value,personalQuote:f.quote.value,motivationOff:f.hide.checked,compact:f.compact.checked});save();document.getElementById('forestModal').close();render()}
function forestCommand(){const d=document.getElementById('forestModal');d.innerHTML='<h2>Go to…</h2><p>Quick navigation · Esc to close</p>'+[[3,'Today'],[0,'Syllabus'],[1,'Tasks'],[2,'Exams'],[4,'Focus'],[8,'Study Hours'],[5,'Classroom'],[6,'AI Tools Hub'],[7,'Achievements']].map(([i,n])=>'<button class="forest-command" onclick="this.closest(\'dialog\').close();go('+i+')">'+n+' →</button>').join('')+'<button class="forest-command" onclick="this.closest(\'dialog\').close();forestSettings()">Preferences</button>';d.showModal()}
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&ready){e.preventDefault();const d=document.getElementById('forestModal');if(d.open)d.close();else forestCommand()}});

let hoursPeriod=7,hoursDate=null,hoursFilter='all';
function hoursEntries(){return Object.entries(extras()).filter(([k,v])=>k.startsWith('session-')&&v&&Number.isFinite(v.seconds)&&v.seconds>0&&typeof v.date==='string')}
function hoursSum(a){return a.reduce((n,[k,s])=>n+s.seconds,0)}
function hoursRange(a,b,subject){return hoursEntries().filter(([k,s])=>s.date>=a&&s.date<=b&&(subject==null||s.subject===subject))}
function hoursGoal(k,fallback){return Number(extras()['goal-'+k])||fallback}
function hoursWeek(d){return offset(d,-((new Date(d+'T00:00:00Z').getUTCDay()+6)%7))}
function hoursMonth(d){return d.slice(0,7)+'-01'}
function hoursMonthEnd(d){const x=new Date(d.slice(0,7)+'-01T00:00:00Z');x.setUTCMonth(x.getUTCMonth()+1);x.setUTCDate(0);return x.toISOString().slice(0,10)}
function hoursLocal(iso){if(!iso)return '';const d=new Date(iso);return Number.isFinite(+d)?new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kathmandu',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(d):''}
function hoursProgress(label,s,target){return '<div class="hours-progress"><div class="row"><span class="grow">'+taskEsc(label)+'</span><b>'+forestTime(s)+' / '+forestTime(target*60)+'</b></div><div class="forest-track"><i style="width:'+Math.min(100,s/(target*60)*100)+'%"></i></div></div>'}
function hoursPage(){const d=today(),w=hoursWeek(d),m=hoursMonth(d),semester=extras().semesterStart||'2026-09-01',all=hoursEntries(),total=hoursSum(hoursRange(semester,d)),days=Math.max(1,Math.round((Date.parse(d)-Date.parse(semester))/86400000)+1),daily=hoursSum(hoursRange(d,d)),weekly=hoursSum(hoursRange(w,d)),monthly=hoursSum(hoursRange(m,d)),selected=hoursDate||d,cm=hoursMonth(selected),end=hoursMonthEnd(selected),num=Number(end.slice(-2)),lead=(new Date(cm+'T00:00:00Z').getUTCDay()+6)%7,chart=Array.from({length:hoursPeriod},(_,i)=>{const date=offset(d,i-hoursPeriod+1);return {date,s:hoursSum(hoursRange(date,date))}}),max=Math.max(3600,...chart.map(x=>x.s)),rows=all.filter(([k,s])=>(hoursFilter==='all'||s.subject===Number(hoursFilter))&&(!hoursDate||s.date===hoursDate)).sort((a,b)=>b[1].date.localeCompare(a[1].date)||String(b[1].finished).localeCompare(String(a[1].finished)));return '<div class="forest-heading row wrap"><div class="grow"><small>ACADEMIC ANALYTICS</small><h1>Study hours</h1><p>Every minute counts · Nepal time</p></div><button onclick="hoursGoals()">Study goals</button><button class="action" onclick="hoursEditor()">+ Add session</button></div><div class="hours-metrics">'+[['Today',daily],['This week',weekly],['This month',monthly],['Semester',total],['Daily average',total/days]].map(([n,s])=>'<section><small>'+n+'</small><strong>'+forestTime(s)+'</strong></section>').join('')+'</div><div class="forest-focus-grid"><section><h2>Study activity</h2><div class="row wrap">'+[7,14,30].map(n=>'<button aria-pressed="'+(hoursPeriod===n)+'" onclick="hoursPeriod='+n+';render()">'+n+' days</button>').join('')+'</div><div class="hours-chart" style="grid-template-columns:repeat('+hoursPeriod+',minmax(0,1fr))">'+chart.map(x=>'<button title="'+x.date+' · '+forestTime(x.s)+'" onclick="hoursDate=\''+x.date+'\';render()"><i style="height:'+100*x.s/max+'%"></i><small>'+x.date.slice(-2)+'</small></button>').join('')+'</div></section><section><h2>Planned vs actual</h2>'+hoursProgress('Daily',daily,forestTarget())+hoursProgress('Weekly',weekly,hoursGoal('week',1260))+hoursProgress('Monthly',monthly,hoursGoal('month',5400))+hoursProgress('Semester',total,hoursGoal('semester',21600))+'</section></div><section><h2>Subject management</h2><div class="hours-subjects">'+names.map((n,i)=>'<div><h3>'+taskEsc(n)+'</h3>'+hoursProgress('Today',hoursSum(hoursRange(d,d,i)),hoursGoal('day-'+i,30))+hoursProgress('This week',hoursSum(hoursRange(w,d,i)),hoursGoal('week-'+i,210))+'<button onclick="hoursGoals('+i+')">Edit targets</button></div>').join('')+'</div></section><div class="forest-focus-grid"><section><div class="row"><h2 class="grow">'+fmt(cm,{month:'long',year:'numeric'})+'</h2><button onclick="hoursDate=offset(\''+cm+'\',-1);render()">‹</button><button onclick="hoursDate=offset(\''+end+'\',1);render()">›</button></div><div class="hours-calendar">'+['M','T','W','T','F','S','S'].map(n=>'<small>'+n+'</small>').join('')+'<span></span>'.repeat(lead)+Array.from({length:num},(_,i)=>{const date=offset(cm,i),s=hoursSum(hoursRange(date,date));return '<button aria-pressed="'+(date===hoursDate)+'" onclick="hoursDate=\''+date+'\';render()"><b>'+(i+1)+'</b><small>'+Math.round(s/60)+'m</small></button>'}).join('')+'</div></section><section><h2>Consistency · last 84 days</h2><div class="hours-heat">'+Array.from({length:84},(_,i)=>{const date=offset(d,i-83),s=hoursSum(hoursRange(date,date));return '<button title="'+date+' · '+forestTime(s)+'" style="--heat:'+Math.min(1,s/(forestTarget()*60))+'" onclick="hoursDate=\''+date+'\';render()"></button>'}).join('')+'</div><p>Click a day to filter session history.</p><button onclick="hoursReport(7)">Download weekly CSV</button> <button onclick="hoursReport(30)">Download monthly CSV</button></section></div><section><div class="row wrap"><h2 class="grow">Session history</h2><select aria-label="Filter subject" onchange="hoursFilter=this.value;render()"><option value="all">All subjects</option>'+names.map((n,i)=>'<option value="'+i+'" '+(hoursFilter===String(i)?'selected':'')+'>'+taskEsc(n)+'</option>').join('')+'</select><button onclick="hoursDate=null;render()">'+(hoursDate?'Clear date '+hoursDate:'All dates')+'</button></div><div class="hours-table"><table><thead><tr><th>Subject</th><th>Date</th><th>Start – end</th><th>Duration</th><th>Type / notes</th><th>Actions</th></tr></thead><tbody>'+rows.map(([k,s])=>'<tr><td>'+taskEsc(names[s.subject]||'Study')+'</td><td>'+taskEsc(s.date)+'</td><td>'+taskEsc(hoursLocal(s.start)||'—')+' – '+taskEsc(hoursLocal(s.finished)||'—')+'</td><td>'+forestTime(s.seconds)+'</td><td>'+taskEsc(s.type||'Focus')+'<small>'+taskEsc(s.notes||'')+'</small></td><td><button onclick="hoursEditor(\''+k+'\')">Edit</button> <button onclick="hoursDelete(\''+k+'\')">Delete</button></td></tr>').join('')+'</tbody></table>'+(!rows.length?'<p>No sessions in this view. Start the timer or add a session.</p>':'')+'</div></section>'}
function hoursEditor(k){if(!ready)return;const s=extras()[k]||{},d=document.getElementById('forestModal');d.innerHTML='<form onsubmit="event.preventDefault();hoursSave(this,\''+(k||'')+'\')"><h2>'+(k?'Edit':'Add')+' study session</h2><label>Subject<select name="subject">'+names.map((n,i)=>'<option value="'+i+'" '+(s.subject===i?'selected':'')+'>'+taskEsc(n)+'</option>').join('')+'</select></label><label>Date<input name="date" type="date" required max="'+today()+'" value="'+(s.date||today())+'"></label><label>Start time (optional)<input name="start" type="time" value="'+hoursLocal(s.start)+'"></label><label>End time (optional)<input name="end" type="time" value="'+hoursLocal(s.finished)+'"></label><label>Active minutes (exclude breaks)<input name="minutes" type="number" min="0.01" max="1440" step="any" required value="'+(s.seconds?s.seconds/60:25)+'"></label><label>Session type<select name="kind">'+['Focus','Revision','Practice','Lecture','Other'].map(n=>'<option '+(s.type===n?'selected':'')+'>'+n+'</option>').join('')+'</select></label><label>Notes<textarea name="notes" maxlength="1000">'+taskEsc(s.notes||'')+'</textarea></label><p id="hoursError" role="alert"></p><div class="row"><button type="button" onclick="this.closest(\'dialog\').close()">Cancel</button><button class="action">Save session</button></div></form>';d.showModal()}
function hoursSave(f,k){if(!ready)return;const v=n=>f.elements[n].value,date=v('date'),seconds=Math.round(Number(v('minutes'))*60),start=v('start')?new Date(date+'T'+v('start')+':00+05:45'):null,end=v('end')?new Date(date+'T'+v('end')+':00+05:45'):null;if(!seconds||seconds>86400||date>today()||(start&&end&&(+end<=+start||seconds>(+end-+start)/1000+59))){document.getElementById('hoursError').textContent='Check the date, times and active duration. End must follow start on the same day.';return}const old=extras()[k];extras()[k||'session-'+crypto.randomUUID()]={date,subject:Number(v('subject')),seconds,start:start?.toISOString()||null,finished:end?.toISOString()||old?.finished||null,type:v('kind'),notes:v('notes')};save();document.getElementById('forestModal').close();render()}
function hoursDelete(k){if(ready&&confirm('Delete this study session?')){delete extras()[k];save();render()}}
function hoursGoals(i){if(!ready)return;const d=document.getElementById('forestModal'),fields=i==null?[['studyTarget','Daily',forestTarget()],['goal-week','Weekly',hoursGoal('week',1260)],['goal-month','Monthly',hoursGoal('month',5400)],['goal-semester','Semester',hoursGoal('semester',21600)]]:[['goal-day-'+i,'Daily',hoursGoal('day-'+i,30)],['goal-week-'+i,'Weekly',hoursGoal('week-'+i,210)]];d.innerHTML='<form onsubmit="event.preventDefault();hoursSaveGoals(this)"><h2>'+taskEsc(i==null?'Study goals':names[i]+' targets')+'</h2>'+fields.map(([k,n,v])=>'<label>'+n+' target (minutes)<input name="'+k+'" type="number" min="1" max="525600" required value="'+v+'"></label>').join('')+(i==null?'<label>Semester start<input name="semesterStart" type="date" max="'+today()+'" required value="'+(extras().semesterStart||'2026-09-01')+'"></label>':'')+'<button class="action">Save targets</button></form>';d.showModal()}
function hoursSaveGoals(f){for(const [k,v] of new FormData(f))extras()[k]=k==='semesterStart'?v:Number(v);save();document.getElementById('forestModal').close();render()}
function hoursReport(n){const d=today(),start=n===7?hoursWeek(d):hoursMonth(d),quote=v=>'"'+String(v??'').replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"',rows=[['Subject','Date','Start (Nepal)','End (Nepal)','Active minutes','Type','Notes'],...hoursRange(start,d).map(([k,s])=>[names[s.subject],s.date,hoursLocal(s.start),hoursLocal(s.finished),s.seconds/60,s.type||'Focus',s.notes])],blob=new Blob([rows.map(r=>r.map(quote).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='mission-study-'+start+'-to-'+d+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}

let forestBreak=null;
function forestEdit(m){if(!Number.isFinite(m)||m<1||m>720)return;const limit=Math.round(m*60);if(forestRun&&limit<=forestElapsed()){alert('Choose a duration longer than the elapsed study time.');return}forestMinutes=limit/60;if(forestRun)forestRun.limit=limit;const input=document.getElementById('forestMinutes');if(input)input.value=forestMinutes;forestPersist();forestUpdate()}
function forestAdd(m){forestEdit((forestRun?forestRun.limit/60:forestMinutes)+m)}
function forestBreakRemaining(){return Math.max(0,forestBreak.left-(forestBreak.started?(Date.now()-forestBreak.started)/1000:0))}
function forestStartBreak(m){if(forestBreak)return;if(forestRun?.started){forestRun.elapsed=forestElapsed();forestRun.started=0}forestBreak={left:m*60,total:m*60,started:Date.now()};forestPersist();forestUpdate()}
function forestEndBreak(){if(!forestBreak)return;forestBreak=null;forestPersist();forestUpdate()}
function forestReset(){if((forestRun||forestBreak)&&!confirm('Reset and discard unsaved study time?'))return;forestRun=null;forestBreak=null;forestSummary=null;forestPersist();forestUpdate()}

let forestGoal='',forestNotes='',forestSummary=null,forestRestoredOwner=null;
function forestPersist(){if(!owner)return;try{const key='m380.focus.'+owner;if(forestRun||forestBreak)localStorage.setItem(key,JSON.stringify({run:forestRun,break:forestBreak}));else localStorage.removeItem(key)}catch{const w=document.getElementById('warn');if(w)w.textContent='Active timer could not be saved locally.'}}
function forestRestore(){if(!ready||!owner||forestRestoredOwner===owner)return;forestRestoredOwner=owner;try{const x=JSON.parse(localStorage.getItem('m380.focus.'+owner)||'null');if(!x)return;if(x.run&&typeof x.run.id==='string'&&Number.isFinite(x.run.limit)&&!extras()['session-'+x.run.id]){forestRun=x.run;forestSubject=x.run.subject;forestMinutes=x.run.limit/60;forestGoal=x.run.goal||'';forestNotes=x.run.notes||''}if(x.break&&Number.isFinite(x.break.left))forestBreak=x.break}catch{}}
function forestStudyStreak(){let d=forestSeconds(today())>0?today():offset(today(),-1),n=0;while(forestSeconds(d)>0){n++;d=offset(d,-1)}return n}
