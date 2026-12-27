#!/usr/bin/env node
/**
 * The declared budgets and the roadmap agree.
 *
 * imagery/budgets.json is the authority the tool refuses against. docs/ROADMAP.md carries the same
 * figures in a table a person reads. Either edited alone fails here, naming the specification and
 * both numbers, so raising a budget means editing both in one commit where a reviewer sees it.
 *
 * It parses exactly one thing: the table between two explicit markers. A gate that parsed prose
 * would break when somebody reworded a sentence, which is the objection research D6 answers.
 */

import { readFileSync } from 'node:fs';

const BUDGETS = 'imagery/budgets.json';
const ROADMAP = 'docs/ROADMAP.md';
const BEGIN =
  '<!-- BUDGET TABLE: checked against imagery/budgets.json. Do not reformat. -->';
const END = '<!-- END BUDGET TABLE -->';

const roadmap = readFileSync(ROADMAP, 'utf8');
const begin = roadmap.indexOf(BEGIN);
const end = roadmap.indexOf(END);
if (begin < 0 || end < 0) {
  console.error(
    `check-imagery-budgets: ${ROADMAP} is missing the budget-table markers. ` +
      `The table must sit between:\n  ${BEGIN}\n  ${END}\n`,
  );
  process.exit(1);
}

const table = roadmap.slice(begin + BEGIN.length, end);
const fromRoadmap = {};
for (const [, spec, images, usd] of table.matchAll(
  /^\|\s*(\d{3})[^|]*\|\s*~?(\d+)\s*\|\s*~?\$([0-9.]+)\s*\|/gm,
)) {
  fromRoadmap[spec] = { images: Number(images), usd: Number(usd) };
}

const declared = JSON.parse(readFileSync(BUDGETS, 'utf8'));
const problems = [];

for (const spec of new Set([...Object.keys(declared), ...Object.keys(fromRoadmap)])) {
  const a = declared[spec];
  const b = fromRoadmap[spec];
  if (a === undefined) {
    problems.push(`spec ${spec} is in ${ROADMAP} and not in ${BUDGETS}.`);
    continue;
  }
  if (b === undefined) {
    problems.push(`spec ${spec} is in ${BUDGETS} and not in ${ROADMAP}'s table.`);
    continue;
  }
  if (a.images !== b.images || Math.abs(a.usd - b.usd) > 1e-9) {
    problems.push(
      `spec ${spec} disagrees: ${BUDGETS} says ${a.images} images at $${a.usd.toFixed(2)}, ` +
        `${ROADMAP} says ${b.images} at $${b.usd.toFixed(2)}.`,
    );
  }
}

console.log(
  `check-imagery-budgets: compared ${Object.keys(declared).length} declared budgets with ` +
    `${Object.keys(fromRoadmap).length} rows in ${ROADMAP}.`,
);

if (problems.length > 0) {
  console.error(
    `\ncheck-imagery-budgets: a declared budget and the roadmap disagree.\n\n` +
      problems.map((problem) => `  ${problem}`).join('\n') +
      `\n\nEvery spec declares its image count and cost before implementation (constitution). ` +
      `Raising a budget means editing both files, in one commit.\n`,
  );
  process.exit(1);
}

console.log('Declared budgets match the roadmap.');
