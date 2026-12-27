#!/usr/bin/env node
/**
 * The claims register answers to the content, and the content answers to the register.
 *
 * Ten checks, listed in specs/006-course-content/contracts/claims.md C2. What they establish and
 * what they cannot is recorded in C3 and in the plan's deviations table: **no gate can confirm that
 * a source says what a row says it says, or that a row's claim is the sentence the learner reads.**
 * Both are prose. What this does establish is that every number a learner meets has a row pointing
 * at it, that the row resolves to content that exists, and that a safety-critical claim is never
 * unsupported.
 *
 * It needs no build, no network and no credential, and it reads the content as text rather than
 * importing it: Node's type stripping resolves ESM specifiers literally and src keeps its
 * extensionless imports, so src/content cannot be imported from a script. A textual read is the
 * honest alternative, and it is made safe by refusing to pass when it resolved nothing.
 */

import { readFileSync, readdirSync } from 'node:fs';
import { basename, join } from 'node:path';

/**
 * Where it looks. A root may be passed so the test can run against a temporary tree.
 *
 * Spec 005 learned this the hard way: imagery-generate.test.ts wrote into the repository's own
 * manifest while another test read it, and the root cause was hard-coded paths, not the test.
 */
const root = process.argv.includes('--root')
  ? process.argv[process.argv.indexOf('--root') + 1]
  : '.';
const REGISTER = join(root, 'specs/006-course-content/claims.md');
const COURSE_DIR = join(root, 'src/content/course');
const DECORATIONS = join(root, 'src/content/catalogue/decorations.ts');
const BEGIN = '<!-- CLAIMS TABLE -->';
const END = '<!-- END CLAIMS TABLE -->';
const MAX_ROWS = 50;
const TIERS = new Set(['measured', 'corroborated', 'unsupported']);

const failures = [];
const fail = (message) => failures.push(message);

/** Where a claim may point: a lesson, a step of a lesson, or a decoration. */
function readContent() {
  const lessons = new Map();
  let files = [];
  try {
    files = readdirSync(COURSE_DIR).filter(
      (name) => name.endsWith('.ts') && name !== 'index.ts',
    );
  } catch {
    // The directory does not exist yet. Reported below as nothing resolved, never passed over.
  }

  for (const file of files) {
    const id = basename(file, '.ts');
    const source = readFileSync(join(COURSE_DIR, file), 'utf8');

    // The file name is the lesson identifier, and the module must say so. Without this the two
    // could drift and every location in the register would resolve against the wrong lesson.
    if (!source.includes(`id: '${id}'`)) {
      fail(
        `${COURSE_DIR}/${file}: declares no lesson with id "${id}". The module's file name is the ` +
          `lesson identifier, so that a location in the register resolves to one lesson and not another.`,
      );
      continue;
    }

    const positions = [...source.matchAll(/position:\s*(\d+)/g)].map((match) =>
      Number(match[1]),
    );
    const prose = [];
    for (const match of source.matchAll(/\b(?:en|es):\s*'((?:[^'\\]|\\.)*)'/g)) {
      const text = match[1];
      if (!/\d/.test(text)) continue;
      const before = source.slice(0, match.index);
      const positionsBefore = [...before.matchAll(/position:\s*(\d+)/g)];
      const last = positionsBefore.at(-1);
      prose.push({ text, position: last === undefined ? undefined : Number(last[1]) });
    }

    lessons.set(id, {
      steps: positions.length === 0 ? 0 : Math.max(...positions),
      prose,
    });
  }

  let decorations = [];
  try {
    const source = readFileSync(DECORATIONS, 'utf8');
    decorations = [...source.matchAll(/^\s{4}id: '([^']+)'/gm)].map((match) => match[1]);
  } catch {
    // Reported below as nothing resolved.
  }

  return { lessons, decorations: new Set(decorations) };
}

function readRows() {
  let register;
  try {
    register = readFileSync(REGISTER, 'utf8');
  } catch {
    fail(
      `${REGISTER}: the register is missing. Every verifiable claim is recorded there (FR-007).`,
    );
    return undefined;
  }

  const begin = register.indexOf(BEGIN);
  const end = register.indexOf(END);
  if (begin === -1 || end === -1 || end < begin) {
    fail(
      `${REGISTER}: the table markers ${BEGIN} and ${END} are missing or out of order.`,
    );
    return undefined;
  }

  const lines = register
    .slice(begin + BEGIN.length, end)
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.startsWith('|'));

  // The header and its separator are the first two; anything else is a row.
  const body = lines.slice(2);
  const rows = [];
  for (const [index, line] of body.entries()) {
    const cells = line
      .split('|')
      .slice(1, -1)
      .map((cell) => cell.trim());
    if (cells.length !== 8) {
      fail(
        `${REGISTER}: row ${index + 1} has ${cells.length} columns, not 8. The columns are id, ` +
          `claim, where, safety, tier, source, checked, resolution.`,
      );
      continue;
    }
    const [id, claim, where, safety, tier, source, checked, resolution] = cells;
    rows.push({
      id,
      claim,
      where,
      safety,
      tier,
      source,
      checked,
      resolution,
      line: index + 1,
    });
  }
  return rows;
}

const { lessons, decorations } = readContent();
const rows = readRows();

if (rows !== undefined) {
  // 2 · an id names one claim.
  const seen = new Map();
  for (const row of rows) {
    if (seen.has(row.id)) {
      fail(
        `${REGISTER}: id "${row.id}" is used by rows ${seen.get(row.id)} and ${row.line}.`,
      );
    } else {
      seen.set(row.id, row.line);
    }
  }

  const pointedAt = new Set();
  for (const row of rows) {
    // 3, 4, 5 · a location resolves to content that exists.
    const step = /^lesson:([a-z0-9-]+)#(\d+)$/.exec(row.where);
    const whole = /^lesson:([a-z0-9-]+)$/.exec(row.where);
    const decoration = /^decoration:([a-z0-9-]+)$/.exec(row.where);

    if (step !== null) {
      const lesson = lessons.get(step[1]);
      if (lesson === undefined) {
        fail(
          `${REGISTER}: row ${row.line} points at lesson "${step[1]}", which does not exist.`,
        );
      } else if (Number(step[2]) < 1 || Number(step[2]) > lesson.steps) {
        fail(
          `${REGISTER}: row ${row.line} points at step ${step[2]} of lesson "${step[1]}", which ` +
            `has ${lesson.steps} steps.`,
        );
      } else {
        pointedAt.add(row.where);
      }
    } else if (whole !== null) {
      if (lessons.has(whole[1])) pointedAt.add(row.where);
      else
        fail(
          `${REGISTER}: row ${row.line} points at lesson "${whole[1]}", which does not exist.`,
        );
    } else if (decoration !== null) {
      if (decorations.has(decoration[1])) pointedAt.add(row.where);
      else {
        fail(
          `${REGISTER}: row ${row.line} points at decoration "${decoration[1]}", which is not ` +
            `declared. Declared: ${[...decorations].join(', ') || 'none'}.`,
        );
      }
    } else {
      fail(
        `${REGISTER}: row ${row.line} has where "${row.where}", which is not lesson:<id>, ` +
          `lesson:<id>#<position> or decoration:<id>.`,
      );
    }

    if (!TIERS.has(row.tier)) {
      fail(
        `${REGISTER}: row ${row.line} has tier "${row.tier}", not one of ${[...TIERS].join(', ')}.`,
      );
    }
    if (row.safety !== 'yes' && row.safety !== 'no') {
      fail(
        `${REGISTER}: row ${row.line} has safety "${row.safety}", which must be yes or no.`,
      );
    }

    // 6 · a sourced tier is sourced.
    if (row.tier === 'measured' || row.tier === 'corroborated') {
      if (row.source === '' || row.source === '—') {
        fail(`${REGISTER}: row ${row.line} is ${row.tier} and names no source.`);
      }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(row.checked)) {
        fail(
          `${REGISTER}: row ${row.line} is ${row.tier} and its checked date is "${row.checked}", ` +
            `not an ISO date. A source nobody dated is a source nobody can recheck.`,
        );
      }
    }

    // 7 · an unsupported claim says what was done about it.
    if (row.tier === 'unsupported' && (row.resolution === '' || row.resolution === '—')) {
      fail(
        `${REGISTER}: row ${row.line} is unsupported and its resolution is empty. An unsupported ` +
          `claim is dropped or rewritten as something the learner can observe (FR-010).`,
      );
    }

    // 10 · a safety-critical claim is never unsupported.
    if (row.safety === 'yes' && row.tier === 'unsupported') {
      fail(
        `${REGISTER}: row ${row.line} is safety-critical and unsupported. A claim about edibility, ` +
          `about giving something to a child, about heat, blades or wire, or about storage whose ` +
          `being wrong could make somebody ill, must be sourced or must not ship (FR-011).`,
      );
    }
  }

  // 8 · one pull request a reviewer can actually read.
  if (rows.length > MAX_ROWS) {
    fail(
      `${REGISTER}: the register holds ${rows.length} rows, more than the ${MAX_ROWS} one reviewer ` +
        `reads in one pass (FR-015). Reduce the unit rather than the limit.`,
    );
  }

  // 9 · every number a learner meets has a row pointing at it.
  for (const [id, lesson] of lessons) {
    for (const { text, position } of lesson.prose) {
      const location =
        position === undefined ? `lesson:${id}` : `lesson:${id}#${position}`;
      if (pointedAt.has(location)) continue;
      fail(
        `${COURSE_DIR}/${id}.ts: learner-facing text at ${location} contains a number and no row ` +
          `points at it: "${text}". A number asserts something about the world (FR-007).`,
      );
    }
  }
}

const resolved =
  `${lessons.size} lesson(s) [${[...lessons.keys()].join(', ') || 'none'}], ` +
  `${decorations.size} decoration(s), ${rows?.length ?? 0} row(s)`;

if (lessons.size === 0 || decorations.size === 0) {
  // A green gate that examined nothing looks exactly like a real pass. Spec 005 learned this when
  // out/ was absent, and the answer is the same: say what was scanned, and refuse.
  fail(
    `NOTHING RESOLVED — ${resolved}. The register was checked against no content, so none of ` +
      `checks 3, 4, 5 or 9 could fire.`,
  );
}

if (failures.length > 0) {
  console.error('\ncheck-claims: the register and the content must agree.\n');
  for (const message of failures) console.error(`  ${message}\n`);
  console.error(`Resolved against: ${resolved}.`);
  console.error('\nSee specs/006-course-content/contracts/claims.md, C2.\n');
  process.exit(1);
}

console.log(`Claims register checked against ${resolved}.`);
