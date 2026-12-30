// Lists groups of // comment lines that have English but no Hebrew.
// Reads only. No packages, no network.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

var FILES = ['rules.js', 'storage.js', 'app.js'];
var ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..', '..');

function hasHebrew(text) {
  return /[\u0590-\u05FF]/.test(text);
}

function hasEnglish(text) {
  return /[A-Za-z]/.test(text) && !hasHebrew(text);
}

function isCommentLine(line) {
  return line.trim().startsWith('//');
}

function splitGroups(lines) {
  var groups = [];
  var current = null;
  lines.forEach(function (line, index) {
    if (!isCommentLine(line)) {
      current = null;
      return;
    }
    if (current === null) {
      current = { start: index + 1, lines: [] };
      groups.push(current);
    }
    current.lines.push(line);
  });
  return groups;
}

function isMissing(group) {
  return group.lines.some(hasEnglish) && !group.lines.some(hasHebrew);
}

function findMissing(file) {
  var lines = readFileSync(join(ROOT, file), 'utf8').split(/\r?\n/);
  return splitGroups(lines).filter(isMissing).map(function (group) {
    return file + ':' + group.start;
  });
}

var missing = [];
FILES.forEach(function (file) {
  missing = missing.concat(findMissing(file));
});

if (missing.length === 0) {
  console.log('No missing explanations.');
} else {
  missing.forEach(function (place) {
    console.log('Missing Hebrew: ' + place);
  });
  process.exitCode = 1;
}
