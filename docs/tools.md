# MCP, Skills and hook

Why each tool is in the project, what it may do, and the proof that it ran.

## MCP server: Playwright

- Need: `node --test` cannot see the page. Someone has to click, answer the confirm window and measure the width.
- What it exposes: tools that control a browser. We used open page, click, type, answer a dialog, reload, read values from the page and take a screenshot.
- Why an existing server: Playwright already does this. Our own server would be more code to maintain, with no gain.
- Alternative: checking by hand. It is slower, and it leaves no record.
- Settings, in `.kiro/settings/mcp.json`:
  - `@playwright/mcp@0.0.88`: a fixed version, so an update cannot change the check.
  - `--isolated`: an empty browser profile, so no personal data or saved login is in it.
  - `--allowed-origins http://127.0.0.1:3000`: only our local page.
  - `--viewport-size 360x800`: the small screen of criterion 5.1.
  - No tool is approved in advance in this file.
- Proof: "Playwright MCP check" in `docs/browser-check.md`. 10 criteria passed. Screenshot: `docs/screenshots/this-hour-is-taken.png`.

## Skill: explain-hebrew

- Need: the code is in English, and every team member must understand it and explain it in Hebrew.
- What it does: after a change to the code, a script lists the English comments that have no Hebrew line. The AI reads the code and adds one short line under each. We read the lines and correct them.
- Why a Skill and not a hook: explaining needs understanding of the code. A hook on save would also start itself again, because adding a line saves the file.
- Why our own Skill: it fits our files and our comment style.
- Alternative: a separate document with explanations. We would have to remember to update it after each change.
- Safety: it changes comments only. The tests run afterwards. The script only reads files.
- Proof, on 2026-12-30:
  - First use: the script listed 25 comments. 25 Hebrew lines were added.
  - Second use, after task 6 added `getStorage`: the script listed one comment, and one line was added.
  - It also found an English comment that did not match the code (`docs/ai-errors.md`, number 7).

```text
Before the second use:  Missing Hebrew: app.js:94
After it:               No missing explanations.
```

## Helper Skill: trace-check

- Need: AI counted 13 criteria when there were 14 (`docs/ai-errors.md`, number 1). Counting is work for a script, and this check repeats after every change to the spec.
- Why our own Skill: it depends on how our spec numbers its criteria.
- Alternative: asking the AI to compare the files each time. It can miscount again.
- Limit: it finds what is missing but does not write it for us. We got this feedback, so our main Skill is now explain-hebrew.
- Safety: the script only reads files. Changes need approval.
- Proof, output on 2026-12-30 after task 6:

```text
3.1: browser only
3.3: browser only
4.2: browser only
5.1: browser only
5.2: browser only
Criteria: 15
No problems.
```

## Hook: run the tests on save

- Need: a mistake should show when a file is saved, not at the end of the task.
- What it does: when Kiro saves a `.js` file, `.kiro/hooks/run-tests.mjs` runs `node --test`. If a test fails, Kiro gets the output.
- Alternative: running the tests by hand. It is easy to forget.
- Proof: on 2026-12-30 the "This hour is taken" rule was broken on purpose and then put back. The hook wrote this log:

```text
2026-12-30T14:53:41.612Z tests FAILED
2026-12-30T14:53:52.779Z tests passed
```
