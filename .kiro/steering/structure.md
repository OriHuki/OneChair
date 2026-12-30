---
inclusion: always
---

# Structure

- index.html is the page.
- style.css is the look.
- rules.js has the rules.
- app.js connects the page to the rules and to localStorage.
- storage.js reads and saves the appointments.
- rules.js never touches the page or localStorage, so it can be tested alone.
- Tests are in tests/.
- Specs are in .kiro/specs/.
- Results of checks and reviews are in docs/.
- Function names say what they do, in camelCase.
- Keep functions short.
- In rules.js, storage.js and app.js, every English comment has a short Hebrew line under it.
