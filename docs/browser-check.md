# Browser check

Checks marked "Browser check" in the Testing Strategy table of `.kiro/specs/appointments/design.md`.

- Browser: Google Chrome 159.0.8154.113 (headless, new mode), Windows
- Date: 2026-12-30
- Page: `index.html` opened from disk as a `file:` address, with a fresh browser profile
- How: a throwaway script outside the project drove the real browser by the Chrome DevTools protocol. It clicked the real buttons, answered the real `confirm` window, opened two real tabs, and read the page. The script is not part of the project.
- Not run: Edge and Firefox. Only Chrome was run. Headless mode has no visible window, so nobody looked at the page with eyes. Layout was measured, not viewed.

## Results

| Criterion | Result | Note |
| --- | --- | --- |
| 1.1 Today and 8 slots | Pass | The date field showed 2026-12-30, the computer's local date. Hours were 09:00 to 16:00, 8 slots. |
| 1.2 Date picker | Pass | Selecting 2030-01-15 showed 8 free slots. After booking Eli there and switching back to today, each day kept its own appointments. |
| 1.3 "Free" or name | Pass | An empty day showed 8 "Free". After booking, 10:00 showed "Dana" and 7 showed "Free". |
| 2.1 Book | Pass | The input "  Dana " (with spaces) showed as "Dana" at 10:00, with a Cancel button. |
| 2.3 Two tabs | Pass | Tab B booked Ron at 11:00. Tab A, which still showed 11:00 as Free, tried to book Zed. It showed "This hour is taken" and the slot kept "Ron". |
| 3.1 Confirm before cancel | Pass | Pressing Cancel opened the real confirm window "Cancel the appointment at 10:00?". |
| 3.2 Confirm cancel | Pass | After accepting, 10:00 showed "Free" with no Cancel button, and it was still Free after a reload. |
| 3.3 Decline cancel | Pass, with a finding | After declining, 10:00 still showed "Dana". See finding 1. |
| 4.1 Reload | Pass | After a reload, 11:00 still showed "Ron". |
| 4.2 No network | Pass | 18 network events during load, reload and booking. All were `file:` files (index.html, style.css, rules.js, storage.js, app.js) or the browser's own inline icon. No `http` or `https` request. |
| 4.3 Unreadable data | Pass | With `{bad json` saved under "onechair", the page showed "Saved data could not be read" and 8 "Free" slots. |
| 5.1 Small screen | Pass | At a 360 px wide viewport, `scrollWidth` was 360 (no horizontal scroll), with a long name without spaces and a long sentence booked. All 13 buttons and fields were at least 44 px high. |
| 5.2 Plain text | Pass | The name `<b>x</b>` showed as the text `<b>x</b>`. The list had 0 `<b>` elements. |

## Findings

1. **A message stays after a declined cancel (3.3).** The design says that when the owner declines, "No message. Nothing changes." In `app.js`, `handleCancel` returns before it clears the message line. If an earlier message is on the page, such as "This hour is taken", it stays visible after the owner declines. The appointment is kept, so criterion 3.3 holds, but the stale message can confuse the owner. This was not fixed, because task 4 only records results. A fix is to call `showMessage('')` at the start of `handleCancel`.
2. **Only one browser.** The checks ran in Chrome only.

## Recheck of 3.3 (2026-12-30)

- Browser: Google Chrome 159.0.8154.113 (headless, new mode), Windows
- Date: 2026-12-30
- Page: `index.html` opened from disk as a `file:` address, with a fresh browser profile
- How: a throwaway script outside the project drove the real browser by the Chrome DevTools protocol, as in the first check. The script and the profile were deleted afterwards.
- Steps:
  1. Booked "Dana" at 10:00.
  2. Tried to book "Eli" at 10:00. The message line showed "This hour is taken".
  3. Pressed Cancel on 10:00. The real confirm window "Cancel the appointment at 10:00?" opened, and the script declined it.
  4. Read the message line and the 10:00 slot.
- Result: Pass. The message line was empty after the decline, and 10:00 still showed "Dana" with its Cancel button.
- Finding 1 is fixed by task 5 (`showMessage('')` is now the first line of `handleCancel`). Only Chrome was run.

## Playwright MCP check

- Page: http://127.0.0.1:3000 (already served), opened with the Playwright MCP tools at a 360 px wide viewport. The browser started with empty localStorage.
- Date: 2026-12-30
- Steps used the real page: click, type, confirm dialog, reload. Page state was read with small `evaluate` calls.
- Screenshot of "This hour is taken": `docs/screenshots/this-hour-is-taken.png`
- Browser: `.kiro/settings/mcp.json` sets the browser to `msedge` (Microsoft Edge). The exact version was not read.
- Not checked: Firefox, criterion 5.1 with a long name, and the browser's version.

| Criterion | What I did | What I saw | Passed or failed |
| --- | --- | --- | --- |
| 1.1 | Opened the page. | The date field showed 2026-12-30. There were 8 slots, 09:00 to 16:00, all "Free". I did not compare the date with the computer clock. | Passed |
| 2.1 | Selected 10:00, typed `  <b>x</b> ` (with spaces) and pressed Book. | 10:00 showed `<b>x</b>` with a Cancel button, and the spaces were removed. localStorage held `{"2026-12-30":{"10:00":"<b>x</b>"}}`. | Passed |
| 2.2 | Selected 10:00, typed three spaces and pressed Book. | The message "Enter a name" showed. All 8 slots stayed "Free" and localStorage had no data. | Passed |
| 2.3 | With 10:00 taken and selected, typed "Eli" and pressed Book. | The message "This hour is taken" showed and 10:00 still showed `<b>x</b>`. Screenshot taken. | Passed |
| 3.1 | Pressed Cancel on 10:00. | A confirm window "Cancel the appointment at 10:00?" opened before anything changed. | Passed |
| 3.2 | Pressed Cancel again and accepted. | 10:00 showed "Free" with no Cancel button. localStorage was `{}`. | Passed |
| 3.3 | Pressed Cancel and declined. | 10:00 still showed `<b>x</b>` with its Cancel button. localStorage was unchanged. | Passed |
| 4.1 | Reloaded the page after booking. | 10:00 still showed `<b>x</b>`. | Passed |
| 5.1 | Read the layout at a 360 px wide viewport, with one short name booked and then cancelled. | `scrollWidth` was 360, so no horizontal scroll. All 11 buttons and fields were at least 44 px high. A long name was not tried. | Passed, for short names only |
| 5.2 | Booked the name `<b>x</b>`. | The page showed the text `<b>x</b>`. There were 0 `<b>` elements in the list. | Passed |

## Blocked storage check (task 6)

- Browser: Chromium 159.0.8154.112 (headless), Linux
- Date: 2026-12-30
- Page: `index.html` opened from disk as a `file:` address, 360 px wide
- How: a throwaway script outside the project opened the page and made `window.localStorage` throw a `SecurityError`, as a browser does when storage is blocked.

| Criterion | Before task 6 | After task 6 | Result |
| --- | --- | --- | --- |
| 4.3 | No slots and no message | 8 "Free" slots and "Saved data could not be read" | Pass |
| 4.4 | Could not be tried, because there were no slots | Booking "Dana" showed "Could not save", and all 8 slots stayed "Free" | Pass |
