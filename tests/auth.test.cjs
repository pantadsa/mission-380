const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const code=fs.readFileSync('public/login.js','utf8').replace(/^import .*;\n/gm,'');
function make({existing=false,verified=true,signProvider='password',googleEmail='pantaashish2076@gmail.com',uid='same-uid',serverStatus=null,noCrypto=false}={}){
 const auth={currentUser:null},calls=[],els={}, scripts=[];
 const get=id=>els[id]??=( {value:'',textContent:'',hidden:false,checked:true,dataset:{},setAttribute(){},querySelectorAll(){return []}} );
 get('gate').hidden=true;get('tracker').hidden=true;get('session-loading').hidden=false;get('session-retry').hidden=true;
 let handler, statusOverride=serverStatus; const user={uid,email:'pantaashish2076@gmail.com',emailVerified:verified,displayName:'Test',providerData:[{providerId:'google.com'}],getIdTokenResult:async(force)=>{calls.push(['tokenResult',force]);return {signInProvider:signProvider,token:'test-token'}},getIdToken:async()=>'test-token',reload:async()=>{}};
 const ctx={console,Response,AbortSignal,crypto:noCrypto?{}:require('node:crypto').webcrypto,TextEncoder,initializeApp:()=>({}),getAuth:()=>auth,GoogleAuthProvider:class{setCustomParameters(){}},document:{getElementById:get,querySelector:sel=>get(sel.slice(1)),createElement:()=>({}),body:{append:s=>scripts.push(s)},title:''},window:{},location:{reload(){}},onAuthStateChanged:(a,cb)=>{handler=cb},setPersistence:async(a,p)=>calls.push(['persist',p]),browserLocalPersistence:'local',browserSessionPersistence:'session',signOut:async()=>{auth.currentUser=null;await handler(null)},signInWithPopup:async()=>{user.email=googleEmail;auth.currentUser=user;await handler(user);calls.push(['google']);return {user}},signInWithEmailAndPassword:async(a,email,password)=>{user.email=email;auth.currentUser=user;await handler(user);calls.push(['signin',email,password]);return {user}},createUserWithEmailAndPassword:async(a,email,password)=>{calls.push(['register',email,password]);if(existing)throw {code:'auth/email-already-in-use'};auth.currentUser=user;await handler(user);return {user}},updateProfile:async(u,data)=>{u.displayName=data.displayName;calls.push(['name',data.displayName])},sendEmailVerification:async()=>calls.push(['verify']),sendPasswordResetEmail:async(a,email)=>calls.push(['reset',email]),EmailAuthProvider:{credential:(e,p)=>({email:e,password:p})},linkWithCredential:async(u,c)=>{calls.push(['link',u.uid,c.email]);return {user:u}},fetch:async(url)=>{calls.push(['fetch',url]);const invited=['pantaashish2076@gmail.com','pantaashish00@gmail.com','dilasha024@gmail.com','prerakkhanal18@gmail.com'].includes(user.email);return Response.json({},{status:statusOverride??(invited&&user.emailVerified?404:403)})}};
 vm.runInContext(code,vm.createContext(ctx));return {ctx,get,user,auth,calls,scripts,setServerStatus:s=>{statusOverride=s},ready:()=>handler(null),restore:()=>{auth.currentUser=user;return handler(user)}};
}
const submit=t=>t.get('auth-form').onsubmit({preventDefault(){}});
(async()=>{
 // Initial hydration never reveals a sign-in form to an authorized returning user.
 let t=make();assert(t.get('gate').hidden);assert(t.get('tracker').hidden);assert(!t.get('session-loading').hidden);
 const restoring=t.restore();assert(t.get('gate').hidden);await restoring;
 assert.equal(t.scripts.length,1);assert(t.get('gate').hidden);assert(t.get('tracker').hidden);
 t.scripts[0].onload();assert(t.get('gate').hidden);assert(t.get('session-loading').hidden);assert(!t.get('tracker').hidden);
 assert(t.calls.some(c=>c[0]==='tokenResult'&&c[1]===false));
 assert.equal(t.calls.filter(c=>c[0]==='fetch').length,1);
 assert.equal((await (await t.ctx.window.accountFetch('')).json()).owner,'same-uid');
 assert.equal(t.calls.filter(c=>c[0]==='fetch').length,1,'initial progress must reuse the authorized invitation read');
 await t.ctx.window.accountFetch('');assert.equal(t.calls.filter(c=>c[0]==='fetch').length,2,'subsequent sync must be live');
 t.setServerStatus(403);assert.equal((await t.ctx.window.accountFetch('')).status,403);
 assert(t.get('tracker').hidden);assert.equal(t.auth.currentUser,null);await assert.rejects(t.ctx.window.accountFetch(''),/Unauthorized/);
 console.log('PASS single authorized boot read, valid token reuse, live subsequent sync and revoked invitation lockout');
 t=make();await t.ready();assert(!t.get('gate').hidden);assert(t.get('tracker').hidden);assert(t.get('session-loading').hidden);
 t=make({serverStatus:403});await t.restore();assert(!t.get('gate').hidden);assert(t.get('tracker').hidden);assert.equal(t.scripts.length,0);
 t=make({verified:false});await t.restore();assert(!t.get('gate').hidden);assert(t.get('tracker').hidden);assert.equal(t.scripts.length,0);
 t=make({serverStatus:503});await t.restore();assert(t.get('gate').hidden);assert(t.get('tracker').hidden);assert(!t.get('session-retry').hidden);
 t=make();await t.restore();t.scripts[0].onerror();assert(t.get('gate').hidden);assert(t.get('tracker').hidden);assert(!t.get('session-retry').hidden);
 console.log('PASS session restoration, signed-out gate, authorization failures and loader retry');
 t=make();await t.ready();t.get('auth-email').value='pantaashish2076@gmail.com';t.get('auth-password').value='password123';t.get('auth-remember').checked=false;await submit(t);assert(t.calls.some(c=>c[0]==='signin'));assert(t.calls.some(c=>c[1]==='session'));assert.equal(t.scripts.length,1);assert(t.ctx.window.missionAccount.legacyOwner);let a=await t.ctx.window.accountFetch('');assert.equal((await a.json()).owner,'same-uid');
 t=make({verified:false});await t.ready();t.get('auth-switch').onclick();t.get('auth-email').value='pantaashish2076@gmail.com';t.get('auth-name').value='Student';t.get('auth-password').value='password123';t.get('auth-confirm').value='different';await submit(t);assert(!t.calls.some(c=>c[0]==='register'));t.get('auth-confirm').value='password123';await submit(t);assert(t.calls.some(c=>c[0]==='verify'));assert.equal(t.scripts.length,0);assert(!t.get('auth-resend').hidden);
 t=make({existing:true,verified:true,signProvider:'google.com'});await t.ready();t.get('auth-switch').onclick();t.get('auth-email').value='pantaashish2076@gmail.com';t.get('auth-name').value='Student';t.get('auth-password').value=t.get('auth-confirm').value='password123';await submit(t);assert(!t.get('auth-link-password').hidden);await t.get('auth-link-password').onclick();assert(t.calls.some(c=>c[0]==='link'&&c[1]==='same-uid'));assert.equal(t.scripts.length,1);
 t=make();await t.ready();t.get('auth-forgot').onclick();t.get('auth-email').value='pantaashish2076@gmail.com';await submit(t);assert(t.calls.some(c=>c[0]==='reset'));
 t=make();await t.ready();t.get('auth-email').value='someone@example.net';t.get('auth-password').value='password123';await submit(t);assert(t.calls.some(c=>c[0]==='signin'));assert.equal(t.scripts.length,0);assert.equal(t.auth.currentUser,null);
 t=make({verified:false});await t.ready();t.get('auth-email').value='pantaashish2076@gmail.com';t.get('auth-password').value='password123';await submit(t);assert.equal(t.scripts.length,0);await assert.rejects(t.ctx.window.accountFetch(''));
 t=make({googleEmail:'dilasha024@gmail.com',signProvider:'google.com'});await t.ready();await t.get('login').onclick();assert.equal(t.scripts.length,1);assert.equal(t.ctx.window.missionAccount.legacyOwner,false);assert.equal((await (await t.ctx.window.accountFetch('')).json()).owner,'same-uid');assert.equal((await t.ctx.window.accountFetch('',{method:'POST',body:JSON.stringify({owner:'other-user',revision:0,patch:{}})})).status,403);assert(t.calls.filter(c=>c[0]==='fetch').every(c=>c[1].endsWith('/progress/same-uid')));
 t=make({googleEmail:'dilasha024@gmail.com',verified:false,signProvider:'google.com'});await t.ready();await t.get('login').onclick();assert.equal(t.scripts.length,0);
 // New invite starts with a fresh UID's records; never imports legacy owner data.
 t=make({googleEmail:'prerakkhanal18@gmail.com',uid:'prerak-test-uid',signProvider:'google.com'});await t.ready();await t.get('login').onclick();
 assert.equal(t.scripts.length,1);assert.equal(t.ctx.window.missionAccount.legacyOwner,false);
 const fresh=await (await t.ctx.window.accountFetch('')).json();assert.equal(fresh.owner,'prerak-test-uid');assert.deepEqual(fresh.records,{});assert.equal(fresh.revision,0);
 assert.equal((await t.ctx.window.accountFetch('',{method:'POST',body:JSON.stringify({owner:'owner-test-uid',revision:0,patch:{}})})).status,403);
 assert(t.calls.filter(c=>c[0]==='fetch').every(c=>c[1].endsWith('/progress/prerak-test-uid')));
 t=make({googleEmail:'prerakkhanal18@gmail.com',uid:'prerak-test-uid',verified:false,signProvider:'google.com'});await t.ready();await t.get('login').onclick();assert.equal(t.scripts.length,0);
 t=make({googleEmail:'uninvited@example.net',signProvider:'google.com'});await t.ready();await t.get('login').onclick();assert.equal(t.scripts.length,0);
 // A verified invited Google user can enter even without WebCrypto (or a stale local invite list).
 t=make({googleEmail:'prerakkhanal18@gmail.com',uid:'prerak-test-uid',signProvider:'google.com',noCrypto:true});await t.ready();await t.get('login').onclick();assert.equal(t.scripts.length,1);assert.equal(t.ctx.window.missionAccount.legacyOwner,false);
 t=make({googleEmail:'prerakkhanal18@gmail.com',uid:'prerak-test-uid',signProvider:'google.com',serverStatus:403});await t.ready();await t.get('login').onclick();assert.equal(t.scripts.length,0);assert.equal(t.auth.currentUser,null);
 t=make({googleEmail:'prerakkhanal18@gmail.com',uid:'prerak-test-uid',signProvider:'google.com',serverStatus:503});await t.ready();await t.get('login').onclick();assert.equal(t.scripts.length,0);assert(t.get('notice').textContent.includes('Could not check'));
 // An active account cannot write another UID's patch or use a stale session.
 t=make();await t.ready();t.get('auth-email').value=t.user.email;t.get('auth-password').value='test-password';await submit(t);
 const mismatch=await t.ctx.window.accountFetch('',{method:'POST',body:JSON.stringify({owner:'another-user',revision:0,patch:{}})});
 assert.equal(mismatch.status,403);
 t.auth.currentUser={...t.user,uid:'another-user'};
 await assert.rejects(t.ctx.window.accountFetch(''),/Unauthorized/);
 const rules=fs.readFileSync('firestore.rules','utf8');assert(rules.includes("'dilasha024@gmail.com'"));assert(rules.includes("'prerakkhanal18@gmail.com'"));assert(rules.includes('request.auth.uid == uid'));assert(rules.includes('request.auth.token.email_verified == true'));assert(rules.includes('isOwner(uid) && isAuthorizedUser()'));
 console.log('PASS third authorized account has independent UID-scoped storage; unverified account rejected');
 console.log('PASS password sign-in, session persistence, registration validation, email verification, verified Google account linking without new UID, password reset, unauthorized/unverified users rejected.');
})().catch(e=>{console.error(e);process.exitCode=1});
