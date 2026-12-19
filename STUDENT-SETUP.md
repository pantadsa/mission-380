# Mission Study student setup

The existing Firebase project and UID-based document paths stay in place. This release does not migrate, clear or copy any user's progress. The original owner skips setup. Other accounts with existing academic records retain their workspace. A new verified Google or password user starts a private plan under their own UID.

## Student experience

The setup form collects academic details, subjects, syllabus topics, recurring classes, daily activities and targets. Enter one topic per line and prefix unit headings with `#`. Times use Nepal time. An unfinished draft survives a reload in the same tab, scoped to the student's UID. Completed plans sync with the account. Use Settings → Edit study plan to update the plan. Saved subject indexes stay stable for existing notes, exam dates and sessions.

## Release checks

- Run the auth, workspace, fullscreen and browser tests from the repository root using Node. The browser test uses Playwright and Chromium with mocked accounts.
- Run a local Firestore emulator on 127.0.0.1 port 8189 with project ID `demo-mission` and the repository's firestore.rules. Run `node tests/firestore.test.cjs` to check owner access, cross-account denials and preservation of the test document.
- Review the production rules against this prototype before opening registration. The hosting workflow only publishes static files. Releasing student access also requires deploying the reviewed Firestore rules to the existing project. Confirm that no additional production rules would be overwritten. Keep the previous rules for rollback.
- After approval, verify with separate test accounts before sharing broadly. Keep existing user documents intact on rollback. Never use the owner's real records for testing.

The app still contains the legacy course and timetable defaults in its public client files. They are not loaded as the new student's plan. Private saved progress, notes and history are stored separately in Firestore.
