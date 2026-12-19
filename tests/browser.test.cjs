// Run from repo root with Playwright and Chromium. All requests are intercepted.
const assert = require('node:assert/strict'),
  { chromium } = require('playwright');
const origin = 'http://localhost:4000';
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args: ['--no-sandbox'],
  });
  try {
    const p = await browser.newPage({
      viewport: { width: 1360, height: 850 },
      timezoneId: 'America/New_York',
      reducedMotion: 'reduce',
    });
    p.setDefaultTimeout(4000);
    const errors = [];
    p.on('pageerror', (e) => {
      console.error(e.message);
      errors.push(e.message);
    });
    let offline = false,
      revision = 1,
      records = {},
      signed = false;
    let student = false;
    const dbPath = '/v1/projects/mission380-52210/databases/(default)/documents/progress/browser-test';
    await p.route('**/*', async (r) => {
      const req = r.request(),
        url = new URL(req.url());
      if (url.origin === origin)
        return r.fulfill({ path: 'public' + (url.pathname === '/' ? '/index.html' : url.pathname) });
      if (url.hostname === 'www.gstatic.com')
        return r.fulfill({
          contentType: 'text/javascript',
          headers: { 'Access-Control-Allow-Origin': '*' },
          body: `
 export function initializeApp(){return {}}
 const user={email:'${student ? 'student@example.org' : 'pantaashish2076@gmail.com'}',displayName:'Test',uid:'${student ? 'learner' : 'browser-test'}',emailVerified:true,getIdTokenResult:async()=>({signInProvider:'password'}),getIdToken:async()=>'fake-token'};
 export const getAuth=()=>({currentUser:${signed ? 'user' : 'null'}});
 export class GoogleAuthProvider{setCustomParameters(){}}
 export const onAuthStateChanged=(auth,fn)=>fn(auth.currentUser),
 signInWithEmailAndPassword=async a=>{a.currentUser=user;return {user}},
 signInWithPopup=signInWithEmailAndPassword,signOut=async()=>{},setPersistence=async()=>{},
 createUserWithEmailAndPassword=null,sendEmailVerification=null,sendPasswordResetEmail=async()=>{},
 updateProfile=null,browserLocalPersistence=null,browserSessionPersistence=null,EmailAuthProvider=null,linkWithCredential=null;
 `,
        });
      if (url.hostname === 'firestore.googleapis.com') {
        assert.equal(url.pathname, student ? dbPath.replace('browser-test', 'learner') : dbPath);
        if (offline) return r.abort();
        if (req.method() === 'PATCH') {
          assert.equal(String(revision), url.searchParams.get('currentDocument.updateTime'));
          records = JSON.parse(req.postDataJSON().fields.data.stringValue);
          revision++;
        }
        return r.fulfill({
          json: { fields: { data: { stringValue: JSON.stringify(records) } }, updateTime: String(revision) },
          headers: { 'Access-Control-Allow-Origin': '*' },
        });
      }
      return r.abort();
    });
    const click = (sel) => p.locator(sel).first().click(),
      nav = (name) => click('#workspace-nav button[title="' + name + '"]');
    const waitSync = () => p.waitForFunction(() => ready && !busy && Object.keys(pending).length === 0);
    const load = async () => {
      await p.reload();
      await p.waitForSelector('.mast');
      await waitSync();
    };
    await p.goto(origin);
    assert.equal(await p.innerText('#gate .ws-brand-text'), 'Mission Study');
    await click('.auth-eye');
    assert.equal(await p.getAttribute('#auth-password', 'type'), 'text');
    await click('#auth-forgot');
    await p.fill('#auth-email', 'student@example.org');
    await click('#auth-submit');
    await p.waitForSelector('#notice[data-kind=success]');
    assert(await p.locator('#tracker').isHidden());
    await click('#auth-switch');
    await p.fill('#auth-email', 'pantaashish2076@gmail.com');
    await p.fill('#auth-password', 'test-only');
    offline = true;
    await click('#auth-submit');
    signed = true;
    await p.waitForSelector('#warn a');
    assert(await p.locator('.ws-skeleton-page').isVisible());
    offline = false;
    await click('#sync');
    await p.waitForSelector('.mast');
    await waitSync();
    assert.equal(await p.locator('.empty-plot').count(), 1);
    assert.equal(await p.innerText('.ws-brand .ws-brand-text'), 'Mission Study');
    const homeDate = await p.evaluate(() => today());
    assert.equal(await p.getAttribute('#college-day time', 'datetime'), homeDate);
    assert.equal(await p.locator('#college-day button, #college-day a').count(), 0);
    assert.equal(await p.locator('#college-day time').count(), 1);
    assert((await p.innerText('#college-day time')).includes(await p.evaluate(() => collegeDate(today()))));
    console.log('PASS compact dashboard shows only today in Nepal');
    await click('.ws-collapse');
    assert(await p.evaluate(() => document.body.classList.contains('ws-sidebar-collapsed')));
    await click('.ws-collapse');
    await nav('My Subjects');
    await click('.ws-topic input');
    await waitSync();
    assert(records['d:3-0-0']);
    await click('.related button');
    await p.fill('#note-title', 'Graph theory');
    await p.fill('.paper textarea', '<b>literal text</b>');
    await click('.paper button');
    await waitSync();
    const note = Object.keys(records).find((k) => k.startsWith('x:note-'));
    assert.equal(records[note].subject, 3);
    await load();
    await nav('Notes');
    assert.equal(await p.inputValue('.paper textarea'), '<b>literal text</b>');
    await p.fill('.paper textarea', 'Updated');
    await p.waitForFunction(() => document.querySelector('#note-status').textContent.includes('Saved'));
    await waitSync();
    assert.equal(records[note].body, 'Updated');
    await p.fill('[aria-label="Search notes"]', 'no match');
    assert.equal(await p.locator('.note-link').count(), 0);
    console.log('PASS mocked sign-in, loading, offline recovery, navigation, topic and note persistence');
    await nav('Tasks & Goals');
    await click('.ws-heading-actions .action');
    await p.fill('[name=titleText]', 'Revision drill');
    await click('#taskModal summary');
    await p.selectOption('[name=priority]', 'High');
    await click('#taskModal .action');
    await waitSync();
    await p.fill('[aria-label="Search tasks"]', 'drill');
    assert.equal(await p.locator('.task-item').count(), 1);
    await click('.task-item input');
    await waitSync();
    await p.getByRole('button', { name: 'Completed', exact: true }).click();
    assert.equal(await p.locator('.task-item').count(), 1);
    await nav('Calendar');
    await p.getByRole('button', { name: 'Week', exact: true }).click();
    assert.equal(await p.locator('.calday').count(), 7);
    await click('.calhead [aria-label=Next]');
    await click('.calday');
    await nav('College Routine');
    await click('.groups button:last-child');
    await waitSync();
    assert.equal(records.group, 'B');
    await nav('Dashboard');
    assert.match(await p.innerText('#college-day'), /Group B/);
    await nav('Daily Routine');
    await click('.ws-heading-actions button');
    await p.fill('[name=name0]', 'Breakfast & reading');
    await click('#taskModal .action');
    await click('.ob-routine-row input');
    await waitSync();
    assert(
      Object.keys(records).some((k) => k.startsWith('x:plan-') && records[k][0][1] === 'Breakfast & reading'),
    );
    await nav('Exam Schedule');
    await p.selectOption('[aria-label="Exam type"]', { index: 1 });
    await p.fill('.ws-exam-row input >> nth=0', '2027-03-20');
    await waitSync();
    assert.equal(records['e:1:0'], '2027-03-20');
    console.log(
      'PASS task creation, filtering and completion, calendar, group selection, routine editing, exams',
    );
    await nav('Study Timer');
    await p.selectOption('#forestSubject', '1');
    await p.selectOption('#forestTopic', { index: 1 });
    await click('#forestStart');
    await p.waitForFunction(() => forestElapsed() >= 1);
    await click('#forestStart');
    const elapsed = await p.evaluate(() => forestElapsed());
    await load();
    assert.equal(await p.evaluate(() => forestElapsed()), elapsed);
    await click('#active-session');
    await click('#forestStart');
    await click('#break-controls button');
    await p.waitForFunction(() => forestBreakRemaining() < 299);
    await click('#break-controls button:last-child');
    await click('#forestStart');
    await p.waitForFunction(() => forestElapsed() >= 2);
    offline = true;
    await click('#forestFinish');
    await p.waitForSelector('#sync.pending');
    offline = false;
    await load();
    await waitSync();
    const sessions = Object.keys(records).filter((k) => k.startsWith('x:session-'));
    assert.equal(sessions.length, 1);
    const record = records[sessions[0]];
    assert(record.topic);
    assert.equal(record.subject, 1);
    assert(record.breakSeconds >= 1);
    assert(record.seconds >= 2);
    await nav('Study Analytics');
    assert.equal(await p.evaluate(() => periodStats(7).total), record.seconds);
    assert.equal(await p.evaluate(() => periodStats(7).tasks), 1);
    await click('.ws-chart-bar:last-child');
    await p.fill('#ws-history-search', 'nothing found');
    assert.equal(await p.locator('tbody tr').count(), 0);
    await p.fill('#ws-history-search', record.topic);
    assert.equal(await p.locator('tbody tr').count(), 1);
    console.log('PASS pause/refresh, resume, timed break, offline save, replay, analytics and history');
    for (const width of [1360, 1024, 881, 768, 390, 320]) {
      await p.setViewportSize({ width, height: 820 });
      for (let i = 0; i < 16; i++) {
        const view = await p.evaluate((i) => {
          go(i);
          return [tab, document.documentElement.scrollWidth];
        }, i);
        assert.deepEqual(view, [i, width], 'overflow or wrong view ' + i + ' width ' + width);
      }
    }
    await click('#ws-mobile-nav button:last-child');
    await nav('Settings');
    assert.equal(await p.evaluate(() => tab), 11);
    await click('#ws-mobile-nav button');
    assert.equal(await p.evaluate(() => tab), 3);
    // A different verified user on the same device starts with an empty account.
    await waitSync();
    const ownerRecords = records;
    const snapshot = structuredClone(records);
    const ownerRevision = revision;
    const ownerView = () =>
      p.evaluate(() => [
        names,
        wsProfileName(),
        state.group,
        wsExamRecords(),
        forestSessions(),
        state.done,
        state.tasks,
      ]);
    const beforeSetup = await ownerView();
    student = true;
    records = {};
    await p.reload();
    await p.waitForSelector('#study-setup[open]');
    const fill = (k, v) => p.fill('#study-setup [name="' + k + '"]', v);
    const advance = () => click('#study-setup .action');
    await fill('name', 'Mira');
    await fill('college', 'Test College');
    await fill('semester', 'Semester 2');
    await advance();
    await fill('course0', 'Art & Design');
    await fill('topics0', '# Design\nPerspective\nLine drawing');
    await p.reload();
    await p.waitForSelector('#study-setup [name=course0]');
    assert.equal(await p.inputValue('#study-setup [name=course0]'), 'Art & Design');
    await click('[data-action=courses]');
    await fill('course1', 'History');
    await advance();
    await click('[data-action=slots]');
    await fill('note0', 'Studio 3');
    await fill('to0', '07:00');
    await advance();
    assert.match(await p.innerText('#study-setup [role=alert]'), /Check class/);
    await fill('to0', '09:00');
    await advance();
    await fill('goal', 'GPA 3.9');
    await fill('daily', '90');
    await advance();
    await p.waitForSelector('.mast');
    await waitSync();
    assert.match(await p.innerText('.mast'), /Mira[\s\S]*Test College · Semester 2 · GPA 3.9/);
    assert.deepEqual(
      await p.evaluate(() => [names, forestTarget(), wsExamRecords().length, forestSessions().length]),
      [['Art & Design', 'History'], 90, 0, 0],
    );
    await p.evaluate(() => go(13));
    assert.match(await p.innerText('#view'), /Studio 3/);
    await p.evaluate(() => go(0));
    await click('.ws-topic input');
    await waitSync();
    await load();
    assert.equal(await p.locator('#study-setup').count(), 0);
    await p.evaluate(() => go(0));
    assert(await p.isChecked('.ws-topic input >> nth=0'));
    await click('.ws-heading-actions button');
    await fill('topics0', '# Design\nLine drawing\nPerspective');
    await advance();
    await advance();
    await advance();
    await waitSync();
    assert(await p.isChecked('.ws-topic input >> nth=1'));
    for (const width of [320, 1360]) {
      await p.setViewportSize({ width, height: 820 });
      for (let i = 0; i < 16; i++) {
        assert.equal(
          await p.evaluate((i) => {
            go(i);
            return document.documentElement.scrollWidth;
          }, i),
          width,
          'Student page ' + i,
        );
      }
    }
    console.log(
      'PASS first login, draft, personalized curriculum, routine, goals, isolation, editing and returning student',
    );
    assert.deepEqual(ownerRecords, snapshot);
    student = false;
    records = ownerRecords;
    revision = ownerRevision;
    await load();
    assert.equal(await p.locator('#study-setup').count(), 0);
    assert.deepEqual(await ownerView(), beforeSetup);
    assert.deepEqual(records, snapshot);
    assert.equal(revision, ownerRevision);
    console.log('PASS returning owner skips onboarding with the original records and no extra writes');
    assert.deepEqual(errors, []);
    console.log('PASS 16 pages x 6 widths, mobile menu and bottom navigation');
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
