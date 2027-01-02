/*
 * Offline availability of the lessons a learner has visited. Spec 012, FR-023 to FR-025a.
 *
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 * THIS IS THE FIRST CODE THIS PROJECT HAS EVER SHIPPED FROM OUTSIDE src/
 *
 * It cannot live in src/: everything there is compiled, hashed and placed under _next/static/, and
 * a worker at a hashed path controls a hashed scope, which is nothing worth controlling. public/ is
 * the only directory a static export copies verbatim.
 *
 * public/ was examined by NO gate until spec 012 -- not check-no-exfiltration.mjs, whose SOURCE_DIR
 * is src and OUTPUT_DIR is out; not dependency-cruiser; not Biome. That hole was closed in phase 2,
 * BEFORE this file existed, because closing it afterwards would not be closing it.
 * check-public-shipped.mjs pins this file by name and counts its fetch( calls: exactly one is
 * permitted, and a second here passes the file check and is caught by the count alone.
 *
 * THE CONSTITUTION PERMITS THIS, which was checked rather than assumed -- and spec 017 had to
 * check it again, because v2.0.0 redefined the rule this paragraph used to cite.
 *
 * v1.2.0 required "no SERVER-SIDE execution to serve a lesson", and this runs on the learner's
 * own device. v2.0.0 goes further: what a paying learner has bought "MUST stay available to them
 * offline once they have opened it", because "a kitchen is not a place with reliable signal, and
 * a precaution that fails to load in front of a blade is a safety failure and not an
 * inconvenience". So this file is no longer merely permitted. IT IS REQUIRED.
 * ────────────────────────────────────────────────────────────────────────────────────────────────
 *
 * NETWORK-FIRST, ALWAYS, AND THAT IS A SAFETY DECISION RATHER THAN A PREFERENCE.
 *
 * A successful response is served and stored. A failed one is answered from the store. One rule
 * delivers two requirements at once: a lesson is stored BECAUSE it was visited, which is the
 * roadmap's "visited lessons" with no bookkeeping to decide what counts; and a learner with a
 * connection is served the published lesson BECAUSE the network is tried first.
 *
 * Three lessons in this course declare hazards. The precaution precedes the instruction by design
 * since spec 004 and is checked at four separate points, including byte offsets in every built step
 * page in both locales. A corrected precaution reaching a learner a day late would defeat all four.
 * So "an online learner reading a superseded precaution" is not made unlikely here -- it is made
 * UNREPRESENTABLE. What that costs is loading speed: offline brings this course no faster first
 * paint, ever, and cache-first was rejected knowingly.
 *
 * NO CEILING AND NO EVICTION, because the course is FINITE: 34.0 MB for every page and photograph
 * in both languages, re-measured by spec 013 where spec 012 measured 6.63 MB
 * in both languages. That is the difference from spec 011's gallery, which needed three figures and
 * an exact equality between them because a learner may always take another photograph. Nothing a
 * learner does here makes the course bigger.
 *
 * WHAT NO GATE IN THIS PROJECT ESTABLISHES: anything this file DOES. jsdom has no Cache Storage and
 * no network, so this worker never executes in any check here -- unlike spec 011's reduction, where
 * a gate could at least establish routing. A gate establishes that it ships, that it is examined,
 * that it holds no forbidden pattern, and that clearAllProgress does not name the cache. Everything
 * else is quickstart 3, 4 and 5, and the honest table says so rather than implying otherwise.
 */

// Named for the build, so a new deployment writes a new store and deletes the old one. Network-first
// keeps an ONLINE learner from a stale lesson; nothing can help an offline one, who has no
// connection to learn of a correction through. What this guarantees is that a stale copy does not
// outlive their next connected visit.
const CACHE = 'crafts-course-v1';

// Spec 017. The one address whose success means this device is leaving deliberately.
const SIGN_OUT = '/api/sign-out';

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys()) {
        if (name !== CACHE) await caches.delete(name);
      }
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);

  // Only this course's own pages and assets.
  if (url.origin !== self.location.origin) return;

  // Plain reads, AND the one write that means this device is leaving. Spec 017, FR-049: a
  // learner who signs out must not leave the whole course sitting on the device behind them.
  // The worker does it rather than the page, and that is not a detail -- if there is no worker
  // there is no cache to clear, so this is the only place where the two facts are both true.
  const signingOut = request.method === 'POST' && url.pathname === SIGN_OUT;
  if (request.method !== 'GET' && !signingOut) return;

  event.respondWith(
    (async () => {
      try {
        const response = await fetch(request);

        if (signingOut) {
          // Deliberate, and only deliberate. An expiry is not a statement; this is.
          if (response.ok || response.redirected) await caches.delete(CACHE);
          return response;
        }

        // A response that is not successful is NEVER written. A stored error page would be served
        // by the fallback forever, which is worse than having nothing stored at all.
        //
        // AND NEITHER IS A REDIRECTED ONE, WHICH IS SPEC 017 AND THE SHARPEST LINE IN THIS FILE.
        // `fetch` FOLLOWS redirects, so a signed-out request for a lesson comes back as the
        // landing page, with ok === true. Storing that would file the sign-in wall under the
        // LESSON'S OWN ADDRESS -- and the fallback would then serve it to a learner who has paid,
        // offline, in a kitchen, for ever. `response.redirected` is what tells them apart: the
        // status is long gone by the time the promise resolves.
        if (response.ok && !response.redirected) {
          const store = await caches.open(CACHE);
          await store.put(request, response.clone());
        }
        return response;
      } catch {
        // A failed sign-out has nothing stored to answer with, and must not pretend otherwise.
        if (signingOut) throw new Error('offline, so this device could not be signed out');
        const stored = await caches.match(request);
        if (stored !== undefined) return stored;
        throw new Error('offline, and this was never visited');
      }
    })(),
  );
});
