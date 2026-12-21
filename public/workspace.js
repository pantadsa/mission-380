/* Mission Study workspace. All academic data is read/written through the existing tracker. */
// Lucide 0.544.0, see lucide-license.txt
const wsIcons = {
  dashboard:
    '<rect width="7" height="9" x="3" y="3" rx="1" /><rect width="7" height="5" x="14" y="3" rx="1" /><rect width="7" height="9" x="14" y="12" rx="1" /><rect width="7" height="5" x="3" y="16" rx="1" />',
  clock: '<path d="M12 6v6l4 2" /><circle cx="12" cy="12" r="10" />',
  timer:
    '<line x1="10" x2="14" y1="2" y2="2" /><line x1="12" x2="15" y1="14" y2="11" /><circle cx="12" cy="14" r="8" />',
  book: '<path d="M12 7v14" /><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />',
  tasks:
    '<path d="M13 5h8" /><path d="M13 12h8" /><path d="M13 19h8" /><path d="m3 17 2 2 4-4" /><path d="m3 7 2 2 4-4" />',
  analytics: '<path d="M5 21v-6" /><path d="M12 21V3" /><path d="M19 21V9" />',
  history:
    '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /><path d="M12 7v5l4 2" />',
  trophy:
    '<path d="M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978" /><path d="M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978" /><path d="M18 9h1.5a1 1 0 0 0 0-5H18" /><path d="M4 22h16" /><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z" /><path d="M6 9H4.5a1 1 0 0 1 0-5H6" />',
  settings:
    '<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" /><circle cx="12" cy="12" r="3" />',
  calendar:
    '<path d="M8 2v4" /><path d="M16 2v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18" />',
  graduation:
    '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" /><path d="M22 10v6" /><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />',
  sparkles:
    '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" /><path d="M20 2v4" /><path d="M22 4h-4" /><circle cx="4" cy="20" r="2" />',
  menu: '<path d="M4 5h16" /><path d="M4 12h16" /><path d="M4 19h16" />',
  chevrons: '<rect width="18" height="18" x="3" y="3" rx="2" /><path d="M9 3v18" />',
  right: '<path d="m9 18 6-6-6-6" />',
  left: '<path d="m15 18-6-6 6-6" />',
  arrow: '<path d="M7 7h10v10" /><path d="M7 17 17 7" />',
  plus: '<path d="M5 12h14" /><path d="M12 5v14" />',
  search: '<path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" />',
  play: '<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />',
  pause:
    '<rect x="14" y="3" width="5" height="18" rx="1" /><rect x="5" y="3" width="5" height="18" rx="1" />',
  stop: '<rect width="18" height="18" x="3" y="3" rx="2" />',
  flame:
    '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />',
  target: '<circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />',
  check: '<path d="M20 6 9 17l-5-5" />',
  checkcircle: '<circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" />',
  layers:
    '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" /><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" /><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />',
  activity:
    '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />',
  edit: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" /><path d="m15 5 4 4" />',
  trash:
    '<path d="M10 11v6" /><path d="M14 11v6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /><path d="M3 6h18" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />',
  up: '<path d="m18 15-6-6-6 6" />',
  close: '<path d="M18 6 6 18" /><path d="m6 6 12 12" />',
  external:
    '<path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />',
  download:
    '<path d="M12 15V3" /><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5" />',
  coffee:
    '<path d="M10 2v2" /><path d="M14 2v2" /><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" /><path d="M6 2v2" />',
  floating: '<rect x="3" y="4" width="18" height="16" rx="2" /><rect x="11" y="11" width="7" height="6" rx="1" />',
  fullscreen:
    '<path d="M8 3H5a2 2 0 0 0-2 2v3" /><path d="M21 8V5a2 2 0 0 0-2-2h-3" /><path d="M3 16v3a2 2 0 0 0 2 2h3" /><path d="M16 21h3a2 2 0 0 0 2-2v-3" />',
  reset: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" />',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />',
  logout:
    '<path d="m16 17 5-5-5-5" /><path d="M21 12H9" /><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />',
  bell: '<path d="M10.268 21a2 2 0 0 0 3.464 0" /><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />',
  shield:
    '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />',
  archive:
    '<rect width="20" height="5" x="2" y="3" rx="1" /><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" /><path d="M10 12h4" />',
  star: '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />',
  more: '<circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" />',
  down: '<path d="m6 9 6 6 6-6" />',
  notes:
    '<path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4" /><path d="M2 6h4" /><path d="M2 10h4" /><path d="M2 14h4" /><path d="M2 18h4" /><path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />',
  routine:
    '<path d="M13 5h8" /><path d="M13 12h8" /><path d="M13 19h8" /><path d="m3 17 2 2 4-4" /><rect x="3" y="4" width="6" height="6" rx="1" />',
  schedule:
    '<path d="M8 2v4" /><path d="M16 2v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18" /><path d="M8 14h.01" /><path d="M12 14h.01" /><path d="M16 14h.01" /><path d="M8 18h.01" /><path d="M12 18h.01" /><path d="M16 18h.01" />',
  exam: '<path d="M16 14v2.2l1.6 1" /><path d="M16 2v4" /><path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5" /><path d="M3 10h5" /><path d="M8 2v4" /><circle cx="16" cy="16" r="6" />',
  eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /><circle cx="12" cy="12" r="3" />',
  hide: '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" /><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" /><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" /><path d="m2 2 20 20" />',
  cloud:
    '<path d="m17 15-5.5 5.5L9 18" /><path d="M5 17.743A7 7 0 1 1 15.71 10h1.79a4.5 4.5 0 0 1 1.5 8.742" />',
  pin: '<path d="M12 17v5" /><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" />',
  sun: '<path d="M12 2v8" /><path d="m4.93 10.93 1.41 1.41" /><path d="M2 18h2" /><path d="M20 18h2" /><path d="m19.07 10.93-1.41 1.41" /><path d="M22 22H2" /><path d="m8 6 4-4 4 4" /><path d="M16 18a4 4 0 0 0-8 0" />',
  moon: '<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />',
  columns: '<rect width="18" height="18" x="3" y="3" rx="2" /><path d="M9 3v18" /><path d="M15 3v18" />',
};
function wsIcon(n, cls = '') {
  return (
    '<svg class="ws-icon ' +
    cls +
    '" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    (wsIcons[n] || wsIcons.book) +
    '</svg>'
  );
}
const wsNav = Object.entries({
  Workspace: [
    [3, 'Dashboard', 'dashboard'],
    [4, 'Study Timer', 'timer'],
    [0, 'My Subjects', 'book'],
    [1, 'Tasks & Goals', 'tasks'],
    [16, 'Revision Hub', 'layers'],
    [17, 'AI Study Planner', 'sparkles'],
  ],
  Planning: [
    [12, 'Calendar', 'calendar'],
    [13, 'College Routine', 'schedule'],
    [14, 'Daily Routine', 'routine'],
    [2, 'Exam Schedule', 'exam'],
  ],
  Insights: [
    [9, 'Study Analytics', 'analytics'],
    [10, 'Study History', 'history'],
  ],
  Personal: [
    [15, 'Notes', 'notes'],
    [11, 'Settings', 'settings'],
  ],
  Resources: [
    [8, 'Study Tracker', 'clock'],
    [7, 'Progress', 'trophy'],
    [5, 'Classroom', 'graduation'],
    [6, 'AI Tools Hub', 'sparkles'],
  ],
}).flatMap(([group, items]) => items.map(([id, label, icon]) => ({ id, label, icon, group })));
document.querySelectorAll('.auth-eye').forEach((b) => (b.innerHTML = wsIcon('eye') + wsIcon('hide')));
const lockIcon = document.querySelector('.auth-lock');
if (lockIcon) lockIcon.innerHTML = wsIcon('lock');
let feedbackTimeout;
function feedback(msg) {
  const el = document.getElementById('feedback');
  if (!el) return;
  el.textContent = msg;
  clearTimeout(feedbackTimeout);
  feedbackTimeout = setTimeout(() => (el.textContent = ''), 3000);
}
function drawerState(open) {
  const drawer = document.getElementById('drawer');
  if (!drawer) return;
  const small = matchMedia('(max-width: 880px)').matches;
  drawer.inert = small && !open;
  document.querySelector('.ws-workspace').inert = small && open;
  document.getElementById('ws-mobile-nav').inert = small && open;
  if (small && open) drawer.querySelector('.on')?.focus();
}
if (typeof window.matchMedia === 'function') {
  const screenQuery = matchMedia('(max-width: 880px)');
  screenQuery.addEventListener?.('change', () => {
    wsCloseDrawer();
    const b = document.querySelector('.ws-collapse');
    if (b) b.innerHTML = wsIcon(screenQuery.matches ? 'close' : 'chevrons');
  });
  drawerState(false);
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && document.body.classList.contains('ws-drawer-open')) {
    wsCloseDrawer();
    document.getElementById('ws-menu').focus();
  }
  if (
    e.code === 'Space' &&
    !e.repeat &&
    typeof tab !== 'undefined' &&
    tab === 4 &&
    ready &&
    !document.querySelector('dialog[open],#mission-flip-clock:not([hidden])') &&
    e.target.matches('body, #view')
  ) {
    e.preventDefault();
    forestToggle();
  }
});

const wsSubjectColors = [
  '#528bff',
  '#a78bfa',
  '#38bdf8',
  '#fb7185',
  '#fbbf24',
  '#34d399',
  '#aeb8ca',
  '#c1b58c',
];
const wsEsc = (v) => taskEsc(v);
const wsArg = (v) => wsEsc(JSON.stringify(v));
const wsNum = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0);
const wsPercent = (a, b) => (b > 0 ? Math.round((a / b) * 100) : 0);
const wsClamp = (v) => Math.max(0, Math.min(100, v));
function wsTime(s) {
  s = Math.max(0, Math.floor(wsNum(s)));
  if (!s) return '0m';
  if (s < 60) return s + 's';
  const h = Math.floor(s / 3600),
    m = Math.floor((s % 3600) / 60);
  return h ? h + 'h ' + String(m).padStart(2, '0') + 'm' : m + 'm';
}
function wsDuration(s) {
  s = Math.max(0, Math.floor(wsNum(s)));
  const h = Math.floor(s / 3600),
    m = Math.floor((s % 3600) / 60),
    r = s % 60;
  return [h ? h + 'h' : '', m || h ? m + 'm' : '', r || (!m && !h) ? r + 's' : ''].filter(Boolean).join(' ');
}
function wsClockTime(s, forceHours = false) {
  s = Math.max(0, Math.ceil(s));
  const p = (n) => String(n).padStart(2, '0');
  return s >= 3600 || forceHours
    ? p(Math.floor(s / 3600)) + ':' + p(Math.floor(s / 60) % 60) + ':' + p(s % 60)
    : p(Math.floor(s / 60)) + ':' + p(s % 60);
}
function wsEmpty(icon, title, description, action = '') {
  return (
    '<div class="ws-empty">' +
    wsIcon(icon) +
    '<strong>' +
    wsEsc(title) +
    '</strong><p>' +
    wsEsc(description) +
    '</p>' +
    action +
    '</div>'
  );
}
function wsButton(label, icon, action, cls = '') {
  return (
    '<button type="button" class="ws-btn ' +
    cls +
    '" ' +
    (!label
      ? 'aria-label="' +
        wsEsc({ left: 'Previous', right: 'Next', plus: 'Add', edit: 'Edit' }[icon] || 'Action') +
        '" title="' +
        wsEsc({ left: 'Previous', right: 'Next', plus: 'Add', edit: 'Edit' }[icon] || 'Action') +
        '"'
      : '') +
    ' onclick="' +
    action +
    '">' +
    (icon ? wsIcon(icon) : '') +
    '<span>' +
    wsEsc(label) +
    '</span></button>'
  );
}
function wsHead(title, desc, actions = '') {
  return (
    '<div class="ws-page-heading"><div><h1>' +
    wsEsc(title) +
    '</h1>' +
    (desc ? '<p>' + wsEsc(desc) + '</p>' : '') +
    '</div>' +
    (actions ? '<div class="ws-heading-actions">' + actions + '</div>' : '') +
    '</div>'
  );
}
function wsCardHead(title, desc = '', actions = '') {
  return (
    '<div class="ws-card-head"><div><h2>' +
    wsEsc(title) +
    '</h2>' +
    (desc ? '<p>' + wsEsc(desc) + '</p>' : '') +
    '</div>' +
    actions +
    '</div>'
  );
}
function wsProgress(val, cls = '') {
  return (
    '<div class="ws-progress ' +
    cls +
    '" role="progressbar" aria-label="Completion" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' +
    wsClamp(val) +
    '"><i style="--progress:' +
    wsClamp(val) +
    '%"></i></div>'
  );
}
function wsMetric(label, value, icon, sub = '') {
  return (
    '<section class="ws-metric"><div class="ws-metric-label"><span>' +
    wsEsc(label) +
    '</span><span class="ws-metric-icon">' +
    wsIcon(icon) +
    '</span></div><strong>' +
    wsEsc(value) +
    '</strong>' +
    (sub ? '<p>' + wsEsc(sub) + '</p>' : '') +
    '</section>'
  );
}
function wsProfileName() {
  return String(extras().displayName || window.missionAccount?.displayName || 'Student').trim() || 'Student';
}
function wsInitials() {
  return wsProfileName()
    .split(/\s+/)
    .slice(0, 2)
    .map((s) => s[0])
    .join('')
    .toUpperCase();
}
function wsSidebarToggle() {
  if (matchMedia('(max-width: 880px)').matches) {
    const b = document.body;
    b.classList.toggle('ws-drawer-open');
    drawerState(b.classList.contains('ws-drawer-open'));
    document
      .getElementById('ws-menu')
      ?.setAttribute('aria-expanded', String(b.classList.contains('ws-drawer-open')));
    return;
  }
  const b = document.body;
  b.classList.toggle('ws-sidebar-collapsed');
  try {
    localStorage.setItem('m380.sidebar', b.classList.contains('ws-sidebar-collapsed') ? '1' : '0');
  } catch {}
}
function wsCloseDrawer() {
  drawerState(false);
  document.body.classList.remove('ws-drawer-open');
  document.getElementById('ws-menu')?.setAttribute('aria-expanded', 'false');
}
function workspaceNavigation() {
  document.body.dataset.page = tab;
  const current = wsNav.find((n) => n.id === tab) || wsNav[0];
  const nav = document.getElementById('workspace-nav');
  const date = document.getElementById('top-date');
  if (date) {
    date.dateTime = today();
    date.textContent = fmt(today(), { weekday: 'short', month: 'short', day: 'numeric' }) + ' · NPT';
  }
  if (nav.dataset.active !== String(tab)) {
    nav.dataset.active = String(tab);
    nav.innerHTML = [...new Set(wsNav.map((n) => n.group))]
      .map((group) => {
        const links = wsNav
          .filter((n) => n.group === group)
          .map(
            (n) =>
              '<button title="' +
              wsEsc(n.label) +
              '" class="ws-nav-button ' +
              (tab === n.id ? 'on' : '') +
              '" ' +
              (tab === n.id ? 'aria-current="page"' : '') +
              ' onclick="go(' +
              n.id +
              ')">' +
              wsIcon(n.icon) +
              '<span>' +
              wsEsc(n.label) +
              (n.id === 16 ? '<small class="rh-new">NEW</small>' : '') +
              '</span></button>',
          )
          .join('');
        if (group === 'Resources')
          return (
            '<details class="resources" ' +
            (current.group === group ? 'open' : '') +
            '><summary title="Resources">' +
            wsIcon('layers') +
            '<span>Resources</span>' +
            wsIcon('down') +
            '</summary>' +
            links +
            '</details>'
          );
        return (
          '<div class="ws-nav-group"><span class="ws-nav-caption">' +
          group.toUpperCase() +
          '</span>' +
          links +
          '</div>'
        );
      })
      .join('');
  }
  document.getElementById('ws-page-label').textContent = current.label;
  document.getElementById('ws-profile-name').textContent = wsProfileName();
  document.getElementById('ws-avatar').textContent = wsInitials();
  document.getElementById('ws-mobile-nav').innerHTML =
    [3, 4, 1, 12]
      .map((id) => wsNav.find((n) => n.id === id))
      .map(
        (n) =>
          '<button ' +
          (tab === n.id ? 'aria-current="page" class="on"' : '') +
          ' onclick="go(' +
          n.id +
          ')">' +
          wsIcon(n.icon) +
          '<span>' +
          { 3: 'Home', 4: 'Focus', 1: 'Tasks', 12: 'Calendar' }[n.id] +
          '</span></button>',
      )
      .join('') +
    '<button onclick="wsSidebarToggle()">' +
    wsIcon('menu') +
    '<span>More</span></button>';
  const menu = document.getElementById('ws-menu'),
    settings = document.querySelector('.ws-top-settings'),
    search = document.querySelector('.ws-command-symbol'),
    collapse = document.querySelector('.ws-collapse');
  if (menu) menu.innerHTML = wsIcon('menu');
  if (settings) settings.innerHTML = wsIcon('settings');
  if (search) search.innerHTML = wsIcon('search');
  if (collapse) collapse.innerHTML = wsIcon(matchMedia('(max-width: 880px)').matches ? 'close' : 'chevrons');
  document.title = current.label + ' · Mission Study';
}
function wsCommand() {
  const d = document.getElementById('forestModal');
  d.innerHTML =
    '<div class="ws-dialog-head"><h2>Quick navigation</h2>' +
    wsButton('Close', 'close', "this.closest('dialog').close()", 'ws-quiet') +
    '</div><input id="ws-command-search" type="search" placeholder="Search pages…" aria-label="Search pages" oninput="wsCommandDraw(this.value)"><div id="ws-command-results" class="ws-command-list"></div>';
  d.showModal();
  wsCommandDraw('');
  document.getElementById('ws-command-search').focus();
}
function wsCommandDraw(q) {
  const list = document.getElementById('ws-command-results');
  if (list)
    list.innerHTML =
      wsNav
        .filter((n) => n.label.toLowerCase().includes(q.toLowerCase()))
        .map(
          (n) =>
            "<button onclick=\"this.closest('dialog').close();go(" +
            n.id +
            ')">' +
            wsIcon(n.icon) +
            '<span>' +
            wsEsc(n.label) +
            '</span>' +
            wsIcon('arrow') +
            '</button>',
        )
        .join('') || '<p class="ws-muted">No matching pages.</p>';
}
try {
  if (localStorage.getItem('m380.sidebar') === '1') document.body.classList.add('ws-sidebar-collapsed');
} catch {}

/* Built-in subjects keep their original numeric IDs. Custom IDs never get reused. */
function studySubjects(includeArchived = true) {
  const baseSubjects = names.map((name, id) => ({
    id,
    name,
    code: codes[id],
    color: wsSubjectColors[id],
    builtIn: true,
    archived: false,
  }));
  const custom = Object.entries(extras())
    .filter(([k, v]) => /^custom-subject-\d+$/.test(k) && v && typeof v.name === 'string')
    .map(([k, v]) => ({
      id: Number(k.slice(15)),
      name: v.name,
      code: v.code || 'Custom',
      color: wsSubjectColors[Math.abs(Number(k.slice(15))) % wsSubjectColors.length],
      archived: !!v.archived,
      builtIn: false,
    }))
    .filter((x) => Number.isSafeInteger(x.id) && x.id >= 1000);
  const all = [...baseSubjects, ...custom];
  const known = new Set(all.map((x) => x.id));
  for (const session of forestSessions()) {
    const id = Number(session.subject);
    if (Number.isSafeInteger(id) && !known.has(id)) {
      known.add(id);
      all.push({
        id,
        name: 'Subject ' + id,
        code: 'Archived',
        color: wsSubjectColors[Math.abs(id) % wsSubjectColors.length],
        archived: true,
        builtIn: false,
        orphan: true,
      });
    }
  }
  return includeArchived ? all : all.filter((x) => !x.archived);
}
function studySubjectName(id) {
  id = Number(id);
  return (
    names[id] ||
    extras()['custom-subject-' + id]?.name ||
    (Number.isSafeInteger(id) ? 'Subject ' + id : 'Study session')
  );
}
function studySubjectOptions(selected) {
  return studySubjects()
    .filter((x) => !x.archived || x.id === Number(selected))
    .map(
      (x) =>
        '<option value="' +
        x.id +
        '" ' +
        (x.id === Number(selected) ? 'selected' : '') +
        '>' +
        wsEsc(x.name) +
        (x.archived ? ' (archived)' : '') +
        '</option>',
    )
    .join('');
}
function studyTaskSubjectOptions(selected) {
  const list = [...new Set([...studySubjects(false).map((x) => x.name), ...(selected ? [selected] : [])])];
  return list
    .map((n) => '<option ' + (selected === n ? 'selected' : '') + '>' + wsEsc(n) + '</option>')
    .join('');
}
function studyDefaultMinutes() {
  return Math.min(720, Math.max(1, Number(extras().timerMinutes) || 25));
}
function studyBreakMinutes(kind) {
  return Math.min(
    120,
    Math.max(
      1,
      Number(extras()[kind === 'long' ? 'longBreakMinutes' : 'shortBreakMinutes']) ||
        (kind === 'long' ? 15 : 5),
    ),
  );
}
function wsSubjectIcon(x) {
  return (
    '<span class="ws-subject-icon" style="--subject:' +
    x.color +
    '">' +
    wsIcon(x.builtIn ? ['book', 'layers', 'settings', 'layers', 'activity', 'book'][x.id] : 'book') +
    '</span>'
  );
}
function wsSubjectEdit(id) {
  if (!ready) return;
  const x = studySubjects().find((s) => s.id === id && !s.builtIn && !s.orphan);
  const d = document.getElementById('forestModal');
  d.innerHTML =
    '<form onsubmit="event.preventDefault();wsSubjectSave(this,' +
    (x ? x.id : 'null') +
    ')"><div class="ws-dialog-head"><h2>' +
    (x ? 'Edit subject' : 'Add subject') +
    '</h2>' +
    wsButton('Close', 'close', "this.closest('dialog').close()", 'ws-quiet') +
    '</div><label>Subject name<input name="subjectName" required maxlength="80" value="' +
    wsEsc(x?.name || '') +
    '" placeholder="e.g. Data Structures"></label><label>Course code <input name="code" maxlength="24" value="' +
    wsEsc(x?.code === 'Custom' ? '' : x?.code || '') +
    '" placeholder="Optional"></label><p class="ws-muted" id="ws-subject-error" role="alert"></p><div class="ws-modal-footer"><button type="button" onclick="this.closest(\'dialog\').close()">Cancel</button><button class="action">Save subject</button></div></form>';
  d.showModal();
}
function wsSubjectSave(f, id) {
  if (!ready) return;
  const name = f.elements.subjectName.value.trim(),
    code = f.elements.code.value.trim();
  if (!name || studySubjects().some((x) => x.id !== id && x.name.toLowerCase() === name.toLowerCase())) {
    document.getElementById('ws-subject-error').textContent = 'Choose a unique subject name.';
    return;
  }
  if (id == null) {
    do {
      id = 1000 + crypto.getRandomValues(new Uint32Array(1))[0];
    } while (extras()['custom-subject-' + id]);
  }
  const key = 'custom-subject-' + id;
  extras()[key] = { ...extras()[key], name, code, archived: !!extras()[key]?.archived };
  save();
  document.getElementById('forestModal').close();
  render();
}
function wsArchiveSubject(id) {
  const k = 'custom-subject-' + id,
    x = extras()[k];
  if (!ready || !x) return;
  if (!x.archived && !confirm('Archive this subject? Its study history will remain available.')) return;
  extras()[k] = { ...x, archived: !x.archived };
  if (!forestRun && forestSubject === id && extras()[k].archived) forestSubject = 0;
  save();
  render();
}

/* All calculations share the original session records, including manually logged time. */
function wsTotals() {
  const d = today(),
    w = hoursWeek(d),
    m = hoursMonth(d),
    semester = extras().semesterStart || '2026-09-01',
    all = hoursEntries(),
    daily = hoursSum(hoursRange(d, d)),
    weekly = hoursSum(hoursRange(w, d)),
    monthly = hoursSum(hoursRange(m, d)),
    total = hoursSum(all),
    sem = hoursSum(hoursRange(semester, d));
  return {
    d,
    w,
    m,
    semester,
    all,
    daily,
    weekly,
    monthly,
    total,
    sem,
    streak: forestStudyStreak(),
    count: all.length,
    distinct: new Set(all.map(([, s]) => s.date)).size,
  };
}
function wsDates(n, end = today()) {
  return Array.from({ length: n }, (_, i) => offset(end, i - n + 1));
}
function dayTotals() {
  const totals = new Map();
  for (const [, row] of hoursEntries()) totals.set(row.date, (totals.get(row.date) || 0) + row.seconds);
  return totals;
}
let wsAnalyticsDays = 7,
  wsCalendarMonth = null,
  wsHistoryQuery = '',
  wsTaskFilter = 'today',
  wsGoalWeek = null;
function wsHistory(date = null, subject = 'all') {
  hoursDate = date;
  hoursFilter = String(subject);
  wsHistoryQuery = '';
  go(10);
}
function wsChart(n = 7) {
  const dates = wsDates(n),
    totals = dayTotals(),
    values = dates.map((d) => ({ d, s: totals.get(d) || 0 })),
    max = Math.max(3600, Math.ceil(Math.max(...values.map((x) => x.s), 1) / 3600) * 3600);
  const empty = values.every((x) => !x.s);
  const marks = [max, max / 2, 0]
    .map((v) => '<span>' + Math.round((v / 3600) * 10) / 10 + 'h</span>')
    .join('');
  return (
    (empty ? '<p class="empty-plot">No sessions recorded in this period.</p>' : '') +
    '<div class="ws-chart-scroll"><div class="ws-chart ' +
    (n > 14 ? 'ws-chart-long' : '') +
    '"><div class="ws-chart-axis">' +
    marks +
    '</div><div class="ws-chart-plot"><div class="ws-chart-lines"><i></i><i></i><i></i></div><div class="ws-chart-bars" style="--bars:' +
    n +
    '">' +
    values
      .map(
        (x) =>
          '<button class="ws-chart-bar ' +
          (x.d === today() ? 'ws-today' : '') +
          '" data-tip="' +
          fmt(x.d, { month: 'short', day: 'numeric' }) +
          ' · ' +
          wsDuration(x.s) +
          '" aria-label="' +
          (n <= 7 ? fmt(x.d, { weekday: 'short' }) : x.d.slice(-2)) +
          ' · ' +
          fmt(x.d, { month: 'long', day: 'numeric' }) +
          ', ' +
          wsDuration(x.s) +
          '" onclick="wsHistory(\'' +
          x.d +
          '\')"><span class="ws-bar-track"><span class="ws-bar-fill" style="--height:' +
          (x.s / max) * 100 +
          '%"></span></span><span class="ws-chart-label">' +
          (n <= 7 ? fmt(x.d, { weekday: 'short' }) : x.d.slice(-2)) +
          '</span></button>',
      )
      .join('') +
    '</div></div></div></div>'
  );
}
function wsSubjectBreakdown(start, end) {
  const subjects = studySubjects().map((x) => ({ ...x, s: hoursSum(hoursRange(start, end, x.id)) })),
    sum = subjects.reduce((n, x) => n + x.s, 0),
    sort = subjects.filter((x) => x.s > 0).sort((a, b) => b.s - a.s);
  if (!sum)
    return wsEmpty(
      'book',
      'No study time yet',
      'Your subject distribution will appear after a recorded session.',
    );
  let at = 0;
  const segments = sort
    .map((x) => {
      const p = (x.s / sum) * 100,
        seg = x.color + ' ' + at + '% ' + (at + p) + '%';
      at += p;
      return seg;
    })
    .join(',');
  return (
    '<div class="ws-distribution"><div class="ws-donut" style="--donut:conic-gradient(' +
    segments +
    ')"><div><strong>' +
    wsTime(sum) +
    '</strong><small>Total time</small></div></div><div class="ws-legend">' +
    sort
      .map(
        (x) =>
          '<button onclick="wsHistory(null,' +
          x.id +
          ')" class="ws-legend-row"><i style="--subject:' +
          x.color +
          '"></i><span>' +
          wsEsc(x.name) +
          '</span><strong>' +
          wsTime(x.s) +
          '</strong><small>' +
          Math.round((x.s / sum) * 100) +
          '%</small></button>',
      )
      .join('') +
    '</div></div>'
  );
}
function wsGoalProgress(label, s, min) {
  const percent = wsPercent(s, min * 60);
  return (
    '<div class="ws-goal-line"><div class="row"><span class="grow">' +
    wsEsc(label) +
    '</span><strong>' +
    wsTime(s) +
    ' <small>/ ' +
    wsTime(min * 60) +
    '</small></strong></div>' +
    wsProgress(percent) +
    '<small>' +
    percent +
    '% complete</small></div>'
  );
}
function wsRecent(limit = 5) {
  const rows = hoursEntries()
    .sort(
      (a, b) =>
        b[1].date.localeCompare(a[1].date) ||
        String(b[1].finished || '').localeCompare(String(a[1].finished || '')),
    )
    .slice(0, limit);
  return rows.length
    ? '<div class="ws-activity-list">' +
        rows
          .map(
            ([k, x]) =>
              '<button class="ws-activity-row" onclick="wsHistory(\'' +
              x.date +
              "'," +
              Number(x.subject) +
              ')"><span class="ws-activity-icon">' +
              wsIcon('clock') +
              '</span><span class="grow"><strong>' +
              wsEsc(studySubjectName(x.subject)) +
              '</strong><small>' +
              fmt(x.date, { month: 'short', day: 'numeric' }) +
              ' · ' +
              wsEsc(x.type || 'Focus') +
              '</small></span><strong>' +
              wsDuration(x.seconds) +
              '</strong>' +
              wsIcon('right') +
              '</button>',
          )
          .join('') +
        '</div>'
    : wsEmpty(
        'clock',
        'No study sessions yet',
        'Start a focus session or log time manually.',
        wsButton('Start a session', 'play', 'go(4)', 'ws-secondary'),
      );
}
function wsToggleTask(date, i, value) {
  if (!ready) return;
  const list = (state.tasks[date] ??= defaults());
  if (!list[i]) return;
  list[i][1] = value;
  list[i][3] = {
    ...taskMeta(list[i]),
    completedDate: value ? today() : null,
    completedAt: value ? new Date().toISOString() : null,
  };
  save();
  render();
}
function wsDaysUntil(date, from = today()) {
  return Math.round((Date.parse(date) - Date.parse(from)) / 86400000);
}
function wsExamRecords() {
  return state.exams
    .flatMap((set, j) => set.map((d, i) => ({ d, j, i })))
    .filter((x) => x?.d && names[x.i])
    .sort((a, b) => a.d.localeCompare(b.d));
}
function wsNextExam(subject = null) {
  return wsExamRecords().find((x) => x.d >= today() && (subject === null || subject === x.i));
}
function wsRoutineFor(date) {
  const saved = extras()['plan-' + date];
  if (Array.isArray(saved)) return saved;
  const w = new Date(date).getUTCDay();
  return [
    ['06:00', 'Breakfast', 'Milk and sattu'],
    ['10:00', 'Lunch', 'Dal, bhat and tarkari'],
    ['15:30', w && w < 6 ? 'Home · Assignments and notes' : 'Assignments and notes', ''],
    ...(w === 6
      ? []
      : [
          ['16:30', 'Pre-workout', 'Egg, soya chunks, banana and coffee'],
          ['17:20', 'Gym', 'Until 18:50'],
        ]),
    [
      '20:00',
      'Dinner and study',
      ([0, 3, 5].includes(w) ? 'Chicken · ' : '') + 'Revision at 21:45 · Finish at 23:00',
    ],
  ];
}
function wsRoutineDone(date, index) {
  return !!extras()['routine-' + date]?.[index];
}
function wsToggleRoutine(date, index, value) {
  if (!ready) return;
  const key = 'routine-' + date;
  extras()[key] = { ...(extras()[key] || {}), [index]: !!value };
  save();
  render();
}
function wsClassesFor(date) {
  return holidays[date] ? [] : classes(new Date(date).getUTCDay());
}
function allTaskRows() {
  const d = today();
  // Default templates are shown for today only. Browsing a date doesn't create records.
  return Object.entries({ [d]: defaults(), ...state.tasks })
    .flatMap(([date, list]) =>
      list.flatMap((t, i) => {
        const m = taskMeta(t);
        if (date !== d && /^base/.test(t[2]) && !t[1] && !t[3]) return [];
        return [{ date, t, i, m, due: m.deadline || date }];
      }),
    )
    .sort(
      (a, b) =>
        a.due.localeCompare(b.due) ||
        (a.m.order ?? 999999) - (b.m.order ?? 999999) ||
        a.t[0].localeCompare(b.t[0]),
    );
}
function wsActivity() {
  const study = hoursEntries().map(([, x]) => ({
    date: x.date,
    when: x.finished || x.start,
    title: studySubjectName(x.subject),
    detail: wsDuration(x.seconds) + ' · ' + (x.topic || x.type || 'Study'),
    icon: 'timer',
    action: 'wsHistory(' + wsArg(x.date) + ',' + Number(x.subject) + ')',
  }));
  const done = allTaskRows()
    .filter((x) => x.t[1])
    .map((x) => ({
      date: x.m.completedDate || x.date,
      when: x.m.completedAt,
      title: x.m.title,
      detail: 'Task completed',
      icon: 'checkcircle',
      action: 'planDate(' + wsArg(x.date) + ')',
    }));
  return (
    [...study, ...done]
      .sort(
        (a, b) => b.date.localeCompare(a.date) || String(b.when || '').localeCompare(String(a.when || '')),
      )
      .slice(0, 5)
      .map(
        (x) =>
          `<button class="activity-line" onclick="${x.action}">${wsIcon(x.icon)}<span class="grow"><strong>${wsEsc(x.title)}</strong><small>${wsEsc(x.detail)}</small></span><small>${shortDate(x.date)}</small></button>`,
      )
      .join('') ||
    wsEmpty('history', 'No recent activity', 'Finish a session or complete a task to see it here.')
  );
}
function shortDate(d) {
  return fmt(d, {
    month: 'short',
    day: 'numeric',
    ...(d.slice(0, 4) !== today().slice(0, 4) ? { year: 'numeric' } : {}),
  });
}
function dateName(d) {
  return d === today() ? 'Today' : d === offset(today(), 1) ? 'Tomorrow' : shortDate(d);
}
function openCourse(id) {
  s = id;
  go(0);
}
function startCourse(id) {
  if (!forestRun) {
    forestSubject = id;
    forestTopic = '';
  }
  go(4);
}
function planDate(d) {
  wsTaskFilter = 'date';
  taskQuery = '';
  taskPriority = '';
  go(1, d);
}
function quickTask() {
  day = today();
  taskEditor();
}
function dashboardCourses() {
  return studySubjects(false)
    .map((x) => {
      const a = keys[x.id]?.flat(),
        n = a ? count(a) : 0,
        time = hoursSum(hoursEntries().filter(([, row]) => Number(row.subject) === x.id));
      return `<div class="course-line" style="--subject:${x.color}">${wsSubjectIcon(x)}<button class="line-title" onclick="${a ? 'openCourse(' + x.id + ')' : 'wsHistory(null,' + x.id + ')'}">${wsEsc(x.name)}<small>${a ? a.length - n + ' topics left' : wsEsc(x.code)}</small></button>
 <div class="course-progress">${a ? wsProgress(wsPercent(n, a.length)) + wsPercent(n, a.length) + '%' : '—'}</div><span>${wsTime(time)}</span>
 <button class="ws-icon-btn" aria-label="Study ${wsEsc(x.name)}" onclick="startCourse(${x.id})">${wsIcon('play')}</button></div>`;
    })
    .join('');
}
// Bikram Sambat month lengths from nepali-date-converter 3.4.2 (MIT).
// See nepali-date-license.txt. Date keys represent Nepal calendar days, not device-local instants.
const bsMonthNames = [
  'BAISAKH',
  'JESTHA',
  'ASAR',
  'SHRAWAN',
  'BHADRA',
  'ASHWIN',
  'KARTIK',
  'MANGSIR',
  'POUSH',
  'MAGH',
  'FALGUN',
  'CHAITRA',
];
const bsYearMonths = [
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31], // 2000
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30], // 2001
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30], // 2002
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31], // 2003
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31], // 2004
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30], // 2005
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30], // 2006
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31], // 2007
  [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 29, 31], // 2008
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30], // 2009
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30], // 2010
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31], // 2011
  [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30], // 2012
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30], // 2013
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30], // 2014
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31], // 2015
  [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30], // 2016
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30], // 2017
  [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30], // 2018
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31], // 2019
  [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30], // 2020
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30], // 2021
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30], // 2022
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31], // 2023
  [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30], // 2024
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30], // 2025
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31], // 2026
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31], // 2027
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30], // 2028
  [31, 31, 32, 31, 32, 30, 30, 29, 30, 29, 30, 30], // 2029
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31], // 2030
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31], // 2031
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30], // 2032
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30], // 2033
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31], // 2034
  [30, 32, 31, 32, 31, 31, 29, 30, 30, 29, 29, 31], // 2035
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30], // 2036
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30], // 2037
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31], // 2038
  [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30], // 2039
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30], // 2040
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30], // 2041
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31], // 2042
  [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30], // 2043
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30], // 2044
  [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30], // 2045
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31], // 2046
  [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30], // 2047
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30], // 2048
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30], // 2049
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31], // 2050
  [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30], // 2051
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30], // 2052
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30], // 2053
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31], // 2054
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30], // 2055
  [31, 31, 32, 31, 32, 30, 30, 29, 30, 29, 30, 30], // 2056
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31], // 2057
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31], // 2058
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30], // 2059
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30], // 2060
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31], // 2061
  [30, 32, 31, 32, 31, 31, 29, 30, 29, 30, 29, 31], // 2062
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30], // 2063
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30], // 2064
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31], // 2065
  [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 29, 31], // 2066
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30], // 2067
  [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30], // 2068
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31], // 2069
  [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30], // 2070
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30], // 2071
  [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30], // 2072
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31], // 2073
  [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30], // 2074
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30], // 2075
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30], // 2076
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31], // 2077
  [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30], // 2078
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30], // 2079
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30], // 2080
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31], // 2081
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30], // 2082
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30], // 2083
  [31, 31, 32, 31, 31, 30, 30, 30, 29, 30, 30, 30], // 2084
  [31, 32, 31, 32, 30, 31, 30, 30, 29, 30, 30, 30], // 2085
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30], // 2086
  [31, 31, 32, 31, 31, 31, 30, 30, 29, 30, 30, 30], // 2087
  [30, 31, 32, 32, 30, 31, 30, 30, 29, 30, 30, 30], // 2088
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30], // 2089
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30], // 2090
];
const bsYearStarts = [0];
for (const months of bsYearMonths) {
  bsYearStarts.push(bsYearStarts.at(-1) + months.reduce((a, b) => a + b, 0));
}
function collegeDate(date) {
  const elapsed = wsDaysUntil(date, '1943-04-14'); // Baisakh 1, 2000 BS
  const yearIndex = bsYearStarts.findIndex((start) => start > elapsed) - 1;
  if (yearIndex < 0) return fmt(date, { month: 'long', day: 'numeric' }) + ' AD';
  let within = elapsed - bsYearStarts[yearIndex];
  const months = bsYearMonths[yearIndex];
  let i = 0;
  while (within >= months[i]) within -= months[i++];
  return bsMonthNames[i] + ' ' + (within + 1);
}

function collegePeriods(date) {
  const periods = wsClassesFor(date);
  if (!periods.length) {
    const message = holidays[date] ? wsEsc(holidays[date]) + ' · No classes' : 'No classes scheduled';
    return `<span class="period-empty">${message}</span>`;
  }
  const now = date === today() ? clock() : '';
  const next = now ? periods.findIndex(([a, , , info]) => info && a > now) : -1;
  const rows = periods.map(([start, end, name, info], index) => {
    const current = now >= start && now < end;
    const flag = current ? 'Now' : index === next ? 'Next' : '';
    const details = info?.replace(/^Practical(?=\s*·)/, 'Lab');
    return `<li class="${info ? 'lesson' : 'interval'}${current ? ' current' : ''}">
      <span class="period-time">${start}–${end}</span>
      <div><strong>${wsEsc(name)}</strong>${details ? '<small class="period-details">' + wsEsc(details) + '</small>' : ''}</div>
      ${flag ? '<span class="period-flag">' + flag + '</span>' : ''}</li>`;
  });
  return `<ol class="day-periods">${rows.join('')}</ol>`;
}
function collegePanel() {
  const date = today();
  return `<header><h2>College routine</h2>
    <time datetime="${date}">${fmt(date, { weekday: 'short' })} · ${collegeDate(date)}</time>
    <small>Group ${state.group === 'B' ? 'B' : 'A'}</small></header>
    <div id="college-periods">${collegePeriods(date)}</div>`;
}
function updateCollegePeriods() {
  const panel = document.getElementById('college-day');
  if (!panel) return;
  const date = today();
  if (panel.querySelector('time').dateTime !== date) {
    panel.innerHTML = collegePanel();
    return;
  }
  const el = panel.querySelector('#college-periods');
  if (!el.querySelector('.day-periods')) return;
  const html = collegePeriods(date);
  if (el.innerHTML !== html) el.innerHTML = html;
}

const nepalTimeFormat = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Kathmandu', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true,
});
function refreshNepalClock() {
  if (document.hidden) return;
  const clockEl = document.getElementById('dashboard-nepal-time');
  if (clockEl) clockEl.textContent = nepalTimeFormat.format(new Date());
}
setInterval(refreshNepalClock, 1000);
document.addEventListener('visibilitychange', refreshNepalClock);

function wsDashboard() {
  if (tab === 17) {
    queueMicrotask(() => {
      if (ready && tab === 17) window.StudyPlanner?.mount(document.getElementById('view'));
    });
    return wsHead('AI Study Planner', 'Loading your planner…');
  }
  // Compatibility with clients that still have the previous tracker.js renderer
  // cached. An unknown route used to fall back to Dashboard, even after tab 16
  // had been selected. Render the selected page after that renderer inserts
  // the placeholder; never show Dashboard under the Revision Hub heading.
  if (tab === 16) {
    queueMicrotask(() => {
      if (!ready || tab !== 16) return;
      const view = document.getElementById('view');
      if (!view) return;
      if (window.RevisionHub) {
        try { window.RevisionHub.mount(view); return; }
        catch (err) { console.error('Revision Hub failed to mount', err); }
      }
      view.innerHTML = wsHead('Revision Hub', 'The revision module did not load. Refresh to update the workspace.') +
        '<button class="action" type="button" onclick="location.reload()">Reload workspace</button>';
    });
    return wsHead('Revision Hub', 'Loading your revision workspace…');
  }
  const t = wsTotals(),
    target = forestTarget() * 60,
    percent = wsPercent(t.daily, target),
    next = wsNextExam(),
    greet = clock() < '12:00' ? 'Good morning' : clock() < '17:00' ? 'Good afternoon' : 'Good evening';
  const plan = allTaskRows()
    .filter((x) => !x.t[1] && (x.date <= t.d || x.due === t.d))
    .sort(
      (a, b) =>
        a.due.localeCompare(b.due) || Number(b.m.priority === 'High') - Number(a.m.priority === 'High'),
    )
    .slice(0, 4);
  const sessions = hoursRange(t.d, t.d).length,
    weekTotal = hoursSum(hoursRange(offset(t.d, -6), t.d));
  const nextCopy = next ? `${names[next.i]} · ${dateName(next.d)}` : 'No exams scheduled';
  const subtitle =
    extras().personalQuote && !extras().motivationOff
      ? extras().personalQuote
      : next
        ? types[next.j] + ' · ' + nextCopy
        : plan.length
          ? plan[0].m.title
          : 'Review your subjects or plan a study session.';
  return `<div class="mast">
 <div class="mast-copy"><div class="eyebrow" style="display:flex;flex-wrap:wrap;align-items:center;gap:4px 12px">${fmt(t.d, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}<span style="white-space:nowrap;font-variant-numeric:tabular-nums;color:var(--text)" title="Nepal Standard Time"><span id="dashboard-nepal-time">${nepalTimeFormat.format(new Date())}</span> <span style="color:var(--muted)">NPT</span></span></div>
 <h1>${greet}, ${wsEsc(wsProfileName().split(/\s+/)[0])}.</h1>
 <p>${wsEsc(subtitle)}</p>
 <div class="row wrap">${wsButton(forestRun || forestBreak ? 'Return to timer' : 'Start studying', 'play', 'go(4)', 'action')}${wsButton('Add task', 'plus', 'quickTask()', 'ws-secondary')}${wsButton('Add note', 'notes', 'newNote()', 'ws-secondary')}</div></div></div>
 <div class="today-strip">
 <div class="daily-focus"><div class="daily-dial" style="--done:${wsClamp(percent)}%"><b>${percent}%</b></div><div><small>${wsIcon('clock')} Study time today</small><strong>${wsTime(t.daily)}</strong><span> / ${wsTime(target)}</span></div></div>
 <div><small>${wsIcon('checkcircle')} Sessions today</small><strong>${sessions}</strong><span> completed</span></div>
 <div><small>${wsIcon('flame')} Study streak</small><strong>${t.streak}</strong><span> ${t.streak === 1 ? 'day' : 'days'}</span></div>
 <button onclick="go(2)"><small>${wsIcon('exam')} Exam schedule ${wsIcon('arrow')}</small><b>${next ? names[next.i] : 'No upcoming exams'}</b><span>${next ? ' · ' + (next.d === t.d ? 'Today' : wsDaysUntil(next.d) + 'd left') : ''}</span></button>
 </div>
 <section id="college-day" aria-label="Daily college routine">${collegePanel()}</section>
 <div class="desk">
 <section>${wsCardHead('Subject progress', '', wsButton('My subjects', 'arrow', 'go(0)', 'ws-text-btn'))}${dashboardCourses()}</section>
 <section>${wsCardHead('Today’s tasks', '', wsButton('All tasks', 'arrow', "wsTaskFilter='all';taskQuery=taskPriority='';go(1)", 'ws-text-btn'))}
 ${plan.map(({ date, t, i, m, due }) => `<div class="today-task"><input type="checkbox" aria-label="Complete ${wsEsc(m.title)}" onchange="wsToggleTask('${date}',${i},this.checked)"><button onclick="editPlanned('${date}',${i})">${wsEsc(m.title)}<small class="${due < t.d ? 'late' : ''}">${due < t.d ? 'Overdue · ' + shortDate(due) : wsEsc(m.time)}${m.subject ? ' · ' + wsEsc(m.subject) : ''}</small></button>${m.priority === 'High' ? '<span class="late">High</span>' : ''}</div>`).join('') || wsEmpty('checkcircle', 'All caught up', 'No open tasks for today.')}
 ${wsButton('Add task', 'plus', 'quickTask()', 'ws-text-btn')}</section>
 <section>${wsCardHead('Recent activity', '', wsButton('History', 'arrow', 'go(10)', 'ws-text-btn'))}${wsActivity()}</section>
 <section>${wsCardHead('Study activity', '', wsButton('Analytics', 'arrow', 'go(9)', 'ws-text-btn'))}
 <div class="ws-chart-summary"><strong>${wsTime(weekTotal)}</strong><span>Last 7 days</span></div>${wsChart(7)}</section>
 </div>`;
}
function wsLiveUpdate() {
  const active = document.getElementById('active-session');
  if (active) active.hidden = tab === 4 || !(forestRun || forestBreak);
  const label = document.getElementById('ws-live-status'),
    value = document.getElementById('ws-live-time');
  if (!label || !value) return;
  const br = forestBreak,
    run = forestRun;
  if (br) {
    label.textContent = br.started ? 'Break running' : 'Break paused';
    value.textContent = wsClockTime(forestBreakRemaining());
  } else if (run) {
    label.textContent = run.mode === 'stopwatch' ? (run.started ? 'Stopwatch running' : 'Stopwatch paused') : (run.started ? 'Focus running' : 'Focus paused');
    const c = forestClock();
    value.textContent = wsClockTime(c.seconds, c.forceHours);
  } else {
    label.textContent = 'Open Focus Room';
    value.textContent = '';
  }
}
function wsMonthCalendar() {
  const totals = dayTotals(),
    d = wsCalendarMonth || today(),
    start = hoursMonth(d),
    end = hoursMonthEnd(d),
    n = +end.slice(-2),
    lead = (new Date(start + 'T00:00:00Z').getUTCDay() + 6) % 7;
  return (
    '<div class="ws-calendar-title"><strong>' +
    fmt(start, { month: 'long', year: 'numeric' }) +
    '</strong><div class="row">' +
    wsButton('', 'left', "wsCalendarMonth=offset('" + start + "',-1);render()", 'ws-icon-btn') +
    wsButton('Today', null, 'wsCalendarMonth=null;render()', 'ws-secondary') +
    wsButton('', 'right', "wsCalendarMonth=offset('" + end + "',1);render()", 'ws-icon-btn') +
    '</div></div><div class="ws-month-grid">' +
    ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((x) => '<small>' + x + '</small>').join('') +
    '<i></i>'.repeat(lead) +
    Array.from({ length: n }, (_, i) => {
      const date = offset(start, i),
        s = totals.get(date) || 0,
        intensity = wsClamp(wsPercent(s, forestTarget() * 60));
      return (
        '<button class="' +
        (date === today() ? 'today ' : '') +
        (s > 0 ? 'studied' : '') +
        '" style="--heat:' +
        intensity +
        '%" aria-label="' +
        (i + 1) +
        ' ' +
        (s > 0 ? (s >= 3600 ? Math.round((s / 3600) * 10) / 10 + 'h' : wsTime(s)) : '—') +
        ' · ' +
        fmt(date, { month: 'long', day: 'numeric' }) +
        ', ' +
        wsDuration(s) +
        '" onclick="wsHistory(\'' +
        date +
        '\')"><strong>' +
        (i + 1) +
        '</strong> <small>' +
        (s > 0 ? (s >= 3600 ? Math.round((s / 3600) * 10) / 10 + 'h' : wsTime(s)) : '—') +
        '</small></button>'
      );
    }).join('') +
    '</div>'
  );
}
function wsHeatmap(taskMode = false) {
  const totals = dayTotals(),
    dates = wsDates(84),
    map = dates.map((d) => {
      const value = taskMode ? completedOn(d) : totals.get(d) || 0;
      const level = taskMode
        ? Math.min(4, value)
        : value
          ? Math.max(1, Math.min(4, Math.ceil((value / (forestTarget() * 60)) * 4)))
          : 0;
      return (
        '<button class="ws-heat-level-' +
        level +
        '" aria-label="' +
        d +
        ' · ' +
        (taskMode ? value + ' tasks' : wsTime(value)) +
        '" title="' +
        d +
        ' · ' +
        (taskMode ? value + ' completed tasks' : wsTime(value)) +
        '" onclick="' +
        (taskMode ? "planDate('" + d + "')" : "wsHistory('" + d + "')") +
        '"></button>'
      );
    });
  return (
    '<div class="ws-heatmap-scroll"><div class="ws-heatmap">' +
    map.join('') +
    '</div></div><div class="ws-heat-legend"><span>Less</span>' +
    [0, 1, 2, 3, 4].map((x) => '<i class="ws-heat-level-' + x + '"></i>').join('') +
    '<span>More</span></div>'
  );
}
function wsTracker() {
  const t = wsTotals(),
    days = Math.max(1, Math.round((Date.parse(t.d) - Date.parse(t.semester)) / 86400000) + 1);
  return (
    wsHead(
      'Study Tracker',
      '',
      wsButton('Study goals', 'target', 'hoursGoals()', 'ws-secondary') +
        wsButton('Add session', 'plus', 'hoursEditor()', 'action'),
    ) +
    '<div class="ws-metrics-grid five">' +
    wsMetric('Today', wsTime(t.daily), 'clock', wsPercent(t.daily, forestTarget() * 60) + '% of daily goal') +
    wsMetric('This week', wsTime(t.weekly), 'analytics', 'Monday – today') +
    wsMetric('This month', wsTime(t.monthly), 'calendar', fmt(t.d, { month: 'long' })) +
    wsMetric('Semester', wsTime(t.sem), 'graduation', 'Since ' + t.semester) +
    wsMetric('Daily average', wsTime(t.sem / days), 'activity', 'Across semester days') +
    '</div>' +
    '<div class="ws-content-grid"><section>' +
    wsCardHead('Study hours', 'Last 7 days') +
    wsChart() +
    '</section><section>' +
    wsCardHead(
      'Planned vs actual',
      'Your study targets',
      wsButton('Edit goals', 'edit', 'hoursGoals()', 'ws-text-btn'),
    ) +
    wsGoalProgress('Daily', t.daily, forestTarget()) +
    wsGoalProgress('Weekly', t.weekly, hoursGoal('week', 1260)) +
    wsGoalProgress('Monthly', t.monthly, hoursGoal('month', 5400)) +
    wsGoalProgress('Semester', t.sem, hoursGoal('semester', 21600)) +
    '</section></div>' +
    '<section>' +
    wsCardHead(
      'Subject management',
      'Track time and set individual targets.',
      wsButton('Add subject', 'plus', 'wsSubjectEdit()', 'ws-secondary'),
    ) +
    '<div class="ws-subject-cards">' +
    studySubjects(false)
      .map(
        (x) =>
          '<article class="ws-subject-card"><div class="row">' +
          wsSubjectIcon(x) +
          '<div class="grow"><strong>' +
          wsEsc(x.name) +
          '</strong><small>' +
          wsEsc(x.code) +
          '</small></div>' +
          wsButton('', 'edit', 'hoursGoals(' + x.id + ')', 'ws-icon-btn') +
          '</div>' +
          wsGoalProgress('Today', hoursSum(hoursRange(t.d, t.d, x.id)), hoursGoal('day-' + x.id, 30)) +
          wsGoalProgress('Week', hoursSum(hoursRange(t.w, t.d, x.id)), hoursGoal('week-' + x.id, 210)) +
          '<button class="ws-text-btn" onclick="wsHistory(null,' +
          x.id +
          ')">View history ' +
          wsIcon('arrow') +
          '</button></article>',
      )
      .join('') +
    '</div></section>' +
    '<div class="ws-content-grid equal"><section>' +
    wsCardHead('Study calendar', 'Select a day to see recorded sessions.') +
    wsMonthCalendar() +
    '</section><section>' +
    wsCardHead(
      'Recent sessions',
      'Latest study activity',
      wsButton('View history', 'arrow', 'go(10)', 'ws-text-btn'),
    ) +
    wsRecent(6) +
    '</section></div>'
  );
}
function periodStats(n) {
  const end = today(),
    start = offset(end, 1 - n),
    rows = hoursRange(start, end);
  const tasks = allTaskRows().filter(
    (x) => x.t[1] && (x.m.completedDate || x.date) >= start && (x.m.completedDate || x.date) <= end,
  ).length;
  return { start, end, rows, tasks, days: new Set(rows.map(([, x]) => x.date)).size, total: hoursSum(rows) };
}
function wsAnalytics() {
  const t = wsTotals(),
    n = wsAnalyticsDays,
    p = periodStats(n);
  const prior = hoursSum(hoursRange(offset(p.start, -n), offset(p.start, -1)));
  const recent = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(t.m + 'T00:00Z');
    d.setUTCMonth(d.getUTCMonth() + i - 5);
    const a = d.toISOString().slice(0, 10);
    return { a, time: hoursSum(hoursRange(a, i === 5 ? t.d : hoursMonthEnd(a))) };
  });
  const max = Math.max(...recent.map((x) => x.time));
  const completed = keys
    .flat(2)
    .filter(
      (k) => state.done[k] && extras()['topicDate-' + k] >= p.start && extras()['topicDate-' + k] <= p.end,
    ).length;
  return (
    wsHead(
      'Study Analytics',
      '',
      wsButton('Study Tracker', 'clock', 'go(8)', 'ws-secondary') +
        wsButton('Progress', 'trophy', 'go(7)', 'ws-secondary'),
    ) +
    `<div class="ws-metrics-grid">
 ${wsMetric('Today', wsTime(t.daily), 'clock', 'Recorded time')}
 ${wsMetric('This week', wsTime(t.weekly), 'calendar', 'Since Monday')}
 ${wsMetric('This month', wsTime(t.monthly), 'analytics', fmt(t.d, { month: 'long' }))}
 ${wsMetric('Active days', String(t.distinct), 'flame', 'All time')}</div>
 <div class="row wrap period"><h2 class="grow">${shortDate(p.start)} – ${shortDate(p.end)}</h2><div class="ws-segment">${[7, 14, 30].map((x) => `<button aria-pressed="${n === x}" onclick="wsAnalyticsDays=${x};render()">${x} days</button>`).join('')}</div></div>
 <div class="ws-content-grid"><section>${wsCardHead('Study time', '', wsButton('History', 'arrow', 'go(10)', 'ws-text-btn'))}
 <div class="ws-chart-summary"><strong>${wsTime(p.total)}</strong><span>${prior ? 'Previous ' + n + ' days · ' + wsTime(prior) : 'No sessions in the preceding ' + n + ' days'}</span></div>${wsChart(n)}</section>
 <section>${wsCardHead('By subject')}${wsSubjectBreakdown(p.start, p.end)}</section></div>
 <div class="ws-content-grid"><section>${wsCardHead('Monthly study time', 'Last six months, including this month')}
 ${max ? recent.map((x) => `<div class="month-bar"><span>${fmt(x.a, { month: 'short', year: '2-digit' })}</span><div>${wsProgress(wsPercent(x.time, max))}</div><strong>${wsDuration(x.time)}</strong></div>`).join('') : wsEmpty('calendar', 'No recorded time', 'Finish a session to start your monthly timeline.')}</section>
 <section>${wsCardHead('Activity', 'Selected ' + n + ' days')}
 ${[
   ['Study days', p.days + ' / ' + n],
   ['Completed sessions', p.rows.length],
   ['Completed tasks', p.tasks],
   ['Topics completed', completed || 'No dated entries'],
 ]
   .map(([name, value]) => `<div class="ws-split-line"><span>${name}</span><strong>${value}</strong></div>`)
   .join('')}
 <p>Older tasks use their plan date. Topic counts include only dated completions.</p></section></div>
 <section>${wsCardHead('Study consistency', 'Last 84 days · select a day to view sessions')}${wsHeatmap()}</section>`
  );
}
function topicOptions(id) {
  return (data[id] || [])
    .map(
      ([title, ...items]) =>
        `<optgroup label="${wsEsc(title)}">${items.map((x) => `<option ${x === forestTopic ? 'selected' : ''}>${wsEsc(x)}</option>`).join('')}</optgroup>`,
    )
    .join('');
}

function wsHistoryPage() {
  const query = wsHistoryQuery.toLowerCase(),
    rows = hoursEntries()
      .filter(
        ([k, s]) =>
          (hoursFilter === 'all' || Number(s.subject) === Number(hoursFilter)) &&
          (!hoursDate || s.date === hoursDate) &&
          (!query ||
            [studySubjectName(s.subject), s.topic, s.notes, s.goal, s.type, s.date]
              .join(' ')
              .toLowerCase()
              .includes(query)),
      )
      .sort(
        (a, b) =>
          b[1].date.localeCompare(a[1].date) ||
          String(b[1].finished || '').localeCompare(String(a[1].finished || '')),
      );
  return (
    wsHead(
      'Study History',
      'Break times are shown when recorded.',
      wsButton('Weekly CSV', 'download', 'hoursReport(7)', 'ws-secondary') +
        wsButton('Monthly CSV', 'download', 'hoursReport(30)', 'ws-secondary') +
        wsButton('Add session', 'plus', 'hoursEditor()', 'action'),
    ) +
    '<div class="ws-metrics-grid three">' +
    wsMetric('Sessions in view', String(rows.length), 'history') +
    wsMetric('Study duration', wsTime(hoursSum(rows)), 'clock') +
    wsMetric('Average session', wsTime(rows.length ? hoursSum(rows) / rows.length : 0), 'activity') +
    '</div>' +
    '<section class="ws-history-section">' +
    wsCardHead('Session records', 'All times use Asia/Kathmandu.') +
    '<div class="ws-filterbar"><label class="ws-search">' +
    wsIcon('search') +
    '<input aria-label="Search history" id="ws-history-search" type="search" placeholder="Search notes or subject" value="' +
    wsEsc(wsHistoryQuery) +
    '" oninput="wsHistoryQuery=this.value;wsHistorySearch()"></label><select aria-label="Filter subject" onchange="hoursFilter=this.value;render()"><option value="all">All subjects</option>' +
    studySubjects()
      .map(
        (x) =>
          '<option value="' +
          x.id +
          '" ' +
          (String(x.id) === hoursFilter ? 'selected' : '') +
          '>' +
          wsEsc(x.name) +
          '</option>',
      )
      .join('') +
    '</select><input type="date" aria-label="Filter date" value="' +
    wsEsc(hoursDate || '') +
    '" onchange="hoursDate=this.value||null;render()">' +
    wsButton(
      'Clear filters',
      'reset',
      "hoursDate=null;hoursFilter='all';wsHistoryQuery='';render()",
      'ws-secondary',
    ) +
    '</div>' +
    '<div class="ws-table-scroll"><table class="ws-table"><thead><tr><th>Subject / session</th><th>Date</th><th>Start – end</th><th>Active</th><th>Break</th><th>Notes</th><th>Actions</th></tr></thead><tbody>' +
    rows
      .map(
        ([k, s]) =>
          '<tr><td><strong>' +
          wsEsc(studySubjectName(s.subject)) +
          '</strong><small>' +
          wsEsc(s.type || 'Focus') +
          (s.mode === 'stopwatch' ? ' · Stopwatch' : '') +
          ' · Completed</small>' +
          (s.topic ? '<small>' + wsEsc(s.topic) + '</small>' : '') +
          '</td><td>' +
          fmt(s.date, { month: 'short', day: 'numeric', year: 'numeric' }) +
          '</td><td>' +
          wsEsc(hoursLocal(s.start) || '—') +
          ' – ' +
          wsEsc(hoursLocal(s.finished) || '—') +
          '</td><td><b>' +
          wsDuration(s.seconds) +
          '</b></td><td>' +
          (Number.isFinite(s.breakSeconds) ? wsDuration(s.breakSeconds) : '—') +
          '</td><td class="ws-notes">' +
          wsEsc(s.notes || s.goal || '—') +
          '</td><td><div class="ws-table-actions"><button title="Edit session" aria-label="Edit session" class="ws-icon-btn" onclick="hoursEditor(' +
          wsArg(k) +
          ')">' +
          wsIcon('edit') +
          '</button><button title="Delete session" aria-label="Delete session" class="ws-icon-btn danger" onclick="hoursDelete(' +
          wsArg(k) +
          ')">' +
          wsIcon('trash') +
          '</button></div></td></tr>',
      )
      .join('') +
    '</tbody></table></div>' +
    (!rows.length
      ? wsEmpty('history', 'No sessions in this view', 'Add a session or clear the filters.')
      : '') +
    '</section>'
  );
}
function wsHistorySearch() {
  const root = document.createElement('div');
  root.innerHTML = wsHistoryPage();
  document.querySelector('.ws-metrics-grid').replaceWith(root.querySelector('.ws-metrics-grid'));
  const table = document.querySelector('.ws-table-scroll');
  table.nextElementSibling?.remove();
  const next = root.querySelector('.ws-table-scroll');
  table.replaceWith(next, ...(next.nextElementSibling ? [next.nextElementSibling] : []));
}
function wsFocus() {
  forestRestore();
  if (forestRun) {
    forestSubject = forestRun.subject;
    if (forestRun.mode !== 'stopwatch') forestMinutes = forestRun.limit / 60;
  }
  queueMicrotask(forestUpdate);
  const t = wsTotals(),
    target = forestTarget() * 60, mode = forestTimerMode(), locked = !!(forestRun || forestBreak), c = forestClock();
  return (
    wsHead('Study Timer', '',
      wsButton('Float timer', 'floating', 'missionFloatingTimer.open()', 'ws-secondary') +
      wsButton('Fullscreen', 'fullscreen', 'focusFullscreen()', 'ws-secondary')) +
    '<div class="ws-focus-layout"><section class="ws-focus-main"><div id="focusroom"><div class="ws-focus-heading"><span>' +
    wsIcon('timer') +
    ' Study session</span><small>Space · Start / pause</small></div>' +
    '<div class="ws-segment" role="group" aria-label="Timer mode" style="width:max-content;max-width:100%;margin:16px auto 0">' +
    '<button type="button" id="forestModeCountdown" aria-pressed="' + (mode === 'countdown') + '"' + (locked?' disabled':'') + ' onclick="forestSetMode(&quot;countdown&quot;)">Countdown</button>' +
    '<button type="button" id="forestModeStopwatch" aria-pressed="' + (mode === 'stopwatch') + '"' + (locked?' disabled':'') + ' onclick="forestSetMode(&quot;stopwatch&quot;)">Stopwatch</button></div>' +
    '<div id="forestRing" class="ws-focus-ring"><div><small id="forestClockLabel">' + c.label.toUpperCase() + '</small><strong id="forestDigits" role="timer" aria-label="' + c.label + '">--:--</strong><span id="forestCurrent">' +
    wsEsc(studySubjectName(forestSubject)) +
    '</span><span class="ws-focus-state" id="forestLive">Ready to study</span></div></div><div class="ws-focus-controls"><button class="action" id="forestStart" onclick="forestToggle()">Start session</button><button id="forestFinish" onclick="forestFinish()">Finish &amp; save</button><button title="Reset timer" aria-label="Reset timer" class="ws-icon-btn" onclick="forestReset()">' +
    wsIcon('reset') +
    '</button></div><div class="ws-focus-breaks" id="break-controls"><span>' +
    wsIcon('coffee') +
    ' Break</span>' +
    wsButton(
      studyBreakMinutes('short') + ' min',
      null,
      "forestStartBreak(studyBreakMinutes('short'))",
      'ws-secondary',
    ) +
    wsButton(
      studyBreakMinutes('long') + ' min',
      null,
      "forestStartBreak(studyBreakMinutes('long'))",
      'ws-secondary',
    ) +
    wsButton('End break', null, 'forestEndBreak()', 'ws-secondary') +
    '</div>' +
    (forestSummary
      ? '<div class="ws-focus-summary" id="forestSummary">' +
        wsIcon('checkcircle') +
        '<div class="grow"><strong>Session completed</strong><p>' +
        wsEsc(studySubjectName(forestSummary.subject)) +
        ' · ' +
        wsDuration(forestSummary.seconds) +
        ' recorded</p></div>' +
        wsButton('History', 'arrow', 'go(10)', 'ws-text-btn') +
        '</div>'
      : '') +
    '</div></section><div class="ws-focus-side"><section>' +
    wsCardHead('Session setup') +
    '<label>Subject<select id="forestSubject" onchange="forestSubject=Number(this.value);forestTopic=&quot;&quot;;forestSummary=null;render();document.getElementById(this.id).focus()">' +
    studySubjectOptions(forestSubject) +
    '</select></label>' +
    '<label>Activity<select id="forestActivity" onchange="forestActivity=this.value">' +
    forestActivities.map(activity => '<option' + (activity === (forestRun?.activity || forestActivity) ? ' selected' : '') + '>' + wsEsc(activity) + '</option>').join('') +
    '</select></label>' +
    (data[forestSubject]
      ? '<label>Topic<select id="forestTopic" onchange="forestTopic=this.value"><option value="">Any topic</option>' +
        topicOptions(forestSubject) +
        '</select></label>'
      : '') +
    '<div id="forestDurationSetup"' + (mode === 'stopwatch' ? ' hidden' : '') + '><label>Duration (minutes)<input id="forestMinutes" type="number" min="1" max="720" value="' +
    forestMinutes +
    '" onchange="forestEdit(Number(this.value));this.value=forestMinutes"></label><div class="ws-presets">' +
    [25, 50, 90].map((m) => '<button onclick="forestEdit(' + m + ')">' + m + ' min</button>').join('') +
    '<button onclick="forestAdd(5)">+5</button><button onclick="forestAdd(15)">+15</button></div></div><label>Session goal<input id="forestGoal" maxlength="160" placeholder="What will you accomplish?" value="' +
    wsEsc(forestRun?.goal ?? forestGoal) +
    '" oninput="forestGoal=this.value"></label><label>Session notes<textarea id="forestNotes" maxlength="1000" placeholder="Optional notes" oninput="forestNotes=this.value">' +
    wsEsc(forestRun?.notes ?? forestNotes) +
    '</textarea></label></section><section>' +
    wsCardHead('Today’s progress', 'Active study time') +
    '<div class="ws-metric-line"><strong>' +
    wsTime(t.daily) +
    '</strong><span>' +
    wsTime(Math.max(0, target - t.daily)) +
    ' left</span></div>' +
    wsProgress(wsPercent(t.daily, target)) +
    '<div class="ws-split-line"><span>' +
    wsIcon('flame') +
    ' Study streak</span><strong>' +
    t.streak +
    ' days</strong></div></section></div></div>' +
    '<div class="ws-content-grid equal"><section>' +
    wsCardHead('Weekly study hours', 'Last 7 days') +
    wsChart(7) +
    '</section><section>' +
    wsCardHead(
      'Recent sessions',
      'Recorded study time',
      wsButton('History', 'arrow', 'go(10)', 'ws-text-btn'),
    ) +
    wsRecent(5) +
    '</section></div>'
  );
}
function wsSubjectsPage() {
  const active = studySubjects(false),
    custom = studySubjects().filter((x) => !x.builtIn && !x.orphan);
  return (
    wsHead('My Subjects', '', wsButton('Add subject', 'plus', 'wsSubjectEdit()', 'action')) +
    '<div class="ws-subject-overview">' +
    active
      .filter((x) => x.builtIn)
      .map((x) => {
        const total = keys[x.id].flat(),
          done = count(total);
        return (
          '<button class="ws-course-overview ' +
          (s === x.id ? 'selected' : '') +
          '" style="--subject:' + x.color + '" onclick="s=' +
          x.id +
          ';render()">' +
          wsSubjectIcon(x) +
          '<div class="grow"><strong>' +
          wsEsc(x.name) +
          '</strong><small>' +
          wsEsc(x.code) +
          ' · ' +
          done +
          '/' +
          total.length +
          ' topics</small>' +
          wsProgress(wsPercent(done, total.length)) +
          '</div><b>' +
          wsPercent(done, total.length) +
          '%</b></button>'
        );
      })
      .join('') +
    '</div>' +
    '<div class="ws-syllabus-detail"><section>' +
    wsCardHead(
      full[s],
      codes[s] + ' · ' + data[s].length + ' units',
      '<a class="ws-btn ws-secondary" href="' +
        sources[s] +
        '" target="_blank" rel="noopener">' +
        wsIcon('external') +
        ' Syllabus source</a>',
    ) +
    '<div class="row"><strong>' +
    count(keys[s].flat()) +
    ' of ' +
    keys[s].flat().length +
    ' topics complete</strong><small class="grow" style="text-align:right">' +
    rem(keys[s].flat()) +
    ' remaining</small></div>' +
    wsProgress(wsPercent(count(keys[s].flat()), keys[s].flat().length)) +
    '<div class="ws-syllabus-units">' +
    data[s]
      .map(([title, ...items], j) => {
        const b = keys[s][j],
          u = unit(s, j);
        return (
          '<details ' +
          (j === 0 ? 'open' : '') +
          '><summary><span class="ws-unit-number">' +
          String(u).padStart(2, '0') +
          '</span><strong class="grow">' +
          wsEsc(title) +
          '</strong><small>' +
          count(b) +
          '/' +
          b.length +
          '</small>' +
          wsIcon('down') +
          '</summary>' +
          items
            .map(
              (t, k) =>
                '<label class="ws-topic"><input type="checkbox" ' +
                (state.done[b[k]] ? 'checked' : '') +
                ' onchange="toggleTopic(\'' +
                b[k] +
                '\',this.checked)"><code>' +
                u +
                '.' +
                (k + 1) +
                '</code><span>' +
                wsEsc(t) +
                '</span></label>',
            )
            .join('') +
          '</details>'
        );
      })
      .join('') +
    '</div></section><section class="ws-subject-side">' +
    wsCardHead('Study time', names[s]) +
    '<div class="ob-subject-total"><small>All recorded study</small><strong>' +
    wsTime(hoursSum(hoursEntries().filter(([, x]) => x.subject === s))) +
    '</strong></div>' +
    wsGoalProgress('Today', hoursSum(hoursRange(today(), today(), s)), hoursGoal('day-' + s, 30)) +
    wsGoalProgress(
      'This week',
      hoursSum(hoursRange(hoursWeek(today()), today(), s)),
      hoursGoal('week-' + s, 210),
    ) +
    wsButton('Edit subject targets', 'target', 'hoursGoals(' + s + ')', 'ws-secondary') +
    wsButton('View history', 'history', 'wsHistory(null,' + s + ')', 'ws-secondary') +
    wsButton('Start focus', 'play', 'startCourse(' + s + ')', 'action') +
    relatedNotes(s) +
    '</section></div>' +
    '<section>' +
    wsCardHead(
      'Custom subjects',
      'Add other topics without changing your college syllabus.',
      wsButton('Add subject', 'plus', 'wsSubjectEdit()', 'ws-secondary'),
    ) +
    (custom.length
      ? '<div class="ws-subject-list">' +
        custom
          .map(
            (x) =>
              '<div class="ws-subject-row">' +
              wsSubjectIcon(x) +
              '<div class="grow"><strong>' +
              wsEsc(x.name) +
              '</strong><small>' +
              wsEsc(x.code) +
              ' · ' +
              (x.archived
                ? 'Archived'
                : wsTime(hoursSum(hoursRange(hoursWeek(today()), today(), x.id))) + ' this week') +
              '</small></div><div class="ws-row-actions">' +
              wsButton('Notes', 'notes', 'subjectNotes(' + x.id + ')', 'ws-secondary') +
              wsButton('History', 'history', 'wsHistory(null,' + x.id + ')', 'ws-secondary') +
              wsButton('Targets', 'target', 'hoursGoals(' + x.id + ')', 'ws-secondary') +
              wsButton('Edit', 'edit', 'wsSubjectEdit(' + x.id + ')', 'ws-secondary') +
              wsButton(
                x.archived ? 'Restore' : 'Archive',
                'archive',
                'wsArchiveSubject(' + x.id + ')',
                'ws-secondary',
              ) +
              '</div></div>',
          )
          .join('') +
        '</div>'
      : wsEmpty('book', 'No custom subjects', 'Create a subject to track extra coursework.')) +
    '</section>'
  );
}
function wsGoalList(week) {
  return Object.entries(extras())
    .filter(([k, v]) => k.startsWith('weekly-task-goal-') && v && v.week === week)
    .sort((a, b) => String(a[1].due).localeCompare(String(b[1].due)));
}
function wsGoalEdit(k) {
  if (!ready) return;
  const goal = k ? extras()[k] : null,
    week = goal?.week || wsGoalWeek || hoursWeek(today()),
    d = document.getElementById('forestModal');
  d.innerHTML =
    '<form onsubmit="event.preventDefault();wsGoalSave(this,' +
    wsArg(k || '') +
    ')"><div class="ws-dialog-head"><h2>' +
    (goal ? 'Edit weekly goal' : 'Create weekly goal') +
    '</h2>' +
    wsButton('Close', 'close', "this.closest('dialog').close()", 'ws-quiet') +
    '</div><label>Goal<input name="goalTitle" maxlength="180" required value="' +
    wsEsc(goal?.title || '') +
    '" placeholder="e.g. Revise chapter 2"></label><div class="task-form-grid"><label>Week starts<input type="date" name="week" required value="' +
    week +
    '"></label><label>Due date<input type="date" name="due" required value="' +
    (goal?.due || offset(week, 6)) +
    '"></label></div><label>Subject<select name="subject"><option value="">General goal</option>' +
    studySubjectOptions(goal?.subject ?? -1) +
    '</select></label><label>Priority<select name="priority">' +
    ['High', 'Medium', 'Low']
      .map((p) => '<option ' + ((goal?.priority || 'Medium') === p ? 'selected' : '') + '>' + p + '</option>')
      .join('') +
    '</select></label><p id="ws-goal-error" role="alert"></p><div class="ws-modal-footer"><button type="button" onclick="this.closest(\'dialog\').close()">Cancel</button><button class="action">Save goal</button></div></form>';
  d.showModal();
}
function wsGoalSave(f, k) {
  if (!ready) return;
  const v = (n) => f.elements[n].value,
    title = v('goalTitle').trim(),
    week = hoursWeek(v('week')),
    due = v('due');
  if (!title || due < week || due > offset(week, 6)) {
    document.getElementById('ws-goal-error').textContent =
      'Choose a due date within the selected Monday–Sunday week.';
    return;
  }
  const old = extras()[k];
  extras()[k || 'weekly-task-goal-' + crypto.randomUUID()] = {
    title,
    week,
    due,
    subject: v('subject') === '' ? null : Number(v('subject')),
    priority: v('priority'),
    done: !!old?.done,
  };
  wsGoalWeek = week;
  save();
  document.getElementById('forestModal').close();
  render();
}
function wsGoalToggle(k, value) {
  if (!ready || !extras()[k]) return;
  extras()[k] = { ...extras()[k], done: !!value };
  save();
  render();
}
function wsGoalDelete(k) {
  if (ready && extras()[k] && confirm('Delete this weekly goal?')) {
    delete extras()[k];
    save();
    render();
  }
}
let taskQuery = '',
  taskPriority = '';
function editPlanned(date, i) {
  day = date;
  taskEditor(i);
}
function taskChange(date, i, action, sub, value) {
  const list = (state.tasks[date] ??= defaults());
  if (!list[i]) return;
  if (action === 'remove') {
    if (!confirm('Delete this task?')) return;
    list.splice(i, 1);
  }
  if (action === 'sub') list[i][3].subtasks[sub].done = value;
  if (action === 'up' || action === 'down') {
    day = date;
    taskMove(i, action === 'up' ? -1 : 1);
    return;
  }
  save();
  render();
}
function planList() {
  const d = today(),
    q = taskQuery.trim().toLowerCase();
  let rows = allTaskRows();
  if (wsTaskFilter === 'date')
    rows = (state.tasks[day] || defaults())
      .map((t, i) => ({ t, i, date: day, m: taskMeta(t), due: taskMeta(t).deadline || day }))
      .sort((a, b) => (a.m.order ?? 999999) - (b.m.order ?? 999999) || a.t[0].localeCompare(b.t[0]));
  const list = rows.filter(
    ({ t, date, due, m }) =>
      ({
        today: date === d || due === d,
        upcoming: !t[1] && due > d,
        overdue: !t[1] && due < d,
        done: t[1],
        all: true,
        date: true,
      })[wsTaskFilter] &&
      (!taskPriority || taskPriority === m.priority) &&
      [m.title, m.subject, m.description, m.category, m.notes].join(' ').toLowerCase().includes(q),
  );
  return (
    list
      .map(({ t, i, m, date, due }) => {
        const args = wsArg(date) + ',' + i;
        return `<div class="task-item">
 <input type="checkbox" aria-label="Complete ${wsEsc(m.title)}" ${t[1] ? 'checked' : ''} onchange="wsToggleTask(${args},this.checked)">
 <div class="grow"><button class="line-title ${t[1] ? 'task-done' : ''}" onclick="editPlanned(${args})">${wsEsc(m.title)}</button>
 <div class="task-tags"><span>${wsEsc(dateName(date))} · ${wsEsc(m.time)}</span><span class="${m.priority === 'High' ? 'late' : ''}">${wsEsc(m.priority || 'Medium')}</span><span>${wsEsc(m.subject || m.category)}</span>${m.duration ? '<span>' + wsEsc(m.duration) + ' min</span>' : ''}</div>
 ${m.description ? '<p>' + wsEsc(m.description) + '</p>' : ''}
 ${!t[1] && due < today() ? '<small class="late">Overdue · ' + shortDate(due) + '</small>' : m.deadline ? '<small>Due ' + wsEsc(m.deadline) + '</small>' : ''}
 ${(m.subtasks || []).map((sub, j) => `<label class="subtask"><input type="checkbox" ${sub.done ? 'checked' : ''} onchange="taskChange(${args},'sub',${j},this.checked)"><span>${wsEsc(sub.text)}</span></label>`).join('')}</div>
 <div class="task-actions">${[
   ['edit', 'Edit task'],
   ...(['today', 'date'].includes(wsTaskFilter)
     ? [
         ['up', 'Move up'],
         ['down', 'Move down'],
       ]
     : []),
   ['trash', 'Delete task'],
 ]
   .map(
     ([icon, title]) =>
       `<button title="${title}" aria-label="${title}" class="ws-icon-btn ${icon === 'trash' ? 'danger' : ''}" onclick="${icon === 'edit' ? 'editPlanned(' + args + ')' : 'taskChange(' + args + ',' + wsArg(icon === 'trash' ? 'remove' : icon) + ')'}">${wsIcon(icon)}</button>`,
   )
   .join('')}</div></div>`;
      })
      .join('') || wsEmpty('tasks', 'No matching tasks', 'Choose another view or add a task.')
  );
}
function wsTasks() {
  const week = wsGoalWeek || hoursWeek(day),
    goals = wsGoalList(week),
    gn = goals.filter(([, g]) => g.done).length;
  const views = [
    ['today', 'Today'],
    ['upcoming', 'Upcoming'],
    ['overdue', 'Overdue'],
    ['done', 'Completed'],
    ['all', 'All tasks'],
  ];
  return (
    wsHead(
      'Tasks & Goals',
      '',
      wsButton('Weekly goal', 'target', 'wsGoalEdit()', 'ws-secondary') +
        wsButton('Add task', 'plus', wsTaskFilter === 'date' ? 'taskEditor()' : 'quickTask()', 'action'),
    ) +
    `<div class="ws-task-layout"><section class="task-page">
 <div class="ws-segment">${views.map(([v, l]) => `<button aria-pressed="${wsTaskFilter === v}" onclick="wsTaskFilter='${v}';day=today();render()">${l}</button>`).join('')}</div>
 <div class="ws-filterbar"><label class="ws-search">${wsIcon('search')}<input type="search" aria-label="Search tasks" placeholder="Search tasks" value="${wsEsc(taskQuery)}" oninput="taskQuery=this.value;document.getElementById('plan-list').innerHTML=planList()"></label>
 <select aria-label="Filter priority" onchange="taskPriority=this.value;render()"><option value="">Any priority</option>${['High', 'Medium', 'Low'].map((v) => `<option ${taskPriority === v ? 'selected' : ''}>${v}</option>`).join('')}</select>
 <input type="date" aria-label="Plan date" value="${wsTaskFilter === 'date' ? day : ''}" onchange="if(this.value)planDate(this.value)"></div>
 <div id="plan-list">${planList()}</div></section>` +
    '<section>' +
    wsCardHead(
      'Weekly goals',
      fmt(week, { month: 'short', day: 'numeric' }) +
        ' – ' +
        fmt(offset(week, 6), { month: 'short', day: 'numeric' }),
      wsButton('', 'plus', 'wsGoalEdit()', 'ws-icon-btn'),
    ) +
    '<div class="row ws-week-nav">' +
    wsButton('', 'left', "wsGoalWeek=offset('" + week + "',-7);render()", 'ws-icon-btn') +
    '<span class="grow">' +
    gn +
    ' / ' +
    goals.length +
    ' complete</span>' +
    wsButton('', 'right', "wsGoalWeek=offset('" + week + "',7);render()", 'ws-icon-btn') +
    '</div>' +
    wsProgress(wsPercent(gn, goals.length)) +
    (goals.length
      ? goals
          .map(
            ([key, g]) =>
              '<div class="ws-week-goal"><input type="checkbox" aria-label="Complete ' +
              wsEsc(g.title) +
              '" ' +
              (g.done ? 'checked' : '') +
              ' onchange="wsGoalToggle(' +
              wsArg(key) +
              ',this.checked)"><div class="grow"><strong class="' +
              (g.done ? 'task-done' : '') +
              '">' +
              wsEsc(g.title) +
              '</strong><small>' +
              fmt(g.due, { month: 'short', day: 'numeric' }) +
              (g.subject == null ? '' : ' · ' + wsEsc(studySubjectName(g.subject))) +
              '</small><span class="ws-priority ' +
              wsEsc((['High', 'Medium', 'Low'].includes(g.priority) ? g.priority : 'Medium').toLowerCase()) +
              '">' +
              wsEsc(g.priority) +
              '</span></div><div class="ws-table-actions"><button class="ws-icon-btn" aria-label="Edit goal" onclick="wsGoalEdit(' +
              wsArg(key) +
              ')">' +
              wsIcon('edit') +
              '</button><button class="ws-icon-btn danger" aria-label="Delete goal" onclick="wsGoalDelete(' +
              wsArg(key) +
              ')">' +
              wsIcon('trash') +
              '</button></div></div>',
          )
          .join('')
      : wsEmpty('target', 'No weekly goals yet', 'Set a meaningful goal for this week.')) +
    '</section></div>'
  );
}
function wsLongestStudyStreak() {
  const ds = [...new Set(hoursEntries().map(([, s]) => s.date))].sort();
  let last = null,
    run = 0,
    best = 0;
  for (const d of ds) {
    run = last && offset(last, 1) === d ? run + 1 : 1;
    last = d;
    best = Math.max(best, run);
  }
  return best;
}
function wsAchievements() {
  const t = wsTotals(),
    a = activitySummary(),
    longest = wsLongestStudyStreak(),
    weeklyTarget = hoursGoal('week', 1260) * 60,
    weeks = {};
  for (const [, s] of t.all) {
    const w = hoursWeek(s.date);
    weeks[w] = (weeks[w] || 0) + s.seconds;
  }
  const bestWeek = Math.max(0, ...Object.values(weeks));
  const badges = [
    ['First Study Session', 'clock', t.count, 1, 'Record your first study session.'],
    ['5-Hour Milestone', 'timer', t.total / 3600, 5, 'Accumulate 5 hours of study.'],
    ['10-Hour Milestone', 'trophy', t.total / 3600, 10, 'Accumulate 10 hours of study.'],
    ['7-Day Study Streak', 'flame', longest, 7, 'Study on 7 consecutive days.'],
    [
      'Weekly Goal Completed',
      'target',
      bestWeek,
      weeklyTarget,
      'Reach your current weekly study target in a recorded week.',
    ],
    ['Consistency Champion', 'calendar', t.distinct, 14, 'Record study on 14 distinct days.'],
    ['First step', 'checkcircle', a.total, 1, 'Complete your first task.'],
    ['Ten wins', 'tasks', a.total, 10, 'Complete 10 tasks.'],
    ['Consistent learner', 'flame', a.streak, 3, 'Complete tasks on 3 consecutive days.'],
    ['Syllabus starter', 'book', a.topics, 1, 'Complete your first syllabus topic.'],
    ['Topic master', 'graduation', a.topics, 25, 'Complete 25 syllabus topics.'],
  ];
  const earned = badges.filter((x) => x[2] >= x[3]).length;
  return (
    wsHead('Progress & achievements', '') +
    '<div class="ws-metrics-grid three">' +
    wsMetric(
      'Achievements unlocked',
      earned + ' / ' + badges.length,
      'trophy',
      'Based on recorded activity',
    ) +
    wsMetric('Current study streak', t.streak + ' days', 'flame', 'Consecutive study days') +
    wsMetric('Longest streak', longest + ' days', 'calendar', 'Personal best') +
    '</div><section>' +
    wsCardHead('Milestones', 'Unlocked only when their requirements are met.') +
    '<div class="ws-badge-grid">' +
    badges
      .map(([name, icon, value, target, desc]) => {
        const ok = value >= target;
        return (
          '<article class="ws-badge ' +
          (ok ? 'earned' : 'locked') +
          '"><div class="row"><span class="ws-achievement-icon">' +
          wsIcon(icon) +
          '</span><span class="ws-badge-status">' +
          wsIcon(ok ? 'check' : 'lock') +
          (ok ? 'Unlocked' : 'Locked') +
          '</span></div><h3>' +
          wsEsc(name) +
          '</h3><p>' +
          wsEsc(desc) +
          '</p>' +
          wsProgress(wsPercent(value, target)) +
          '<small>' +
          Math.min(100, wsPercent(value, target)) +
          '% of requirement</small></article>'
        );
      })
      .join('') +
    '</div></section>' +
    '<div class="ws-content-grid equal"><section>' +
    wsCardHead('Study consistency', 'Recorded study activity · last 84 days') +
    wsHeatmap() +
    '</section><section>' +
    wsCardHead('Weekly wins', 'Completed tasks · last 7 days') +
    '<div class="ws-metric-line"><strong>' +
    a.weekly +
    '</strong><span>tasks this week</span></div>' +
    wsHeatmap(true) +
    '</section></div><div class="ws-content-grid equal"><section>' +
    wsCardHead('Weekly recap', 'Last seven days') +
    wsDates(7)
      .reverse()
      .map(
        (d) =>
          '<div class="ws-recap-row"><span>' +
          fmt(d, { weekday: 'short', month: 'short', day: 'numeric' }) +
          '</span><strong>' +
          wsTime(hoursSum(hoursRange(d, d))) +
          '</strong><small>' +
          completedOn(d) +
          ' tasks</small></div>',
      )
      .join('') +
    '</section><section>' +
    wsCardHead('Personal journey', 'Recent study milestones and completed sessions') +
    wsRecent(7) +
    '</section></div>'
  );
}
function wsTimetable() {
  const first = offset(day, -new Date(day).getUTCDay()),
    dates = Array.from({ length: 7 }, (_, i) => offset(first, i)),
    now = clock(),
    col = dates.map((d) => wsClassesFor(d)),
    group = state.group || 'A';
  return (
    wsHead(
      'College Routine',
      'CE-III · Morning · Fall 2026',
      '<div class="groups">' +
        ['A', 'B']
          .map(
            (g) =>
              '<button aria-pressed="' +
              (group === g) +
              '" onclick="state.group=' +
              wsArg(g) +
              ';save();render()">Group ' +
              g +
              '</button>',
          )
          .join('') +
        '</div>',
    ) +
    '<section class="ob-timetable">' +
    wsCardHead(
      fmt(first, { month: 'long', day: 'numeric' }) +
        ' – ' +
        fmt(dates[6], { month: 'short', day: 'numeric', year: 'numeric' }),
      'College schedule · Nepal time',
      '<div class="row">' +
        wsButton('', 'left', 'pickDate(offset(day,-7))', 'ws-icon-btn') +
        wsButton('Today', 'calendar', 'pickDate(today())', 'ws-secondary') +
        wsButton('', 'right', 'pickDate(offset(day,7))', 'ws-icon-btn') +
        '</div>',
    ) +
    '<div class="ob-table-scroll"><div class="ob-week-table"><div class="ob-week-label">Time</div>' +
    dates
      .map(
        (d) =>
          '<button class="ob-week-date ' +
          (d === day ? 'selected' : '') +
          '" onclick="pickDate(' +
          wsArg(d) +
          ')"><small>' +
          fmt(d, { weekday: 'short' }) +
          '</small><strong>' +
          Number(d.slice(-2)) +
          '</strong>' +
          (d === today() ? '<span>Today</span>' : '') +
          '</button>',
      )
      .join('') +
    periods
      .slice(0, -1)
      .map(
        (p, i) =>
          '<div class="ob-week-label">' +
          p +
          '<small>' +
          periods[i + 1] +
          '</small></div>' +
          dates
            .map((d, j) => {
              const slot = col[j][i];
              if (!slot)
                return (
                  '<div class="ob-period empty">' +
                  (holidays[d] && i === 0 ? wsEsc(holidays[d]) : '—') +
                  '</div>'
                );
              const live = d === today() && slot[0] <= now && now < slot[1];
              return (
                '<div class="ob-period ' +
                (!slot[3] ? 'break ' : '') +
                (live ? 'live' : '') +
                '" style="--course:' +
                (slot[4] || '#686d78') +
                '"><strong>' +
                wsEsc(slot[2]) +
                '</strong><small>' +
                wsEsc(slot[3] || 'Break') +
                '</small>' +
                (live ? '<span>In progress</span>' : '') +
                '</div>'
              );
            })
            .join(''),
      )
      .join('') +
    '</div></div></section>' +
    '<section>' +
    wsCardHead(fmt(day, { weekday: 'long', month: 'long', day: 'numeric' }), 'Selected day') +
    classListFor(day) +
    '</section>'
  );
}
function wsRoutinePage() {
  const items = wsRoutineFor(day),
    live = day === today() ? items.findLastIndex((x) => x[0] <= clock()) : -1,
    done = items.filter((_, i) => wsRoutineDone(day, i)).length,
    percent = wsPercent(done, items.length);
  return (
    wsHead(
      'Daily Routine',
      '',
      wsButton('Edit routine', 'edit', 'routineEditor()', 'ws-secondary') +
        wsButton('Tasks & goals', 'tasks', 'go(1)', 'ws-secondary'),
    ) +
    '<div class="ob-routine-grid"><section class="ob-routine-overview">' +
    wsCardHead('Your day', fmt(day, { weekday: 'long', month: 'long', day: 'numeric' })) +
    '<div class="ob-ring ws-ring" style="--arc:' +
    percent * 3.6 +
    'deg"><div><strong>' +
    done +
    '/' +
    items.length +
    '</strong><small>completed</small></div></div>' +
    wsProgress(percent) +
    '<p>' +
    percent +
    '% of scheduled routine items marked complete.</p><div class="row ob-routine-nav">' +
    wsButton('', 'left', 'pickDate(offset(day,-1))', 'ws-icon-btn') +
    wsButton('Today', 'calendar', 'pickDate(today())', 'ws-secondary') +
    wsButton('', 'right', 'pickDate(offset(day,1))', 'ws-icon-btn') +
    '</div><label>Choose a date<input type="date" value="' +
    day +
    '" onchange="if(this.value)pickDate(this.value)"></label></section><section>' +
    wsCardHead(
      'Daily plan',
      day === today() ? 'Today · Nepal time' : fmt(day, { weekday: 'long', month: 'short', day: 'numeric' }),
    ) +
    '<div class="ob-routine-timeline">' +
    items
      .map(
        ([time, title, note], i) =>
          '<label class="ob-routine-row ' +
          (wsRoutineDone(day, i) ? 'complete' : i === live ? 'live' : '') +
          '"><time>' +
          time +
          '</time><span class="ob-timeline-marker"></span><span class="grow"><strong>' +
          wsEsc(title) +
          '</strong>' +
          (day === today() && !wsRoutineDone(day, i)
            ? i === live
              ? ' · Current'
              : i > live
                ? ' · Upcoming'
                : ''
            : '') +
          (note ? '<small>' + wsEsc(note) + '</small>' : '') +
          '</span><input type="checkbox" aria-label="Complete ' +
          wsEsc(title) +
          '" ' +
          (wsRoutineDone(day, i) ? 'checked' : '') +
          ' onchange="wsToggleRoutine(' +
          wsArg(day) +
          ',' +
          i +
          ',this.checked)"></label>',
      )
      .join('') +
    '</div></section></div>'
  );
}
function wsExams() {
  const list = names
      .map((name, i) => ({ name, i, d: state.exams[exam][i] || '' }))
      .sort((a, b) => (a.d || '9999').localeCompare(b.d || '9999')),
    next = list.find((x) => x.d >= today()),
    topics = keys.flat(2);
  return (
    wsHead(
      'Exam Schedule',
      '',
      '<select aria-label="Exam type" onchange="exam=this.selectedIndex;render()">' +
        types
          .map((t, i) => '<option ' + (exam === i ? 'selected' : '') + '>' + wsEsc(t) + '</option>')
          .join('') +
        '</select>',
    ) +
    '<div class="ob-exam-grid"><section class="ob-exam-hero"><div class="ob-date">' +
    wsEsc(types[exam]) +
    (exam === 0 ? ' · 12:00–15:00 Nepal time' : '') +
    '</div>' +
    (next
      ? '<div class="ob-exam-large"><strong>' +
        wsDaysUntil(next.d) +
        '</strong><span>days to go</span></div><h1>' +
        wsEsc(next.name) +
        '</h1><p>' +
        fmt(next.d, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }) +
        '</p>'
      : wsEmpty('calendar', 'No upcoming dates', 'Add a confirmed exam date below.')) +
    '</section><section>' +
    wsCardHead('Preparation', 'All semester syllabus topics') +
    '<div class="ob-ring ws-ring" style="--arc:' +
    wsClamp(wsPercent(count(topics), topics.length)) * 3.6 +
    'deg"><div><strong>' +
    wsPercent(count(topics), topics.length) +
    '%</strong><small>completed</small></div></div><p>' +
    count(topics) +
    ' of ' +
    topics.length +
    ' topics completed</p>' +
    wsButton('Review syllabus', 'book', 'go(0)', 'ws-secondary') +
    '</section></div>' +
    '<section>' +
    wsCardHead('Examination timeline', 'Chronological dates · edit when announced') +
    '<div class="ob-exam-timeline">' +
    list
      .map((x, k) => {
        const d = x.d,
          days = d ? wsDaysUntil(d) : null,
          a = keys[x.i].flat(),
          prev = k > 0 ? list[k - 1].d : '',
          gap = prev && d ? Math.max(0, wsDaysUntil(d, prev) - 1) : 0;
        return (
          (gap
            ? '<div class="ob-exam-gap">' + gap + ' ' + (gap === 1 ? 'gap day' : 'gap days') + '</div>'
            : '') +
          '<div class="ws-exam-row">' +
          wsSubjectIcon(studySubjects()[x.i]) +
          '<div class="grow"><strong>' +
          wsEsc(x.name) +
          '</strong><small>' +
          count(a) +
          ' / ' +
          a.length +
          ' topics completed</small>' +
          wsProgress(wsPercent(count(a), a.length)) +
          '</div><span class="ws-exam-days">' +
          (!d ? 'Not scheduled' : days < 0 ? 'Past' : days === 0 ? 'Today' : days + ' days') +
          '</span><input type="date" aria-label="' +
          wsEsc(x.name) +
          ' exam date" value="' +
          d +
          '" onchange="state.exams[exam][' +
          x.i +
          ']=this.value;save();render()"></div>'
        );
      })
      .join('') +
    '</div></section>'
  );
}
function wsSettings() {
  const e = extras(),
    account = document.getElementById('account')?.textContent || 'Google account';
  return (
    wsHead('Settings', '') +
    '<form class="ws-settings-form" onsubmit="event.preventDefault();wsSaveSettings(this)"><section>' +
    wsCardHead('Profile', '', '<img src="/summit.svg" width="30" alt="Mission Study">') +
    '<div class="ws-profile-card"><span class="ws-profile-avatar">' +
    wsEsc(wsInitials()) +
    '</span><div class="grow"><strong>' +
    wsEsc(wsProfileName()) +
    '</strong><p>' +
    wsEsc(account) +
    '</p></div><span class="ws-secure">' +
    wsIcon('shield') +
    ' Verified account</span></div><label>Display name<input name="displayName" maxlength="70" required value="' +
    wsEsc(wsProfileName()) +
    '"></label></section><section>' +
    wsCardHead('Study preferences') +
    '<div class="task-form-grid"><label>Daily study target (minutes)<input name="target" type="number" min="1" max="1440" required value="' +
    forestTarget() +
    '"></label><label>Weekly target (minutes)<input name="weekly" type="number" min="1" max="10080" required value="' +
    hoursGoal('week', 1260) +
    '"></label></div></section><section><h2>Academic preferences</h2><div class="task-form-grid"><label>College group<select name="group"><option ' +
    ((state.group || 'A') === 'A' ? 'selected' : '') +
    '>A</option><option ' +
    (state.group === 'B' ? 'selected' : '') +
    '>B</option></select></label><label>Semester start<input name="semester" type="date" max="' +
    today() +
    '" required value="' +
    wsEsc(e.semesterStart || '2026-09-01') +
    '"></label></div>' +
    wsButton('Monthly, semester and subject targets', 'target', 'hoursGoals()', 'ws-secondary') +
    '</section><section>' +
    wsCardHead('Timer preferences', 'Defaults apply to new sessions without changing an active session.') +
    '<div class="task-form-grid"><label>Default focus (minutes)<input type="number" required name="focusMinutes" min="1" max="720" value="' +
    studyDefaultMinutes() +
    '"></label><label>Short break (minutes)<input type="number" required name="shortBreak" min="1" max="120" value="' +
    studyBreakMinutes('short') +
    '"></label><label>Long break (minutes)<input type="number" required name="longBreak" min="1" max="120" value="' +
    studyBreakMinutes('long') +
    '"></label></div></section><section>' +
    wsCardHead('Appearance & reminders', 'Midnight Forest') +
    '<div class="task-form-grid"><label>Accent color<select name="accent">' +
    [
      ['#73977D', 'Forest'],
      ['#0766ce', 'Blue'],
      ['#c6a46a', 'Champagne'],
      ['#a3b18a', 'Sage'],
      ['#10b981', 'Emerald'],
      ['#38bdf8', 'Sky'],
      ['#a78bfa', 'Violet'],
      ['#f59e0b', 'Amber'],
    ]
      .map(
        ([v, n]) =>
          '<option value="' +
          v +
          '" ' +
          ((e.accent || '#73977D') === v ? 'selected' : '') +
          '>' +
          n +
          '</option>',
      )
      .join('') +
    '</select></label><label>Personal quote<input name="quote" maxlength="200" value="' +
    wsEsc(e.personalQuote || '') +
    '"></label></div><label class="ws-setting-toggle"><span><strong>Compact layout</strong><small>Use denser spacing across workspace cards.</small></span><input type="checkbox" name="compact" ' +
    (e.compact ? 'checked' : '') +
    '></label><label class="ws-setting-toggle"><span><strong>Show personal quote</strong><small>Use your own text on the dashboard.</small></span><input type="checkbox" name="motivation" ' +
    (!e.motivationOff ? 'checked' : '') +
    '></label><label class="ws-setting-toggle"><span><strong>In-app task reminders</strong><small>Show reminders while Mission Study is open.</small></span><input type="checkbox" name="reminders" ' +
    (!e.remindersOff ? 'checked' : '') +
    '></label></section><div class="ws-settings-save"><p id="ws-settings-notice" role="status"></p><button type="submit" class="action">' +
    wsIcon('check') +
    ' Save preferences</button></div></form><section>' +
    wsCardHead(
      'Account & authentication',
      window.missionAccount?.provider === 'google.com' ? 'Google sign-in' : 'Email and password',
    ) +
    '<div class="row"><span class="ws-metric-icon">' +
    wsIcon('lock') +
    '</span><div class="grow"><strong>Signed in</strong><p>' +
    wsEsc(account) +
    '</p></div>' +
    wsButton('Sign out', 'logout', 'logout()', 'ws-secondary') +
    '</div></section><section><h2>Privacy & security</h2><p>Only verified, invited accounts can sign in. Changes sync to your own workspace. Wait for Synced before signing out on a shared device.</p></section>'
  );
}
function wsSaveSettings(f) {
  if (!ready) return;
  const v = (n) => f.elements[n].value;
  Object.assign(extras(), {
    displayName: v('displayName').trim(),
    studyTarget: Number(v('target')),
    'goal-week': Number(v('weekly')),
    semesterStart: v('semester'),
    timerMinutes: Number(v('focusMinutes')),
    shortBreakMinutes: Number(v('shortBreak')),
    longBreakMinutes: Number(v('longBreak')),
    accent: v('accent'),
    personalQuote: v('quote'),
    compact: f.elements.compact.checked,
    motivationOff: !f.elements.motivation.checked,
    remindersOff: !f.elements.reminders.checked,
  });
  state.group = v('group');
  if (!forestRun && !forestBreak) {
    forestMinutes = studyDefaultMinutes();
    forestSummary = null;
  }
  save();
  render();
  const note = document.getElementById('ws-settings-notice');
  if (note) note.textContent = 'Preferences updated. Check sync status for saving.';
}

let weekView = false;
function agenda() {
  const d = today(),
    exams = wsExamRecords(),
    rows = allTaskRows(),
    sessions = hoursEntries();
  const first = weekView ? offset(day, -new Date(day).getUTCDay()) : monthFor(day)[0],
    len = weekView ? 7 : monthFor(day)[2],
    end = offset(first, len - 1);
  const [bsStart, bsName, , bs] = monthFor(day);
  const nav = (step) => (weekView ? 'pickDate(offset(day,' + step * 7 + '))' : 'moveMonth(' + step + ')');
  const cells = Array.from({ length: len }, (_, i) => {
    const date = offset(first, i),
      n = rows.filter((x) => x.date === date || x.due === date).length,
      e = exams.filter((x) => x.d === date).length,
      duration = hoursSum(sessions.filter(([, v]) => v.date === date)),
      event = holidays[date] || festivals[date];
    const label = [
      fmt(date, { weekday: 'long', month: 'long', day: 'numeric' }),
      event,
      n && n + ' tasks',
      e && e + ' exams',
      duration && wsDuration(duration),
    ]
      .filter(Boolean)
      .join(', ');
    return `<button class="calday ${date === d ? 'today' : ''} ${holidays[date] || new Date(date).getUTCDay() === 6 ? 'off' : ''}" aria-pressed="${date === day}" title="${wsEsc(label)}" aria-label="${!weekView && bs ? i + 1 : +date.slice(-2)} ${!weekView && bs ? fmt(date, { month: 'short', day: 'numeric' }) : fmt(date, { month: 'short' })} · ${wsEsc(label)}" onclick="pickDate('${date}')"><strong>${!weekView && bs ? i + 1 : +date.slice(-2)}</strong> <small>${!weekView && bs ? fmt(date, { month: 'short', day: 'numeric' }) : fmt(date, { month: 'short' })}</small>
 <span class="calmarks">${e ? '<i class="examdot"></i>' : ''}${duration ? '<i class="studydot"></i>' : ''}${n ? '<i class="taskdot"></i>' : ''}${event ? '<i class="eventdot"></i>' : ''}</span></button>`;
  }).join('');
  const plan = rows.filter((x) => x.date === day || x.due === day);
  return (
    wsHead(
      'Calendar',
      'Nepal time · Asia/Kathmandu',
      `<div class="ws-segment"><button aria-pressed="${!weekView}" onclick="weekView=false;render()">Month</button><button aria-pressed="${weekView}" onclick="weekView=true;render()">Week</button></div>`,
    ) +
    `<div class="planner"><section><div class="row wrap calhead"><div class="grow"><h2>${weekView ? shortDate(first) + ' – ' + shortDate(end) : bsName}</h2><small>${fmt(day, { year: 'numeric', month: 'long', day: 'numeric' })}</small></div>
 ${wsButton('', 'left', nav(-1), 'ws-icon-btn')}${wsButton('Today', null, 'pickDate(today())')}${wsButton('', 'right', nav(1), 'ws-icon-btn')}</div>
 <div class="calgrid" data-month="${first}">${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((x) => '<span class="weekday">' + x + '</span>').join('')}${'<span></span>'.repeat(new Date(first).getUTCDay())}${cells}</div>
 <div class="row wrap calfoot"><small><i class="examdot"></i> Exam</small><small><i class="studydot"></i> Study</small><small><i class="taskdot"></i> Task</small><small><i class="eventdot"></i> Holiday / festival</small><a href="https://www.hamropatro.com/calendar" target="_blank" rel="noopener">Hamro Patro ↗</a></div></section>
 <section>${wsCardHead(fmt(day, { weekday: 'long', day: 'numeric', month: 'short' }), bs ? bsName.split(' ')[0] + ' ' + (wsDaysUntil(day, bsStart) + 1) : '', wsButton('Task', 'plus', 'taskEditor()', 'ws-secondary'))}
 <p>${holidays[day] || festivals[day] || ''}</p>
 ${exams
   .filter((x) => x.d === day)
   .map(
     (x) =>
       `<button class="event-line" onclick="exam=${x.j};go(2)">${names[x.i]} · ${types[x.j]} ${x.j === 0 ? '12:00–15:00' : ''}</button>`,
   )
   .join('')}
 ${plan.map((x) => `<button class="event-line" onclick="editPlanned('${x.date}',${x.i})">${x.t[1] ? '✓ ' : ''}${x.m.deadline === day ? 'Due today' : wsEsc(x.m.time)} · ${wsEsc(x.m.title)}</button>`).join('') || '<p>No tasks scheduled.</p>'}
 ${sessions
   .filter(([, v]) => v.date === day)
   .map(
     ([, v]) =>
       `<button class="event-line" onclick="wsHistory('${day}',${Number(v.subject)})">${wsIcon('clock')}${wsEsc(studySubjectName(v.subject))} · ${wsDuration(v.seconds)}</button>`,
   )
   .join('')}
 ${wsButton('Daily routine', 'arrow', 'go(14,day)', 'ws-text-btn')}</section></div>
 <section>${wsCardHead('College routine', shortDate(day) + ' · Group ' + (state.group || 'A'), wsButton('Schedule', 'arrow', 'go(13,day)', 'ws-text-btn'))}${classListFor(day)}</section>`
  );
}
function classListFor(date) {
  const items = wsClassesFor(date),
    now = clock(),
    active = date === today() ? items.findIndex(([, b, , info]) => info && now < b) : -1;
  return (
    items
      .map(
        ([a, b, t, info, c], i) =>
          `<div class="slot ${i === active ? 'live' : ''}" style="--tone:${c || '#78837b'}"><time>${a}<small>${b}</small></time><div class="grow"><strong>${wsEsc(t)}</strong><p>${wsEsc(info || 'Break')}</p></div>${i === active ? (now < a ? 'Next' : 'Now') : ''}</div>`,
      )
      .join('') || wsEmpty('calendar', 'No classes scheduled', holidays[date] || 'No classes on this day.')
  );
}
function routineEditor() {
  const dialog = document.getElementById('taskModal');
  dialog.innerHTML = `<form onsubmit="event.preventDefault();saveRoutine(this,'${day}')">${wsCardHead('Edit daily routine', shortDate(day), wsButton('Close', 'close', "this.closest('dialog').close()", 'ws-quiet'))}
 ${wsRoutineFor(day)
   .map(
     ([time, title, note], i) =>
       `<fieldset><legend>Activity ${i + 1}</legend><div class="row"><input type="time" name="time${i}" value="${time}" aria-label="Time ${i + 1}" required><input name="name${i}" value="${wsEsc(title)}" required maxlength="100" aria-label="Activity ${i + 1}"></div><input name="note${i}" value="${wsEsc(note)}" maxlength="180" aria-label="Details ${i + 1}"></fieldset>`,
   )
   .join('')}
 <button class="action">Save routine</button></form>`;
  dialog.showModal();
}
function saveRoutine(form, date) {
  if (!ready) return;
  const items = wsRoutineFor(date).map((_, i) =>
    ['time', 'name', 'note'].map((k) => form.elements[k + i].value.trim()),
  );
  if (items.some(([time, title], i) => !title || (i && time <= items[i - 1][0])))
    return alert('Enter titles and keep times in ascending order.');
  extras()['plan-' + date] = items;
  save();
  form.closest('dialog').close();
  render();
}

// Notes share the UID-scoped progress queue. Drafts survive view updates.
let noteKey = null,
  noteQuery = '',
  noteFilter = '',
  draft = null,
  noteTimeout;
function noteList() {
  return Object.entries(extras())
    .filter(([k, v]) => k.startsWith('note-') && v && typeof v.body === 'string')
    .sort((a, b) => b[1].updated.localeCompare(a[1].updated));
}
function relatedNotes(id) {
  const examRecord = wsNextExam(id),
    list = noteList().filter(([, v]) => v.subject === id);
  return `<div class="related">${examRecord ? `<p>${types[examRecord.j]} · ${shortDate(examRecord.d)}</p>` : ''}
 ${wsCardHead('Notes', '', wsButton('Add', 'plus', 'newNote(' + id + ')', 'ws-text-btn'))}
 ${
   list
     .slice(0, 3)
     .map(
       ([k, v]) =>
         `<button class="note-link" onclick="openNote(${wsArg(k)})">${wsEsc(v.title || 'Untitled')}</button>`,
     )
     .join('') || '<p>No linked notes.</p>'
 }
 ${list.length > 3 ? wsButton('All notes', null, 'subjectNotes(' + id + ')', 'ws-text-btn') : ''}</div>`;
}
function subjectNotes(id) {
  if (!flushNote()) return;
  draft = null;
  noteFilter = String(id);
  noteQuery = '';
  noteKey = null;
  go(15);
}
function openNote(key) {
  if (!flushNote()) return;
  draft = null;
  noteKey = key;
  noteFilter = noteQuery = '';
  go(15);
}
function newNote(subject = null) {
  if (!ready || !flushNote()) return;
  noteKey = 'note-' + crypto.randomUUID();
  noteFilter = noteQuery = '';
  draft = { title: '', body: '', subject };
  go(15);
  document.getElementById('note-title')?.focus();
}
function noteStatus(msg) {
  const el = document.getElementById('note-status');
  if (el) el.textContent = msg;
}
function noteInput(form) {
  const f = form.elements;
  draft = {
    title: f.noteTitle.value,
    body: f.content.value,
    subject: f.course.value === '' ? null : Number(f.course.value),
  };
  clearTimeout(noteTimeout);
  noteStatus('Unsaved changes');
  noteTimeout = setTimeout(flushNote, 700);
}
function flushNote() {
  clearTimeout(noteTimeout);
  if (!draft || !noteKey) return true;
  if (!draft.title.trim() && !draft.body.trim()) {
    if (!extras()[noteKey]) {
      noteStatus('New note');
      return true;
    }
    noteStatus('Keep a title or text. The saved version is unchanged.');
    return false;
  }
  const note = { ...draft, updated: new Date().toISOString() };
  if (new Blob([JSON.stringify({ ...records, ['x:' + noteKey]: note })]).size > 995000) {
    noteStatus('Storage limit reached. Copy this text and shorten the note.');
    return false;
  }
  extras()[noteKey] = note;
  draft = null;
  save();
  drawNoteList();
  return true;
}
addEventListener('pagehide', flushNote);
addEventListener('beforeunload', (e) => {
  if (draft && !flushNote()) {
    e.preventDefault();
    e.returnValue = '';
  }
});
function noteResults() {
  const list = noteList().filter(
    ([, v]) =>
      (!noteFilter || String(v.subject) === noteFilter) &&
      [v.title, v.body, v.subject === null ? '' : studySubjectName(v.subject)]
        .join(' ')
        .toLowerCase()
        .includes(noteQuery.toLowerCase()),
  );
  return (
    list
      .map(
        ([k, v]) =>
          `<button class="note-link" aria-pressed="${noteKey === k}" onclick="if(flushNote()){draft=null;noteKey=${wsArg(k)};render()}"><strong>${wsEsc(v.title || 'Untitled')}</strong><small>${v.subject === null ? 'General' : wsEsc(studySubjectName(v.subject))} · ${shortDate(nepalDate(v.updated))}</small></button>`,
      )
      .join('') ||
    '<p class="no-notes">' + (noteFilter || noteQuery ? 'No matching notes.' : 'No notes yet.') + '</p>'
  );
}
function drawNoteList() {
  const el = document.getElementById('note-list');
  if (el) el.innerHTML = noteResults();
}
function noteOptions(value) {
  return studySubjects()
    .filter((x) => !x.archived || x.id === Number(value))
    .map(
      (x) =>
        `<option value="${x.id}" ${value !== null && String(x.id) === String(value) ? 'selected' : ''}>${wsEsc(x.name)}</option>`,
    )
    .join('');
}
function nepalDate(iso) {
  return new Date(iso).toLocaleDateString('sv-SE', { timeZone: 'Asia/Kathmandu' });
}
function wsNotes() {
  if (!noteKey) noteKey = noteList().find(([, v]) => !noteFilter || String(v.subject) === noteFilter)?.[0];
  const v = draft || extras()[noteKey];
  return (
    wsHead('Notes', '', wsButton('New note', 'plus', 'newNote()', 'action')) +
    `<section class="notebook">
 <aside><input type="search" aria-label="Search notes" placeholder="Search notes" value="${wsEsc(noteQuery)}" oninput="noteQuery=this.value;drawNoteList()">
 <select aria-label="Filter notes by subject" onchange="if(flushNote()){draft=null;noteKey=null;noteFilter=this.value;render()}"><option value="">All subjects</option>${noteOptions(noteFilter)}</select>
 <div id="note-list">${noteResults()}</div></aside>
 ${
   v
     ? `<form class="paper" oninput="noteInput(this)" onsubmit="event.preventDefault();flushNote()">
 <div class="row wrap"><select name="course" aria-label="Note subject"><option value="">General</option>${noteOptions(v.subject)}</select>
 <small role="status" id="note-status">${v.updated ? 'Edited ' + shortDate(nepalDate(v.updated)) + ' · ' + hoursLocal(v.updated) + ' NPT' : 'New note'}</small>
 <button>Save</button></div>
 <input aria-label="Note title" name="noteTitle" id="note-title" maxlength="160" value="${wsEsc(v.title)}" placeholder="Untitled">
 <textarea name="content" aria-label="Note text" maxlength="30000" placeholder="Write your notes…" onkeydown="if((event.metaKey||event.ctrlKey)&&event.key==='s'){event.preventDefault();flushNote()}">${wsEsc(v.body)}</textarea></form>`
     : wsEmpty(
         'notes',
         'Start a note',
         'Organize lecture notes and revision by subject.',
         wsButton('New note', 'plus', 'newNote()', 'ws-secondary'),
       )
 }
 </section>`
  );
}



