import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * No code that resolves a message can reach the other language's catalogue.
 *
 * FR-007 forbids substituting one locale's text for another's. Research D2 says that guarantee is
 * structural rather than documented, because the resolver is handed one catalogue and has no
 * `english` to name in a `?? english[key]`. A rule in a document is not a guarantee, so this test
 * is what makes it one.
 *
 * **The scope, stated exactly.** Something has to map a locale to a catalogue, and that something
 * necessarily names both. The plan said "no code path anywhere in src can reach both catalogues",
 * which turned out to be impossible rather than merely difficult. What is achievable, and what is
 * actually worth having, is this: exactly one module makes that choice, it is named here, it hands
 * out one catalogue and never the pair, and nothing that looks a message up can see both.
 */

const DISPATCHER = 'src/content/messages/index.ts';
const CATALOGUE_IDENTIFIERS = ['EN_MESSAGES', 'ES_MESSAGES'] as const;

function sourceFiles(dir: string): readonly string[] {
  const found: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) found.push(...sourceFiles(full));
    else if (full.endsWith('.ts') || full.endsWith('.tsx')) found.push(full);
  }
  return found;
}

/** Comments explain the rule; they must not be read as breaking it. */
function code(file: string): string {
  return readFileSync(file, 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '');
}

function reachesBothCatalogues(file: string): boolean {
  const source = code(file);
  return CATALOGUE_IDENTIFIERS.every((identifier) => source.includes(identifier));
}

describe('only the dispatcher sees both catalogues', () => {
  const files = sourceFiles('src');

  it('finds the files it claims to check, so the scan is not vacuous', () => {
    expect(files.length).toBeGreaterThan(20);
  });

  it('is exactly one module, and it is the one named here', () => {
    const reaching = files
      .filter(reachesBothCatalogues)
      .map((file) => file.split('\\').join('/'));
    expect(reaching).toEqual([DISPATCHER]);
  });

  it('hands out one catalogue per call and never the pair', () => {
    const source = code(DISPATCHER);
    // A function returning both, or exporting the record itself, would put the pair in a caller's
    // hands and the guarantee would end at this file's edge.
    expect(source).toContain('export function catalogueFor');
    expect(source).not.toContain('export const CATALOGUES');
    expect(source).not.toMatch(/export\s+(?:const|function)\s+\w*[Bb]oth/);
  });
});

describe('the resolver is handed one catalogue', () => {
  const source = code('src/core/i18n/resolve.ts');

  it('declares exactly one catalogue parameter', () => {
    const parameters = source.match(/:\s*MessageCatalogue/g) ?? [];
    expect(parameters).toHaveLength(1);
  });

  it('cannot reach a catalogue by import', () => {
    expect(source).not.toContain('EN_MESSAGES');
    expect(source).not.toContain('ES_MESSAGES');
    expect(source).not.toContain('catalogueFor');
  });

  it('contains no fallback expression', () => {
    // `??` and `||` over a catalogue lookup is the shape this whole arrangement exists to prevent.
    expect(source).not.toMatch(/catalogue\[[^\]]*\]\s*(?:\?\?|\|\|)/);
  });
});
