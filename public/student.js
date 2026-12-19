// The owner's original arrays remain untouched unless a student has a saved plan.
const studentDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
function studentUnits(text) {
  const units = [];
  for (const line of text
    .split('\n')
    .map((x) => x.trim())
    .filter(Boolean)) {
    if (line.startsWith('#')) units.push([line.slice(1).trim() || 'Unit']);
    else {
      if (!units.length) units.push(['Syllabus']);
      units.at(-1).push(line);
    }
  }
  return units.filter((u) => u.length > 1);
}
function applyStudentPlan(plan) {
  studentPlan = plan;
  base.exams = [[], [], []];
  const replace = (arr, values) => arr.splice(0, arr.length, ...values);
  replace(
    names,
    plan.courses.map((c) => c.name),
  );
  replace(full, names);
  replace(
    codes,
    names.map((_, i) => 'Subject ' + (i + 1)),
  );
  replace(
    data,
    plan.courses.map((c) => studentUnits(c.syllabus)),
  );
  // Topic progress follows the text even when a student reorders units.
  replace(
    keys,
    data.map((units, i) => {
      const occurrences = new Map();
      return units.map(([, ...topics]) =>
        topics.map((t) => {
          const n = (occurrences.get(t) || 0) + 1;
          occurrences.set(t, n);
          return 'student-' + i + '-' + n + '-' + encodeURIComponent(t).replaceAll("'", '%27');
        }),
      );
    }),
  );
  if (!names[s]) s = 0;
}
function studentClasses(w) {
  return studentPlan.slots
    .filter((x) => x.day === w)
    .sort((a, b) => a.start.localeCompare(b.start))
    .map((x) => [
      x.start,
      x.end,
      names[x.course],
      x.note || 'Class',
      wsSubjectColors[x.course % wsSubjectColors.length],
    ]);
}
function studentDaily() {
  return [
    [studentPlan.studyTime, 'Study session', studentPlan.goal || ''],
    ...studentPlan.activities.map((a) => [a.time, a.name, '']),
  ].sort((a, b) => a[0].localeCompare(b[0]));
}
function studentEditButton(step = 0) {
  return wsButton('Edit study plan', 'edit', 'openStudentSetup(null,' + step + ')', 'ws-secondary');
}
function studentWeek() {
  const first = offset(day, -new Date(day).getUTCDay());
  const days = Array.from({ length: 7 }, (_, i) => offset(first, i));
  return (
    wsHead(
      'College Routine',
      [studentPlan.college, studentPlan.section, 'Nepal time'].filter(Boolean).join(' · '),
      studentEditButton(2),
    ) +
    '<section>' +
    wsCardHead(
      shortDate(first) + ' – ' + shortDate(days[6]),
      'Weekly classes',
      '<div class="row">' +
        wsButton('', 'left', 'pickDate(offset(day,-7))') +
        wsButton('Today', null, 'pickDate(today())') +
        wsButton('', 'right', 'pickDate(offset(day,7))') +
        '</div>',
    ) +
    days
      .map(
        (date, i) =>
          `<div class="student-day"><h3>${studentDays[i]} · ${collegeDate(date)}${date === today() ? ' · Today' : ''}</h3>${wsClassesFor(date).length ? classListFor(date) : '<small>No classes</small>'}</div>`,
      )
      .join('') +
    '</section>'
  );
}

function openStudentSetup(initialRevision, step = 0) {
  if (document.getElementById('study-setup')) return;
  const editing = !!studentPlan;
  const draftKey = 'mission.setup.' + owner;
  let plan = editing
    ? structuredClone(studentPlan)
    : {
        name: window.missionAccount.displayName || '',
        courses: [{ name: '', syllabus: '' }],
        slots: [],
        activities: [],
        studyTime: '19:00',
        daily: 120,
        weekly: 840,
        start: today(),
      };
  if (editing)
    Object.assign(plan, {
      name: wsProfileName(),
      daily: forestTarget(),
      weekly: hoursGoal('week', 840),
      start: extras().semesterStart || today(),
    });
  else
    try {
      const draft = JSON.parse(sessionStorage.getItem(draftKey));
      if (draft?.plan) {
        plan = draft.plan;
        step = draft.step;
      }
    } catch {}
  const dialog = document.createElement('dialog');
  dialog.id = 'study-setup';
  dialog.setAttribute('aria-labelledby', 'setup-title');
  document.body.append(dialog);
  const headings = [
    'Your academic profile',
    'Subjects & syllabus',
    'Your weekly routine',
    'Your study goals',
  ];
  const hints = [
    'Use the names your college uses. Only your name is required.',
    'Add one subject per card. Paste topics one per line and start unit headings with #. You can fill in topics later.',
    'Classes repeat weekly in Nepal time. Leave them blank if you don’t have a timetable yet.',
    'Choose a realistic target. You can change your plan in Settings.',
  ];
  const field = (label, key, value, placeholder = '', attrs = '') =>
    `<label>${label}<input name="${key}" value="${wsEsc(value ?? '')}" placeholder="${wsEsc(placeholder)}" maxlength="100" ${attrs}></label>`;
  const time = (label, key, value) => field(label, key, value, '', 'type="time" required');
  const select = (label, key, value, options) =>
    `<label>${label}<select name="${key}">${options.map((v, i) => `<option value="${i}" ${value === i ? 'selected' : ''}>${wsEsc(v)}</option>`).join('')}</select></label>`;
  const button = (label, action) => `<button type="button" data-action="${action}">${label}</button>`;
  const remove = (key, i) => button('Remove', key + '-' + i);
  function content() {
    if (step === 0)
      return `<div class="setup-grid">
  ${field('Your name', 'name', plan.name, 'Full name', 'required')}
  ${field('Education level', 'level', plan.level, 'Bachelor’s')}
  ${field('University or board', 'university', plan.university, 'University name')}
  ${field('College or school', 'college', plan.college, 'Institution name')}
  ${field('Program or faculty', 'program', plan.program, 'Computer Engineering')}
  ${field('Semester or year', 'semester', plan.semester, 'Semester 3')}
  ${field('Section or group', 'section', plan.section, 'Section A')}
  ${field('Term start', 'start', plan.start, '', 'type="date" required max="' + today() + '"')}</div>`;
    if (step === 1)
      return (
        plan.courses
          .map(
            (c, i) => `<fieldset><legend>Subject ${i + 1}</legend>
  ${field('Subject name', 'course' + i, c.name, 'e.g. Mathematics', 'required')}
  <label>Syllabus topics<textarea name="topics${i}" maxlength="6000" rows="4" placeholder="# Algebra&#10;Equations&#10;Polynomials">${wsEsc(c.syllabus)}</textarea></label>
  ${i >= (studentPlan?.courses.length || 0) && plan.courses.length > 1 ? remove('courses', i) : ''}</fieldset>`,
          )
          .join('') + button('+ Add subject', 'courses')
      );
    if (step === 2)
      return (
        plan.slots
          .map(
            (x, i) => `<fieldset><legend>Class ${i + 1}</legend><div class="setup-grid">
  ${select('Day', 'day' + i, x.day, studentDays)}${select(
    'Subject',
    'subject' + i,
    x.course,
    plan.courses.map((c) => c.name),
  )}
  ${time('Starts', 'from' + i, x.start)}${time('Ends', 'to' + i, x.end)}</div>
  ${field('Teacher, room or class type', 'note' + i, x.note, 'Optional')}${remove('slots', i)}</fieldset>`,
          )
          .join('') +
        button('+ Add class', 'slots') +
        '<h3>Daily routine</h3>' +
        time('Usual study time', 'studyTime', plan.studyTime) +
        plan.activities
          .map(
            (a, i) =>
              `<fieldset><div class="setup-grid">${time('Time', 'time' + i, a.time)}${field('Activity', 'activity' + i, a.name, 'e.g. Revision', 'required')}</div>${remove('activities', i)}</fieldset>`,
          )
          .join('') +
        button('+ Add activity', 'activities')
      );
    return (
      field('Academic goal', 'goal', plan.goal, 'e.g. GPA 3.8 or pass my entrance exam') +
      '<div class="setup-grid">' +
      field('Daily minutes', 'daily', plan.daily, '', 'required type="number" min="1" max="1440"') +
      field('Weekly minutes', 'weekly', plan.weekly, '', 'required type="number" min="1" max="10080"') +
      '</div>' +
      `<fieldset><legend>Your plan</legend><strong>${wsEsc([plan.name, plan.college, plan.semester].filter(Boolean).join(' · '))}</strong><p>${wsEsc(plan.courses.map((c) => c.name).join(', '))}</p><small>${plan.slots.length} weekly classes · Study at ${wsEsc(plan.studyTime)} NPT</small></fieldset>`
    );
  }
  function read() {
    const f = new FormData(dialog.querySelector('form')),
      v = (k) => String(f.get(k) ?? '').trim();
    if (step === 0)
      for (const k of ['name', 'level', 'college', 'university', 'program', 'semester', 'section', 'start'])
        plan[k] = v(k);
    if (step === 1)
      plan.courses = plan.courses.map((_, i) => ({ name: v('course' + i), syllabus: v('topics' + i) }));
    if (step === 2) {
      plan.studyTime = v('studyTime');
      plan.slots = plan.slots.map((_, i) => ({
        day: +v('day' + i),
        course: +v('subject' + i),
        start: v('from' + i),
        end: v('to' + i),
        note: v('note' + i),
      }));
      plan.activities = plan.activities.map((_, i) => ({ time: v('time' + i), name: v('activity' + i) }));
    }
    if (step === 3) Object.assign(plan, { goal: v('goal'), daily: +v('daily'), weekly: +v('weekly') });
    remember();
  }
  function remember() {
    if (!editing)
      try {
        sessionStorage.setItem(draftKey, JSON.stringify({ step, plan }));
      } catch {}
  }
  function draw() {
    dialog.innerHTML = `<form><div class="setup-banner"><div class="row"><img width="28" src="/summit.svg" alt="">Mission Study<span class="grow"></span>${button(editing ? 'Cancel' : 'Sign out', 'exit')}</div>
   <small>STEP ${step + 1} OF 4</small><h1 id="setup-title" tabindex="-1">${headings[step]}</h1>${wsProgress((step + 1) * 25)}</div>
   <div class="setup-body"><p>${hints[step]}</p>${content()}<p role="alert"></p></div>
   <div class="setup-foot">${step ? button('Back', 'back') : ''}<span class="grow"></span><button class="action">${step < 3 ? 'Continue' : editing ? 'Save changes' : 'Open my dashboard'} ${wsIcon('right')}</button></div></form>`;
    dialog.scrollTop = 0;
    dialog.querySelector('h1').focus({ preventScroll: true });
    remember();
  }
  function close() {
    dialog.close();
    dialog.remove();
  }
  function error(message) {
    const el = dialog.querySelector('[role=alert]');
    el.textContent = message;
    el.scrollIntoView({ block: 'nearest' });
  }
  dialog.oncancel = (e) => {
    e.preventDefault();
    if (editing) close();
  };
  dialog.oninput = read;
  dialog.onclick = (e) => {
    const action = e.target.closest('[data-action]')?.dataset.action;
    if (!action) return;
    if (action === 'exit') return editing ? close() : window.logout();
    read();
    const [key, index] = action.split('-');
    if (key === 'back') step--;
    else if (index !== undefined) {
      plan[key].splice(+index, 1);
      if (key === 'courses')
        plan.slots = plan.slots
          .filter((x) => x.course !== +index)
          .map((x) => ({ ...x, course: x.course > +index ? x.course - 1 : x.course }));
    } else if (key === 'courses') plan.courses.push({ name: '', syllabus: '' });
    else if (key === 'slots') plan.slots.push({ day: 1, course: 0, start: '08:00', end: '09:00', note: '' });
    else plan.activities.push({ time: '18:00', name: '' });
    draw();
    if (index === undefined && key !== 'back')
      dialog
        .querySelectorAll('fieldset')
        [plan[key].length - 1 + (key === 'activities' ? plan.slots.length : 0)]?.scrollIntoView({
          block: 'center',
        });
  };
  dialog.onsubmit = async (e) => {
    e.preventDefault();
    read();
    if (!plan.name) {
      step = 0;
      draw();
      return error('Enter your name.');
    }
    if (step === 1) {
      const labels = plan.courses.map((c) => c.name.toLowerCase());
      if (labels.includes('') || new Set(labels).size !== labels.length)
        return error('Give each subject a different name.');
      if (labels.length > 40 || plan.courses.some((c) => c.syllabus.split('\n').some((t) => t.length > 300)))
        return error('Use up to 40 subjects and 300 characters per topic.');
    }
    if (step === 2) {
      if (
        plan.slots.some(
          (x, i) =>
            x.end <= x.start ||
            plan.slots.some((y, j) => i !== j && x.day === y.day && x.start < y.end && x.end > y.start),
        )
      )
        return error('Check class times. Each class must end after it starts and classes cannot overlap.');
      if (
        new Set([plan.studyTime, ...plan.activities.map((a) => a.time)]).size !==
        plan.activities.length + 1
      )
        return error('Choose a different time for each daily activity.');
    }
    if (step < 3) {
      step++;
      draw();
      return;
    }
    const values = {
      studentPlan: plan,
      displayName: plan.name,
      semesterStart: plan.start,
      studyTarget: plan.daily,
      'goal-week': plan.weekly,
    };
    if (editing) {
      applyStudentPlan(plan);
      Object.assign(extras(), values);
      close();
      save();
      render();
      return;
    }
    const patch = Object.fromEntries(Object.entries(values).map(([k, v]) => ['x:' + k, v]));
    const buttons = dialog.querySelectorAll('button,input');
    buttons.forEach((b) => (b.disabled = true));
    try {
      const response = await accountFetch('', {
        method: 'POST',
        body: JSON.stringify({ owner, revision: initialRevision, patch }),
        signal: AbortSignal.timeout(15000),
      });
      if (response.status === 409) {
        close();
        return syncNow();
      }
      if (!response.ok) throw Error();
      try {
        sessionStorage.removeItem(draftKey);
      } catch {}
      close();
      syncNow();
    } catch {
      buttons.forEach((b) => (b.disabled = false));
      error('Could not save your plan. Check your connection and try again.');
    }
  };
  draw();
  dialog.showModal();
  dialog.querySelector('h1').focus({ preventScroll: true });
}
