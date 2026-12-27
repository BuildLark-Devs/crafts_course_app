import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

/**
 * What must never enter the repository.
 *
 * Principle V is enforced by a scan; this is the other half, and it is cheaper: a rule that keeps the
 * file out in the first place. The provider's original is large, regenerable and not source, and
 * FR-017 says only what ships is committed.
 */

const IGNORE = readFileSync('.gitignore', 'utf8');

describe('.gitignore', () => {
  it.each(['.env', 'imagery/originals/*', 'galeria-datos.js', 'generaciones.json'])(
    'carries %s',
    (pattern) => {
      expect(IGNORE).toContain(pattern);
    },
  );

  it('keeps the originals directory itself, so the tool has somewhere to write', () => {
    // Ignoring the directory outright would make the tool create it on every run and git forget it
    // existed; ignoring its contents and keeping a .gitkeep is what holds both.
    expect(IGNORE).toContain('!imagery/originals/.gitkeep');
  });
});

describe('no original is tracked', () => {
  it('has nothing under imagery/originals except the .gitkeep', () => {
    // Asked of git rather than of the filesystem: the question is what the repository holds, and a
    // file can sit in the directory, correctly ignored, without being tracked.
    const tracked = execFileSync('git', ['ls-files', 'imagery/originals'], {
      encoding: 'utf8',
    })
      .split('\n')
      .filter((line) => line.trim() !== '');
    expect(tracked).toEqual(['imagery/originals/.gitkeep']);
  });

  it('tracks no .env file', () => {
    const tracked = execFileSync('git', ['ls-files'], { encoding: 'utf8' })
      .split('\n')
      .filter((line) => line.startsWith('.env'));
    expect(tracked).toEqual([]);
  });
});
