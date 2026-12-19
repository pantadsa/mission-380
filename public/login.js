import {initializeApp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import {getAuth,GoogleAuthProvider,signInWithPopup,signOut,onAuthStateChanged} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
const config={apiKey:'AIzaSyCYdRNDUQ9kqzbVxY7CkOKXko2AYJvxkAg',authDomain:'mission380-52210.firebaseapp.com',projectId:'mission380-52210',appId:'1:1099368354609:web:c7caa4a76bfafa86719610'};
const auth=getAuth(initializeApp(config)), provider=new GoogleAuthProvider(), notice=document.querySelector('#notice'),login=document.querySelector('#login');
provider.setCustomParameters({prompt:'select_account'});
const ownerEmail='pantaashish2076@gmail.com';
const authorizedEmails=new Set([ownerEmail,'pantaashish00@gmail.com']);
const allowed=u=>Boolean(u?.emailVerified&&authorizedEmails.has(u.email));
login.onclick=async()=>{try{await signInWithPopup(auth,provider)}catch(e){notice.textContent='Sign-in failed: '+e.code}};
window.logout=async()=>{await signOut(auth);location.reload()};
let active;
window.accountFetch=async(_,opts={})=>{
 const u=auth.currentUser;if(!allowed(u)||u.uid!==active?.uid)throw Error('Unauthorized');
 const token=await u.getIdToken(), headers={Authorization:'Bearer '+token,'Content-Type':'application/json'},path='https://firestore.googleapis.com/v1/projects/'+config.projectId+'/databases/(default)/documents/progress/'+encodeURIComponent(u.uid);
 const read=await fetch(path,{headers,signal:opts.signal});
 if(!read.ok&&read.status!==404)return read;
 const doc=await read.json(),revision=doc.updateTime||0,records=JSON.parse(doc.fields?.data?.stringValue||'{}');
 if(opts.method!=='POST')return Response.json({owner:u.uid,revision,records});
 const body=JSON.parse(opts.body);if(body.owner!==u.uid)return new Response(null,{status:403});
 if(body.revision!==revision)return new Response(null,{status:409});
 const condition=revision?'updateTime='+encodeURIComponent(revision):'exists=false';
 const write=await fetch(path+'?currentDocument.'+condition,{method:'PATCH',headers,signal:opts.signal,body:JSON.stringify({fields:{data:{stringValue:JSON.stringify({...records,...body.patch})}}})});
 if(!write.ok)return new Response(null,{status:[400,409,412].includes(write.status)?409:write.status});
 return Response.json({revision:(await write.json()).updateTime});
};
onAuthStateChanged(auth,async u=>{
 if(active&&u?.uid!==active.uid){location.reload();return}
 if(!u){login.disabled=false;notice.textContent='Use your authorized Google account.';return}
 const result=await u.getIdTokenResult();
 if(!allowed(u)||result.signInProvider!=='google.com'){await signOut(auth);notice.textContent='Access denied. Use your authorized Google account.';return}
 active=u;window.missionAccount=Object.freeze({displayName:u.displayName|| (u.email===ownerEmail?'Aashish Pant':'Student'),legacyOwner:u.email===ownerEmail});login.disabled=true;window.classroomRestore?.();
 document.querySelector('#account').textContent=u.email;
 const script=document.createElement('script');script.src='/tracker.js?v=accounts2';script.onload=()=>{document.querySelector('#gate').hidden=true;document.querySelector('#tracker').hidden=false};script.onerror=()=>{notice.textContent='Unable to load tracker. Reload to retry.'};document.body.append(script);
});
