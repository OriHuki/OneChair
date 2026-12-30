# Implementation Plan

## Overview

Six tasks in five waves. Tasks 1 and 2 may be done in any order. Task 3 needs both. Task 4 needs task 3. Task 5 needs task 4. Task 6 needs task 5. All tasks are done.

Test names start with the number of their criterion, for example "2.3 keeps the existing appointment". Each test covers the normal case and the error case.

## Tasks

- [x] 1. Write the rules and their tests
  - Files: rules.js, tests/rules.test.js
  - Criteria: 1.1, 1.2, 1.3, 2.1, 2.2, 2.3, 3.2
  - Depends on: nothing
  - Done when: `node --test` passes all tests in tests/rules.test.js. The tests show that `listSlots` gives 8 slots from "09:00" to "16:00" for any date, with a name or `null`. They show that `book` saves a trimmed name, rejects an empty name or a name of spaces with "Enter a name", and rejects a taken slot with "This hour is taken". They show that `cancel` frees the slot. They show that no function changes the object it receives.
  - _Requirements: 1.1, 1.2, 1.3, 2.1, 2.2, 2.3, 3.2_

- [x] 2. Write the storage and its tests
  - Files: storage.js, tests/storage.test.js
  - Criteria: 4.1, 4.3, 4.4
  - Depends on: nothing
  - Done when: `node --test` passes all tests in tests/storage.test.js, using a fake storage. The tests show that `load` gives an empty day and `unreadable: false` when the key is missing. They show that `load` gives an empty day and `unreadable: true` for bad JSON, for a value that is not an object, and for a storage that throws. They show that `save` returns `false` and keeps the last saved data when the storage throws. One test, called "4.1 saves and loads again", saves and loads again and gets the same appointments. This test uses data in the shape that `book` returns, so task 2 does not need task 1.
  - _Requirements: 4.1, 4.3, 4.4_

- [x] 3. Build the page
  - Files: index.html, style.css, app.js, tests/flow.test.js
  - Criteria: 1.1, 1.2, 1.3, 2.1, 2.2, 2.3, 3.1, 3.2, 3.3, 4.1, 4.2, 4.3, 4.4, 5.1, 5.2
  - Depends on: tasks 1 and 2
  - Done when: index.html opens by double-clicking and shows today's date and the 8 slots. The page has one form with a name field, a list of all 8 hours and a Book button, and a Cancel button on each taken hour. app.js loads again before every change, uses `confirm` for Cancel, and shows user text with `textContent`. style.css makes every button and field at least 44 px high. The page has no network code. tests/flow.test.js uses the real rules.js and storage.js with a fake storage. One test books, saves, loads again and sees the same name. One test books, cancels, saves and loads again and sees the slot free. All tests from tasks 1 and 2 still pass.
  - _Requirements: 1.1, 1.2, 1.3, 2.1, 2.2, 2.3, 3.1, 3.2, 3.3, 4.1, 4.2, 4.3, 4.4, 5.1, 5.2_

- [x] 4. Check the page in a real browser
  - Files: docs/browser-check.md
  - Criteria: 1.1, 1.2, 1.3, 2.1, 2.3, 3.1, 3.2, 3.3, 4.1, 4.2, 4.3, 5.1, 5.2
  - Depends on: task 3
  - Done when: docs/browser-check.md lists every criterion marked "Browser check" in the design, with the browser name and version, the date, and pass or fail with a short note for each. A failed check is written down, not hidden.
  - _Requirements: 1.1, 1.2, 1.3, 2.1, 2.3, 3.1, 3.2, 3.3, 4.1, 4.2, 4.3, 5.1, 5.2_

- [x] 5. Clear the message when Cancel is pressed
  - Files: app.js, docs/browser-check.md
  - Criteria: 3.3
  - Depends on: task 4
  - Done when: `handleCancel` calls `showMessage('')` at its start, and the later call that is no longer needed is removed. No other code changes. `node --test` still passes. The browser check of 3.3 is repeated with "This hour is taken" on the screen before the decline, and the new result is added to docs/browser-check.md with the date. The old finding is kept.
  - _Requirements: 3.3_

- [x] 6. Show a message when the browser blocks storage
  - Files: app.js, tests/storage.test.js, docs/browser-check.md
  - Criteria: 4.3, 4.4
  - Depends on: task 5
  - Done when: `getStorage` in app.js gives `null` when the browser blocks localStorage. The page then shows 8 "Free" slots and "Saved data could not be read", and a booking shows "Could not save". The tests of 4.3 and 4.4 also cover `load(null)` and `save(null)`. The browser check is added to docs/browser-check.md with the date.
  - _Requirements: 4.3, 4.4_

## Notes

- rules.js and storage.js must load with a normal script tag and also work with `require` in tests, so they export only when `module` exists.
- Never delete or weaken a test to make it pass.

## Task Dependency Graph

```json
{
"waves": [
  { "id": 0, "tasks": ["1", "2"] },
  { "id": 1, "tasks": ["3"] },
  { "id": 2, "tasks": ["4"] },
  { "id": 3, "tasks": ["5"] },
  { "id": 4, "tasks": ["6"] }
]
}
```
