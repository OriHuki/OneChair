# AI errors

Mistakes that AI made in this project, how they were found, and how they were fixed.

## 1. Wrong count of criteria

- What was wrong: when `requirements.md` was first written, Kiro's reply said "Your 13 criteria and their wording are unchanged." The requirements the user gave, and the file, had 14 criteria (3 + 3 + 3 + 3 + 2).
- How it was found: the mistake was found by comparing the reply with the file.
- How it was fixed: in the next reply Kiro counted the numbered criteria in the file with a search command instead of by hand, and listed them. It reported 15 (after the user added 4.4) and said the earlier count of 13 was wrong. The wrong number was only in a chat message, so no file had to be corrected.

## 2. Message stayed after a declined cancel

- What was wrong: in `app.js`, `handleCancel` returned before it cleared the message line. An earlier message such as "This hour is taken" stayed on the screen after the owner declined the confirm window. The design says a decline gives no message.
- How it was found: during the browser check of task 4. It is recorded as finding 1 in `docs/browser-check.md`. Criterion 3.3 still passed, because the appointment was kept.
- How it was fixed: task 5 moved `showMessage('')` to the start of `handleCancel` and removed the later call. The browser check of 3.3 was repeated on 2026-12-30 with "This hour is taken" on the screen before the decline. The message line was empty afterwards and 10:00 still showed "Dana" (Pass).

## 3. Said the MCP settings file did not exist

- What was wrong: Kiro said `.kiro/settings/mcp.json` did not exist after the user had created it.
- How it was found: by looking at the folder.
- How it was fixed: the file was valid, and the MCP check then used it. No file had to be corrected.

## 4. Used the terminal when told not to

- What was wrong: Kiro was told not to use the terminal in the MCP check, but used it twice.
- How it was found: Kiro reported it itself.
- How it was fixed: nothing had to be fixed, because the two uses changed nothing.

## 5. The page was empty when the browser blocked storage

- What was wrong: `app.js` used `window.localStorage` directly. If the browser blocks storage, that line throws an error before `load` starts. The page then showed no hours and no message, which breaks criterion 4.3. All 26 tests passed, because they use a fake storage.
- How it was found: by reading the code against criterion 4.3, and then opening the page with storage blocked.
- How it was fixed: task 6 added `getStorage` to `app.js`. The page now shows 8 "Free" slots and "Saved data could not be read". The check is in `docs/browser-check.md`.

## 6. Words that cannot be measured

- What was wrong: requirement 5 was called "Easy and safe to use", and its user story said "quickly and without problems". Nobody can test these words. The two criteria below it were measurable.
- How it was found: by reading the requirements and asking of each word "how would we test this?".
- How it was fixed: the title and the user story now say what the page does. The criteria did not change.

## 7. A comment that did not match the code

- What was wrong: the comment above `book` in `rules.js` said "Saves a name in a free slot". The function saves nothing. It returns new appointments, and `storage.js` saves them.
- How it was found: the explain-hebrew Skill compares each comment with the code before it explains it.
- How it was fixed: the comment now says "Gives new appointments with the name added to a free slot, or an error message."
