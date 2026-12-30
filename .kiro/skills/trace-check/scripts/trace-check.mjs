// Checks that every acceptance criterion has a design row, a task and a test.
// Run from the project root: node .kiro/skills/trace-check/scripts/trace-check.mjs
import { readFileSync, readdirSync } from 'node:fs';

const spec = '.kiro/specs/appointments/';
const read = (path) => readFileSync(path, 'utf8');

function findCriteria(text) {
  const found = [];
  let requirement = null;
  for (const line of text.split('\n')) {
    const heading = line.match(/^### Requirement (\d+)/);
    if (heading) requirement = heading[1];
    const item = line.match(/^(\d+)\. /);
    if (item && requirement) found.push(`${requirement}.${item[1]}`);
  }
  return found;
}

function findTestNumbers() {
  const numbers = new Set();
  for (const file of readdirSync('tests').filter((f) => f.endsWith('.js'))) {
    for (const m of read(`tests/${file}`).matchAll(/test\(\s*['"`]((?:\d+\.\d+\s+)+)/g)) {
      m[1].trim().split(/\s+/).forEach((n) => numbers.add(n));
    }
  }
  return numbers;
}

const criteria = findCriteria(read(`${spec}requirements.md`));
const designRows = read(`${spec}design.md`).split('\n').filter((l) => /^\| \d+\.\d+ \|/.test(l));
const taskLines = read(`${spec}tasks.md`).split('\n').filter((l) => /^\s*- Criteria:/.test(l));
const testNumbers = findTestNumbers();
const problems = [];

for (const id of criteria) {
  const row = designRows.find((l) => l.startsWith(`| ${id} |`));
  const hasTask = taskLines.some((l) => l.replace(/^\s*- Criteria:/, '').split(',').map((s) => s.trim()).includes(id));
  const hasTest = testNumbers.has(id);
  if (!row) problems.push(`${id}: no row in the design table`);
  if (!hasTask) problems.push(`${id}: no task in tasks.md`);
  if (row && !hasTest && !row.includes('Browser check')) problems.push(`${id}: no test and the design row does not say "Browser check"`);
  if (row && !hasTest && row.includes('Browser check')) console.log(`${id}: browser only`);
}

console.log(`Criteria: ${criteria.length}`);
problems.forEach((p) => console.log(`PROBLEM ${p}`));
if (problems.length === 0) console.log('No problems.');
process.exit(problems.length ? 1 : 0);
