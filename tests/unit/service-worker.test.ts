/**
 * Contract C6: the stored course and the gate coexist, and a refusal is never stored.
 *
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 * THIS IS THE FIRST GATE IN THIS PROJECT THAT ACTUALLY RUNS THE SERVICE WORKER.
 *
 * Spec 012 recorded, as a fact about this repository, that "no gate in this project runs the
 * service worker": jsdom has no Cache Storage and no network, so the worker never executed in any
 * check, and what was established was only that it ships, that it is network-first by inspection,
 * and that it holds no forbidden pattern.
 *
 * Spec 017 needed more than inspection, because the thing it adds is a DISTINCTION between two
 * successful responses — one fetched and one followed from a redirect — and no amount of reading
 * the file proves that the distinction is drawn in the right branch. So the worker is loaded into
 * a harness: `self`, `caches` and `fetch` are handed in as arguments, the fetch handler it
 * registers is captured, and requests are put through it.
 *
 * WHAT THIS STILL DOES NOT ESTABLISH. The harness is not a browser. A real `fetch` sets
 * `redirected` from a real redirect chain; here it is set by the fake, so what is proven is that
 * the worker BRANCHES ON IT, never that a browser reports it. A real Cache Storage persists across
 * a reload; this one is a Map. Quickstart scenarios 4, 5 and 8 remain the only things that answer
 * the deployed behaviour, and the honest table says so.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 */

import { readFileSync } from 'node:fs';
import { beforeEach, describe, expect, it } from 'vitest';

interface FakeResponse {
  readonly ok: boolean;
  readonly redirected: boolean;
  readonly body: string;
  clone(): FakeResponse;
}

function answer(body: string, ok = true, redirected = false): FakeResponse {
  const response: FakeResponse = {
    ok,
    redirected,
    body,
    clone: () => answer(body, ok, redirected),
  };
  return response;
}

class FakeCache {
  readonly entries = new Map<string, FakeResponse>();
  async put(request: { url: string }, response: FakeResponse): Promise<void> {
    this.entries.set(request.url, response);
  }
}

/** Drives `public/sw.js` with fakes in place of the three browser facilities it uses. */
function loadWorker() {
  const source = readFileSync('public/sw.js', 'utf8');
  const caches = new Map<string, FakeCache>();
  let networkFails = false;
  let lastAsked: string | null = null;
  let answerWith: FakeResponse = answer('the page');

  const listeners = new Map<string, (event: unknown) => void>();
  const self = {
    location: { origin: 'https://example.test' },
    clients: { claim: async (): Promise<void> => undefined },
    addEventListener: (name: string, handler: (event: unknown) => void): void => {
      listeners.set(name, handler);
    },
  };
  const cacheStorage = {
    open: async (name: string): Promise<FakeCache> => {
      const existing = caches.get(name);
      if (existing !== undefined) return existing;
      const fresh = new FakeCache();
      caches.set(name, fresh);
      return fresh;
    },
    keys: async (): Promise<string[]> => [...caches.keys()],
    delete: async (name: string): Promise<boolean> => caches.delete(name),
    match: async (request: { url: string }): Promise<FakeResponse | undefined> => {
      for (const cache of caches.values()) {
        const hit = cache.entries.get(request.url);
        if (hit !== undefined) return hit;
      }
      return undefined;
    },
  };
  const fetch = async (request: { url: string }): Promise<FakeResponse> => {
    lastAsked = request.url;
    if (networkFails) throw new Error('offline');
    return answerWith;
  };

  // eslint-disable-next-line no-new-func -- the worker is plain script, not a module.
  new Function('self', 'caches', 'fetch', source)(self, cacheStorage, fetch);

  return {
    caches,
    stored: (url: string): FakeResponse | undefined => {
      for (const cache of caches.values()) {
        const hit = cache.entries.get(url);
        if (hit !== undefined) return hit;
      }
      return undefined;
    },
    async request(url: string, method = 'GET'): Promise<FakeResponse | Error> {
      const handler = listeners.get('fetch');
      if (handler === undefined)
        throw new Error('the worker registered no fetch handler');
      let settled: Promise<FakeResponse> | null = null;
      handler({
        request: { url, method },
        respondWith: (promise: Promise<FakeResponse>): void => {
          settled = promise;
        },
      });
      if (settled === null) return new Error('passed through without respondWith');
      try {
        return await settled;
      } catch (thrown) {
        return thrown as Error;
      }
    },
    set network(fails: boolean) {
      networkFails = fails;
    },
    set gives(response: FakeResponse) {
      answerWith = response;
    },
    get asked(): string | null {
      return lastAsked;
    },
  };
}

const LESSON = 'https://example.test/es/lesson/basic-shapes/step/4';

let worker: ReturnType<typeof loadWorker>;
beforeEach(() => {
  worker = loadWorker();
});

describe('assertion 23 · it is still network-first, which is a SAFETY decision', () => {
  it('asks the network even when the page is already stored', async () => {
    await worker.request(LESSON);
    expect(worker.stored(LESSON)).toBeDefined();

    // Three lessons declare a blade or wire, and the precaution precedes the instruction by design.
    // A corrected precaution reaching an online learner a day late would defeat four separate
    // checks, so cache-first is not merely slower here: it is unsafe.
    worker.gives = answer('the corrected page');
    const second = await worker.request(LESSON);
    expect((second as FakeResponse).body).toBe('the corrected page');
    expect(worker.stored(LESSON)?.body).toBe('the corrected page');
  });

  it('answers from the store when the network fails', async () => {
    await worker.request(LESSON);
    worker.network = true;
    const offline = await worker.request(LESSON);
    expect((offline as FakeResponse).body).toBe('the page');
  });

  it('refuses rather than inventing a page it never had', async () => {
    worker.network = true;
    const nothing = await worker.request('https://example.test/es/lesson/never-opened');
    expect(nothing).toBeInstanceOf(Error);
  });
});

describe('assertion 24 · A REFUSAL IS NEVER STORED, which is the sharpest line in the worker', () => {
  it('does not store a response that came back from a redirect', async () => {
    // `fetch` FOLLOWS redirects. A signed-out request for a lesson therefore returns the LANDING
    // PAGE, with ok === true, and storing it would file the sign-in wall under the lesson's own
    // address. The fallback would then serve that to a learner who has paid, offline, for ever.
    worker.gives = answer('the sign-in wall', true, true);
    const refused = await worker.request(LESSON);

    expect((refused as FakeResponse).body).toBe('the sign-in wall');
    expect(
      worker.stored(LESSON),
      'the gate’s refusal was stored under the lesson’s own address',
    ).toBeUndefined();
  });

  it('keeps serving what it already had after a refusal passes through', async () => {
    await worker.request(LESSON);
    worker.gives = answer('the sign-in wall', true, true);
    await worker.request(LESSON);

    // FR-047 and quickstart scenario 8: a displaced device offline keeps what it opened. That is a
    // stated property, not a defect -- the cap cannot be enforced with no network to enforce it on.
    worker.network = true;
    const still = await worker.request(LESSON);
    expect((still as FakeResponse).body).toBe('the page');
  });

  it('does not store an unsuccessful response either', async () => {
    worker.gives = answer('a server error', false, false);
    await worker.request(LESSON);
    expect(worker.stored(LESSON)).toBeUndefined();
  });
});

describe('assertion 25 · the stored course goes on a DELIBERATE sign-out, and only then', () => {
  it('clears the store when a sign-out succeeds', async () => {
    await worker.request(LESSON);
    expect(worker.stored(LESSON)).toBeDefined();

    worker.gives = answer('', true, true);
    await worker.request('https://example.test/api/sign-out', 'POST');
    expect(
      worker.stored(LESSON),
      'the stored course survived a sign-out',
    ).toBeUndefined();
  });

  it('keeps the store when the sign-out could not be made', async () => {
    await worker.request(LESSON);
    worker.network = true;
    const failed = await worker.request('https://example.test/api/sign-out', 'POST');

    expect(failed).toBeInstanceOf(Error);
    expect(
      worker.stored(LESSON),
      'a sign-out that never happened took the offline course with it',
    ).toBeDefined();
  });

  it('leaves every other write alone, so only the one address can clear it', async () => {
    await worker.request(LESSON);
    const passed = await worker.request('https://example.test/api/sign-in', 'POST');

    expect(
      passed,
      'the worker intercepted a write it has no business touching',
    ).toBeInstanceOf(Error);
    expect(worker.stored(LESSON)).toBeDefined();
  });
});

describe('assertion 26 · the worker knows nothing about the learner', () => {
  const source = readFileSync('public/sw.js', 'utf8');
  const code = source
    .replace(/\/\*[\s\S]*?\*\//g, (block) => block.replace(/[^\n]/g, ' '))
    .replace(/(^|[^:\w])\/\/.*$/gm, (_whole, before: string) => before);

  it('names no key belonging to a learner', () => {
    for (const key of [
      'crafts-course.progress',
      'crafts-course.checkpoints',
      'crafts-course.gallery',
      'crafts-course.milestone',
    ]) {
      expect(code, `public/sw.js mentions ${key}`).not.toContain(key);
    }
  });

  it('never leaves this origin', async () => {
    const elsewhere = await worker.request('https://checkout.example.com/p/');
    expect(
      elsewhere,
      'the worker took a hand in a request to another host',
    ).toBeInstanceOf(Error);
  });

  it('holds no session cookie, no address and no code', () => {
    for (const word of ['cookie', 'Cookie', 'session', 'email', 'signature']) {
      expect(code, `public/sw.js mentions ${word}`).not.toContain(word);
    }
  });
});
