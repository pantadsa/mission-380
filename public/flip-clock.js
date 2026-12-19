// Fullscreen presentation only. The tracker owns all timing, breaks and persistence.
(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const pad = (n) => String(n).padStart(2, '0');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const icons = {
    play:'<path d="m9 5 12 7-12 7V5Z" fill="currentColor" stroke="none"/>',
    pause:'<path d="M9 5v14M15 5v14" stroke-width="3"/>',
    finish:'<rect x="7" y="7" width="10" height="10" rx="1" fill="currentColor" stroke="none"/>',
    dashboard:'<path d="m9 18-6-6 6-6M3 12h18"/>',
    exit:'<path d="M9 3v6H3M15 3v6h6M3 15h6v6M21 15h-6v6"/>',
    coffee:'<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Zm13 1h2a2 2 0 0 1 0 4h-2M8 3v3M12 3v3"/>'
  };
  const icon = (name) => '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>';
  let root, clock, subject, goal, status, controls, toggle, finish, break5, break15, exit, recorded, breakOptions, dashboard;
  let active = false, native = false, previousFocus, idleTimeout, trackerWasInert = false;
  let cards = [], displayed = '', returnToFullscreenButton = false, afterClose = null;

  function text(node, value) {
    if (node.textContent !== value) node.textContent = value;
  }

  function recordedTime(seconds) {
    const total = Math.max(0, Math.floor(Number(seconds) || 0));
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor(total / 60) % 60;
    const remainder = total % 60;
    return [hours && hours + 'h', (minutes || hours) && minutes + 'm', remainder + 's'].filter(Boolean).join(' ');
  }

  function buttonLabel(node, label, symbol) {
    if (node.dataset.label === label) return;
    node.dataset.label = label;
    node.innerHTML = icon(symbol) + '<span>' + label + '</span>';
  }

  function makeDigit(digit) {
    const card = document.createElement('span');
    card.className = 'm380-flip-card';
    card.setAttribute('aria-hidden', 'true');
    card.innerHTML = '<span class="m380-face upper"><span></span></span><span class="m380-face lower"><span></span></span>';
    const upper = card.querySelector('.upper span');
    const lower = card.querySelector('.lower span');
    upper.textContent = lower.textContent = digit;
    return {card, upper, lower, digit, generation: 0};
  }

  function renderTime(value) {
    if (displayed === value) return;
    const formatChanged = value.length !== displayed.length || !cards.length;
    if (formatChanged) {
      cards = [];
      const fragment = document.createDocumentFragment();
      for (const pair of value.split(':')) {
        if (cards.length) {
          const colon = document.createElement('span');
          colon.className = 'm380-flip-colon';
          colon.setAttribute('aria-hidden', 'true');
          fragment.append(colon);
        }
        const group = document.createElement('span');
        group.className = 'm380-flip-pair';
        for (const d of pair) {
          const entry = makeDigit(d);
          cards.push(entry);
          group.append(entry.card);
        }
        fragment.append(group);
      }
      clock.classList.toggle('with-hours', value.length === 8);
      clock.replaceChildren(fragment);
    } else {
      const digits = value.replaceAll(':', '');
      cards.forEach((entry, i) => {
        const next = digits[i];
        if (entry.digit === next) return;
        const prior = entry.digit;
        const generation = ++entry.generation;
        entry.digit = next;
        entry.card.querySelectorAll('.m380-leaf').forEach(leaf => leaf.remove());
        entry.upper.textContent = next;
        // Use the old lower panel until the new lower flap covers it.
        entry.lower.textContent = reducedMotion.matches ? next : prior;
        if (reducedMotion.matches) return;
        const leaf = (side, val) => {
          const el = document.createElement('span');
          el.className = 'm380-face m380-leaf ' + side;
          const numeral = document.createElement('span');
          numeral.textContent = val;
          el.append(numeral);
          return el;
        };
        const top = leaf('upper', prior), bottom = leaf('lower', next);
        entry.card.append(top, bottom);
        const settle = () => {
          if (entry.generation !== generation) return;
          entry.lower.textContent = next;
          top.remove();
          bottom.remove();
        };
        bottom.addEventListener('animationend', settle, {once:true});
        // Also settle if CSS animation is cancelled or the tab sleeps.
        setTimeout(settle, 675);
      });
    }
    displayed = value;
    clock.setAttribute('aria-label', value);
  }

  function reveal() {
    if (!active) return;
    root.classList.remove('is-idle');
    clearTimeout(idleTimeout);
    idleTimeout = setTimeout(() => {
      if (!active) return;
      const focused = document.activeElement;
      if (focused !== root && controls.contains(focused) && focused.matches(':focus-visible')) return;
      root.classList.add('is-idle');
    }, 3200);
  }

  function refresh() {
    if (!active || !ready) return;
    const run = forestRun, br = forestBreak;
    const complete = !run && !br && !!forestSummary;
    const duration = br ? br.total : run?.limit ?? forestMinutes * 60;
    const left = complete ? 0 : Math.max(0, Math.ceil(br ? forestBreakRemaining() : duration - forestElapsed()));
    const value = duration >= 3600
      ? pad(Math.floor(left / 3600)) + ':' + pad(Math.floor(left / 60) % 60) + ':' + pad(left % 60)
      : pad(Math.floor(left / 60)) + ':' + pad(left % 60);
    renderTime(value);
    const subjectIndex = run?.subject ?? (complete ? forestSummary.subject : forestSubject);
    text(subject, studySubjectName(subjectIndex));
    const learningGoal = String(run?.goal ?? (complete ? forestSummary.goal : forestGoal) ?? '').trim();
    text(goal, learningGoal);
    const state = br ? (br.started ? 'Break' : 'Break · Paused') : run ? (run.started ? 'Focusing' : 'Paused') : complete ? 'Session completed' : 'Ready';
    text(status, state);
    const stateKey = br ? 'break' : complete ? 'completed' : state.toLowerCase();
    if (root.dataset.state !== stateKey) root.dataset.state = stateKey;
    goal.hidden = complete || !learningGoal;
    recorded.hidden = !complete;
    if (complete) text(recorded, recordedTime(forestSummary.seconds) + ' recorded');
    toggle.hidden = false;
    dashboard.hidden = !complete;
    const playing = br ? !!br.started : !!run?.started;
    buttonLabel(toggle, br ? (playing ? 'Pause break' : 'Resume break') : playing ? 'Pause' : run ? 'Resume' : complete ? 'New session' : 'Start', playing ? 'pause' : 'play');
    buttonLabel(finish, br ? 'End break' : 'End session', 'finish');
    finish.hidden = !br && !run;
    const short = studyBreakMinutes('short'), long = studyBreakMinutes('long');
    text(break5.querySelector('span'), short+'m');
    text(break15.querySelector('span'), long+'m');
    break5.setAttribute('aria-label',short+'m · short break');
    break15.setAttribute('aria-label',long+'m · long break');
    breakOptions.hidden = complete || !!br;
    break5.hidden = break15.hidden = complete || !!br;
  }

  function action(fn) {
    if (!active || !ready) return;
    // Existing tracker functions do all state changes and persistence.
    fn();
    refresh();
    reveal();
  }

  function build() {
    root = document.createElement('div');
    root.id = 'mission-flip-clock';
    root.hidden = true;
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', 'Fullscreen study timer');
    root.tabIndex = -1;
    root.innerHTML = '<button class="m380-flip-exit" type="button" aria-label="Exit fullscreen" title="Exit fullscreen (Esc)">'+icon('exit')+'</button>'+
      '<div class="m380-flip-center"><div class="m380-flip-brand"><span class="m380-flip-wordmark">MISSION <span>STUDY</span></span><span class="m380-flip-mode">FOCUS MODE</span></div>'+
      '<div class="m380-flip-digits" role="timer" aria-live="off"></div>'+
      '<div class="m380-flip-info"><div class="m380-flip-subject"></div><p class="m380-flip-goal" hidden></p><div class="m380-flip-state" role="status"><span class="m380-flip-dot"></span><span class="m380-flip-status"></span></div><p class="m380-flip-recorded" hidden></p></div></div>'+
      '<div class="m380-flip-controls" role="group" aria-label="Session controls"><button class="m380-flip-toggle" type="button"></button><button class="m380-flip-finish" type="button" hidden></button>'+
      '<div class="m380-flip-break-options" role="group" aria-label="Study break"><span aria-hidden="true">'+icon('coffee')+'</span><button class="m380-flip-break5" type="button" aria-label="5 minute break" title="5 minute break"><span>5m</span></button><button class="m380-flip-break15" type="button" aria-label="15 minute break" title="15 minute break"><span>15m</span></button></div>'+
      '<button class="m380-flip-dashboard" type="button" hidden>'+icon('dashboard')+'<span>Return to dashboard</span></button></div>';
    document.body.append(root);
    const find = (cls) => root.querySelector('.m380-flip-' + cls);
    [clock, subject, goal, status, controls, toggle, finish, break5, break15, exit, recorded, breakOptions, dashboard] =
      ['digits','subject','goal','status','controls','toggle','finish','break5','break15','exit','recorded','break-options','dashboard'].map(find);
    toggle.addEventListener('click', () => action(forestToggle));
    finish.addEventListener('click', () => action(forestFinish));
    break5.addEventListener('click', () => action(() => forestStartBreak(studyBreakMinutes('short'))));
    break15.addEventListener('click', () => action(() => forestStartBreak(studyBreakMinutes('long'))));
    exit.addEventListener('click', close);
    dashboard.addEventListener('click', () => {
      if (!active || root.dataset.state !== 'completed') return;
      afterClose = () => go(3);
      close();
    });
    ['pointermove','pointerdown','touchstart','focusin'].forEach(event => root.addEventListener(event, reveal, {passive:true}));
  }

  function cleanup() {
    if (!active) return;
    active = native = false;
    clearTimeout(idleTimeout);
    root.hidden = true;
    root.classList.remove('is-idle');
    document.body.classList.remove('m380-flip-open');
    const tracker = $('tracker');
    if (tracker) tracker.inert = trackerWasInert;
    // Sync refreshes can replace the original fullscreen button.
    const fallback = returnToFullscreenButton ? $('focusroom')?.parentElement?.querySelector('button[onclick="focusFullscreen()"]') : null;
    const focus = previousFocus?.isConnected ? previousFocus : fallback;
    const next = afterClose;
    previousFocus = null;
    afterClose = null;
    if (next) next();
    else focus?.focus({preventScroll:true});
  }

  function close() {
    if (document.fullscreenElement === root) {
      document.exitFullscreen().then(cleanup).catch(() => { afterClose = null; reveal(); });
    } else {
      cleanup();
    }
  }

  function open() {
    if (active) { close(); return; }
    if (!ready) return;
    if (!root) build();
    forestUpdate();
    active = true;
    native = false;
    afterClose = null;
    previousFocus = document.activeElement;
    returnToFullscreenButton = previousFocus?.getAttribute('onclick') === 'focusFullscreen()';
    const tracker = $('tracker');
    if (tracker) {
      trackerWasInert = tracker.inert;
      tracker.inert = true;
    }
    root.hidden = false;
    document.body.classList.add('m380-flip-open');
    displayed = '';
    refresh();
    root.focus({preventScroll:true});
    reveal();
    // Older/mobile browsers use the same edge-to-edge view without the native API.
    if (root.requestFullscreen && !document.fullscreenElement) {
      try {
        Promise.resolve(root.requestFullscreen()).then(() => {
          if (!active && document.fullscreenElement === root) document.exitFullscreen().catch(() => {});
          else if (active) native = document.fullscreenElement === root;
        }).catch(() => {});
      } catch {}
    }
  }

  document.addEventListener('fullscreenchange', () => {
    if (!active) return;
    if (document.fullscreenElement === root) native = true;
    else if (native) cleanup();
  });
  document.addEventListener('keydown', e => {
    if (!active) return;
    reveal();
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      close();
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      e.stopPropagation();
    } else if (e.key === 'Tab') {
      const buttons = [...root.querySelectorAll('button:not([hidden]):not([disabled])')].filter(button => !button.closest('[hidden]'));
      const index = buttons.indexOf(document.activeElement);
      if (index < 0 || (e.shiftKey && index === 0) || (!e.shiftKey && index === buttons.length - 1)) {
        e.preventDefault();
        buttons[e.shiftKey ? buttons.length - 1 : 0]?.focus();
      }
    }
  }, true);
  document.addEventListener('visibilitychange', () => {
    if (active && !document.hidden) {
      forestUpdate();
      refresh();
    }
  });
  window.missionFlipClock = {open, refresh};
})();
