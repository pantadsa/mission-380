# Mission 3.80 · Midnight Forest review

The release candidate stays on the review branch. The private review server uses an isolated browser store and starts with no study history. Its sign-in screen is read-only. The preview adapter is outside the repository and cannot ship with the app. Production approval is still pending.

## Changes by area

| Area | Changes |
| --- | --- |
| Sign-in, registration, verification and reset | Forest photography, new summit mark and favicon, responsive form and password controls. Existing sign-in, provider linking, invitations and verification checks remain in place. |
| Shared shell | Collapsible desktop navigation, mobile drawer and bottom bar, quick navigation, active timer link, local variable Inter font, Lucide icons, shared colors, responsive controls and reduced motion. |
| Dashboard | Next exam, study target, actual session totals, daily tasks, seven-day study activity, subject progress and recent completions. Direct actions for study, tasks, notes and subjects. |
| Study Timer and fullscreen clock | Syllabus topic selection, explicit breaks, active time, refresh recovery, keyboard control and session summary. |
| My Subjects | Existing syllabus, checkboxes and sources, time and targets, linked notes, upcoming exams and history. Custom subjects retain their original identifiers and archive behavior. |
| Tasks & Goals | Today, upcoming, overdue, completed, all tasks and selected dates. Search, priority, deadlines and subtasks use the existing task structure. |
| Calendar, College Routine, Daily Routine and Exam Schedule | Month and week views, local class and exam times, dated tasks and sessions, group selection, editable daily activities and topic-based preparation. Nepal time and the existing Bikram Sambat date ranges are retained. |
| Study Analytics and Study History | Date windows, daily and monthly comparisons, subject distribution, active days, completed tasks, dated syllabus progress, searchable sessions, break time and expanded CSV exports. |
| Notes and Settings | Subject filters, autosave, editing and local queue status. Separate profile, academic, study, timer, appearance, account and privacy sections. |
| Resources | Study Tracker, Progress, Classroom and AI Tools Hub remain available through the sidebar and quick navigation. |

## Storage compatibility

The project, authentication providers, allowed accounts, Firestore rules, billing configuration and deployment workflow are unchanged. No migration or backfill is needed. The existing progress/{uid} document still stores a single JSON string in the data field. All additions below are optional within that string.

| Record | Meaning |
| --- | --- |
| x:note-{uuid} | Title, plain-text body, numeric subject ID or null, and ISO updated time. The editor limits notes to 30,000 characters and checks the estimated document size before saving. |
| x:session-{uuid} | New focus sessions can include topic and breakSeconds. Only active time on explicit breaks is counted. Old sessions without a break value show a dash. A session stays on its start date. |
| x:topicDate-{existing topic key} | Kathmandu date for a newly completed topic. Clearing the topic clears its date. Older topic checks count towards completion but have no invented completion date. |
| x:plan-{YYYY-MM-DD} | Per-day edits to ordered activity times, titles and descriptions. Existing routine checkmarks stay keyed by day and position. |
| t:{date}:{id} | Optional completedDate and completedAt in existing task metadata. Older completions fall back to their scheduled date. |
| x:accent | Forest is the new default. Saved accent choices still work. |

The existing UID-specific browser queue and focus recovery keys remain in use. Wait for sync before switching devices. Simultaneous edits of the same note are not collaboratively merged. Storage remains subject to the existing single-document limit.

## Checks

- Node authentication suite with mocked Firebase calls covers Google and password sign-in, invitation rejection, verification, password reset, account linking, UID mismatch and stale session rejection.
- Workspace and fullscreen tests cover retained history, numeric subject IDs, goals and settings, time calculations, breaks, duplicate prevention, fullscreen controls and session persistence.
- Chromium with intercepted network requests covers loading and recovery, subject completion, notes, tasks, calendar, both routines, exams, timer refresh, offline replay, analytics and history. All 16 workspace views were checked for page overflow at 320, 390, 768, 881, 1024 and 1360 pixels.
- The automated axe scan found no WCAG 2.0 or 2.1 A/AA violations in the scanned desktop states of the review sign-in screen and 16 views. This does not establish full accessibility conformance.
- A mobile Lighthouse run on the isolated dashboard returned 92 performance, 100 accessibility and 100 best practices. Hosting, authentication and data volume can change these results.
- Firebase Hosting serves public/ directly. All application JavaScript files passed syntax checks and 11 local asset references resolved. No bundler or production deployment was required.

Run each tests/*.test.cjs file with Node from the repository root. The browser suite requires Playwright and Chromium. Set CHROMIUM_PATH if Chromium is installed elsewhere.

Live OAuth, email delivery, Google Classroom, production Firestore authorization and physical device behavior have not been exercised. Review with an invited test account in an approved environment before rollout.
