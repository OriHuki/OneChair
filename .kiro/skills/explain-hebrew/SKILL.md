---
name: explain-hebrew
description: Adds a short Hebrew line under each English comment in rules.js, storage.js and app.js. Use after a change to these files, or when the user asks for Hebrew explanations.
---

# Explain in Hebrew

1. Run `node .kiro/skills/explain-hebrew/scripts/find-missing.mjs` from the project root. It lists each English comment that has no Hebrew line.
2. Read the code under each listed comment. Add one Hebrew comment line of up to 12 simple words, right after the English comment. Explain what the code really does.
3. If the English comment does not match the code, do not translate it. Tell the user.
4. If a function changed, check that its old Hebrew line is still true.
5. Change only comments, never code. Run the script and `node --test` again, and show the real output.
6. Ask the user to read the Hebrew lines and correct them.
