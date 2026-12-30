# Design Document

## Overview

OneChair is one page that shows a day as 8 one-hour slots. The owner books a customer name in a free slot and cancels it later. Each slot holds at most one appointment.

The page runs only in the owner's browser. It uses plain HTML, CSS and JavaScript, with no framework, no package, no server and no build step. It opens by double-clicking index.html. The appointments are kept in localStorage.

The rules are in rules.js and have no page and no storage. This lets `node --test` test them alone. "Today" is the local date of the owner's computer, not UTC.

## Architecture

The page has three layers. app.js talks to the owner and calls the other two. rules.js decides what a booking or a cancellation gives. storage.js reads and saves the data. rules.js and storage.js never call each other.

```mermaid
sequenceDiagram
    actor Owner
    participant App as app.js
    participant Store as storage.js
    participant Rules as rules.js
    Owner->>App: Submit name for a slot
    App->>Store: load(localStorage)
    Store-->>App: appointments
    App->>Rules: book(appointments, date, hour, name)
    alt Slot is free
        Rules-->>App: new appointments
        App->>Store: save(localStorage, new appointments)
        Store-->>App: true
        App-->>Owner: Show the name in the slot
    else Slot is taken
        Rules-->>App: error "This hour is taken"
        App-->>Owner: Show the message, keep the appointment
    end
```

## Components and Interfaces

| File | Job |
| --- | --- |
| index.html | The page. Loads the scripts with normal script tags, not ES modules. |
| style.css | The look. Every button and field is at least 44 px high. No horizontal scroll at 360 CSS px. A long name wraps. |
| rules.js | The rules. No page and no storage. |
| storage.js | Reads and saves the appointments. The storage is a parameter. |
| app.js | Draws the day and handles the clicks. |

**rules.js**
- `listSlots(appointments, date)` returns 8 items, one for each hour from "09:00" to "16:00". Each item is `{ hour, name }`. `name` is `null` for a free slot.
- `book(appointments, date, hour, name)` removes spaces at the start and end of the name. It returns `{ appointments }` with the new appointments, or `{ error }` with a message.
- `cancel(appointments, date, hour)` returns the new appointments without that appointment.
- These functions never change the object they receive. They return a new object.

**storage.js**
- `load(storage)` returns `{ appointments, unreadable }`. A missing key gives an empty object and `unreadable: false`. Data that is not valid JSON, is not an object, or cannot be read gives an empty object and `unreadable: true`.
- `save(storage, appointments)` returns `true` if it saved and `false` if the storage threw an error.
- The key is "onechair". Tests pass a fake storage.

**app.js**
- The page has one form with a name field, a list of all 8 hours (also the taken ones) and a Book button. The owner picks one hour in the list. Each taken hour also has a Cancel button. The page also has a date picker and one message line.
- Shows all user text with `textContent`, never `innerHTML`.
- Before every change it calls `load` again, so a second open tab cannot overwrite an appointment.
- It draws the new day only after `save` returned `true`. If `save` returned `false`, it draws the last saved day and shows "Could not save".
- `getStorage()` gives the browser's storage, or `null` if the browser blocks it. Then the page still opens and shows "Saved data could not be read", and a booking shows "Could not save".
- Cancel uses the browser's `confirm` window.
- On start and on reload it selects today's local date. It does not update at midnight.

## Data Models

One object saved as JSON under the key "onechair". The order is date, then hour, then name.

```json
{"2026-12-30": {"10:00": "Dana"}}
```

- The date is "YYYY-MM-DD" and the hour is "HH:MM". Both are text.
- A slot with no appointment has no entry. A date with no appointment has no entry.
- The name is saved without spaces at the start and end. There is no maximum length. Past dates are allowed. One customer may have several appointments.
- An appointment cannot be edited. The owner cancels it and books again.

## Error Handling

| Case | Message | Criterion |
| --- | --- | --- |
| Name is empty or only spaces | "Enter a name" | 2.2 |
| Slot already has an appointment | "This hour is taken" | 2.3 |
| Saved data cannot be read, or the browser blocks storage | "Saved data could not be read" | 4.3 |
| Browser cannot save a change | "Could not save" | 4.4 |
| Owner declines the cancellation | No message. Nothing changes. | 3.3 |

After "Saved data could not be read", the day is empty. The next booking replaces the unreadable data.

## Decisions

**localStorage or a server.** Chosen: localStorage. A server needs hosting, accounts and a network, and the requirements say no server and no accounts. The cost is that the data stays in one browser.

**Plain JavaScript or a framework.** Chosen: plain JavaScript. The page is small, and a framework needs packages and a build step. The cost is that app.js draws the page by hand.

## Security, privacy and operation

- Names are shown with `textContent`, so a name can never run as code.
- The page sends nothing. There are no accounts, passwords or keys to protect.
- Names stay in the browser until the owner cancels them or clears the browser data. Anyone who uses that browser can read them.
- Nothing is deployed. The owner opens index.html from disk. The deployment diagram is in `.kiro/steering/diagrams.md`.

## Risks

- If the owner clears the browser data, the appointments are lost. The design has no backup.
- Anyone who uses the same browser can see the names. The owner should write only a first name or a nickname.

## Testing Strategy

| Criterion | File or function | Check |
| --- | --- | --- |
| 1.1 | app.js, `listSlots` | Automatic test of `listSlots`. Browser check of today's date. |
| 1.2 | app.js, `listSlots` | Automatic test with two dates. Browser check of the date picker. |
| 1.3 | `listSlots`, app.js | Automatic test of `listSlots`. Browser check of the labels. |
| 2.1 | `book`, `save`, app.js | Automatic test of `book`. Browser check of the slot. |
| 2.2 | `book` | Automatic test with an empty name and a name of spaces. |
| 2.3 | `book` | Automatic test. Browser check with two tabs. |
| 3.1 | app.js, `confirm` | Browser check. |
| 3.2 | `cancel`, app.js | Automatic test of `cancel`. Browser check. |
| 3.3 | app.js | Browser check: decline and see no change. |
| 4.1 | `load`, `save` | Automatic test with a fake storage. Browser check of a reload. |
| 4.2 | all files | Browser check: the Network tab shows no request. |
| 4.3 | `load`, app.js | Automatic test with bad data. Browser check. |
| 4.4 | `save`, app.js | Automatic test with a storage that throws. |
| 5.1 | style.css | Browser check at 360 CSS px. |
| 5.2 | app.js | Browser check with the name `<b>x</b>`. |
