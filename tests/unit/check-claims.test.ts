import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

/**
 * Each of the ten checks is made to fail, one at a time.
 *
 * Against a temporary tree, not the repository's own: spec 005 learned that hard-coded paths make a
 * test that writes into the thing another test reads. What the register's check establishes and
 * what it cannot is in contracts/claims.md C3 — it cannot read a source, and it cannot tell whether
 * a row's claim is the sentence the learner meets.
 */

const HEADER = [
  '| id | claim | where | safety | tier | source | checked | resolution |',
  '| --- | --- | --- | --- | --- | --- | --- | --- |',
].join('\n');

let root: string;

function write(rows: readonly string[], lesson = LESSON): void {
  mkdirSync(join(root, 'specs/006-course-content'), { recursive: true });
  mkdirSync(join(root, 'src/content/course'), { recursive: true });
  mkdirSync(join(root, 'src/content/catalogue'), { recursive: true });
  writeFileSync(
    join(root, 'specs/006-course-content/claims.md'),
    `<!-- CLAIMS TABLE -->\n\n${HEADER}\n${rows.join('\n')}\n\n<!-- END CLAIMS TABLE -->\n`,
  );
  writeFileSync(join(root, 'src/content/course/paste-basics.ts'), lesson);
  writeFileSync(
    join(root, 'src/content/catalogue/decorations.ts'),
    "export const DECORATIONS = [\n  {\n    id: 'fondant-disc',\n  },\n] as const;\n",
  );
}

const LESSON = `export const LESSON = {
  id: 'paste-basics',
  steps: [
    { position: 1, instruction: { en: 'Knead it.', es: 'Amásala.' } },
    { position: 2, instruction: { en: 'Rest it for 2 hours.', es: 'Déjala reposar 2 horas.' } },
  ],
};
`;

function run(): { code: number; output: string } {
  try {
    const output = execFileSync(
      process.execPath,
      ['scripts/check-claims.mjs', '--root', root],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] },
    );
    return { code: 0, output };
  } catch (error) {
    const failure = error as { status: number; stdout: string; stderr: string };
    return { code: failure.status, output: `${failure.stdout}${failure.stderr}` };
  }
}

/** The one row that makes a clean register: it points at the only prose with a number in it. */
const GOOD =
  '| C1 | Rest for two hours | lesson:paste-basics#2 | no | corroborated | A, B | 2026-12-27 | — |';

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'claims-'));
});
afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

describe('a register that agrees with its content', () => {
  it('passes, and says what it resolved against', () => {
    write([GOOD]);
    const { code, output } = run();
    expect(code).toBe(0);
    expect(output).toContain('1 lesson(s) [paste-basics]');
    expect(output).toContain('1 row(s)');
  });
});

describe('check 1 · the table parses', () => {
  it('fails on a row with the wrong number of columns', () => {
    write(['| C1 | Rest for two hours | lesson:paste-basics#2 |']);
    const { code, output } = run();
    expect(code).toBe(1);
    expect(output).toContain('columns, not 8');
  });

  it('fails when the markers are gone', () => {
    write([GOOD]);
    writeFileSync(
      join(root, 'specs/006-course-content/claims.md'),
      `${HEADER}\n${GOOD}\n`,
    );
    const { code, output } = run();
    expect(code).toBe(1);
    expect(output).toContain('markers');
  });
});

describe('check 2 · an id names one claim', () => {
  it('fails on a duplicate id', () => {
    write([GOOD, GOOD]);
    const { code, output } = run();
    expect(code).toBe(1);
    expect(output).toContain('id "C1" is used by rows 1 and 2');
  });
});

describe('check 3 · a location names a lesson that exists', () => {
  it('fails when it does not', () => {
    write([
      '| C1 | x | lesson:no-such-lesson#1 | no | corroborated | A, B | 2026-12-27 | — |',
      GOOD,
    ]);
    const { code, output } = run();
    expect(code).toBe(1);
    expect(output).toContain('lesson "no-such-lesson", which does not exist');
  });
});

describe('check 4 · a step position is in range', () => {
  it('fails on a position past the end', () => {
    write([
      '| C1 | x | lesson:paste-basics#9 | no | corroborated | A, B | 2026-12-27 | — |',
      GOOD,
    ]);
    const { code, output } = run();
    expect(code).toBe(1);
    expect(output).toContain('step 9 of lesson "paste-basics", which has 2 steps');
  });
});

describe('check 5 · a decoration is declared', () => {
  it('fails on one that is not, and names what is', () => {
    write([
      '| C1 | x | decoration:invented | no | corroborated | A, B | 2026-12-27 | — |',
      GOOD,
    ]);
    const { code, output } = run();
    expect(code).toBe(1);
    expect(output).toContain('decoration "invented", which is not declared');
    expect(output).toContain('fondant-disc');
  });
});

describe('check 6 · a sourced tier is sourced', () => {
  it('fails on a measured row with no source', () => {
    write(['| C1 | x | lesson:paste-basics#2 | no | measured | — | 2026-12-27 | — |']);
    const { code, output } = run();
    expect(code).toBe(1);
    expect(output).toContain('is measured and names no source');
  });

  it('fails on a measured row with no date', () => {
    write(['| C1 | x | lesson:paste-basics#2 | no | measured | A spec sheet | — | — |']);
    const { code, output } = run();
    expect(code).toBe(1);
    expect(output).toContain('not an ISO date');
  });
});

describe('check 7 · an unsupported claim says what was done about it', () => {
  it('fails on an empty resolution', () => {
    write([
      '| C1 | x | lesson:paste-basics#2 | no | unsupported | A blog | 2026-12-27 | — |',
    ]);
    const { code, output } = run();
    expect(code).toBe(1);
    expect(output).toContain('unsupported and its resolution is empty');
  });
});

describe('check 8 · one reviewer, one pass', () => {
  it('fails on more than fifty rows', () => {
    const many = Array.from(
      { length: 51 },
      (_, index) =>
        `| C${index} | x | lesson:paste-basics#2 | no | corroborated | A, B | 2026-12-27 | — |`,
    );
    write(many);
    const { code, output } = run();
    expect(code).toBe(1);
    expect(output).toContain('holds 51 rows, more than the 50');
  });
});

describe('check 9 · every number a learner meets has a row', () => {
  it('fails on prose with a digit that no row points at', () => {
    write([]);
    const { code, output } = run();
    expect(code).toBe(1);
    expect(output).toContain('contains a number and no row points at it');
    expect(output).toContain('Rest it for 2 hours.');
  });

  it('fails per locale, catching the Spanish half as well', () => {
    write([]);
    const { output } = run();
    expect(output).toContain('Déjala reposar 2 horas.');
  });
});

describe('check 10 · a safety claim is never unsupported', () => {
  it('fails, and says why that one may not ship', () => {
    write([
      '| C1 | Safe for a child | lesson:paste-basics#2 | yes | unsupported | A blog | 2026-12-27 | kept |',
    ]);
    const { code, output } = run();
    expect(code).toBe(1);
    expect(output).toContain('safety-critical and unsupported');
    expect(output).toContain('must be sourced or must not ship');
  });
});

describe('a run that resolved nothing', () => {
  it('says so rather than passing, which is spec 005 lesson', () => {
    mkdirSync(join(root, 'specs/006-course-content'), { recursive: true });
    writeFileSync(
      join(root, 'specs/006-course-content/claims.md'),
      `<!-- CLAIMS TABLE -->\n\n${HEADER}\n\n<!-- END CLAIMS TABLE -->\n`,
    );
    const { code, output } = run();
    expect(code).toBe(1);
    expect(output).toContain('NOTHING RESOLVED');
  });
});

describe('the lesson module and its file name', () => {
  it('may not drift apart', () => {
    write([GOOD], LESSON.replace("id: 'paste-basics'", "id: 'something-else'"));
    const { code, output } = run();
    expect(code).toBe(1);
    expect(output).toContain('declares no lesson with id "paste-basics"');
  });
});
