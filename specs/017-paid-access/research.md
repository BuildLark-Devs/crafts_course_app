# Research: Paid access

**Spec**: [spec.md](./spec.md) · **Date**: 2027-01-01 · **Constitution**: v2.0.0

Twelve decisions. **Three are findings rather than choices** — D1, D2 and D11 — and one, D4, is a
defect in the specification found while briefing this plan and repaired in it.

---

## D1 · The static export must go, and the documentation says so rather than I do

**Finding, not a choice.** Next.js's own static-exports page lists what `output: 'export'` does
not support, under the heading that these are *"features that require a Node.js server, or
dynamic logic that cannot be computed during the build process"*. The list includes, by name:
**Cookies**, **Redirects**, **Headers**, **Rewrites**, **Proxy**, and *"Route Handlers that rely
on `Request`"*. It also states plainly: *"A static export has no Next.js server at request time"*,
and *"If you need to read dynamic values from the incoming request, you cannot use a static
export."*

A gate reads a cookie from the incoming request and redirects. **Every one of those is on the
unsupported list.** So FR-058 is not a preference about architecture; there is no version of this
feature that keeps `output: 'export'`.

Source: `https://nextjs.org/docs/app/guides/static-exports`, last updated 2026-12-02.

## D2 · The gate is `proxy.ts`, and **Middleware no longer exists under that name**

**Finding.** Next.js 16 — which this project is on, at 16.5.3 — **deprecated and renamed
Middleware to Proxy**. The version history says: *"v16.0.0 | Middleware is deprecated and renamed
to Proxy. Proxy defaults to the Node.js runtime."* Anybody writing `middleware.ts` here from
memory is writing for a version this project has already passed.

What it does is an almost exact match for what the constitution permits:

> *"The `proxy.js|ts` file is used to write Proxy and run code on the server before a request is
> completed. Then, based on the incoming request, you can modify the response by rewriting,
> redirecting, modifying the request or response headers, or responding directly."* And:
> *"Proxy executes before routes are rendered."*

Against v2.0.0: *"That decision MUST be the only thing the server contributes: it admits or it
refuses, and it MUST NOT alter, assemble, reorder or personalise what is then served."* A Proxy
that reads a cookie and either passes the request through untouched or redirects it to
`/{locale}/welcome` **contributes nothing else**. The page that is then served is the one the
build produced.

**This is the single most important design fact in the specification**, and it is why the
amendment could be written as narrowly as it was.

Two limits the documentation states and the implementation must respect:

- *"Without a matcher, Proxy runs on every request, including static files (`_next/static`)."*
  The matcher is therefore a real decision, not boilerplate, and FR-007 requires photographs and
  templates to be gated too — so the matcher must cover them and must not cover the six public
  pages.
- *"Always verify authentication and authorization inside each Server Function rather than
  relying on Proxy alone."* Nothing here uses Server Actions, and FR-004 forbids moving content
  assembly to request time, so this limit is noted and avoided rather than handled.

Source: `https://nextjs.org/docs/app/api-reference/file-conventions/proxy`, last updated
2026-12-01.

## D3 · `output: 'standalone'`, and whether pages stay pre-rendered is **verified by building**

**Decision**: `output: 'standalone'`. It *"will create a folder at `.next/standalone` which can
then be deployed on its own without installing `node_modules`"*, with *"a minimal `server.js`
file"*.

**What the documentation does not say.** It does not state that statically-generated pages stay
pre-rendered in a standalone build. It implies it — build-time environment values *"still apply
to build-time work, like prerendered pages"* — and that is an implication, not a statement.

FR-004 depends on the answer, so **phase 2 verifies it by building and counting the pre-rendered
HTML files**, exactly as spec 009 settled its `made` flag by building rather than reasoning, and
as spec 015 settled the manifest convention by running it and reading the error. If the count is
not 421, the plan is wrong and comes back rather than being worked around.

Source: `https://nextjs.org/docs/app/api-reference/config/next-config-js/output`.

## D4 · The sign-in code needs a rate limit, and **the specification did not require one**

**A defect in `spec.md`, found while briefing this plan.** FR-041 requires the code to expire and
to work once. Nothing required it to resist guessing. A six-digit code with unlimited attempts is
a million tries at a door that never locks, and an attacker does not need a particular buyer's
code — any valid one will do.

**Repaired in the specification as FR-041a, FR-041b and FR-041c**, with a line recording that
planning found it. This project records late findings rather than patching quietly; spec 013's
`catalogue-coverage` and spec 015's icon counter were both found this way.

**Decision**: eight characters from an unambiguous alphabet (no `0`/`O`, no `1`/`I`/`l`), which a
person can read from an email and type on a tablet without a mistake; **fifteen minutes**;
**five attempts per code**, after which it dies; and a throttle per email address so that asking
for codes repeatedly does not widen the window.

**Rejected**: six digits, because the alphabet is what buys the strength and shortening it to
digits trades real security for one less character of typing. A magic link only, because the
maintainer chose a code precisely so it can be read on a phone and typed on a tablet.

## D5 · Firestore for the three records

**Decision**: Cloud Firestore for entitlements, sessions and processed events.

**Rationale against the constitution's ordering** — *prefer the platform over a package, and a
package over a bespoke implementation*. The project is already a Firebase project
(`crafts-course-buildlark`) and App Hosting is a Firebase product, so Firestore is the platform
rather than an addition to it. A document write is also what makes FR-030's idempotency simple:
the processed-event record is written with the event's own identity as the document name, and a
create that collides is the duplicate, detected rather than reasoned about.

**Rejected**: a SQL database, which is a second service to run for three tiny collections; a file
in the container, which does not survive a new Cloud Run revision; and writing a store by hand,
which the constitution puts last.

## D6 · One session at a time is **one field on one document**

**Decision**: the entitlement document holds `currentSessionId`. Signing in writes a new session
id to that field. Every request's cookie carries its own session id, and the Proxy admits it only
when the two match.

**Why this shape.** FR-072's rule becomes a comparison rather than a registry to prune: there is
nothing to expire, nothing to evict, and no list that can grow. A displaced session is not
deleted — **it simply stops matching**, which is how FR-074 can tell the displaced device *why*
rather than merely refusing it: the session id it presents is a session that existed and was
superseded, which is distinguishable from one that never existed or has expired.

**Two near-simultaneous sign-ins settle rather than oscillate** because a single-document write
has one winner. The loser's device learns on its next request. Nothing retries, so nothing
ping-pongs.

**FR-076's hole is structural and is not a bug.** A device with no network makes no request, so
it cannot be told. It keeps serving what the service worker cached, which FR-046 requires, and
finds out when the network returns. No design can close this without breaking the offline clause
the constitution added.

## D7 · One narrow interface for email, one adapter behind it

**Decision**: an internal `sendEmail` interface taking a recipient, a subject and a body, with a
single adapter. The first adapter targets a transactional provider with a Node SDK; **the
maintainer creates the account and supplies the credential, so the provider is ultimately theirs
to choose**, and the interface is what makes that a one-file decision rather than a rewrite.

**Why an interface rather than calling the provider directly.** Two of this specification's
requirements cannot be tested against a real provider in CI — FR-051's *exactly one* and FR-054's
*no tracking* — and a fake satisfying the interface makes both testable. This is the seam the
plan's "what cannot be finished here" section depends on.

**What the provider sees**: an email address and a message. Nothing about what the learner does,
which FR-043 already forbids leaving the device.

## D8 · The dependency list is a decision, not a file to edit

`check-no-exfiltration.mjs` pins `ALLOWED_RUNTIME_DEPENDENCIES` to `next`, `react` and
`react-dom`. **Fifteen specifications needed nothing added to it.** This one does, and the
shorthand every brief has used — *no new dependency* — was never the constitution's rule, which
is *"Dependencies MUST be justified: prefer the platform over a package, and a package over a
bespoke implementation."*

| Added | Preferred over | Justification |
| --- | --- | --- |
| Firebase Admin SDK | Writing REST calls to Firestore by hand | The platform's own client for the platform's own store. Hand-rolled auth against Google's API is the bespoke implementation the constitution puts last |
| A transactional email client | `nodemailer` plus an SMTP account, or raw SMTP | An SMTP implementation is bespoke; the provider's own client is the package |

**Nothing is added for Wompi.** The checkout is a form; the signature is
`node:crypto`'s SHA-256; the event is a POST this application receives. A Wompi SDK would be a
package standing in front of three lines of platform.

**The pin is widened by name, in the check, with each addition's reason in a comment.** Widening
it silently would be the defect the check exists to catch.

## D9 · What the fourteen built test files walk

**Decision**: one shared module exports the built-output directory, and the fourteen files import
it instead of each computing `join(process.cwd(), 'out')`.

**Why a shared module rather than fourteen edits.** Spec 012 needed three specifications to undo
three copies of `storage()`; fourteen copies of a path is the same defect at four times the size.
It also makes FR-059 checkable: **the module refuses to resolve to a directory that does not
exist**, so a test cannot quietly walk nothing.

The directory is determined in phase 2 by building and looking, per D3, not asserted here.

## D10 · The checkout form, and how it is pinned

**Decision**: one client component holding the `<form action="https://checkout.wompi.co/p/">`,
with its hidden inputs, in one file. `check-no-exfiltration.mjs` gains a pin **by file and by
count** for `<form`, ` action=` and the absolute URL — the shape spec 011 invented for `download`
in `TemplateSheet.tsx` and spec 012 reused for `fetch(` in `public/sw.js`.

**The count is the half that matters.** Spec 011 recorded why: a second occurrence inside the
pinned file passes the file check alone.

**The integrity signature is computed on the server and handed to that component as a prop**, so
the component holds no secret and the page it sits on is still a page.

## D11 · The service worker needs one change, and it is a *subtraction*

**Finding.** `public/sw.js` is network-first and caches what it fetches. With a gate in front, a
signed-out request returns a redirect to the landing page — and a worker that cached that would
leave a paying learner with a permanent sign-in wall in their cache, which FR-050 refuses.

The fix is not new behaviour: **it is a condition on what may be cached.** Only a 200 response for
a course page is stored. A redirect, a 401 and an error are passed through and forgotten.
Network-first is untouched, which keeps spec 012's safety decision intact — three lessons declare
a blade or wire, and a corrected precaution arriving late would defeat four separate checks.

Sign-out clears the cache, which FR-049 requires and which is a `caches.delete` the worker
already has the vocabulary for.

## D12 · Cutover: one deploy, and what a person sees

**Decision**: the gate ships in the same deploy as the landing page. There is no window in which
the course is gated and nothing explains why.

**What a person browsing at that moment sees**: their next navigation is refused and they land on
`/{locale}/welcome`. Anything the service worker has already cached keeps working on their device
until it next reaches the network, which is FR-076's property showing up on the first day rather
than later.

**What cannot be undone**: pages crawled while the course was public. Honest row 22 records that
no gate retrieves a copy somebody else holds, and the landing page must not imply otherwise.

---

## Figures this plan starts from, measured rather than recalled

| | Today |
| --- | --- |
| Built pages | 415 |
| Code budget | 640 KB of 650 |
| Heaviest step | 763 KB of 780 |
| Stored course | 32.12 MB, 1,944 files |
| Unit tests | 1,710 |
| Built tests | 459, in 14 files |
| Message keys | 145 |
| Components in `src/ui/index.ts` | 25 |

## What the documentation would not tell me

- **Whether Cloud Run bills an idle service.** The billing page redirected to a URL that returned
  404 and no Cloud Run documentation was read. **No figure and no claim about idle cost appears
  anywhere in these artefacts**, and the maintainer must read it before deciding the price is
  viable. Honest row 13a already carries this.
- **Whether Firebase App Hosting supports Next.js 16 specifically.** The page says *"Next.js 13.5.x
  and higher"* and links to a support-schedule page that was not read. 13.5-and-higher includes 16
  by implication; an implication is not a statement, and phase 2 finds out by deploying.
- **Whether the Firebase Hosting frameworks path still exists.** Its documentation URL now
  redirects to a file in a GitHub repository rather than to firebase.google.com, which is a reason
  to prefer App Hosting and not a finding about deprecation.
