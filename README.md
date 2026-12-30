# OneChair

OneChair helps a one-person business avoid giving one hour to two customers.
The only user is the owner. It shows 8 hours a day (09:00 to 16:00). The owner can book, see and cancel appointments.

## Open it

Double-click `index.html`. No server, no install, no build step.
Data stays in the browser's localStorage.

## Run the tests

Install Node.js, then run this in the project folder: `node --test`

## Files

- `index.html`: the page.
- `style.css`: the look.
- `rules.js`: the booking rules. It never touches the page or localStorage.
- `storage.js`: reads and saves the appointments.
- `app.js`: connects the page to the rules and to localStorage.
- `tests/`: the tests (rules, storage, flow).
- `docs/browser-check.md`: results of the browser checks.
- `docs/ai-errors.md`: mistakes the AI made, and how they were fixed.
- `docs/screenshots/`: screenshots from the browser check.

## Where things are

- Specs: `.kiro/specs/appointments/` (requirements, design, tasks).
- Steering: `.kiro/steering/`.
- Skill: `.kiro/skills/trace-check/`. It checks that each criterion has a design row, a task and a test.
- Hook: `.kiro/hooks/run-tests.json`. It runs `node --test` when a `.js` file is saved.
- MCP settings: `.kiro/settings/mcp.json` (Playwright, Microsoft Edge, 360x800 screen).

## Browser check

The steps are in `.kiro/steering/page-check.md`. The server is only for this check.

1. In the project folder, start a static server, for example: `npx -y http-server@14.1.1 . -a 127.0.0.1 -p 3000 -c-1`
2. In Kiro, run the page check. It opens `http://127.0.0.1:3000` with the Playwright MCP tools.
3. Stop the server when done.

## Known limits

- Anyone who uses the same browser can see the names. Write only a first name or a nickname.
- No claim of legal compliance.
- Data is in one browser only. It is not shared between devices.
- One day has 8 hours, and one appointment per hour.
- The browser checks used Chrome and Edge. Firefox was not checked.
