import {initializeApp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import {getAuth,GoogleAuthProvider,signInWithPopup,signOut,onAuthStateChanged,signInWithEmailAndPassword,createUserWithEmailAndPassword,sendEmailVerification,sendPasswordResetEmail,updateProfile,setPersistence,browserLocalPersistence,browserSessionPersistence,EmailAuthProvider,linkWithCredential} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
const config={apiKey:'AIzaSyCYdRNDUQ9kqzbVxY7CkOKXko2AYJvxkAg',authDomain:'mission380-52210.firebaseapp.com',projectId:'mission380-52210',appId:'1:1099368354609:web:c7caa4a76bfafa86719610'};
const auth=getAuth(initializeApp(config)), provider=new GoogleAuthProvider(), notice=document.querySelector('#notice'),login=document.querySelector('#login');
provider.setCustomParameters({prompt:'select_account'});
const ownerEmail='pantaashish2076@gmail.com';
const authorizedEmails=new Set([ownerEmail,'pantaashish00@gmail.com','dilasha024@gmail.com']);
// Extra invitations use digests rather than publishing the invitee's plaintext email.
// Firestore rules remain the authoritative, verified-email and UID access check.
const invitedEmailHashes=new Set(['8c1523702d47ffe1f7181cc1b757498e88831b41aca6e54901815f7a1f31c9e8']);
const authorized=async email=>{
 const normalized=typeof email==='string'?email.trim().toLowerCase():'';
 if(authorizedEmails.has(normalized))return true;
 if(!normalized)return false;
 try {
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(normalized));
  return invitedEmailHashes.has(Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join(''));
 } catch {return false}
};
let active,initialRead,sessionRevoked=false;
const allowed=u=>Boolean(!sessionRevoked&&u?.emailVerified&&active?.uid===u.uid);
const progressPath=uid=>'https://firestore.googleapis.com/v1/projects/'+config.projectId+'/databases/(default)/documents/progress/'+encodeURIComponent(uid);
// A verified sign-in is authorized by the live Firestore rules, not a cached client invitation list.
// Reading a missing own document is permitted and does not create or change any records.
async function checkInvitation(u,{token,prime=false}={}){
 const response=await fetch(progressPath(u.uid),{headers:{Authorization:'Bearer '+(token||await u.getIdToken())},cache:'no-store',signal:AbortSignal.timeout(12000)});
 if(response.status===403)return false;
 if(response.ok||response.status===404){
  // The authorized document read also supplies initial progress: no second round trip.
  if(prime&&auth.currentUser?.uid===u.uid)initialRead={uid:u.uid,response,at:Date.now()};
  return true
 }
 throw {code:'auth/invitation-check-unavailable'};
}
async function revokeWorkspace(u){
 if(sessionRevoked||auth.currentUser?.uid!==u.uid)return;
 sessionRevoked=true;initialRead=null;
 // Hide previous account content before sign-out, including when another tab changes the session.
 $('tracker').hidden=true;$('gate').hidden=true;$('session-loading').hidden=false;
 bootError('Your session is no longer authorized. Sign in again with an invited account.');
 try{await signOut(auth)}catch{ /* Retry is available; keep the workspace locked. */ }
}
window.watchTimer=async(uid,notify)=>{
 const {getFirestore,doc,onSnapshot}=await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js');
 if(!allowed(auth.currentUser)||active?.uid!==uid||auth.currentUser?.uid!==uid)return;
 const stop=onSnapshot(doc(getFirestore(),'progress',uid),snapshot=>{
  if(active?.uid!==uid||auth.currentUser?.uid!==uid){stop();return}
  if(snapshot.metadata.fromCache)return;
  const data=JSON.parse(snapshot.data()?.data||'{}');
  notify(data.liveTimer?.id);
 },()=>console.warn('Live timer unavailable. Using regular progress sync.'));
};
window.accountFetch=async(_,opts={})=>{
 const u=auth.currentUser;if(!allowed(u)||u.uid!==active?.uid||auth.currentUser?.uid!==u.uid)throw Error('Unauthorized');
 const isWrite=opts.method==='POST',body=isWrite?JSON.parse(opts.body):null;
 if(isWrite&&body.owner!==u.uid)return new Response(null,{status:403});
 // Consume the verified response once, only for the same live UID and only during boot.
 const primed=!isWrite&&initialRead?.uid===u.uid&&Date.now()-initialRead.at<15000?initialRead.response:null;
 initialRead=null;
 const path=progressPath(u.uid);
 const headers=primed?null:{Authorization:'Bearer '+await u.getIdToken(),'Content-Type':'application/json'};
 if(!allowed(auth.currentUser)||auth.currentUser?.uid!==u.uid)throw Error('Unauthorized');
 const read=primed||await fetch(path,{headers,cache:'no-store',signal:opts.signal});
 if(!allowed(auth.currentUser)||auth.currentUser?.uid!==u.uid)throw Error('Unauthorized');
 if(read.status===403||read.status===401){await revokeWorkspace(u);return read}
 if(!read.ok&&read.status!==404)return read;
 const doc=await read.json(),revision=doc.updateTime||0,records=JSON.parse(doc.fields?.data?.stringValue||'{}');
 if(!allowed(auth.currentUser)||auth.currentUser?.uid!==u.uid)throw Error('Unauthorized');
 if(!isWrite)return Response.json({owner:u.uid,revision,records});
 if(body.revision!==revision)return new Response(null,{status:409});
 const condition=revision?'updateTime='+encodeURIComponent(revision):'exists=false';
 const write=await fetch(path+'?currentDocument.'+condition,{method:'PATCH',headers,signal:opts.signal,body:JSON.stringify({fields:{data:{stringValue:JSON.stringify({...records,...body.patch})}}})});
 if(!allowed(auth.currentUser)||auth.currentUser?.uid!==u.uid)throw Error('Unauthorized');
 if(write.status===401||write.status===403){await revokeWorkspace(u);return write}
 if(!write.ok)return new Response(null,{status:[400,409,412].includes(write.status)?409:write.status});
 return Response.json({revision:(await write.json()).updateTime});
};

const $=id=>document.getElementById(id);
const form=$('auth-form'), submit=$('auth-submit'), registerLink=$('auth-link-password'), resend=$('auth-resend');
let mode='signin', busy=false, initialized=false, pendingVerification=null, canLink=false;
function message(text='',kind=''){notice.textContent=text;notice.dataset.kind=kind}
function showGate(){
 $('session-loading').hidden=true;$('tracker').hidden=true;$('gate').hidden=false;
 document.title=(mode==='register'?'Create account':mode==='reset'?'Reset password':'Sign in')+' · Mission Study';
}
function showLoading(){
 $('gate').hidden=true;$('tracker').hidden=true;$('session-loading').hidden=false;
 $('session-status').textContent='Opening your workspace…';$('session-retry').hidden=true;
 document.title='Mission Study';
}
function bootError(text){
 $('session-status').textContent=text;$('session-retry').hidden=false;
}
function showWorkspace(){
 $('gate').hidden=true;$('tracker').hidden=false;$('session-loading').hidden=true;
 document.title='Mission Study · Academic workspace';
}
function controls(){
 const disabled=busy||!initialized||Boolean(active);
 submit.disabled=disabled;login.disabled=disabled;registerLink.disabled=disabled;resend.disabled=disabled;
 $('auth-switch').disabled=busy;$('auth-forgot').disabled=busy;
 for(const el of form.querySelectorAll('input,button[data-toggle-password]'))el.disabled=busy||Boolean(active);
 submit.setAttribute('aria-busy',String(busy&&!active));form.setAttribute('aria-busy',String(busy));
}
function view(next,clear=true){
 mode=next;canLink=false;registerLink.hidden=true;resend.hidden=true;
 const registration=mode==='register', reset=mode==='reset';
 $('auth-heading').textContent=registration?'Create your account.':reset?'Reset your password.':'Welcome back.';
 $('auth-description').textContent=registration?'Set up your private study workspace. Invitation required.':reset?'Enter your authorized email to receive a reset link.':'Your mission continues here.';
 $('auth-name-field').hidden=!registration;$('auth-name').required=registration;
 $('auth-confirm-field').hidden=!registration;$('auth-confirm').required=registration;
 $('auth-password-field').hidden=reset;$('auth-password').required=!reset;
 $('auth-password').autocomplete=registration?'new-password':'current-password';
 $('auth-password').minLength=registration?8:0;
 $('auth-options').hidden=registration||reset;
 $('auth-alternative').hidden=reset;
 $('auth-submit-text').textContent=registration?'Create account':reset?'Send reset link':'Sign in';
 $('auth-google-label').textContent=registration?'Sign up with Google':'Continue with Google';
 $('auth-switch-label').textContent=registration?'Already have an account?':reset?'Remember your password?':'New here?';
 $('auth-switch').textContent=registration||reset?'Sign in':'Create an account';
 document.title=(registration?'Create account':reset?'Reset password':'Sign in')+' · Mission Study';
 if(clear)message();
 $('auth-password').value='';$('auth-confirm').value='';
 for(const b of form.querySelectorAll('button[data-toggle-password]')){const field=$(b.dataset.togglePassword);field.type='password';b.setAttribute('aria-label','Show password');b.setAttribute('aria-pressed','false')}
}
$('auth-switch').onclick=()=>view(mode==='signin'?'register':'signin');
$('auth-forgot').onclick=()=>view('reset');
form.querySelectorAll('button[data-toggle-password]').forEach(b=>b.onclick=()=>{const field=$(b.dataset.togglePassword),show=field.type==='password';field.type=show?'text':'password';b.setAttribute('aria-pressed',String(show));b.setAttribute('aria-label',show?'Hide password':'Show password')});
function errorText(e){
 const known={
 'auth/invitation-check-unavailable':'Could not check your invitation. Check your connection and try again.',
 'auth/invalid-credential':'The email or password is incorrect. If you normally use Google, choose Continue with Google.',
 'auth/wrong-password':'The email or password is incorrect.',
 'auth/user-not-found':'The email or password is incorrect.',
 'auth/invalid-email':'Enter a valid email address.',
 'auth/email-already-in-use':'An account already exists. Verify with Google to add a password, or use password reset.',
 'auth/credential-already-in-use':'That sign-in method belongs to another account. Use the existing account.',
 'auth/provider-already-linked':'A password is already set. Use sign in or password reset.',
 'auth/weak-password':'Choose a stronger password with at least 8 characters.',
 'auth/password-does-not-meet-requirements':'Choose a stronger password that meets the security requirements.',
 'auth/popup-closed-by-user':'Google sign-in was cancelled. Try again when ready.',
 'auth/popup-blocked':'Your browser blocked the sign-in window. Allow pop-ups and try again.',
 'auth/cancelled-popup-request':'Sign-in was interrupted. Please try again.',
 'auth/network-request-failed':'Connection interrupted. Check your internet and try again.',
 'auth/too-many-requests':'Too many attempts. Please wait and try again.',
 'auth/user-disabled':'This account is disabled. Contact the workspace owner.',
 'auth/operation-not-allowed':'This sign-in method is currently unavailable. Try Google sign-in.',
 'auth/unauthorized-domain':'This website is not authorized for authentication.',
 };
 return known[e?.code]||'Unable to complete this request. Please try again.';
}
async function action(fn){
 if(busy||!initialized||active)return;busy=true;message();controls();
 try{await fn()}catch(e){message(errorText(e),'error')}finally{busy=false;controls()}
}
async function persistence(){await setPersistence(auth,$('auth-remember').checked?browserLocalPersistence:browserSessionPersistence)}
async function activate(u){
 if(active)return;
 if(!u?.email){if(u)await signOut(auth);showGate();message('Choose a Google or email account with a valid email address.','error');return}
 // Firebase renews expiring tokens automatically. Avoid an unnecessary refresh for verified sessions.
 const result=await u.getIdTokenResult(!u.emailVerified);
 if(!['google.com','password'].includes(result.signInProvider)){await signOut(auth);showGate();message('Use Google or email and password to sign in.','error');return}
 if(!u.emailVerified){
  if(!await authorized(u.email)){await signOut(auth);showGate();message('This account has not been invited. Use an authorized email.','error');return}
  showGate();pendingVerification=u;
  resend.hidden=false;
  message('Verify your email using the link in your inbox, then sign in again.','error');
  return;
 }
 if(!await checkInvitation(u,{token:result.token,prime:true})){await signOut(auth);showGate();message('This account has not been invited. Contact the workspace owner.','error');return}
 if(auth.currentUser?.uid!==u.uid||active){initialRead=null;return;}
 pendingVerification=null;resend.hidden=true;active=u;$('auth-password').value='';$('auth-confirm').value='';
 window.missionAccount=Object.freeze({displayName:u.displayName||(u.email===ownerEmail?'Aashish Pant':'Student'),legacyOwner:u.email===ownerEmail,provider:result.signInProvider});controls();login.disabled=true;submit.disabled=true;
 document.querySelector('#account').textContent=u.email;
 showLoading();
 const script=document.createElement('script');script.src='/tracker.js?v=securefast1';
 script.onload=()=>{if(allowed(auth.currentUser))showWorkspace()};
 script.onerror=()=>bootError('Unable to load your workspace. Please try again.');document.body.append(script);
}
login.onclick=()=>action(async()=>{
 if(auth.currentUser&&!active)await signOut(auth);
 await persistence();const result=await signInWithPopup(auth,provider);await activate(result.user);
});
form.onsubmit=async e=>{
 e.preventDefault();
 const email=$('auth-email').value.trim().toLowerCase(), password=$('auth-password').value, name=$('auth-name').value.trim();
 if(mode!=='signin'&&!await authorized(email)){message('This email has not been invited. Try the direct invitation link or continue with Google.','error');return}
 if(mode==='register'&&(!name||password.length<8||password!==$('auth-confirm').value)){message(!name?'Enter your full name.':password.length<8?'Use at least 8 characters for your password.':'Passwords do not match.','error');return}
 return action(async()=>{
  if(mode==='reset'){
   await sendPasswordResetEmail(auth,email);
   message('If a password account exists, a reset link will arrive in your email.','success');return;
  }
  if(auth.currentUser&&!active){await signOut(auth);pendingVerification=null;resend.hidden=true}
  await persistence();
  if(mode==='register'){
   let result;
   try{result=await createUserWithEmailAndPassword(auth,email,password)}
   catch(e){if(e.code==='auth/email-already-in-use'){canLink=true;registerLink.hidden=false;message(errorText(e),'error');return}throw e}
   pendingVerification=result.user;
   await updateProfile(result.user,{displayName:name});
   view('signin',false);resend.hidden=false;
   await sendEmailVerification(result.user);
   message('Account created. Check your inbox to verify your email, then sign in.','success');return;
  }
  const result=await signInWithEmailAndPassword(auth,email,password);
  await activate(result.user);
 });
};
registerLink.onclick=async()=>{
 const email=$('auth-email').value.trim().toLowerCase(),password=$('auth-password').value;
 if(!canLink||mode!=='register'||!await authorized(email)||password.length<8||password!==$('auth-confirm').value){message('Enter your authorized email and matching passwords first.','error');return}
 return action(async()=>{
  if(auth.currentUser&&!active)await signOut(auth);
  await persistence();const result=await signInWithPopup(auth,provider);
  if(result.user.email?.toLowerCase()!==email||!result.user.emailVerified){await signOut(auth);message('Choose the same verified Google account as the registration email.','error');return}
  if(!await checkInvitation(result.user)){await signOut(auth);message('This account has not been invited. Contact the workspace owner.','error');return}
  if(result.user.providerData.some(p=>p.providerId==='password')){await signOut(auth);view('signin',false);message('A password is already configured. Sign in or reset it.','error');return}
  const linked=await linkWithCredential(result.user,EmailAuthProvider.credential(email,password));
  await activate(linked.user);
 });
};
resend.onclick=()=>action(async()=>{
 if(!pendingVerification||auth.currentUser?.uid!==pendingVerification.uid){message('Sign in again to resend your verification email.','error');return}
 await pendingVerification.reload();
 if(pendingVerification.emailVerified){await activate(pendingVerification);return}
 await sendEmailVerification(pendingVerification);
 message('Verification email sent. Check your inbox and spam folder.','success');
});
window.logout=async()=>{initialRead=null;$('tracker').hidden=true;await signOut(auth);location.reload()};
onAuthStateChanged(auth,async u=>{
 initialized=true;
 if(active&&u?.uid!==active.uid){initialRead=null;$('tracker').hidden=true;location.reload();return}
 if(busy)return;
 controls();
 if(!u){showGate();message();return}
 try{await activate(u)}catch(e){
  if(!$('session-loading').hidden)bootError(errorText(e));
  else message(errorText(e),'error')
 }
},e=>bootError(errorText(e)));

