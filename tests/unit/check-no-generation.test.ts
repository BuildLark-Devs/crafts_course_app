import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';

import { SERVED_DIR } from './../built/built-output';

/**
 * The check is tested, not merely run.
 *
 * A gate that has never been seen to fail is a gate nobody has checked, and this one guards a
 * constitutional rule. The script is run in a temporary directory against a fabricated package
 * manifest and a fabricated output directory, so the assertions are about its behaviour rather than
 * about this repository happening to be clean.
 *
 * THE PLAN DID NOT PREDICT THIS FILE WOULD CHANGE, and it is the fifteenth — the thing T016 says
 * is a finding rather than something to absorb. It is not a built test, so it was not on the
 * list of fourteen; but it FABRICATES the output directory the script walks, so renaming that
 * directory made the sandbox invisible and the script reported a clean pass over nothing. The
 * name is taken from the one declaration now, so the sandbox cannot drift from the script again.
 */

const SCRIPT = resolve('scripts/check-no-generation.mjs');
let workspace: string | undefined;

function sandbox(
  dependencies: Record<string, string>,
  outputFiles?: Record<string, string>,
): string {
  const dir = mkdtempSync(join(tmpdir(), 'no-generation-'));
  workspace = dir;
  writeFileSync(
    join(dir, 'package.json'),
    JSON.stringify({ name: 'probe', dependencies }),
  );
  if (outputFiles !== undefined) {
    mkdirSync(join(dir, SERVED_DIR), { recursive: true });
    for (const [name, text] of Object.entries(outputFiles)) {
      writeFileSync(join(dir, SERVED_DIR, name), text);
    }
  }
  return dir;
}

function run(dir: string): { status: number; output: string } {
  try {
    const stdout = execFileSync(process.execPath, [SCRIPT], {
      cwd: dir,
      encoding: 'utf8',
    });
    return { status: 0, output: stdout };
  } catch (error) {
    const failure = error as { status?: number; stdout?: string; stderr?: string };
    return {
      status: failure.status ?? 1,
      output: `${failure.stdout ?? ''}${failure.stderr ?? ''}`,
    };
  }
}

afterEach(() => {
  if (workspace !== undefined) rmSync(workspace, { recursive: true, force: true });
  workspace = undefined;
});

describe('the production dependency list', () => {
  it('passes with exactly next, react and react-dom', () => {
    const result = run(sandbox({ next: '1', react: '1', 'react-dom': '1' }));
    expect(result.status).toBe(0);
  });

  it('fails when an authoring package has drifted into it', () => {
    const result = run(sandbox({ next: '1', react: '1', 'react-dom': '1', sharp: '1' }));
    expect(result.status).toBe(1);
    expect(result.output).toContain('sharp');
    expect(result.output).toContain('devDependencies');
  });
});

describe('the built output', () => {
  const clean = { next: '1', react: '1', 'react-dom': '1' };

  it('fails when a page carries the provider’s host', () => {
    const host = ['api.', 'higgsfield', '.ai'].join('');
    const result = run(sandbox(clean, { 'index.html': `<p>${host}</p>` }));
    expect(result.status).toBe(1);
    expect(result.output).toContain('index.html');
  });

  it('fails when a page references the authoring tool', () => {
    const result = run(
      sandbox(clean, { 'index.html': '<script>tools/imagery</script>' }),
    );
    expect(result.status).toBe(1);
  });

  it('passes on output that carries none of them', () => {
    const result = run(sandbox(clean, { 'index.html': '<p>A fondant disc</p>' }));
    expect(result.status).toBe(0);
  });
});

describe('what it says it scanned', () => {
  it('names the surfaces, so a passing run can be told from an empty one', () => {
    const result = run(sandbox({ next: '1', react: '1', 'react-dom': '1' }));
    expect(result.output).toContain('scanned');
    expect(result.output).toContain('package.json dependencies');
  });

  it('says plainly when there was no built output to scan', () => {
    // The failure mode this guards against: a green gate that examined nothing. Both greens look the
    // same to a pull request, and only one of them means anything.
    const result = run(sandbox({ next: '1', react: '1', 'react-dom': '1' }));
    expect(result.output).toContain('NOT SCANNED');
  });
});
