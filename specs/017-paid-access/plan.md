# Implementation Plan: Paid access

**Branch**: `017-paid-access` | **Date**: 2027-01-01 | **Spec**: [spec.md](./spec.md)

**Constitution**: v2.0.0, amended for this work in its own pull request, #20, merged at `aa214a1`.

## Summary

The course stops being a public static export and becomes a pre-rendered application that a
server will hand over only to somebody who has paid. The server's whole contribution is to admit
or refuse. A landing page sells one thing for one price; Wompi takes the payment on its own page;
a verified event records the entitlement and sends one email carrying a code; the code opens **one
session at a time**.

**Most of this work is repair.** Eight systems fifteen specifications built are invalidated by the
amendment, and nine requirements — FR-058 to FR-066 — name them one each.

## Technical Context

**Language/Version**: TypeScript 7.1.2 strict with `noUncheckedIndexedAccess`; Node 22.23.1.

**Primary Dependencies**: Next.js 16.5.3, React. **Two added, justified in research D8**: the
Firebase Admin SDK and one transactional email client. Nothing is added for Wompi.

**Storage**: Cloud Firestore for three collections — entitlements, sessions by way of one field,
and processed events. Learner progress stays in `localStorage` and does not move, which FR-042
and FR-043 require and the constitution now makes structural.

**Testing**: Vitest 5.1.2 with jsdom 31; a built suite over the build's pre-rendered output.

**Target Platform**: Firebase App Hosting, which its documentation says builds with Cloud Build
and serves on Cloud Run. **It requires the Blaze plan**, quoted in research D1's sources: *"make
sure it has the Blaze pricing plan enabled"*.

**Project Type**: a pre-rendered web application with a request-time gate.

**Constraints**: code ≤ 650 KB, one lesson step ≤ 780 KB, both measured today at 640 and 763.
Offline access to what a paying learner has opened is a constitutional obligation, not a feature.

**Scale/Scope**: 415 pages becoming 421; 19 lessons, 304 steps, 259 photographs, 32.12 MB.

## Constitution Check

| Principle | How this work stands |
| --- | --- |
| I · Content-Engine Separation | Untouched. `src/core`, `src/engine` and `src/content` are expected to have **empty diffs**. The gate lives above them and knows nothing about fondant |
| II · English codebase, bilingual interface | Every new string goes through the i18n layer with both halves required. The landing page is the largest block of new content text this project has added outside a lesson |
| III · Spec-driven, one PR per spec | One branch, one pull request. The amendment went first and alone, which this principle required |
| IV · Tested before merge | Both gates green at every commit. Honest row 1 records what no gate can reach |
| V · Secrets never enter the repository | **Four credentials now exist where there were none.** Only the public key may ship. V already said a third-party key "MUST be called from a server route or server action", so it needed no amendment — but it stops being satisfied by there being nowhere to put a secret |
| VI · Honest and safe instruction | A page that asks for money is where the anti-urgency clause stops being theoretical. FR-013 to FR-017, FR-055 and FR-077 carry it |
| Stack (amended) | **The whole design turns on one sentence.** Proxy admits or refuses and contributes nothing else; pages stay built at authoring time. Research D2 |
| Paid access (new) | FR-019 to FR-034 and FR-045c to FR-045f are this section written as requirements |

**No violation requires justification, and no second amendment is needed.** Research D2 is the
reason: Proxy's documented behaviour — run before routes are rendered, redirect or respond — is
admitting or refusing and nothing more.

## Project Structure

```text
specs/017-paid-access/
├── spec.md · plan.md · research.md · data-model.md · quickstart.md
└── contracts/paid-access.md

src/
├── core/ engine/ content/   # expected EMPTY against the merge base
├── ui/                      # landing, sign-in, payment-result and displacement components
├── app/
│   ├── (entry)/             # unchanged: still chooses a language, still links no manifest
│   └── (localised)/[locale]/
│       ├── welcome/ sign-in/ payment/   # the three new public pages
│       └── api/wompi-event/             # the event receiver
├── access/                  # NEW: entitlements, sessions, codes, the store's seam
└── proxy.ts                 # NEW: the gate

tests/
├── unit/ integration/
├── built/                   # fourteen files repointed through one shared module
└── access/                  # NEW: the gate, the verifier, the code, against fakes
```

**Structure Decision**: `src/access` is a new top-level layer because the existing four cannot
hold it. It may not import `src/ui` or `src/content`; `src/app` composes it. A dependency-cruiser
rule, **R9**, enforces that, in the shape R7 and R8 already use for `tools`.

## Phases

One commit per phase. **Both gates green at every commit.** The gate and its repairs come before
the purchase: a phase that took money before the door refused anybody would be selling entry to a
room with no door.

| # | What lands | Why here |
| --- | --- | --- |
| 1 | Roadmap row, `"017"` budget entry, placeholder to 018 | `check-imagery-budgets.mjs` names the file that lacks a row |
| 2 | **`output: 'standalone'`, and the built suite repointed through one shared module** | Research D3 is verified by building and counting. **If the count is not 421 the plan is wrong and comes back** |
| 3 | `src/access`, rule R9, the store behind its seam, the code, the session comparison — all against fakes | Everything testable with no account, no credential and no billing |
| 4 | **`proxy.ts`, the gate, the three public pages, sign-in, displacement** | The door refuses. The course is private. Nothing is for sale yet |
| 5 | The worker's subtraction, both manifests re-checked, the eight repairs closed out | Research D11. Offline survives the gate |
| 6 | The landing page's content, both halves | The largest block of new content text outside a lesson |
| 7 | The checkout form, the integrity signature, the event receiver, idempotency, the email | The purchase, on a door that already refuses |
| 8 | Measurements, refusals, records | Where the figures are taken and the findings written |
| 9 | The maintainer's own work, by hand | Accounts, credentials, billing, deployment, legal text |

## What cannot be finished here, and is nobody's oversight

**Four things need a person with accounts and billing, and no amount of care in phases 1 to 8
produces them.** They are listed as phase 9 rather than discovered during implementation.

| | Why an agent cannot do it |
| --- | --- |
| A Wompi merchant account and its four credentials | Creating a merchant account is an identity and banking relationship |
| A transactional email provider account and its credential | Same, plus a sending domain to verify |
| **The Blaze plan on the Firebase project** | Enabling billing is a payment instrument. App Hosting's documentation requires it in so many words |
| Firestore enabled, and the three secrets placed in the secret store | Console work against a billed project |

**I am also forbidden from reading `.env` and will not, by any route.**

Every phase from 1 to 8 is therefore designed to go green **with no credential present**: the
store, the email sender and the clock are behind seams a fake satisfies, and the tests drive the
fakes. What this buys is that the work is reviewable and correct before money is in the path.
What it does not buy is any evidence that the real services behave as their documentation says —
honest row 1, and rows 2 to 7.

## What the gates will not catch

The specification carries thirty-four rows. **Eight more, found by planning rather than by
writing requirements.** Forty-two.

| # | What is not established | Who would have to establish it |
| --- | --- | --- |
| 35 | ~~That pre-rendered pages stay pre-rendered under `output: 'standalone'`.~~ **SETTLED in phase 2 by building**: `.next/server/app` holds 415 pre-rendered HTML files, the build log marks them `● (SSG) prerendered as static HTML`, and both budgets are unmoved at 640 KB of 650 and 763 KB of 780. The documentation still does not state it; this repository now does | — |
| 36 | That Firebase App Hosting supports Next.js 16. The docs say "13.5.x and higher" and link to a support schedule that was not read | A person, by deploying |
| 37 | Refusal 1 fails naming the address served | **It PASSED: nothing asserted the matcher** | Excluding `es/lesson` from `config.matcher` leaves every Spanish lesson public with no gate in front of it, and all eighteen gate assertions stayed green — every one of them calls `proxy()` directly, which is the gate's behaviour *given* that it ran. The matcher is compiled and asked of each path now, and refusal 1 fails naming `/es/lesson/basic-shapes` |
| 38 | Refusal 4 passes; nothing in C1 compares WHICH page came back | **Refusal 2 passed for the same reason, and one assertion closed both** | A null `location` and a 200 say the gate did not redirect; they do not say it passed the request through. Returning a body and rewriting to a different pre-rendered page both have them. `NextResponse.next()` sets `x-middleware-next: 1` and nothing else — established by asking it, not assumed — and that one header is the test of v2.0.0's sentence |
| 39 | Refusal 9 fails | **It HUNG**, and a hang is worse than either colour | The assertion walked `MAX_ATTEMPTS - 1` wrong guesses, so its loop bound came from the constant it was checking; `Number.MAX_SAFE_INTEGER` made it run nine quadrillion times. **A guard whose bound is taken from the thing it guards cannot catch that thing being removed.** The range is asserted on its own, first, and it now fails in milliseconds naming the number |
| 40 | Refusal 16 fails | **It PASSED: nothing refused a card field** | The constitution says card details never enter this application. `<input name="card-number">` in the buy form passed the entire gate. The new pattern asks what an **attribute** looks like, because its first version fired on `className="card"` on five pages — `className` contains `name`, and it was case-insensitive. **The tenth time a check here could not tell one ordinary thing from another** |
| 41 | Refusal 22 passes, and the allowance is a list of names rather than a rule | **It passes, and there is NO allowance to be a list** | Deviation 33 settled that none was needed. The demonstration is worth more than the prediction: a value shaped exactly like a live credential shipped into `served/en/welcome.html` and four other files, and the check reported *"No local env value appears in either surface"*. It compares against the local `.env` and nothing else, which its own header states |
| 42 | Refusal 17 fails, naming the bundle | **The build SUCCEEDED and `check-budgets.mjs` named the chunk** | Next.js polyfilled `node:crypto` into the browser rather than erroring, and a whole SHA-256 landed in the client bundle: **1069 KB of 650, over by 419**, largest chunk named. The budget did a security job it was not written for. `check-no-secrets.mjs` passed, for refusal 22's reason — so **the secret-in-the-browser half is uncovered while no credential is present**, and belongs to phase 9 |
| 43 | Refusal 20 fails at `built-pages`' assertion 27 | **It failed at the TYPE CHECKER** | Moving `lesson/` to `lessons/` stopped the build with `Cannot find module '…/lesson/[lessonId]/step/[position]/page'`, so the build never produced an output and assertion 27 never ran. The guarantee holds; the mechanism is not the one the contract named |
| 44 | *(not anticipated)* | **My own FR-056 assertion missed a percent-encoded address** | Refusal 3 put `buyer@example.com` into the refusal's query string, where it arrives as `buyer%40example.com`, so `not.toContain('@')` saw nothing wrong. It was caught by the parameter COUNT instead — the weaker of the two, which would have gone quiet the day a second legitimate parameter arrived. It decodes first now |
| 45 | T111: about 145 message keys | **211**, which is 66 added | The figure in the tasks file was the count *before* this specification. Spec 014 recorded the same shape of error in the opposite direction, at 109 against a stated 118 |
| 46 | Both budgets hold or are raised | **The code budget FELL, 640 KB to 622 KB of 650** | No specification here has reduced it before. Deviations 25 and 26 record how |
| 47 | Honest rows 13 and 13a: neither figure is known to this repository | **Both were read on 2027-01-01, and 13a was WRONG IN THE DIRECTION OF PESSIMISM** | Wompi Plan Avanzado is **2,65% + $700 + IVA**: $1,148 on $10,000 COP, **11.5%**, leaving $8,852 — row 13 is vindicated exactly, since the **$700 fixed part alone is 7% of this price**. App Hosting, however, defaults to `minInstances: 0` and **scales to zero**, so idle serving bills nothing; 13a assumed a monthly floor there is none of. **The rows are left as written** — they recorded what was known when the specification was compiled, and falsifying a record is not a correction. The figures are in `docs/PENDING-REVIEW.md` T121 and T122, which is where somebody looking for them will be |
| 48 | *(not anticipated)* | **Firestore was created in DATASTORE MODE and would not have worked at all** | The Firebase SDKs do not support Datastore mode; `firebase-admin` talks only to Native, so the adapter could never have connected. It was caught before any code was written because the mode was asked for rather than assumed, and switched with `gcloud firestore databases update --type=firestore-native` — **allowed only while the database is empty**, which a brand-new one is. Fifteen minutes later it would have been a defect with data behind it |
| 49 | *(not anticipated)* | **A phase 3 assertion was FLAKY AT 11.90% and vacuous in its other half** | `session.test.ts` decoded a session identifier and asserted the text held no `@`. Thirty-two random bytes contain 0x40 — the byte for `@` — in **11,901 of 100,000** identifiers measured, against the 11.77% that 1 - (255/256)^32 predicts, so it failed the gate on its eighth run having passed seven times by luck. Its other half asked whether a base64url string contained an address, which **cannot fail**: the alphabet is A-Za-z0-9-_ and an address carries `@` and `.`. Replaced by two deterministic assertions that catch what FR-049 is actually about — the address ENCODED, caught by comparing against the address itself, and the identifier DERIVED from it, caught by asking the same address twice. Twelve consecutive runs green |
| 50 | *(not anticipated)* | **Three of spec 013's by-hand records were OVERWRITTEN by edits meant for this specification** | `docs/PENDING-REVIEW.md` numbers each specification's tasks from its own sequence, so **T117, T118 and T119 exist twice in the file**. Three edits keyed on the identifier alone found spec 013's rows first and replaced them — silently, because nothing reads that file. Caught only when a count for the pull request body disagreed with what the section showed. Spec 013's rows were recovered from `91704b3` and the section is now **byte-identical** to before the damage, confirmed by `diff`. **An edit to that register must be scoped to its section**, never to an identifier |
| 37 | **That idle Cloud Run capacity costs nothing.** The billing page would not load. **No claim about it appears anywhere in these artefacts** | The maintainer, reading it, before believing the price viable |
| 38 | That the Proxy matcher covers every gated asset and none of the six public pages. A matcher is a regular expression over paths, and nothing here enumerates what it must and must not match | A person, requesting a photograph signed out |
| 39 | That a fake satisfying the email seam behaves as the real provider does. Every email assertion in phases 1 to 8 is against a fake | A person, with an account |
| 40 | That Firestore's rules refuse a direct client read. The store is reached from the server, and nothing in this repository configures or tests the rules | A person, in the console |
| 41 | That the integrity signature is accepted by Wompi. It is SHA-256 over a concatenation and a test can only prove the code agrees with the test | A person, with a sandbox purchase |
| 42 | ~~That this plan's phase 2 is possible at all.~~ **It was, and phase 2 found four things reasoning would not have**: the 415/415 coincidence of two different memberships, a fifteenth file whose sandbox went invisible, a copy that deleted what it had copied while reporting success, and prose counted as code for the seventh time. **Every one of them was found by running something** | — |

## Tests that must pass untouched

Against `git merge-base HEAD origin/main`, **never local `main`** — spec 016 corrected a wrong
claim about exactly that in two live files.

**Expected empty**: `progress-store`, `checkpoint-answers`, `gallery-store`,
`storage-single-reader`, `storage-keys-known`, `momentum-figures`,
`optional-fields-documented` (**the eleventh consecutive specification** adding no optional
field), `real-content`, `design-entries`, `player-surface`, `template-files`.

**Most of `tests/built/` cannot be**, and that is the largest single risk in this work. Fourteen
files change in one way — the directory they walk, through one shared module — and a change
beyond that is a finding. Named in advance:

| Test | Predicted change |
| --- | --- |
| All fourteen built files | The import of the built directory. **Nothing else** |
| `built-pages` | 415 → 421, and the six new addresses listed |
| `manifest` | Nothing. Spec 015's `out/index.html` assertion must still hold, on the new directory |
| `accessibility`, `no-dead-ends` | Nothing: they walk whatever is there, and will pick the three new pages up |
| `site-navigation` | Nothing. The four destinations are unchanged and the new pages carry no navigation |

**A fifteenth file changing, or a fourteenth changing for a second reason, is a finding** —
recorded in the deviations table with its reason, never absorbed.

## Deviations from this plan

*Recorded during implementation.*

| # | What the plan said | What was done | Why |
| --- | --- | --- | --- |
| 1 | T007 counts the pre-rendered pages and **expects 421** | It counted **415**, and that is the GO | The six new addresses do not exist until phase 4. **415 *unchanged* is stronger evidence than 421 would have been**, because it shows the hosting change alone moved no page. The task was wrong, not the build |
| 2 | The fourteen built files change in one way, "the directory they walk" | They do — but the directory had to be **assembled**, by a new script | A standalone build scatters the output across three places and, by its own documentation, "does not copy the public or .next/static folders by default". There was no directory to repoint at until one was built |
| 3 | *(not anticipated)* | `out/` became **`served/`**, not a renamed `out/` | A reader who saw `out/` would think this is still a static export. A name that misleads is the defect six checks here have been caught by. The cost was nineteen edits |
| 4 | *(not anticipated)* | **415 in both places was a coincidence of two different memberships** | `out/` held 413 addresses plus `404.html` and `_not-found.html`. `.next/server/app` holds the same 413 plus `_not-found.html` and `_global-error.html`, with `404.html` moved to `.next/server/pages`. **A check comparing only totals would have reported no change while one page left and another arrived.** The 404 is copied back by name and `500.html` is not |
| 5 | `accessibility` and `no-dead-ends` change **nothing** | Both needed a second edit | Spec 012 excluded the framework pages **by name**, and the names were the full paths `out/404.html` and `out/_not-found.html`. Deriving them from the directory keeps the by-name shape refusal 11 established |
| 6 | Each built file changes in one place | `template-print` changed in **five** | It names the directory inline rather than through a constant. Still one *reason*, five places |
| 7 | *(not anticipated)* | **A fifteenth file changed**: `tests/unit/check-no-generation.test.ts` | It is not a built test, so it was not on the list of fourteen — but it **fabricates** the directory the script walks, so the rename made its sandbox invisible and **the script reported a clean pass over nothing**. Exactly the failure `served-output.mjs` exists to prevent, found in the one place nobody was watching |
| 8 | *(not anticipated)* | **My own check counted `cpSync(` inside a comment** | The assembler's guard found the call in the very comment explaining why there is no such call. **The seventh time in this project that prose could not be told from code**, and the first where the check and the prose were written in the same hour |
| 9 | *(not anticipated)* | **The first `copyTree` deleted every page it had just copied** | It cleared its target, and `public/` is copied into the served *root*. The run then printed `415 pages … 269 files in all` — **a line that contradicted itself, and the only evidence, because nothing failed.** It is an assertion now: the total must account for the parts |
| 10 | *(not anticipated)* | `cpSync(…, { recursive: true })` **kills this process silently with status 127** | No stack trace, no output, on a large source. Copying file by file works. Separately, copying over a file left by an earlier run failed with `unlink` reporting errno 0 and the message *"The operation completed successfully"* — an error that says it is not one |
| 11 | research D6: one session at a time is **one field on one document** | It is **two** | With one field a displaced session stops matching because the field it matched was overwritten, leaving nothing to recognise — so a device that *was* signed in is indistinguishable from one that never was, which is exactly the difference FR-074 exists for. `previousSessionId` buys it without a fifth credential. **Its limit is stated rather than discovered**: only the most recent displacement is recognisable |
| 12 | data-model.md §3: **five** session states | **Four** are distinguishable by a server | Its fourth row is "signed out here, cookie absent". A browser with no cookie is a browser with no cookie: the thing that would tell a device that deleted its session from one that never had one **is the thing that was deleted**. A fifth variant would have been a branch nothing could produce — what spec 002 deleted `W-UNREACHABLE` over. The device may still remember and go to the sign-in page; that is the device knowing, not the server |
| 13 | data-model.md §2: removal keeps the document and **loses `email`** | Removal **moves the proof and deletes the document** | The entitlement's document is *named by the address*, which is what made it tidy. A document named `someone@example.com` still holds that address after every field inside it has been blanked, so "keep the document, clear the address" **keeps the address in the one place nobody thinks to look** and FR-045c would have been satisfied in form and broken in fact. The proof now lives in a record named by the payment |
| 14 | T030: add **two** dependencies in phase 3 | **None added. The decision goes to the maintainer** | `firebase-admin@14.7.0` declares `engines.node >= 22` and installs anyway fail: its transitive `@firebase/util@1.15.4` requires **`>= 24.12.0`**, where `1.15.3` required `>= 20`. This project's floor is **22.22.2**, set by jsdom 31 and enforced by `engine-strict`. The three ways out — pin the transitive dependency, raise the whole project's Node floor, or write Google's auth by hand, which the constitution puts last — are **not an implementation detail**, and nothing was installed. `package.json` and `package-lock.json` are untouched |
| 15 | D8: an **email client** is added, preferred over SMTP | **Nothing will be added for email either** | The constitution's ordering is *platform, then package, then bespoke*. A provider's REST API reached with the platform's own `fetch` is the PLATFORM, which D8 skipped straight past. It also avoids naming a vendor the maintainer has not chosen, and `fetch(` already has an established pin-by-file-and-count |
| 16 | `player-surface` passes **untouched** | It **fails, and updating it is the point of it** | Its own comment says so: "Updating this list is the point of the test — loosening it to a length or a subset would destroy the only thing it does, which is to make adding a component a decision somebody writes down". `GateNotice` is the twenty-sixth, and the first that renders nothing for a learner who has paid |
| 17 | `src/core`, `src/engine` and `src/content` have **empty diffs** | `src/core/content` and `src/engine` do. **`src/core/i18n/keys.ts` and both catalogues cannot** | Obvious in hindsight: every specification that adds a user-facing string touches the key list and both halves. The claim was true of the CONTENT MODEL and was written as though it were true of all of `core`. 145 keys became **171** |
| 18 | T009: raise `built-pages`' count from **415 to 421** | **It was not raised, and that is the stronger result** | The file walks `{locale}/lesson` and `{locale}.html` only. The three new pages sit outside `lesson/`, exactly as spec 011's project page does — and spec 011 recorded that an unchanged formula **is the guard**: it proves no existing address moved. T009 assumed a grand total it does not hold |
| 19 | Each built file changes in one way, the directory | **Six also had a stale failure message** | `out/ is missing`, `must exist in out/`, `out/sw.js is absent` — the sentences a person reads when something breaks, naming a directory that no longer exists. Same one reason, several places. Historical prose is left alone |
| 20 | *(not anticipated)* | **`check-no-exfiltration.mjs` never stripped comments, and `CLAUDE.md` has said since spec 012 that every counting check does** | Spec 012 fixed the three whose prose had already bitten and this one was not among them, because every pattern was at zero and no comment happened to contain one. The sign-in page's own header explains that forms are pinned — so the pin counted **four** forms on a page with two. **The eighth time prose could not be told from code, and the second inside this specification** |
| 21 | *(not anticipated)* | **The code budget has 4 KB left** | 640 KB of 650 before, **646 KB of 650** after. The gate, one component and three pages cost 6 KB. Phase 7 adds a checkout component. The heaviest step is unmoved at 763 KB of 780. **Not raised here**: the documented way is to raise it in the same commit as the change that needs it, saying what grew |
| 22 | C6 is checked by inspecting `public/sw.js` | **The worker is LOADED AND RUN**, in `tests/unit/service-worker.test.ts` | Spec 012 recorded as a fact that "no gate in this project runs the service worker". Inspection could not settle this phase's question, which is a distinction between two SUCCESSFUL responses — one fetched, one followed from a redirect — and reading a file cannot show which branch draws it. `self`, `caches` and `fetch` are handed in; the fetch handler is captured; requests go through it. **Twelve assertions. Proven load-bearing**: dropping `!response.redirected` fails two of them, one naming *the gate's refusal was stored under the lesson's own address*. It is still not a browser — `redirected` is set by the fake, so what is proven is that the worker BRANCHES on it |
| 23 | FR-049 is cleared by the page | **It is cleared by the WORKER, and that is complete rather than a gap** | A server has no reach into Cache Storage, and a page with no scripts has none either. The worker watches for a successful response from `/api/sign-out` and deletes its own store — **if there is no worker there is no cache to clear**, so the two facts are only ever both true in the same place. A failed sign-out keeps the store, which is asserted |
| 24 | *(not anticipated)* | **The code budget has 2 KB left**: 640 KB of 650 before this specification, 646 after phase 4, **648 after phase 5** | 8 KB for the gate, one component, five pages, two handlers and 29 message keys. Phases 6 and 7 both add more. Spec 012 measured that the spread across the whole application is 8 KB and the rest is the framework, so there is no reduction here to find — the decision is to raise it **once, in phase 8, with the figure and the reason**, never quietly to make a build pass |
| 25 | The code budget would have to be raised | **It was NOT, and there is more headroom now than when this specification began** | `src/app/(entry)/page.tsx` was a `'use client'` component calling `catalogueFor` for BOTH locales, to render two links and two short sentences — so both complete catalogues, **202 keys twice**, sat in every page's JavaScript. Resolving them on the server and leaving only the redirect in `EntryRedirect` took code from **656 KB to 622 KB of 650**, and two chunk files with it |
| 26 | *(not anticipated)* | **Spec 012 went looking for exactly this reduction and missed it** | Its note states that the spread across the application is 8 KB, that the only chunk holding a storage key is 39 KB, and that "the only way to make that number fall would be to change what is measured". The chunk was searched for a storage KEY and not for a SENTENCE. Found by grepping a chunk for a line of the landing page's own prose and finding a spec 014 string beside it |
| 27 | T061: one way to proceed to payment lands in phase 6 | **It lands in phase 7, with the checkout it leads to** | Phase 4 shipped the workshop page in the same phase as the navigation that points at it, because a control leading to a page that does not exist is worse than no control. A buy button landing on a page that says *we do not know yet* having charged nothing is that defect with money attached |
| 28 | T058: the placeholder fails a check | **It fails a DEPLOY, not `npm run check`** | FR-012b says the page may not be **published** with one. Failing the build gate would have left this specification unable to commit a single phase, which is how a placeholder gets quietly removed instead of quietly answered. `scripts/check-no-placeholders.mjs` sits between `npm run build` and `firebase deploy`, and refuses naming **both pages and the marker**. Confirmed by running it: *served/en/welcome.html still shows TODO(WITHDRAWAL_DAYS) to a learner* |
| 29 | *(not anticipated)* | **`PluralBase` was a hand-written union of five, and is derived now** | A second list of the same facts. Two mistakes were representable: a base whose forms exist but whose name nobody added, and a member with no forms anywhere. Deriving it from `MESSAGE_KEYS` removes both — and the second needed **no test**, which was the surprise: `resolve.ts` annotates `` `${base}.other` `` as `MessageKey`, so a `.one` with no `.other` fails to compile. Confirmed by deleting one and watching `resolve.ts:52` name it. A test asserting the pairing would be a test that cannot fail |
| 30 | *(not anticipated)* | **Two of my own new assertions were wrong, in the two ways this project keeps finding** | *No digit in a welcome string* caught **`A4`**, a paper size — the ninth time a check here could not tell an ordinary name from the thing it looks for. And *no `aria-label`* failed on this page's own six sections, because **`aria-labelledby` contains it as a substring**. Narrowed to a digit not preceded by a letter, and to a `<nav` landmark |
| 31 | T064: the buy form posts to `https://checkout.wompi.co/p/` with five hidden inputs | **It posts to this course, and a handler signs a fresh reference and redirects** | The documented form **cannot work on this page**. FR-004 keeps the landing page PRE-RENDERED, so a reference baked into those bytes is the same reference for every buyer who ever presses the button, and the signature beside it signs that one reference. `method="GET"` puts a form's inputs in the query string, so a 303 to the same address with the same parameters is the SAME REQUEST. Three dividends: the public key never reaches a browser, the signature is per attempt rather than per build, and there is no client component |
| 32 | T064: one **client** component | **It is a server component** | Every value is known by the time it renders, it holds no state, and a plain form submits with no JavaScript. `'use client'` would have put it in the shared bundle for nothing — the mistake phase 6 had just spent a commit undoing |
| 33 | T067: give `check-no-secrets.mjs` an allowance for the public key **by name** | **No allowance was added, and one must not be** | Because the redirect is server-side, the key travels in a `Location` header at request time and lands in no built file; it is not `NEXT_PUBLIC_` either, so nothing inlines it. An exemption that exempts nothing today is a hole waiting for a value somebody puts there tomorrow. The reason it is unnecessary is a property of the design that a future change could quietly remove, **at which point this check firing is the thing that should happen**. Recorded in the script itself |
| 34 | *(not anticipated)* | **The welcome email cannot be in the buyer's language** | FR-053 asks for it. A purchase carries NO LOCALE: the provider reports an address, an amount and a reference and nothing about what language the buyer was reading. It goes out in `DEFAULT_LOCALE`, which is Spanish. Stated in `welcome-email.ts` rather than implied to be met |
| 35 | The welcome always carries a code | **It may not, and says what to do instead** | `requestCode` throttles to three an hour per address, which guards a short code against guessing — and a buyer who has just paid is not that. Rather than give the purchase its own issuance path around the throttle, which would be a second home for the expiry rule, the welcome goes out either way. Two whole sentences, never one assembled from halves |
| 36 | *(not anticipated)* | **No built test can cover the buy request** | The control renders only when the credentials are present, and they are absent in every environment a gate runs in — so the built bytes carry `buy.notAvailable` and no form. Correct behaviour, and it leaves the request unexamined by anything walking `served/`. `tests/access/buy-request.test.ts` walks the handler instead, with values invented in that file |

## Complexity Tracking

*No constitutional violation requires justification. `src/access` is a fifth layer and is
governed by a new rule rather than by an exception.*
