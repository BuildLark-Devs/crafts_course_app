/**
 * Contract C1: the gate admits or refuses, and contributes nothing else.
 *
 * What this CAN establish: which addresses are guarded, what happens with no store, and that a
 * refusal says why without saying whose. What it CANNOT: that the gate holds on the deployed
 * application. Every assertion here runs against a function call, never a server. That is honest
 * row 1, and quickstart scenario 1 is the only thing that answers it.
 */

import { readFileSync } from 'node:fs';
import { NextRequest } from 'next/server';
import { beforeEach, describe, expect, it } from 'vitest';

import { configureAccess, isPublicPath, refusalTarget } from '../../src/access/index';
import { LOCALE_CODES } from '../../src/core/index';
import proxy, { REFUSAL_PARAMETER, SESSION_COOKIE, config } from '../../src/proxy';
import { FakeStore, withEntitlement } from './fakes';

const EMAIL = 'buyer@example.com';

function ask(pathname: string, session?: string): NextRequest {
  const request = new NextRequest(new URL(pathname, 'https://example.test'));
  if (session !== undefined) request.cookies.set(SESSION_COOKIE, session);
  return request;
}

beforeEach(() => {
  configureAccess({ store: null, emailer: null });
});

describe('which addresses are public, and it is six pages plus the machinery', () => {
  it('lets the entry address through, because it asks which language', () => {
    expect(isPublicPath('/')).toBe(true);
  });

  it('lets the six pages through', () => {
    for (const locale of ['en', 'es']) {
      for (const page of ['welcome', 'sign-in', 'payment', 'manifest.webmanifest']) {
        expect(isPublicPath(`/${locale}/${page}`), `/${locale}/${page}`).toBe(true);
      }
    }
  });

  it('GUARDS the photographs and the printable drawings · FR-007', () => {
    // The half somebody building a gate forgets. A course whose pages refuse and whose pictures do
    // not has published its pictures.
    for (const asset of [
      '/assets/photograph/rose-step-4.webp',
      '/assets/line-art/fondant-cut-flower-outline.svg',
    ]) {
      expect(isPublicPath(asset), asset).toBe(false);
    }
  });

  it('guards every kind of course page there is', () => {
    for (const page of [
      '/es',
      '/es/designs',
      '/es/designs/occasion/birthday',
      '/es/lesson/basic-shapes',
      '/es/lesson/basic-shapes/step/4',
      '/es/lesson/basic-shapes/checkpoint',
      '/es/unit/the-two-pastes',
      '/es/workshop',
      '/es/project',
    ]) {
      expect(isPublicPath(page), page).toBe(false);
    }
  });

  it('lets the framework serve what a public page needs to render at all', () => {
    for (const path of [
      '/_next/static/chunk.js',
      '/sw.js',
      '/icons/icon-192.png',
      '/api/sign-in',
    ]) {
      expect(isPublicPath(path), path).toBe(true);
    }
  });

  it('narrows the matcher, because Proxy would otherwise run on every static file', () => {
    expect(config.matcher).toHaveLength(1);
    expect(config.matcher[0]).toContain('_next/static');
  });
});

describe('a refusal does not disclose whether the address exists · FR-005', () => {
  it('sends a real lesson and an invented one to the same place', () => {
    expect(refusalTarget('/es/lesson/basic-shapes/step/4')).toBe('/es/welcome');
    expect(refusalTarget('/es/lesson/there-is-no-such-lesson/step/99')).toBe(
      '/es/welcome',
    );
  });

  it('answers a locale that does not exist in a locale that DOES', () => {
    // `/zz/lesson/x` is not a Spanish page and must not be answered in Spanish, and the first
    // version of `refusalTarget` accepted any pair of lower-case letters. The assertion is that
    // the fallback is a DECLARED locale, not that it is a particular one: naming `en` here would
    // make this test fail the day the catalogue's order changes, which says nothing about FR-005.
    const target = refusalTarget('/zz/lesson/basic-shapes');
    expect(
      LOCALE_CODES.map((locale) => `/${locale}/welcome`),
      `refused to ${target}, which is not a locale this course has`,
    ).toContain(target);
  });
});

describe('assertion 1 · a course page with no session is refused to the landing page', () => {
  it('refuses, and says it is a stranger', async () => {
    const store = new FakeStore();
    await withEntitlement(store, EMAIL);
    configureAccess({ store });

    const response = await proxy(ask('/es/lesson/basic-shapes/step/4'));
    expect(response.status).toBe(307);
    const target = new URL(response.headers.get('location') ?? '');
    expect(target.pathname).toBe('/es/welcome');
    expect(target.searchParams.get(REFUSAL_PARAMETER)).toBe('stranger');
  });

  it('never lets a refusal be kept and served to somebody who has paid', async () => {
    configureAccess({ store: new FakeStore() });
    const response = await proxy(ask('/es/lesson/basic-shapes'));
    expect(response.headers.get('cache-control')).toBe('no-store');
  });
});

describe('assertion 2 · a course page with a valid session goes through untouched', () => {
  it('admits, and adds nothing to the response', async () => {
    const store = new FakeStore();
    await withEntitlement(store, EMAIL);
    await store.writeEntitlement({
      ...((await store.readEntitlement(EMAIL)) ??
        (() => {
          throw new Error('no record');
        })()),
      currentSessionId: 'the-live-session',
    });
    configureAccess({ store });

    const response = await proxy(
      ask('/es/lesson/basic-shapes/step/4', 'the-live-session'),
    );
    expect(response.headers.get('location')).toBeNull();
    expect(response.status).toBe(200);
  });
});

describe('assertion 3 · the public pages are served either way', () => {
  it('lets a stranger have them with no store configured at all', async () => {
    for (const page of ['/', '/es/welcome', '/es/sign-in', '/es/payment']) {
      const response = await proxy(ask(page));
      expect(response.headers.get('location'), page).toBeNull();
    }
  });
});

describe('the gate FAILS CLOSED when it has no store', () => {
  it('refuses a course page rather than letting it through', async () => {
    // A gate with no store cannot verify anybody, so it admits nobody. A course nobody can read is
    // a visible fault; a course everybody can read is an invisible one.
    const response = await proxy(ask('/es/lesson/basic-shapes'));
    const target = new URL(response.headers.get('location') ?? '');
    expect(target.pathname).toBe('/es/welcome');
    expect(target.searchParams.get(REFUSAL_PARAMETER)).toBe('unavailable');
  });

  it('says it is a fault at our end and not a problem with the purchase', () => {
    const en = readFileSync('src/content/messages/en.ts', 'utf8');
    expect(en).toContain('not a problem with your purchase');
  });
});

describe('a displaced device is told WHY · FR-074', () => {
  it('refuses with displaced rather than with stranger', async () => {
    const store = new FakeStore();
    await withEntitlement(store, EMAIL);
    const record = await store.readEntitlement(EMAIL);
    if (record === null) throw new Error('no record');
    await store.writeEntitlement({
      ...record,
      currentSessionId: 'the-new-one',
      previousSessionId: 'the-one-that-was-pushed-out',
    });
    configureAccess({ store });

    const response = await proxy(
      ask('/es/lesson/basic-shapes', 'the-one-that-was-pushed-out'),
    );
    const target = new URL(response.headers.get('location') ?? '');
    expect(target.searchParams.get(REFUSAL_PARAMETER)).toBe('displaced');
  });
});

describe('the gate carries nothing about the learner · FR-056 and FR-042', () => {
  it('puts a reason in the address and never a person', async () => {
    const store = new FakeStore();
    await withEntitlement(store, EMAIL);
    configureAccess({ store });

    const response = await proxy(ask('/es/lesson/basic-shapes', 'not-a-session'));
    const location = response.headers.get('location') ?? '';
    expect(location).not.toContain(EMAIL);
    expect(location).not.toContain('@');
    expect(new URL(location).searchParams.size).toBe(1);
  });

  it('names no key belonging to a learner, anywhere in the layer · FR-042, FR-043', () => {
    // Spec 007's progress, spec 010's checkpoints, spec 011's gallery and spec 014's milestones
    // stay on the device. NONE is read, written, copied or mirrored by this specification, and
    // the way to be sure is that the gate has never heard of them.
    const keys = [
      'crafts-course.progress',
      'crafts-course.checkpoints',
      'crafts-course.gallery',
      'crafts-course.milestone',
    ];
    const layer = [
      'clock',
      'code',
      'email',
      'entitlement',
      'index',
      'paths',
      'runtime',
      'session',
      'store',
    ]
      .map((name) => readFileSync(`src/access/${name}.ts`, 'utf8'))
      .join('\n');
    const gate = [
      'src/proxy.ts',
      'src/app/api/sign-in/route.ts',
      'src/app/api/sign-out/route.ts',
    ]
      .map((file) => readFileSync(file, 'utf8'))
      .join('\n');

    for (const key of keys) {
      expect(layer, `src/access mentions ${key}`).not.toContain(key);
      expect(gate, `the gate or a handler mentions ${key}`).not.toContain(key);
    }
  });

  it('holds no `localStorage` reader, because spec 012 left exactly one and it is not here', () => {
    const layer = readFileSync('src/proxy.ts', 'utf8');
    expect(layer).not.toContain('localStorage');
  });
});
