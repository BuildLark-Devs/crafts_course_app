# Tasks: Paid access

**Spec** [spec.md](./spec.md) · **Plan** [plan.md](./plan.md) · **Research** [research.md](./research.md)
· **Data model** [data-model.md](./data-model.md) · **Contracts** [contracts/paid-access.md](./contracts/paid-access.md)
· **Quickstart** [quickstart.md](./quickstart.md)

**Branch** `017-paid-access`, cut from `main` at `aa214a1`, which carries **constitution v2.0.0**.

**0 images, $0.00. Nothing generates and `imagery:generate` is never run.**

**No task in phases 1 to 8 may require a Wompi account, an email provider account, the Blaze plan
or Firestore.** Those are phase 9 and they belong to the maintainer. **No task may deploy**:
`npm run deploy` makes 415 public pages private in one go, which is the maintainer's decision.
**No task reads `.env`**, and no task prints, logs or asserts a credential's value, its length or
a prefix of one.

One commit per phase. `npm run check` at the end of every phase; `npm run check:built` from phase
2 onwards. **Never commit on a red gate.** Restore after a refusal **from a backup copy** and
verify with `git diff --stat` — `git checkout -- <file>` restores to `HEAD` and has destroyed
uncommitted work in this project twice.

---

## Phase 1 · The roadmap and the budget

- [X] T001 Move `### 017 · Create your own designs` to `### 018` in `docs/ROADMAP.md`, keeping its body, and rewrite its pointer line to record that it has now been **renumbered three times** — 015 → 016 → 017 → 018 — saying plainly that reserving a number for work nobody has specified reserves nothing and costs an edit every time.
- [X] T002 Add `### 017 · Paid access` to `docs/ROADMAP.md` above it, with goal, scope, **Imagery 0 images $0.00** and a depends-on line naming constitution v2.0.0.
- [X] T003 Add `"017": { "images": 0, "usd": 0 }` to `imagery/budgets.json`, keeping the roadmap total at **283 images and $2.83**.
- [X] T004 Run `npm run check` and confirm `check-imagery-budgets.mjs` reports seventeen budgets against seventeen rows. Commit phase 1.

---

## Phase 2 · The static export goes, and this is a GO/NO-GO

**This phase decides whether the plan is possible.** Research D3 rests on an implication the
Next.js documentation does not state: that statically generated pages stay pre-rendered under
`output: 'standalone'`. FR-004 depends on it, and honest rows 35 and 42 record that nothing but
building can settle it.

- [X] T005 Replace `output: 'export'` with `output: 'standalone'` in `next.config.ts`, and rewrite the comment that cites **constitution v1.2.0**, which the amendment falsified, to quote v2.0.0's sentence instead.
- [X] T006 Run `npm run build` and **find where the pre-rendered HTML lands**. Record the directory and the file count in the phase-2 commit message.
- [X] T007 **GO/NO-GO.** Count the pre-rendered pages. **Expect 421.** If it is 421, continue. **If it is not, STOP AND REPORT — do not work around it.** A standalone build that renders per request would mean the gate cannot be built as designed, and the plan comes back rather than being bent.
- [X] T008 Create `tests/built/built-output.ts` exporting the built directory, and make it **throw with the path it looked for** when that directory does not exist, so that no built test can pass having examined nothing. This project has been caught by that four times.
- [X] T009 [P] Repoint `tests/built/built-pages.test.ts` at the shared module and raise its count from **415 to 421**, listing the six new addresses.
- [X] T010 [P] Repoint `tests/built/manifest.test.ts`, keeping spec 015's assertion that the entry document links **no** manifest, which must still hold.
- [X] T011 [P] Repoint `tests/built/accessibility.test.ts`, `no-dead-ends.test.ts` and `offline.test.ts`.
- [X] T012 [P] Repoint `tests/built/precaution-order.test.ts`, `template-print.test.ts` and `design-library.test.ts`.
- [X] T013 [P] Repoint `tests/built/checkpoint-pages.test.ts`, `final-project.test.ts` and `site-navigation.test.ts`.
- [X] T014 [P] Repoint `tests/built/unit-pages.test.ts`, `no-ring-before-mount.test.ts` and `checkpoint-questions.test.ts`.
- [X] T015 Repoint `scripts/check-budgets.mjs`, `check-no-secrets.mjs` and `check-no-generation.mjs` at the new output, keeping each one's "what I examined" line so a gate that scanned nothing still says so.
- [X] T016 Confirm that **exactly fourteen** built test files changed and that each changed in **exactly one way** — the directory — except `built-pages`, which changed in two. **A fifteenth file changing, or a fourteenth changing for a second reason, is a finding**: record it in `plan.md`'s deviations table and never absorb it.
- [X] T017 Run `npm run check` and `npm run check:built`. Commit phase 2, with the measured directory and page count in the message.

---

## Phase 3 · The access layer, against fakes (US2)

**Goal** Everything that decides who may enter, built and tested with no account, no credential
and no billing. **Independent test**: the whole phase goes green on a machine that has never
heard of Wompi.

- [X] T018 Create `src/access/` and add dependency-cruiser **rule R9** to `.dependency-cruiser.cjs`: `src/access` may import `src/core` only, and nothing in `src/ui` or `src/content` may be reached from it — the shape R7 and R8 already use for `tools`. A gate that knew what a lesson was would be a gate with an opinion about what it admits people to.
- [X] T019 [P] [US2] Define the store seam in `src/access/store.ts`: reading and writing an entitlement, a sign-in code and a processed event, and nothing else. No Firestore import in this file.
- [X] T020 [P] [US2] Define the email seam in `src/access/email.ts` as `sendEmail(to, subject, body)` and nothing more. Research D7: two requirements — FR-051's *exactly one* and FR-054's *no tracking* — are testable only because this seam exists.
- [X] T021 [P] [US2] Define the clock seam in `src/access/clock.ts`, so that expiry and throttling are testable without waiting.
- [X] T022 [US2] Implement `src/access/entitlement.ts` over the store seam. Quote this table from `data-model.md` verbatim in its header, including that **after removal** the document keeps `grantedAt`, `reference`, `amountInCents` and `forgottenAt`, and loses `email` and `currentSessionId`.
- [X] T023 [US2] Implement `src/access/code.ts`: **eight characters from an alphabet with no `0`/`O` and no `1`/`I`/`l`**, fifteen minutes, **five attempts**, throttled per address. Store a hash and **never the code** — a store that held codes would be a store that hands out access.
- [X] T024 [US2] Implement `src/access/session.ts` as the five-state comparison, quoting the table from `data-model.md` verbatim: never signed in, signed in here, **displaced**, signed out here, no entitlement. **One field on one document, never a registry.**
- [X] T025 [US2] Make `displaced` distinguishable from `never signed in` in the returned value, because FR-074 requires the displaced device to be told **why**, and a cookie holding a session that *was* current is distinguishable from one that never was.
- [X] T026 [P] [US2] Write fakes for the three seams in `tests/access/fakes.ts`.
- [X] T027 [P] [US2] Test the code: works once, dies after five wrong attempts, throttles repeated requests, and the store never holds the code. Contract C3, assertions 9 to 12.
- [X] T028 [P] [US2] Test the session: all five states, and that two near-simultaneous sign-ins settle on one winner without oscillating. Contract C2, assertions 5 to 8.
- [X] T029 [P] [US2] Test the entitlement: removal deletes the person and keeps the purchase proof. FR-045c to FR-045e.
- [ ] T030 [US2] **CARRIED TO PHASE 9, AND IT IS NOT AN IMPLEMENTATION DETAIL.** `firebase-admin@14.7.0` declares `engines.node >= 22` and still fails to install: its transitive `@firebase/util@1.15.4` requires **Node >= 24.12.0**, where `1.15.3` required >= 20. This project's floor is **22.22.2**, set by jsdom 31 and enforced by `engine-strict`. The ways out are to pin the transitive dependency, to raise the whole project's Node floor, or to write Google's authentication by hand — which the constitution puts last. **Nothing was installed and `package.json` is untouched**; the choice is the maintainer's, as T143 below.
- [X] T031 Run `npm run check` and `npm run check:built`. Commit phase 3.

---

## Phase 4 · The door refuses (US1, US2)

**Goal** The course is private and a person who has paid can get in. Nothing is for sale yet.
**Independent test**: sign in with an entitlement written by hand and walk the course; then sign
out and confirm every course address refuses.

- [X] T032 [US1] Write `src/proxy.ts`. **Not `middleware.ts`** — Next.js 16 deprecated and renamed Middleware to Proxy, and `proxy.ts` defaults to the Node runtime. Put that fact in the file's header so the next person does not write for a version this project has passed.
- [X] T033 [US1] Write the matcher so it covers every course page **and the photographs and templates under them**, which FR-007 requires, and none of the six public pages. The documentation warns that without a matcher Proxy runs on every request including `_next/static`, so this is a real decision and not boilerplate.
- [X] T034 [US1] Make the gate **admit or refuse and nothing else**. Quote v2.0.0's sentence in the file: *"That decision MUST be the only thing the server contributes: it admits or it refuses, and it MUST NOT alter, assemble, reorder or personalise what is then served."*
- [X] T035 [US1] Refuse to `/{locale}/welcome`, without disclosing whether the requested address exists. FR-005.
- [X] T036 [P] [US1] Add the message keys for the three new pages to `src/core/i18n/keys.ts` and both catalogues, each half required.
- [X] T037 [P] [US1] Build `/{locale}/welcome` as a page that renders with no session and **works with no scripts**, since it is the only page a stranger sees and a blank page sells nothing. FR-018. Content comes in phase 6.
- [X] T038 [P] [US2] Build `/{locale}/sign-in`: ask for an address, send a code, accept the code. The reply must be **the same whether or not that address has an entitlement**. FR-040.
- [X] T039 [P] [US1] Build `/{locale}/payment` with its three honest states — approved, declined and **not yet known** — and never present the third as either of the others. FR-026.
- [X] T040 [US2] Tell the device that has just signed in that it closed a session elsewhere. FR-073.
- [X] T041 [US2] Tell the displaced device **why** it was closed and offer it the way back. Being signed out with no explanation is indistinguishable from a fault. FR-074.
- [X] T042 [US2] Confirm displacement leaves the learner's progress on the displaced device untouched. FR-075, and this is the one place in the specification where something is taken away from somebody who has paid.
- [X] T043 [P] [US1] Test the gate against the built output: a course page refused with no session; served **byte-for-byte** with one; the six public pages served either way; a lesson photograph refused. Contract C1, assertions 1 to 4.
- [X] T044 [US1] Confirm the four device keys are untouched. Quote from `data-model.md`: `crafts-course.progress.v2`, `crafts-course.checkpoints.v1`, `crafts-course.gallery.v1` and `crafts-course.milestone.*` — **none is read, written, copied or mirrored by this specification.**
- [X] T045 Run `npm run check` and `npm run check:built`. Commit phase 4.

---

## Phase 5 · Offline survives the gate (US3)

**Goal** What a paying learner has opened keeps working with no network, which v2.0.0 requires
and which three lessons declaring a blade or wire make a safety matter.

- [X] T046 [US3] Change `public/sw.js` by **subtraction**: cache only a 200 for a course page. A redirect, a 401 and an error are passed through and forgotten, or a paying learner ends up with a permanent sign-in wall in their cache. FR-050, research D11.
- [X] T047 [US3] Keep the worker **network-first**, untouched. Spec 012 chose it because a corrected precaution arriving late would defeat four separate checks, and that reasoning is unchanged by a gate.
- [X] T048 [US3] Clear the cache on deliberate sign-out, and **only** on deliberate sign-out. An expiry is not a statement; a sign-out is. FR-049.
- [X] T049 [US3] Confirm a device displaced while offline keeps rendering what was opened and is signed out only when the network returns. FR-076, which is a stated property and not a defect.
- [X] T050 [P] [US3] Test contract C6, assertions 23 to 26.
- [X] T051 Confirm both manifests are unchanged — `start_url` at `/en` and `/es`, `scope` at `/` — so that **FR-065 is satisfied by changing nothing**.
- [X] T052 Close out FR-058 to FR-066 one by one and record in the commit message what became of each of the eight systems.
- [X] T053 Run `npm run check` and `npm run check:built`. Commit phase 5.

---

## Phase 6 · What the landing page says (US1)

**Goal** The only page a stranger sees. The largest block of new content text this project has
added outside a lesson, and the one page where principle VI's anti-urgency clause stops being
theoretical.

- [X] T054 [P] [US1] Write both halves of what the course teaches. Neither half is a translation of the other. FR-008.
- [X] T055 [P] [US1] Show work the course itself produces, using photographs that already ship. **0 images, $0.00** — a bought photograph of somebody else's cake would be a claim about what this course makes. FR-009.
- [X] T056 [US1] State the price, **$10,000 COP**, as content and not configuration: a translated string reviewed like any other, so changing it is a release. FR-010.
- [X] T057 [US1] State what the payment buys — the whole course, one payment, no expiry — and **what it does not buy**. FR-011, FR-012.
- [X] T058 [US1] State the withdrawal period. **Leave the length as a clearly marked placeholder that fails a check rather than shipping**, because FR-012b says the page may not be published with one and a person must supply it.
- [X] T059 [US1] State the single-session rule in plain words, without claiming it prevents sharing, which it does not. FR-077.
- [X] T060 [US1] State that the email address is the only thing holding access, that removal ends it, and that **a record of the purchase is kept**. FR-045e — keeping something after a person asked to be forgotten is exactly what must be said plainly rather than buried.
- [ ] T061 [US1] **CARRIED TO PHASE 7, see deviation 27.** Offer exactly **one** way to proceed to payment. A page with two buy buttons has started persuading. FR-017.
- [X] T062 [US1] Confirm no countdown, no scarcity, no testimonial, no review count, no struck-through price, no implied expiry and no promise of income. FR-013 to FR-016.
- [X] T063 Run `npm run check` and `npm run check:built`. Commit phase 6.

---

## Phase 7 · The purchase (US1)

**Goal** A stranger can buy, on a door that already refuses.

- [ ] T064 [US1] Build the checkout form in **one** client component: `<form action="https://checkout.wompi.co/p/" method="GET">` with `public-key`, `currency` (COP only), `amount-in-cents` (**1,000,000**), a `reference` unique per attempt, and `signature:integrity`.
- [ ] T065 [US1] Compute the integrity signature **on the server** — SHA-256 hex over `<Referencia><Monto><Moneda><SecretoIntegridad>` concatenated with no separators — and hand it to the component as a prop, so the component holds no secret. Note in the file that Wompi's documentation **recommends** this strongly rather than requiring it.
- [ ] T066 [US1] Pin `<form`, ` action=` and the absolute URL in `scripts/check-no-exfiltration.mjs` **by file and by count**, the shape spec 011 invented for `download` and spec 012 reused for `fetch(`. **The count is the half that matters**: a second occurrence inside the pinned file passes the file check alone.
- [ ] T067 [US1] Give `scripts/check-no-secrets.mjs` an allowance for the Wompi **public** key **by name**, and leave everything else failing. Do not weaken the check to make a build pass.
- [ ] T068 [US1] Build the event receiver at `src/app/api/wompi-event/`. Verify the checksum before acting: SHA-256 — **plain concatenation, not HMAC** — over the values named in the event's own `signature.properties`, then the `timestamp`, then the events secret, compared with `X-Event-Checksum`.
- [ ] T069 [US1] Read the field list **from the event's own `signature.properties`** and never hard-code it. Wompi's documentation says the list can change, and a hard-coded copy would reject every genuine event from the day it does. FR-029.
- [ ] T070 [US1] Make the receiver **idempotent** by writing a processed-event document named for the event's own identity; a create that collides is a repeat and does nothing. Wompi retries three times within 24 hours unless it gets a 200, so a duplicate is ordinary. FR-030.
- [ ] T071 [US1] Answer HTTP 200 only after recording durably, never before. FR-031.
- [ ] T072 [US1] Refuse to grant production access on a `test` environment event. FR-032.
- [ ] T073 [US1] Grant the entitlement against the payer's address **whether or not anybody has ever signed in with it**, because the ordinary case is that the buyer pays first and exists second. FR-038.
- [ ] T074 [US1] Send **exactly one** welcome email per approved purchase, in the buyer's language, carrying the code, with **no tracking pixel and no open-tracking link**. FR-051 to FR-054.
- [ ] T075 [US1] Confirm the redirect grants nothing: treated as informational, never recording an entitlement and never sending an email. FR-025.
- [ ] T076 [P] [US1] Test contract C4, assertions 13 to 19, and contract C5, assertions 20 to 22, against the fakes.
- [ ] T077 Run `npm run check` and `npm run check:built`. Commit phase 7.

---

## Phase 8 · Measurements, refusals and records

**The twenty-two refusals are the point, not paperwork.** Each one: break the guarantee, confirm it
fails where `contracts/paid-access.md` promises, restore **from a backup copy**, and **report what
it printed**. **Four are written as findings expected NOT to fail** — 4, 9, 14 and 22 — and a
refusal that passes is a finding about the checks, which is how spec 014 found two guarantees held
by nothing and spec 016 found three.

### The refusals

- [ ] T078 Refusal 1 — remove the matcher's coverage of a lesson path. Expect the gate test to fail **naming the address that was served**.
- [ ] T079 Refusal 2 — have the gate rewrite one byte of a served page. Expect the byte comparison to fail **naming the offset**.
- [ ] T080 Refusal 3 — add a greeting with the learner's address to a page. Expect the personalisation assertion to fail. FR-056.
- [ ] T081 **Refusal 4 — EXPECTED NOT TO FAIL.** Serve a *different* pre-rendered page than the one requested. Nothing in C1 as written compares **which** page came back. **If it passes, add the assertion** and record it as a finding about the checks.
- [ ] T082 [P] Refusal 5 — make the entitlement hold a list of sessions. Expect assertion 5 to fail.
- [ ] T083 [P] Refusal 6 — collapse *displaced* and *never signed in* into one refusal. Expect assertion 6 to fail, **naming what the displaced device would have been told**.
- [ ] T084 [P] Refusal 7 — have the displaced device retry its old session. Expect assertion 8 to fail **showing the oscillation**, not a timeout.
- [ ] T085 [P] Refusal 8 — accept a used code. Expect assertion 9 to fail.
- [ ] T086 **Refusal 9 — the finding is that this requirement did not exist until planning found it.** Remove the attempt limit; expect assertion 10 to fail. **Record in `plan.md` that the refusal is possible at all**, because on `main`'s specification FR-041 asked only for expiry and single use.
- [ ] T087 [P] Refusal 10 — store the code in clear. Expect assertion 12 to fail **naming the field**.
- [ ] T088 Refusal 11 — hard-code the checksum's field list. Expect assertion 15 to fail. This is the defect Wompi's own documentation warns about.
- [ ] T089 [P] Refusal 12 — accept an event without verifying. Expect assertion 13 to fail.
- [ ] T090 [P] Refusal 13 — drop the processed-event write. Expect assertion 16 to fail **naming how many emails were sent**.
- [ ] T091 **Refusal 14 — EXPECTED NOT TO FAIL** if the redirect page shares a code path with the receiver. Grant access from the redirect. **If it passes, the redirect and the receiver are not as separate as the specification claims**, and that is a finding about the design rather than about the test.
- [ ] T092 **Refusal 15 — run as a pair with T097.** Add a second `<form` to the pinned file. **The count must catch it while the file check passes.** Spec 011 invented the count for exactly this.
- [ ] T093 [P] Refusal 16 — add an input named for a card. Expect assertion 20 to fail.
- [ ] T094 [P] Refusal 17 — compute the integrity signature in the browser. Expect assertion 21 to fail **naming the bundle**.
- [ ] T095 [P] Refusal 18 — cache a redirect in the worker. Expect assertion 23 to fail.
- [ ] T096 Refusal 19 — make the worker cache-first. Expect assertion 26 to fail. Restore it: **network-first is a safety decision**, not a preference.
- [ ] T097 **Refusal 20 and 21 — run 21 as the pair to T092.** Move one lesson's address; expect assertion 27 to fail naming it. Then add an **unpinned** `fetch(` to `src/`; expect the **file** check to fail. **If T092 and this fail the same way, one of them has proven nothing.**
- [ ] T098 **Refusal 22 — EXPECTED NOT TO FAIL.** Put a secret-looking value in the build configuration under a name `check-no-secrets.mjs` does not know. Spec 012 found the exfiltration check knew **one storage key of four**; this is the same shape of gap. **If it passes, the allowance is a list of names rather than a rule, and `CLAUDE.md` must say so.**

### The checks that must not have moved

Each against **`git merge-base HEAD origin/main`, never local `main`** — spec 016 corrected a
wrong claim about exactly that in two live files.

- [ ] T099 [P] Confirm an empty `git diff --stat` for `tests/unit/progress-store.test.ts`.
- [ ] T100 [P] Confirm an empty diff for `tests/unit/checkpoint-answers.test.ts`.
- [ ] T101 [P] Confirm an empty diff for `tests/unit/gallery-store.test.ts`.
- [ ] T102 [P] Confirm an empty diff for `tests/unit/storage-single-reader.test.ts`.
- [ ] T103 [P] Confirm an empty diff for `tests/unit/storage-keys-known.test.ts`.
- [ ] T104 [P] Confirm an empty diff for `tests/unit/momentum-figures.test.ts`.
- [ ] T105 [P] Confirm an empty diff for `tests/unit/optional-fields-documented.test.ts` — **the eleventh consecutive specification** adding no optional field.
- [ ] T106 [P] Confirm an empty diff for `tests/integration/real-content.test.ts`.
- [ ] T107 [P] Confirm an empty diff for `tests/unit/design-entries.test.ts`, `player-surface.test.ts` and `template-files.test.ts`.
- [ ] T108 Confirm an empty `git diff --stat` for **`src/core`, `src/engine` and `src/content`**. The gate is a layer above them and knows nothing about fondant.

### The figures

- [ ] T109 Measure both budgets against **640 KB of 650** for code and **763 KB of 780** for the heaviest step, and **say plainly if either moved and by how much**. A figure corrected before it lands is not a budget raised to pass a build, and this project's own script header says so.
- [ ] T110 Count the built pages against **421** and list the six new addresses.
- [ ] T111 Count the message keys against **145** and **report the real figure rather than meeting an estimate**. Spec 014 found 109 where the specification had said 118.
- [ ] T112 Re-measure the stored course against **32.12 MB of bytes**, and keep the distinction spec 015 drew between bytes and cluster occupancy.

### The records

- [ ] T113 Add a **Paid access** section to `CLAUDE.md` in the style of the existing ones. It **must** record: that **Middleware is called Proxy in Next.js 16** and defaults to the Node runtime; that the static export was **impossible rather than undesirable**, with the documentation's own unsupported list as the reason; that **the "no new dependency" shorthand was retired** because it was never the constitution's rule; that **one session at a time is one field on one document**; and what each refusal that did not fail revealed.
- [ ] T114 Record every deviation in `plan.md`'s table with its reason, and close the **forty-two-row** honest table with what phase 2 and the refusals actually found. **Never absorb an unpredicted change.**
- [ ] T115 Add this specification's by-hand work to `docs/PENDING-REVIEW.md` alongside the 53 already open, keeping each earlier specification's entries where they are.
- [ ] T116 Run `npm run check` and `npm run check:built`. Commit phase 8.

---

## Phase 9 · The maintainer's own work — NOT AN AGENT'S, and left unticked

**None of this can be done from here**, and it is listed rather than discovered. Phases 1 to 8
are green with no credential present; nothing below is.

### Before anything can be deployed

- [ ] T117 **[MAINTAINER]** Create the Wompi merchant account. There are **four** credentials and **only the public key may ship**.
- [ ] T118 **[MAINTAINER]** Create the transactional email provider account and verify a sending domain.
- [ ] T119 **[MAINTAINER]** **Enable the Blaze plan** on `crafts-course-buildlark`. Firebase App Hosting's documentation requires it in those words; nothing here can enable billing.
- [ ] T120 **[MAINTAINER]** Enable Firestore.
- [ ] T143 **[MAINTAINER] · DECIDE HOW THE SERVER REACHES THE STORE, BECAUSE THE OBVIOUS ANSWER DOES NOT INSTALL.** `firebase-admin@14.7.0` declares `engines.node >= 22`, but installing it fails: its transitive `@firebase/util@1.15.4` requires **Node >= 24.12.0**, where `1.15.3` required `>= 20`. This project's floor is **22.22.2**, set by jsdom 31 and enforced by `engine-strict`. Three ways out, none of them an implementation detail: **(a)** pin `@firebase/util` to `1.15.3` with an npm `overrides` entry — one line, works today, and holds a transitive dependency of a security-relevant SDK back, which the next person to run `npm update` has to be told about; **(b)** raise the project's Node floor to 24.12, which touches CI, your own machine and the hosting runtime, and is the kind of change `engine-strict` exists to make deliberate; **(c)** reach Firestore over its REST API with the platform's own `fetch`, which the constitution's ordering puts **last**, because hand-rolling Google's authentication is the bespoke implementation it warns against. **Nothing was installed** and `package.json` is untouched. The seams are built and every rule is tested against fakes, so this choice blocks only the adapter.
- [ ] T121 **[MAINTAINER]** Place the three secrets and the email key in the hosting provider's secret store. **Never in the repository and never pasted into a chat.**
- [ ] T122 **[MAINTAINER]** Configure the Wompi event URL per environment in the merchant dashboard.
- [ ] T123 **[MAINTAINER]** **Read Wompi's published rates** and decide whether **$10,000 COP** survives them. **No fee figure appears anywhere in these artefacts** because none could be read; honest row 13.
- [ ] T124 **[MAINTAINER]** **Read what idle Cloud Run capacity costs.** The billing page would not load and **no claim about it appears anywhere in these artefacts**; honest rows 13a and 37. The price's viability depends on this and on T123 together.
- [ ] T125 **[MAINTAINER]** Supply the withdrawal period's length, and have it and the data-removal position checked by somebody qualified. FR-012b, FR-045f. **The page may not be published with a placeholder.**
- [ ] T126 **[MAINTAINER]** Decide and carry out the cutover. **One deploy makes 415 public pages private.** Research D12.

### The sixteen scenarios

- [ ] T127 **[MAINTAINER]** Scenario 1 — **the gate, signed out, against the deployed site.** Every public address must answer and every course page, photograph and template must refuse. Use a browser that has **never signed in**, not a logged-out tab, and include a **direct request for a lesson photograph**. This is honest row 1 and the single most important thing a person does in this specification.
- [ ] T128 **[MAINTAINER]** Scenario 2 — buy it in the sandbox, landing page to open lesson, timed against SC-002's five minutes.
- [ ] T129 **[MAINTAINER]** Scenario 3 — **buy it for real, once. There is no substitute and no test for this.**
- [ ] T130 **[MAINTAINER]** Scenario 4 — the welcome email in three clients including a phone: arrival, rendering, spam filing, and whether the code is readable.
- [ ] T131 **[MAINTAINER]** Scenario 5 — type the code on a **different device** from the one that received it. That is the whole reason it is a code and not only a link.
- [ ] T132 **[MAINTAINER]** Scenario 6 — **two devices.** Confirm the first is told **why** and offered the way back. Then displace four times in ten minutes and **judge honestly whether this reads as a rule or as a broken application.** Honest row 29, and revisiting it is the maintainer's own decision.
- [ ] T133 **[MAINTAINER]** Scenario 7 — **aeroplane mode on a real phone** with three steps opened. All three must render, precaution first. Spec 012 recorded that a browser's offline toggle is not the same thing.
- [ ] T134 **[MAINTAINER]** Scenario 8 — **displaced while offline.** The phone keeps working and is signed out only when the network returns. **FR-076: a stated property, not a defect.**
- [ ] T135 **[MAINTAINER]** Scenario 9 — sign out and confirm the course is gone from the cache, with developer tools open.
- [ ] T136 **[MAINTAINER]** Scenario 10 — **read the landing page aloud in both languages**, then ask whether any sentence manufactures urgency. Principle VI, on the one page that asks for money.
- [ ] T137 **[MAINTAINER]** Scenario 11 — a declined payment grants nothing, sends nothing, and claims no failure it does not know about.
- [ ] T138 **[MAINTAINER]** Scenario 12 — a payment whose event never arrives. Block the event URL; the buyer must see **not yet known**, never approved or declined, and must have a way to tell somebody.
- [ ] T139 **[MAINTAINER]** Scenario 13 — a mistyped email at Wompi. Walk the human recovery path as the buyer **and** as the maintainer.
- [ ] T140 **[MAINTAINER]** Scenario 14 — ask to be forgotten, then confirm the address is gone and the purchase proof remains. **Honest row 31: a requirement is not a deletion.**
- [ ] T141 **[MAINTAINER]** Scenario 15 — the installed application, signed out, from the home screen. Spec 015's manifests were deliberately not changed, and this is where that decision is judged.
- [ ] T142 **[MAINTAINER]** Scenario 16 — **nobody here can answer this**: is a landing page with photographs enough to sell a course nobody can sample? Honest rows 11 and 32. **Record it as an impression and never as a finding.**

---

## Dependencies

```text
Phase 1 ─▶ Phase 2 ─GO/NO-GO─▶ Phase 3 ─▶ Phase 4 ─▶ Phase 5 ─▶ Phase 6 ─▶ Phase 7 ─▶ Phase 8 ─▶ Phase 9
                    │
                    └── count ≠ 421 ⇒ STOP AND REPORT. The plan comes back.
```

**US2** (a learner comes back) is reachable after phase 4. **US1** (a stranger buys) is not
complete until phase 7 — deliberately, because the door refuses before anything is for sale.
**US3** (offline) lands in phase 5.

**Parallel within a phase only.** T009 to T014 are six independent files; T082 to T087, T089,
T090, T093 to T095 and T099 to T107 are independent. **T092 and T097 are a matched pair and must
be run together**, because a refusal whose partner fails the same way has proven nothing.

## Implementation strategy

The minimum that is worth deploying is **phases 1 to 6**: the course is private, a person who has
paid can get in, offline works, and the landing page tells the truth — but nothing is for sale,
so entitlements are written by hand. That is a coherent state, and it is the state in which the
maintainer can run scenario 1 before any money exists.

**Phase 7 is the only phase that cannot be judged from here at all.**
