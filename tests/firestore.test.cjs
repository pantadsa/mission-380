// Run with the Firestore emulator on localhost. No production requests.
const assert = require('node:assert/strict');
const url = 'http://127.0.0.1:8189/v1/projects/demo-mission/databases/(default)/documents/progress';
const encode = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
const time = Math.floor(Date.now() / 1000);
function headers(uid, verified = true, provider = 'password') {
  const claims = {
    sub: uid,
    user_id: uid,
    iat: time,
    exp: time + 3600,
    aud: 'demo-mission',
    iss: 'https://securetoken.google.com/demo-mission',
    email: uid + '@example.com',
    email_verified: verified,
    firebase: { sign_in_provider: provider },
  };
  return {
    'Content-Type': 'application/json',
    Authorization: 'Bearer ' + encode({ alg: 'none', typ: 'JWT' }) + '.' + encode(claims) + '.',
  };
}
(async () => {
  const patch = (uid, h, data = { data: { stringValue: '{}' } }) =>
    fetch(url + '/' + uid, { method: 'PATCH', headers: h, body: JSON.stringify({ fields: data }) });
  const a = headers('studentA'),
    b = headers('studentB', true, 'google.com');
  for (const [uid, h] of [
    ['studentA', a],
    ['studentB', b],
  ]) {
    assert.equal((await patch(uid, h)).status, 200);
    assert.equal((await fetch(url + '/' + uid, { headers: h })).status, 200);
  }
  const original = JSON.stringify({ notes: 'private test notes', target: 180 });
  assert.equal((await patch('studentA', a, { data: { stringValue: original } })).status, 200);
  for (const h of [b, headers('studentA', false), headers('studentA', true, 'anonymous'), {}]) {
    assert.equal((await fetch(url + '/studentA', { headers: h })).status, 403);
    assert.equal((await patch('studentA', h)).status, 403);
  }
  assert.equal((await patch('studentA', a, { unexpected: { stringValue: '{}' } })).status, 403);
  assert.equal((await fetch(url, { headers: a })).status, 403);
  assert.equal((await fetch(url + '/studentA', { method: 'DELETE', headers: a })).status, 403);
  const check = await fetch(url + '/studentA', { headers: a });
  assert.equal((await check.json()).fields.data.stringValue, original);
  console.log(
    'PASS verified private progress, denied cross-account reads/writes, list, delete and invalid data',
  );
})();
