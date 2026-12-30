// Runs the tests, writes the result to a log, and shows Kiro the failures.
import { spawnSync } from 'node:child_process';
import { appendFileSync } from 'node:fs';

const run = spawnSync('node', ['--test'], { encoding: 'utf8' });
const result = run.status === 0 ? 'passed' : 'FAILED';
appendFileSync('.kiro/hooks/run-tests.log', `${new Date().toISOString()} tests ${result}\n`);

if (run.status === 0) {
  console.log('Tests passed');
} else {
  console.error(run.stdout);
  process.exit(1);
}
