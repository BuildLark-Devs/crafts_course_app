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
 * THE CONSTITUTION PERMITS THIS, which was checked rather than assumed. It requires that the
 * published application need "no SERVER-SIDE execution to serve a lesson" and that every reachable
 * page be pre-rendered at build time. This runs on the learner's own device and serves bytes that
 * WERE pre-rendered. Both hold.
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

  // Only this course's own pages and assets, and only plain reads.
  if (request.method !== 'GET') return;
  if (new URL(request.url).origin !== self.location.origin) return;

  event.respondWith(
    (async () => {
      try {
        const response = await fetch(request);

        // A response that is not successful is NEVER written. A stored error page would be served
        // by the fallback forever, which is worse than having nothing stored at all.
        if (response.ok) {
          const store = await caches.open(CACHE);
          await store.put(request, response.clone());
        }
        return response;
      } catch {
        const stored = await caches.match(request);
        if (stored !== undefined) return stored;
        throw new Error('offline, and this was never visited');
      }
    })(),
  );
});
