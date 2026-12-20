// Original looping soundscapes. Render once per selection, with no network or scheduling timers.
(() => {
  const tracker = document.querySelector('#tracker');
  const nav = document.querySelector('#ws-mobile-nav');
  const titles = ['Soft piano', 'Rain on glass', 'Lo-fi beats', 'Forest morning', 'Quiet café', 'Ocean waves', 'Brown noise'];
  const rate = 22050;
  function compose(ctx, track) {
    const buffer = ctx.createBuffer(1, rate * 32, rate);
    const samples = buffer.getChannelData(0);
    const tau = 2 * Math.PI;
    const random = () => Math.random() * 2 - 1;
    let brown = 0, low = 0;
    for (let i = 0; i < samples.length; i++) {
      const white = random();
      brown = .994 * brown + .085 * white;
      low = .89 * low + .28 * white;
      const phase = tau * i / samples.length;
      const wave = (.54 + .32 * Math.sin(phase * 4) + .14 * Math.sin(phase * 7));
      let v = 0;
      switch (track) {
        case 1: v = (.15 * low + .08 * white) * (.87 + .13 * Math.sin(phase * 3)); break;
        case 2: v = .009 * white; break;
        case 3: v = (.11 * brown + .03 * low) * wave; break;
        case 4: v = .09 * brown + .04 * low; break;
        case 5: v = (.23 * brown + .09 * low + .045 * white) * wave; break;
        case 6: v = .21 * brown; break;
      }
      samples[i] = v * Math.min(1, i / 160, (samples.length - i) / 160);
    }
    // Wrap note tails across the loop boundary.
    function note(time, hz, level, decay, glide = 0, hiss = 0) {
      const start = Math.round(time * rate);
      for (let i = 0; i < decay * rate * 6; i++) {
        const t = i / rate;
        const angle = tau * (hz * t + glide * (1 - Math.exp(-24 * t)));
        const envelope = Math.min(1, t * 180) * Math.exp(-t / decay);
        samples[(start + i) % samples.length] += level * envelope *
          (Math.sin(angle) + .24 * Math.sin(angle * 2.002) + hiss * random());
      }
    }
    if (track === 0 || track === 2) {
      const chords = [[48,55,59,64,67],[45,52,55,60,64],[41,48,57,60,64],[43,50,57,59,62]];
      const beats = track === 2;
      for (let bar = 0; bar < 8; bar++) {
        const chord = chords[bar % 4];
        const pattern = beats ? [0,2,3,4,1,3] : bar % 2 ? [0,1,3,4,2,3] : [0,1,2,3,4,2];
        pattern.forEach((step, i) => {
          const pitch = chord[step] + (bar >= 4 && i === 4 ? 12 : 0);
          const at = 4 * bar + (beats ? [0,.04,.08,.12,2,2.65] : [0,.5,1,1.5,2.5,3])[i];
          const hz = 440 * 2 ** ((pitch - 69) / 12);
          note(at, hz, beats ? .085 : .17, beats ? .49 : .81);
          note(at + .27, hz, .025, .72);
        });
        if (beats) {
          for (const t of [0,1.54,2]) note(bar * 4 + t, 54, .32, .1, 3);
          for (const t of [1,3]) note(bar * 4 + t, 174, .06, .065, 0, 2);
          for (let j = 0; j < 8; j++) note(bar * 4 + j / 2 + (j % 2) * .045, 5600, .009, .029, 0, 4);
        }
      }
    }
    if (track === 1) for (let i = 0; i < 450; i++) note(Math.random()*32, 1200+800*random(), .037, .014, -4);
    if (track === 3) for (const at of [1,8,13,23,28]) {
      note(at, 2200, .043, .074, -28);
      note(at+.19, 1700, .034, .09, 36);
    }
    if (track === 4) {
      for (let i = 0; i < 560; i++) note(Math.random()*32, 285+150*random(), .012, .17, 2*random());
      for (const at of [3,3.2,16,25]) note(at, 2800+400*random(), .035, .063);
    }
    return buffer;
  }

  const host = document.createElement('div');
  host.id = 'focus-radio';
  tracker.append(host);
  const root = host.attachShadow({mode:'open'});
  const icon = path => '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg>';
  const headphones = icon('M3 16v-4a9 9 0 0 1 18 0v4M3 14h4v7H5q-2 0-2-2zM21 14h-4v7h2q2 0 2-2z');
  root.innerHTML = `
    <style>
      :host{position:fixed;right:16px;bottom:calc(var(--offset,0px) + 14px);z-index:28;font:14px/1.4 Inter,system-ui,sans-serif;color:var(--text)}
      [hidden]{display:none!important}
      section,button,select{box-sizing:border-box;color:inherit;font:inherit;border:1px solid var(--border);background:var(--surface);border-radius:12px}
      section,#launch{box-shadow:0 12px 36px #03091a38}
      section{width:min(350px,calc(100vw - 32px));max-height:calc(100vh - var(--offset,0px) - 30px);max-height:calc(100dvh - var(--offset,0px) - 30px);overflow:auto;padding:15px;border-radius:20px}
      div,label,button{display:flex;align-items:center;gap:9px}
      button,select,input{cursor:pointer}
      button{justify-content:center;height:42px;min-width:42px;background:transparent;border-color:transparent}
      button:hover{background:var(--surface-hover)}
      :focus-visible{outline:2px solid var(--primary);outline-offset:2px}
      #launch,#play{width:48px;height:48px;border-radius:50%;background:#172a4a;color:#f5d397;border:1px solid #526686}
      #resume{position:absolute;right:0;bottom:54px;width:max-content;padding:0 14px;background:#172a4a;color:#f5d397;border-color:#526686;box-shadow:0 4px 18px #03091a38}
      #launch[data-on=true],#play{background:#f0ce94;color:#14213a;border-color:#efdaae}
      strong{font-size:16px;flex:1}
      .row{margin:10px 0;justify-content:center}
      select{min-width:0;flex:1;background:var(--surface-subtle);padding:10px}
      #status,small{color:var(--muted);font-size:12px}
      #status{text-align:center;margin:5px 0 12px}
      input{accent-color:var(--primary);min-width:0;flex:1;margin:0}
      input[type=checkbox]{flex:none;width:17px;height:17px}
      label{font-size:13px;min-height:36px}
      #star{font-size:23px}
      #local{font-size:13px;border-color:var(--border)}
      form{display:flex;gap:6px;margin:10px 0 5px}
      #query{box-sizing:border-box;background:var(--surface-subtle);border:1px solid var(--border);border-radius:10px;color:inherit;font:inherit;font-size:16px;padding:9px;cursor:text}
      #search{background:#172a4a;color:#f5d397;border-color:#526686;padding:0 12px}
      #results{display:block;max-height:min(192px,31dvh);overflow:auto;overscroll-behavior:contain}
      #results button{width:100%;height:auto;min-height:52px;padding:7px 9px;text-align:left;justify-content:flex-start;border-bottom:1px solid var(--border);border-radius:6px}
      #results span,#results small{display:block;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
      #results span{flex:1}
      #results svg{flex:none}
      #hint{display:block;margin:5px 0}
      #track{width:0}
    </style>
    <button id="launch" aria-label="Open Focus Radio" title="Focus Radio">${headphones}</button>
    <button id="resume" hidden>▶ Resume music</button>
    <section hidden aria-label="Focus Radio">
      <div>${headphones}<strong>Focus Radio</strong><button id="close" aria-label="Minimize radio">${icon('M5 12h14')}</button></div>
      <form role="search" id="lookup">
        <input id="query" type="search" placeholder="Song or artist" autocomplete="off" aria-label="Search Audius music" required maxlength="120">
        <button id="search">Search</button>
      </form>
      <small id="hint" role="status">Music from Audius · Audio only</small>
      <div id="results"></div>
      <div class="row"><select id="track" aria-label="Sound"></select><button id="star" aria-label="Favourite sound"></button></div>
      <div class="row">
        <button id="prev" aria-label="Previous sound">${icon('M6 5v14M18 5 8 12l10 7Z')}</button>
        <button id="play"></button>
        <button id="next" aria-label="Next sound">${icon('M18 5v14M6 5l10 7-10 7Z')}</button>
      </div>
      <p role="status" id="status"></p>
      <label>Volume<input type="range" id="volume" min="0" max="100"><small id="percent"></small></label>
      <div class="row"><button id="local">Choose audio</button><input hidden type="file" accept="audio/*" id="file">
      <select aria-label="Sleep timer" id="sleep"><option value="0">Sleep timer</option>${[15,25,30,45,60,90].map(n=>'<option value="'+n+'">'+n+' min</option>').join('')}</select></div>
      <label><input type="checkbox" id="breaks">Pause during study breaks</label>
    </section>`;
  const el = id => root.getElementById(id);
  const panel = root.querySelector('section');
  const key = 'mission.focusRadio.v1';
  let prefs = {};
  try { prefs = JSON.parse(localStorage.getItem(key)) || {}; } catch {}
  let index = titles[prefs.index] && Number.isInteger(prefs.index) ? prefs.index : 0;
  const stars = new Set(Array.isArray(prefs.stars) ? prefs.stars : []);
  const volume = el('volume'), breaks = el('breaks'), track = el('track');
  volume.value = prefs.volume ?? 40;
  breaks.checked = prefs.breaks !== false;
  let ctx, gain, source, file, url, deadline = 0, requested = false, error = '';
  const custom = titles.length;
  const catalog = 'https://api.audius.co/v1/tracks/';
  let selected, searchRequest;
  const results = el('results'), hint = el('hint'), query = el('query');
  const remoteIndex = () => custom + Number(!!file);
  function resetResults() {
    searchRequest?.abort();
    searchRequest = null;
    results.replaceChildren();
    hint.textContent = 'Music from Audius · Audio only';
  }
  query.oninput = resetResults;
  el('lookup').onsubmit = async event => {
    event.preventDefault();
    resetResults();
    const term = query.value.trim();
    if (!term) return;
    const controller = searchRequest = new AbortController();
    const timer = setTimeout(() => controller.abort(), 18000);
    hint.textContent = 'Searching Audius…';
    try {
      const params = new URLSearchParams({query:term,limit:12,app_name:'MissionStudy'});
      const response = await fetch(catalog+'search?'+params,{signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer'});
      if (!response.ok) throw Error();
      const {data} = await response.json();
      if (controller !== searchRequest || controller.signal.aborted) return;
      for (const item of data) {
        if (!/^[a-zA-Z0-9]+$/.test(item?.id || '') || !item.title || item.is_stream_gated || item.is_streamable === false || item.is_delete || item.is_unlisted) continue;
        const artist = item.user?.name || item.user?.handle || 'Audius';
        const label = item.title+' — '+artist;
        const button = document.createElement('button');
        button.innerHTML = icon('M7 4l12 8-12 8Z');
        const line = document.createElement('span'), by = document.createElement('small');
        line.textContent = item.title;
        by.textContent = artist;
        line.append(by);
        button.append(line);
        button.title = label;
        button.onclick = () => {
          selected = {id:item.id,label};
          requested = true;
          resetResults();
          choose(remoteIndex());
          el('play').focus({preventScroll:true});
        };
        results.append(button);
      }
      results.scrollTop = 0;
      hint.textContent = results.childElementCount ? 'Audius · Select a song to play' : 'No playable tracks on Audius. Try another name.';
    } catch {
      if (controller === searchRequest) hint.textContent = 'Audius unavailable. Try again or use a built-in sound.';
    } finally { clearTimeout(timer); }
  };
  const resting = () => breaks.checked && typeof forestBreak !== 'undefined' && !!forestBreak;
  function save() {
    if (index < custom) prefs.index = index;
    Object.assign(prefs,{volume:volume.value, breaks:breaks.checked, stars:[...stars]});
    try { localStorage.setItem(key, JSON.stringify(prefs)); } catch {}
  }
  function options() {
    track.replaceChildren();
    titles.forEach((title,i) => track.add(new Option((stars.has(i)?'★ ':'')+title,i)));
    if (file) track.add(new Option(file.name, custom));
    if (selected) track.add(new Option(selected.label, remoteIndex()));
    track.value = index;
    track.title = track.selectedOptions[0]?.text || '';
    el('star').hidden = index >= custom;
    el('star').textContent = stars.has(index) ? '★' : '☆';
    el('star').setAttribute('aria-pressed',stars.has(index));
  }
  // Keep playback in this signed-in tab, independent of study progress.
  let resumeKey, offset = 0, blocked = false, waitingFile, leaving = false;
  function remember() {
    if (!resumeKey || leaving) return;
    const remote = selected && index === remoteIndex();
    const local = file && index === custom;
    if (source?.audio?.readyState) offset = source.audio.currentTime;
    else if (source?.buffer) offset = (ctx.currentTime-source.origin) % source.buffer.duration;
    try {
      sessionStorage.setItem(resumeKey, JSON.stringify({
        selected: remote ? selected : null, builtin: index < custom ? index : 0,
        local: waitingFile || (local ? [file.name,file.size,file.lastModified] : null),
        offset, requested: requested || blocked, deadline, sleep: el('sleep').value
      }));
    } catch {}
  }
  function restore() {
    if (resumeKey || typeof ready === 'undefined' || !ready || !owner) return;
    resumeKey = key+'.tab.'+owner;
    if (source || requested || waitingFile) return remember();
    let saved;
    try { saved = JSON.parse(sessionStorage.getItem(resumeKey)); } catch {}
    if (!saved) return;
    if (saved.selected && /^[a-zA-Z0-9]+$/.test(saved.selected.id)) {
      selected = saved.selected;
      index = remoteIndex();
    } else if (Number.isInteger(saved.builtin) && titles[saved.builtin]) index = saved.builtin;
    offset = Number.isFinite(saved.offset) ? Math.max(0,saved.offset) : 0;
    if (saved.deadline > Date.now()) {
      deadline = saved.deadline;
      el('sleep').value = saved.sleep;
    }
    requested = !!saved.requested && (!saved.deadline || !!deadline);
    if (Array.isArray(saved.local)) {
      waitingFile = saved.local;
      requested = false;
      error = 'Choose the same file to resume: '+waitingFile[0];
    }
    options();
    pausedForBreak = resting();
    sync();
  }
  function needTap() {
    blocked = true;
    requested = false;
    error = 'Tap Play to resume music';
    draw();
    remember();
  }
  function draw() {
    el('resume').hidden = !panel.hidden || !(blocked || waitingFile);
    el('resume').textContent = waitingFile ? 'Choose audio to resume' : '▶ Resume music';
    const active = requested && !resting();
    el('launch').dataset.on = active;
    const play = el('play');
    if (play.getAttribute('aria-label') !== (requested?'Pause':'Play')) {
      play.setAttribute('aria-label',requested?'Pause':'Play');
      play.innerHTML = icon(requested?'M9 5v14M15 5v14':'M6 4l13 8-13 8Z');
    }
    const status = error || (requested ? active ? (source?.remote && source.audio.readyState < 3 ? 'Loading music…' : 'Playing') : 'Paused for break' : 'Paused');
    const message = status + (deadline ? ' · Stops in '+Math.ceil((deadline-Date.now())/60000)+' min' : '');
    if (el('status').textContent !== message) el('status').textContent = message;
  }
  function adjust() {
    el('percent').textContent = volume.value+'%';
    if (source?.remote) source.audio.volume = volume.value/100;
    if (gain) gain.gain.setTargetAtTime(volume.value/100,ctx.currentTime,.015);
  }
  function clearSource() {
    if (!source) return;
    if (source.audio) {
      source.audio.onerror = source.audio.onplaying = source.audio.onwaiting = null;
      source.audio.pause();
      source.audio.removeAttribute('src');
      source.audio.load();
      if (!source.remote) URL.revokeObjectURL(url);
    } else source.stop();
    source.disconnect?.();
    source = null;
  }
  let generation = 0;
  async function sync() {
    const version = ++generation;
    remember();
    draw();
    try {
      if (!requested || resting()) {
        source?.audio?.pause();
        if (ctx) await ctx.suspend();
        return;
      }
      if (selected && index === remoteIndex()) {
        if (!source) {
          const audio = new Audio();
          source = {audio,remote:true};
          audio.loop = true;
          audio.volume = volume.value/100;
          audio.onplaying = audio.onwaiting = draw;
          audio.onerror = () => {
            if (source?.audio !== audio) return;
            requested = false;
            clearSource();
            error = 'Track unavailable. Try another song.';
            draw();
          };
          audio.src = catalog+selected.id+'/stream?app_name=MissionStudy';
          if (offset) audio.currentTime = offset;
        }
        draw();
        await source.audio.play();
        return;
      }
      if (!ctx) {
        ctx = new AudioContext();
        gain = ctx.createGain();
        gain.connect(ctx.destination);
        adjust();
      }
      const resume = ctx.resume();
      // Chrome can leave resume() pending until a user gesture.
      setTimeout(() => {
        if (generation === version && requested && ctx.state === 'suspended') needTap();
      }, 750);
      if (!source) {
        if (index === custom) {
          url = URL.createObjectURL(file);
          const audio = new Audio(url);
          audio.loop = true;
          if (offset) audio.currentTime = offset;
          source = ctx.createMediaElementSource(audio);
          source.audio = audio;
        } else {
          source = ctx.createBufferSource();
          source.buffer = compose(ctx,index);
          source.loop = true;
          source.origin = ctx.currentTime-offset;
          source.start(0,offset % source.buffer.duration);
        }
        source.connect(gain);
      }
      await Promise.all([resume,source.audio?.play()]);
    } catch (err) {
      if (version !== generation) return;
      if (err.name === 'NotAllowedError') return needTap();
      requested = false;
      clearSource();
      error = 'Cannot play this sound. Try another track.';
      draw();
    }
  }
  function choose(i, seek = 0) {
    offset = seek;
    blocked = false;
    waitingFile = null;
    clearSource();
    const count = custom + Number(!!file) + Number(!!selected);
    index = (i + count) % count;
    error = '';
    options();
    save();
    sync();
  }
  function toggle(open) {
    panel.hidden = !open;
    el('launch').hidden = open;
    draw();
    el(open?'close':'launch').focus({preventScroll:true});
  }
  el('launch').onclick = () => { restore(); toggle(true); };
  el('close').onclick = () => toggle(false);
  root.addEventListener('keydown', e => {
    e.stopPropagation();
    if (e.key === 'Escape') toggle(false);
  });
  el('resume').onclick = () => el('play').click();
  el('play').onclick = () => { if (waitingFile) return el('file').click(); blocked = false; error = ''; requested = !requested; sync(); };
  el('prev').onclick = () => choose(index-1);
  el('next').onclick = () => choose(index+1);
  track.onchange = () => choose(Number(track.value));
  volume.oninput = () => { adjust(); save(); };
  el('star').onclick = () => {
    if (stars.has(index)) stars.delete(index); else stars.add(index);
    options();
    save();
  };
  el('local').onclick = () => el('file').click();
  el('file').onchange = e => {
    if (!e.target.files.length) return;
    file = e.target.files[0];
    e.target.value = '';
    const match = waitingFile && JSON.stringify(waitingFile) === JSON.stringify([file.name,file.size,file.lastModified]);
    if (match) requested = true;
    choose(custom,match ? offset : 0);
  };
  el('sleep').onchange = e => {
    deadline = e.target.value === '0' ? 0 : Date.now()+Number(e.target.value)*60000;
    remember();
    draw();
  };
  let pausedForBreak = false;
  function tick() {
    if (leaving) return;
    restore();
    const changed = pausedForBreak !== resting();
    pausedForBreak = resting();
    if (deadline && Date.now() >= deadline) {
      deadline = 0;
      el('sleep').value = '0';
      requested = false;
      blocked = false;
      error = 'Sleep timer ended';
      sync();
    } else if (changed && requested) sync();
    else if (deadline) draw();
  }
  breaks.onchange = () => { save(); tick(); };
  setInterval(tick,500);
  setInterval(() => { if (requested) remember(); }, 2000);
  document.addEventListener('visibilitychange',() => { tick(); remember(); });
  window.addEventListener('pagehide',() => {
    remember();
    leaving = true;
    ++generation;
    source?.audio?.pause();
    ctx?.suspend();
  });
  window.addEventListener('pageshow',e => {
    if (e.persisted) { leaving = false; tick(); sync(); }
  });
  function position() {
    const clock = document.querySelector('#mission-flip-clock');
    const full = clock && document.body.classList.contains('m380-flip-open');
    const parent = full ? clock : tracker;
    if (host.parentNode !== parent) parent.append(host);
    host.style.setProperty('--offset',(full ? 0 : nav.offsetHeight)+'px');
  }
  new ResizeObserver(position).observe(nav);
  new MutationObserver(position).observe(document.body,{attributes:true,attributeFilter:['class']});
  position();
  options();
  adjust();
  draw();
})();
