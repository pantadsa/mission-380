// A second view of the existing study timer; no independent clock or storage.
(() => {
  'use strict';
  let active = null, opening = false;
  const CSS = `
    :root{color-scheme:dark;font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;background:#0b1120;color:#f1f5f9}
    *{box-sizing:border-box}body{margin:0;min-height:100vh;padding:14px;display:flex;align-items:center;justify-content:center}
    main{width:100%;max-width:440px;display:grid;gap:10px}
    header,footer,.controls{display:flex;align-items:center;gap:8px}
    header{justify-content:space-between}
    .brand{font-weight:750;letter-spacing:-.035em;font-size:14px}
    .brand b{color:#91b9ff}.badge{font-size:11px;font-weight:650;color:#a5c5ff;background:#17284a;border:1px solid #294773;border-radius:6px;padding:4px 7px;white-space:nowrap}
    main[data-state="completed"] .badge{color:#8ce5be;background:#123328;border-color:#285c49}
    main[data-state="paused"] .badge{color:#f3d091;background:#322818;border-color:#634b26}
    .clock{background:#121d30;border:1px solid #26364d;border-radius:12px;padding:13px 9px 12px;text-align:center;min-width:0}
    .time{font-size:clamp(32px,17vw,56px);font-weight:720;letter-spacing:-.06em;font-variant-numeric:tabular-nums;line-height:1.04;color:#f1f5f9;white-space:nowrap}
    .time.long{font-size:clamp(26px,13vw,46px)}
    .subject{color:#b5c5dd;font-size:12px;font-weight:530;margin:6px 0 10px;overflow-wrap:anywhere;max-height:2.7em;overflow:hidden}
    .progress{height:4px;width:100%;background:#27354c;border-radius:4px;overflow:hidden}
    .bar{background:#6095ff;height:100%;border-radius:4px;width:0%}
    main[data-state="completed"] .bar{background:#59c99b}
    button{font:inherit;font-size:12px;font-weight:650;min-height:34px;border:1px solid #31425d;border-radius:8px;background:#172338;color:#e5edf9;padding:7px 10px;cursor:pointer;line-height:1.15}
    button:hover:not(:disabled){background:#243650}button:focus-visible{outline:2px solid #8db5ff;outline-offset:2px}button:disabled{opacity:.42;cursor:not-allowed}
    .primary{background:#6396ff;border-color:#6396ff;color:#091426;flex:1}
    .primary:hover:not(:disabled){background:#93b7ff}
    footer{justify-content:space-between;flex-wrap:wrap;color:#9aacc6;font-size:11px}
    footer button{border:0;background:transparent;color:#a8c7ff;font-size:11px;padding:3px 0;min-height:22px}
    footer button:hover:not(:disabled){background:transparent;color:white;text-decoration:underline}
    .alerts{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
    @media(max-width:280px){body{padding:8px}.controls{gap:5px}button{padding:6px;font-size:11px}.badge{font-size:10px}.brand{font-size:12px}}
    @media(prefers-reduced-motion:no-preference){.bar{transition:width .3s linear}}
  `;
  function authorized() {
    return typeof ready !== 'undefined' && ready && !!owner && !document.getElementById('tracker')?.hidden;
  }
  function setText(node, value) {
    if (node.textContent !== value) node.textContent = value;
  }
  function audioForClick() {
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return null;
      const audio = new Audio();
      audio.resume().catch(() => {});
      return audio;
    } catch { return null; }
  }
  function closeAudio(audio) {
    try { audio?.close().catch(() => {}); } catch {}
  }
  function chime(session) {
    if (!session.sound || !session.audio) return;
    const audio = session.audio;
    try {
      if (audio.state !== 'running') return;
      const now = audio.currentTime;
      [523.25, 659.25, 783.99].forEach((hz, i) => {
        const oscillator = audio.createOscillator(), gain = audio.createGain(), start = now + i * .22;
        oscillator.type = 'sine';
        oscillator.frequency.value = hz;
        gain.gain.setValueAtTime(.001, start);
        gain.gain.exponentialRampToValueAtTime(.13, start + .025);
        gain.gain.exponentialRampToValueAtTime(.001, start + .42);
        oscillator.connect(gain);
        gain.connect(audio.destination);
        oscillator.start(start);
        oscillator.stop(start + .44);
      });
    } catch {}
  }
  function alertCompleted(session, subject) {
    chime(session);
    try {
      if (session.notifications && window.Notification?.permission === 'granted') {
        const notification = new Notification('Study session complete', {
          body: subject + ' · Your focus time has been recorded.',
          icon: '/summit.svg', tag: 'mission-study-timer'
        });
        notification.onclick = () => { window.focus(); notification.close(); };
      }
    } catch {}
  }
  function cleanup(session) {
    if (!session) return;
    if (session.interval != null) {
      try { session.win.clearInterval(session.interval); } catch {}
      session.interval = null;
    }
    closeAudio(session.audio);
    if (active === session) active = null;
  }
  function close(session) {
    if (!session) return;
    cleanup(session);
    try { if (!session.win.closed) session.win.close(); } catch {}
  }
  function updateAlertButtons(session) {
    const {sound, notifications} = session.ui;
    setText(sound, session.sound && session.audio ? 'Sound on' : 'Sound off');
    sound.setAttribute('aria-pressed', String(!!(session.sound && session.audio)));
    const permission = window.Notification?.permission;
    const label = !permission ? 'Desktop alerts unavailable' : permission === 'denied' ? 'Desktop alerts blocked' :
      session.notifications && permission === 'granted' ? 'Desktop alerts on' : 'Enable desktop alerts';
    setText(notifications, label);
    notifications.disabled = !permission || permission === 'denied';
    notifications.setAttribute('aria-pressed', String(session.notifications && permission === 'granted'));
  }
  function refresh(session) {
    if (active !== session) return;
    if (session.win.closed || !authorized() || session.owner !== owner) { close(session); return; }
    // Schedule on the visible PiP window, not the backgrounded opener. The
    // original tracker still owns timestamp math, automatic finish and saving.
    forestUpdate();
    window.missionFlipClock?.refresh();
    wsLiveUpdate();
    const run = forestRun, br = forestBreak, completed = !run && !br && !!forestSummary;
    const c = forestClock();
    const subject = studySubjectName(run?.subject ?? (completed ? forestSummary.subject : forestSubject));
    const state = br ? (br.started ? 'Break' : 'Break paused') : run ? (run.started ? 'Focusing' : 'Paused') : completed ? 'Completed' : 'Ready';
    const ui = session.ui;
    ui.root.dataset.state = completed ? 'completed' : state.includes('paused') || state === 'Paused' ? 'paused' : 'ready';
    setText(ui.status, c.stopwatch && state === 'Focusing' ? 'Stopwatch' : state);
    setText(ui.time, wsClockTime(c.seconds, c.forceHours));
    ui.time.setAttribute('aria-label', c.label);
    ui.time.classList.toggle('long', c.forceHours);
    setText(ui.subject, c.stopwatch ? subject + ' · Stopwatch' : subject);
    ui.bar.style.width = (100 * c.fraction) + '%';
    ui.bar.parentElement?.toggleAttribute('hidden', c.stopwatch && !completed);
    setText(ui.toggle, br ? (br.started ? 'Pause break' : 'Resume break') : run?.started ? 'Pause' : run ? 'Resume' : completed ? 'New session' : 'Start');
    setText(ui.finish, br ? 'End break' : 'Finish & save');
    ui.finish.disabled = !br && (!run || forestElapsed() < 1);
    ui.reset.disabled = !run && !br && !completed;
    // Only alert for a naturally elapsed, recorded study session that was
    // observed running. No alerts on opening an old summary, reset or early save.
    const prior = session.running;
    if (completed && prior && Date.now() >= prior.deadline &&
        extras()['session-' + prior.id]?.seconds >= prior.limit &&
        !session.alerted.has(prior.id)) {
      session.alerted.add(prior.id);
      alertCompleted(session, subject);
    }
    session.running = run?.started && !br && run.mode !== 'stopwatch' ? {id: run.id, limit: run.limit, deadline: run.started + (run.limit - run.elapsed) * 1000} : null;
    updateAlertButtons(session);
  }
  function mount(session) {
    const doc = session.win.document;
    doc.title = 'Mission Study · Floating timer';
    const style = doc.createElement('style');
    style.textContent = CSS;
    doc.head.append(style);
    const root = doc.createElement('main');
    root.innerHTML = '<header><span class="brand">Mission <b>Study</b></span><span class="badge" id="status" role="status">Ready</span></header>' +
      '<div class="clock"><div id="time" class="time" role="timer" aria-label="Time remaining">--:--</div><div id="subject" class="subject"></div><div class="progress" aria-hidden="true"><div id="bar" class="bar"></div></div></div>' +
      '<div class="controls"><button id="toggle" class="primary">Start</button><button id="finish">Finish &amp; save</button><button id="reset" title="Confirm reset in Mission Study">Reset</button></div>' +
      '<footer><div class="alerts"><button id="sound" type="button">Sound on</button><button id="notifications" type="button">Enable desktop alerts</button></div><button id="return" type="button">Open study ↗</button></footer>';
    doc.body.append(root);
    const ui = session.ui = {root};
    for (const id of ['status','time','subject','bar','toggle','finish','reset','sound','notifications','return']) ui[id] = root.querySelector('#' + id);
    const act = fn => () => {
      if (active !== session || !authorized() || owner !== session.owner) return;
      const runId = forestRun?.id, priorBreak = forestBreak;
      refresh(session);
      if (active !== session || runId !== forestRun?.id || priorBreak !== forestBreak) return;
      fn();
      refresh(session);
    };
    ui.toggle.addEventListener('click', act(forestToggle));
    ui.finish.addEventListener('click', act(() => { if (forestBreak || (forestRun && forestElapsed() >= 1)) forestFinish(); }));
    // Preserve the existing native confirmation; focus the source tab so the
    // confirmation is visible rather than discarded by a background tab.
    ui.reset.addEventListener('click', act(() => { window.focus(); forestReset(); }));
    ui.return.addEventListener('click', act(() => { window.focus(); go(4); }));
    ui.sound.addEventListener('click', () => {
      if (!session.audio) session.audio = audioForClick();
      session.sound = !session.sound;
      if (session.sound) session.audio?.resume().catch(() => {});
      updateAlertButtons(session);
    });
    ui.notifications.addEventListener('click', async () => {
      if (window.Notification?.permission === 'granted') session.notifications = !session.notifications;
      else if (window.Notification?.permission === 'default') {
        try { session.notifications = (await Notification.requestPermission()) === 'granted'; } catch {}
      }
      if (active === session) updateAlertButtons(session);
    });
    refresh(session);
    session.interval = session.win.setInterval(() => refresh(session), 500);
    session.win.addEventListener('pagehide', () => cleanup(session), {once:true});
  }
  async function open() {
    if (!authorized()) return;
    if (!window.documentPictureInPicture?.requestWindow) {
      feedback('Floating timer requires desktop Chrome or Edge with Document Picture-in-Picture support.');
      return;
    }
    if (active && !active.win.closed) {
      try { active.win.focus(); } catch {}
      return;
    }
    if (opening) return;
    opening = true;
    const originalOwner = owner, audio = audioForClick();
    let win, session;
    try {
      win = await window.documentPictureInPicture.requestWindow({width: 346, height: 252});
      if (!authorized() || owner !== originalOwner) { win.close(); closeAudio(audio); return; }
      session = {win, owner: originalOwner, audio, sound: !!audio, notifications: window.Notification?.permission === 'granted', alerted: new Set(), running: null, interval: null};
      active = session;
      mount(session);
    } catch {
      if (session) close(session);
      else { closeAudio(audio); try { win?.close(); } catch {} }
      feedback('Could not open floating timer. Try clicking Float timer again in desktop Chrome.');
    } finally { opening = false; }
  }
  window.addEventListener('pagehide', () => close(active));
  window.missionFloatingTimer = {open};
})();
