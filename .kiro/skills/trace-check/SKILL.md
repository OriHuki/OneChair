---
name: trace-check
description: Checks that every acceptance criterion in the appointments spec has a design row, a task and a test. Use when the user asks to check traceability or coverage of the spec.
---

# Trace check

1. Run `node .kiro/skills/trace-check/scripts/trace-check.mjs` from the project root.
2. Show its real output, unchanged.
3. Explain each problem and suggest a fix.
4. Change nothing without the user's approval.

## What the output means

- `5.2: browser only` is not a problem. The criterion has no automatic test, and its design row says "Browser check".
- `PROBLEM 2.3: no task in tasks.md` names the criterion and what is missing.
- `No problems.` means that the links exist. It does not mean that the tests pass or that a test is good. Run `node --test` for that.

## Safety

The script only reads the spec and the tests. It writes no file and uses no network.

## Maintenance

The script expects this format. If a spec changes it, update the script too.

- requirements.md: `### Requirement 2` headings, with numbered criteria below them.
- design.md: table rows that start with `| 2.3 |`.
- tasks.md: lines that start with `- Criteria: 2.1, 2.3`.
- Tests: names that start with the number, such as `2.3 keeps the existing appointment`.

To use it for another spec, change the `spec` path at the top of the script.
