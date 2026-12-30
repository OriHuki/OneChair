# OneChair

OneChair helps a one-person business avoid giving one hour to two customers.
The only user is the owner. It shows 8 hours a day (09:00 to 16:00). The owner can book, see and cancel appointments.

## Open it

Double-click `index.html`. No server, no install, no build step.
Data stays in the browser's localStorage.

## Run the tests

Install Node.js 20 or newer (checked with 20 and 22), then run this in the project folder: `node --test`

Expected result: 26 tests pass, 0 fail.

## Files

- `index.html`: the page.
- `style.css`: the look.
- `rules.js`: the booking rules. It never touches the page or localStorage.
- `storage.js`: reads and saves the appointments.
- `app.js`: connects the page to the rules and to localStorage.
- `tests/`: the tests (rules, storage, flow).
- `docs/browser-check.md`: results of the browser checks.
- `docs/ai-errors.md`: mistakes the AI made, and how they were fixed.
- `docs/tools.md`: why the MCP server, the Skills and the hook are here, and proof that they ran.
- `docs/screenshots/`: screenshots from the browser check.

## Where things are

- Specs: `.kiro/specs/appointments/` (requirements, design, tasks).
- Steering: `.kiro/steering/`.
- Skill: `.kiro/skills/explain-hebrew/`. It adds a short Hebrew line under each English comment in the code.
- Helper Skill: `.kiro/skills/trace-check/`. It checks that each criterion has a design row, a task and a test.
- Hook: `.kiro/hooks/run-tests.json`. It runs `node --test` when a `.js` file is saved.
- MCP settings: `.kiro/settings/mcp.json` (Playwright, Microsoft Edge, 360x800 screen).

## Where the evidence is

| Topic | Open this |
| --- | --- |
| Working software | `index.html`, `docs/browser-check.md` |
| Steering | `.kiro/steering/` (product, tech and structure always load, testing loads with test files, diagrams and page-check on request) |
| Requirements | `.kiro/specs/appointments/requirements.md` |
| Design | `.kiro/specs/appointments/design.md`, `.kiro/steering/diagrams.md` |
| Tasks and waves | `.kiro/specs/appointments/tasks.md` |
| MCP, Skills and hook | `docs/tools.md` |
| Tests | `tests/`. Each test name starts with the number of its criterion |
| Links between requirements, design, tasks and tests | Run `node .kiro/skills/trace-check/scripts/trace-check.mjs` |
| Review of AI output | `docs/ai-errors.md` |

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
- The browser checks used Chrome, Chromium and Edge. Firefox was not checked.

## Remaining work

- Check the page in Firefox.
- Let a real owner try it. The business model is still an assumption.

## Third-party tools

The product uses no outside code, images or fonts. These tools are used only for checks and are not in this folder:

| Tool | Version | Licence |
| --- | --- | --- |
| Playwright MCP (`@playwright/mcp`) | 0.0.88 | Apache-2.0 |
| `http-server` | 14.1.1 | MIT |
