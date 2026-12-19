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
 const user={email:'pantaashish2076@gmail.com',displayName:'Test',uid:'browser-test',emailVerified:true,getIdTokenResult:async()=>({signInProvider:'password'}),getIdToken:async()=>'fake-token'};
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
        assert.equal(url.pathname, dbPath);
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
    await click('.auth-eye');
    assert.equal(await p.getAttribute('#auth-password', 'type'), 'text');
    await click('#auth-forgot');
    await p.fill('#auth-email', 'notinvited@example.org');
    await click('#auth-submit');
    await p.waitForSelector('#notice[data-kind=error]');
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
    const homeDate = await p.evaluate(() => today());
    const selectedLabel = '#college-day [aria-pressed=true] strong';
    await p.evaluate(() => showCollegeDate('2026-12-25'));
    assert.equal(await p.innerText(selectedLabel), 'POUSH 10');
    await click('#college-day .day-right');
    await click('#college-day .day-right');
    assert.equal(await p.innerText(selectedLabel), 'POUSH 12');
    await click('.period-empty button');
    assert.equal(await p.locator('#college-day .lesson').count(), 5);
    assert.equal(await p.locator('#college-day .interval').count(), 2);
    assert.match(await p.innerText('#college-day'), /Practical · SRS/);
    assert.equal(await p.evaluate(() => day), homeDate);
    await click('#college-day header .ws-text-btn');
    assert.deepEqual(await p.evaluate(() => [tab, day]), [13, '2026-12-28']);
    await nav('Dashboard');
    await click('#college-day .day-left');
    await click('#college-day header .ws-secondary');
    assert.equal(await p.getAttribute('#college-day time', 'datetime'), homeDate);
    console.log('PASS dashboard Nepali dates, day selection, breaks, next class day and full week');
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
    await p.evaluate(() => showCollegeDate('2026-12-28'));
    assert.match(await p.innerText('#college-day'), /Practical · ASV/);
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
    assert.deepEqual(errors, []);
    console.log('PASS 16 pages x 6 widths, mobile menu and bottom navigation');
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
