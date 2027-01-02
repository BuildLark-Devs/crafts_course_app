# Pending by-hand review

Every task left unmarked across the specs, in one place, because the maintainer is doing them
together at the end rather than one spec at a time.

**None of these is unfinished code.** Each spec's gates are green and its pull request is merged or
open. These are the things **no gate in this repository can establish**, recorded here rather than
closed with a test that would only appear to check them. Three specs have now found a real defect
this way that every gate had passed — spec 010's `StorageNotice` silence, spec 011's `download`
anchor, spec 012's skipped heading on seven pages — so this list is not paperwork.

Last updated 2026-12-31, after spec 012.

---

## How to read this

| Kind | What it means |
| --- | --- |
| **Judgement** | A person must look and decide. There is no right answer a machine could check. |
| **Device** | Needs real hardware or a real browser setting the test environment does not have. |
| **Bookkeeping** | The work is done; only the task mark is waiting on the task above it. |

---

## Spec 009 · Design library

| Task | Kind | What it needs |
| --- | --- | --- |
| **T089** | Judgement | Look at the six new pictures beside the fifty-four that exist. Confirm each **is the decoration it claims to be** and is framed as FR-002a requires: the piece alone, plain background, consistent distance, no cake, no hand, no group. **A picture of the wrong decoration passes every automated check there is.** If one is wrong, regenerating it is a **seventh charge against a budget declared for six** — that is a money decision, not a fix. |
| **T090** | Judgement | Read the twelve new strings in both languages. Confirm the Spanish carries the same care as the English, especially `designs.noMatches` — the sentence a script cannot hold together. |
| **T094** | Bookkeeping | Mark the tasks. The pull request is merged; only T089 and T090 are holding the marks. |

## Spec 010 · Practice checkpoints

| Task | Kind | What it needs |
| --- | --- | --- |
| **T106** | Judgement | Read the eleven new strings and **every prompt, option label and reason** in both languages. Confirm the Spanish carries the same care and that **nothing reads as a verdict**. A checkpoint that tells a learner they are wrong, rather than what to look at, is the failure this spec was written to avoid. |
| **T110** | Bookkeeping | Mark the tasks. The pull request is merged; only T106 is holding the marks. |

## Spec 011 · Final project and personal gallery

Both were **partly done on 2026-12-31**; what is left is named exactly.

| Task | Kind | What is left |
| --- | --- | --- |
| **T107** | Device | The central half passed: the gallery at 195,553 characters, a lesson finished, the record still changed. **The blocked-storage half needs the browser's own site settings, which the pane cannot reach.** Block storage entirely, then confirm the brief and checklist are complete and unmarked, and that the gallery uses the sentence the course already has, word for word. |
| **T112** | Device | §4 is fully recorded in both languages and §6's checkable half is confirmed — no catalogue claims to strip metadata. **A photograph with a real camera orientation flag was not available.** Take one with a phone held sideways and record whether it appears rotated. FR-026 records that as a **consequence of reducing, not a protection**, so a surprise here changes a requirement rather than finding a bug. |

## Spec 012 · Accessibility, performance and offline

Thirteen, and the largest block. The quickstart sections are in
`specs/012-accessibility-performance-offline/quickstart.md`.

| Task | Kind | What it needs |
| --- | --- | --- |
| **T102** | Device | §1 — tab every page kind in **both locales at 375 px**. Record the number of stops and whether each indicator is visible. No gate measures this: jsdom does no layout and no painting. |
| **T103** | Device | §2 — one keystroke to the content, from every page, both locales. The link and its target are two decisions in two places; a gate checks they are paired, not that the key works. |
| **T104** | Device | §3 — take a real browser offline: **the browser toggle AND aeroplane mode on a real phone, which are not the same thing.** Walk a visited lesson's eight steps, its checkpoint and its template. **No gate in this project runs the service worker** — jsdom has no Cache Storage and no network. |
| **T105** | **Judgement** | §4 — open a lesson **never visited** while offline. The plan deliberately adds **no sentence** for that state, so you will see the browser's own failure page. **Decide whether that is acceptable.** If it is not, the answer is a new message key, not a defence of this one. |
| **T106** | Device | §5 — change a step's text, rebuild, and confirm an **online** learner gets the new text while an offline one gets the stored copy with its notice. This is what network-first costs a faster first paint to buy. |
| **T107** | Device | §6 — confirm the reset leaves the stored lessons. FR-025a: a stored lesson is a copy of something anyone may fetch again, so removing it forgets nothing of the learner's and only charges them the data twice. |
| **T108** | Device | §7 — with a screen reader, confirm every after-action message is announced. `role="status"` now carries an explicit `aria-live`, but **no gate here runs a screen reader**. |
| **T109** | Device | §8 — run a rendering accessibility tool **by hand**, on each page kind, in both locales. **Record every finding, including the ones this spec already fixed.** FR-028: it must reach neither `package.json` nor any gate. |
| **T110** | Device | §9 — throttle to a slow connection on a mid-range phone. The budgets are 650 KB of code and 780 KB per step; whether those are the right figures is not something a check can tell you. |
| **T111** | Device | §10 — sample **rendered** contrast, and confirm by hand that every control is at least **44 × 44 px at 375 px**. Spec 008 recorded that no gate measures this and nothing has changed. |
| **T112** | **Judgement, and it may overturn a requirement** | §10 step 4 — cover the borders at 1.35:1 and see whether a card becomes hard to tell from the next one. **If it does, FR-009 is wrong and should be changed, not defended.** The spec judged those borders decorative; this is the test of that judgement. |
| **T113** | Bookkeeping | Write everything T102–T112 showed into `quickstart.md`, under "After the walkthrough". |

---

## The two that can change a requirement

Most of the list confirms what is already believed. **Two can overturn it**, and they are worth
doing first because the rest is cheaper if they hold:

- **012 T112** — if the 1.35:1 borders turn out to carry meaning, FR-009 is wrong. The spec says
  those borders are decorative and therefore exempt from WCAG 1.4.11's 3:1. That was a judgement
  made by reading the markup, not by covering them up and looking.
- **012 T105** — if the browser's own failure page is not acceptable for a lesson never visited,
  the course needs a sentence it currently has nowhere to put, in both languages.

And one that costs money rather than code:

- ~~**009 T089**~~ — **absorbed by spec 013 and struck from this register.** That specification
  re-generated nothing: all 182 of its pictures are new, 182 generations produced 182 shipped
  pictures with nothing discarded, and the six pictures T089 was about are unchanged. Whether one of
  those six is the wrong decoration is now part of spec 013's own picture review below, which looks
  at 259 pictures rather than six, and a re-generation remains a charge needing the maintainer's yes.

## Spec 013 · Design catalogue growth

The largest by-hand review this project has had, because the whole specification is content.

| Task | Kind | What a person must do |
| --- | --- | --- |
| **T110** | Judgement | Read all **104 new steps in both languages** and answer, per lesson: would somebody following these end up with the piece, and where is each of the three pieces made? A lesson failing either is **rewritten before the pull request**, not noted for later. |
| **T111** | Judgement | Look at all **182 new pictures** against their alternative text, the stage they claim and the seventy-seven that already ship. A picture of the wrong stage passes every automated check there is. |
| **T112** | Judgement | Open all **six occasion pages** and judge whether each reads as a **set** rather than as things sharing a tag. A design on the wrong page is **removed**, even if that takes the occasion below five. |
| **T113** | Decision | Look at forty-five designs and answer, **with a number**, whether one unpaginated unsorted list is still the right answer. FR-021 says the decision is reopened by whichever specification grows the catalogue, and this is that specification. |
| **T114** | Bookkeeping | Both gates a final time, then commit phase 8. |
| **T115** | Judgement | Work **both advanced lessons** and judge whether `advanced` is a word the content earns. |
| **T116** | By hand | Print the letter size guide on **A4 and US Letter** and measure the 100 mm square with a ruler. |
| **T117** | Decision | Fill a **real phone** with aeroplane mode on — not the browser's offline toggle, which spec 012 recorded is not the same thing — and decide whether **31.1 MB** unbounded leaves a learner worse off than a ceiling would. **Corrected by spec 015: this task said 34.0 MB.** That figure, and spec 014’s 35.5, measured OCCUPANCY — each of 1,896 files rounded up to a 4 KB cluster. Summing the files’ lengths gives 31.13 MB, and a Cache Storage holds bytes. The measurements are left where they were made; this one is corrected because it is a number you are being asked to judge. **If the answer is yes, FR-018a was wrong and is reversed, not defended.** |
| **T118** | By hand | At 375 px in both languages, tab through a new lesson page, a new step page and a new checkpoint page: every control reachable, every focus indicator visible, every touch target 44 by 44 px. **jsdom does no layout**, so no gate measures any of this. |
| **T119** | Bookkeeping | Record both gate durations and answer whether `check:built` has become slow enough that somebody will stop running it. Measured here: **23.5 s** and **14.5 s**, from 19.8 s and 7.5 s, over 401 pages instead of 133. |

## Spec 014 · Interface and momentum

Spec 013's T110 to T119 above are still open and are **not** disturbed by these. Phase 8 of spec
014 is by hand, and most of this specification is in the one position no gate can reach: whether
an interface is worth opening.

| Task | Kind | What |
| --- | --- | --- |
| **T092** | Judgement | Open all **nine routes in both languages** and answer: is this something somebody wants to open? Row 1 of the honest table, and no gate can answer it. |
| **T093** | Judgement | Clear all progress and open every screen carrying a figure. Does each empty state read as **a beginning or as a reproach**? One that reads as a reproach is **rewritten before the pull request**, not noted for later. |
| **T094** | By hand | Throttle to **Slow 3G** and reload. No figure may appear and then change. |
| **T095** | By hand | Work a lesson on a phone with something on your fingers. **Measure a navigation target and the next control with a ruler**: 44 × 44 px. jsdom does no layout. |
| **T096** | Judgement | Finish a unit. Does the permanent finished state read as **earned or as patronising** — on the first visit and on the tenth? |
| **T097** | Judgement | Read every new sentence in both languages. *Nothing here ever goes down* and *No grade. Nobody keeps your mistakes* are **promises**; no gate can see a mistranslation. |
| **T098** | By hand | Add a photograph on the workshop page, confirm the count rises and that clearing progress still clears it. Then open a bookmark of `/{locale}/project`. |
| **T099** | By hand | Fill a **real phone** and turn on **aeroplane mode** — not the browser's offline toggle. |
| **T100** | Decision | Open it at **1,600 px** in both languages and decide whether a bottom-fixed navigation holds up, or whether a wide window needs its own answer. **Say so rather than letting it ship unexamined.** |
| **T101** | Judgement | Confirm there is **no control** for *create your own designs*, and judge whether reserving the place reads as a plan or as a gap. |
| **T102** | By hand | Tab through a course page, a lesson page and a workshop page. Skip link first, focus visible everywhere. |
| **T103** | Decision | **638 KB of 650 KB, and 759 KB of 780 on the worst step.** The interface spent about 15 KB of the step page's 36 KB of headroom. Decide whether the next specification that wants a component has to argue for it, or whether the budgets move. |

## Spec 015 · Installable application

Spec 013's T110 to T119 and spec 014's T092 to T103 above are still open and are **not** disturbed
by these. Phase 7 of spec 015 is by hand, and this specification sits further outside what a gate
can reach than any before it: **no gate in this project installs anything.** There is no manifest
parser, no install flow, no home screen and no Cache Storage in the test environment, so every one
of these is a person with a phone.

| Task | Kind | What |
| --- | --- | --- |
| **T055** | By hand · Android | Open the published address in Chrome and confirm an **install offer actually appears**, not a shortcut. Record where it appeared and the exact name shown. **Every gate in this specification can be green while a browser declines for a reason none of them models** — row 1 of the honest table. |
| **T056** | By hand · iPhone | Share → Add to Home Screen. Record the name Safari pre-filled, whether it came from `short_name` or the page title, and whether the icon is the one shipped or a screenshot. iOS ignores the manifest's icons and reads the `<link>`. |
| **T057** | Judgement | Put the icon on a **crowded** home screen and inside the device's own crop, circle and rounded square. Do the blossom and the cutter both still read? **This is what FR-012a exists for.** If they do not, **the decision goes back to the maintainer and a muddle is not shipped** — this was the icon option flagged as risky and chosen knowingly. |
| **T058** | Judgement | Record the label under the icon **exactly as it appears**, on both platforms, in both languages, including where it truncates. `app.shortName` is `Fondant` in both. **If Spanish truncates mid-word it is rewritten before the pull request**, not noted for later. |
| **T059** | By hand | Work a lesson step from the installed icon, **with something on your fingers**. There is no browser back button in standalone mode. Record how you got back to the lesson and to the course home, and **how long it took to work out**. `no-dead-ends` proves an anchor exists and never that it is the one you wanted. |
| **T060** | By hand | Walk **all nine routes installed**, in both languages. Check in particular that **the language switcher stays inside the installed application** rather than opening a browser window — that is what `scope: '/'` is for. |
| **T061** | By hand | Install **both languages on one phone**. Record whether two icons appear, whether they are distinguishable, or whether the second replaced the first. The two `id` values are `/en` and `/es` and are asserted distinct; whether the device honours that is its business. |
| **T062** | Judgement | Open `/`, which offers no install. Does that read as **a plan or as a missing button**? FR-007a makes it correct; correct and confusing is still a defect. |
| **T063** | By hand | Use the course online, then **aeroplane mode on a real phone** — not the browser's offline toggle, which spec 012 recorded is not the same thing. |
| **T064** | By hand | On a phone that has **never opened the course**, install and launch offline. **This is supposed to fail.** Record exactly what the learner sees, and confirm nothing in the course has promised otherwise (FR-022). |
| **T065** | Judgement | Read `app.title`, `app.name`, `app.shortName` and `app.description` in both languages. Do the halves mean the same thing? `app.shortName` is deliberately identical in both and carries a comment saying so; confirm that reads as a choice and not as an untranslated leftover. |
| **T066** | Decision | Open the course at **1,600 pixels** and install it on a desktop browser if it offers. Does a standalone window at that width hold up? **Say so rather than letting it ship unexamined** — spec 014's T100 asked the same of the navigation in a browser. |

**The numbers, so a later decision has them.** Nothing moved: code **638 KB of 650**, heaviest
step **759 KB of 780**, **403** pages. The four icons are 54 KB in total and the two manifests
1,379 bytes, none of it JavaScript and none of it inside a page. The stored course is **31.1 MB**
— see the correction on T117 above.

## Spec 016 · Interface surfaces

**Fourteen, and they are most of the specification.** Twenty-six rows of `plan.md`'s honest table
have a person as their only verifier, because jsdom does no layout, no painting and no canvas: a
specification about appearance is almost entirely unverifiable by any gate in this repository.
Open `specs/014-interface-and-momentum/mockups/*.jpg` beside the live course **at 375 px**.

| Task | Kind | What to do |
| --- | --- | --- |
| **T095** | Judgement | **The central one.** The five approved pictures open beside `/es`, a step, `/es/workshop`, `/es/designs` and a checkpoint. Judge each, and say of every difference whether it is deliberate — the absent *all* chip is the one known departure — or a defect. |
| **T096** | **Decision** | **THE SAFETY ONE.** `/es/lesson/bows-and-bands/step/1`, which declares a blade. **Could anybody take the tinted tip for the tinted warning?** Spec 004 made the tip plain on purpose so this could not happen, and spec 016 reversed it. Three signals separate them and only the first is colour. **If the answer is not a clear no, it comes back to you and a muddle is not shipped.** |
| **T097** | By hand | A ruler on a filter chip, an occasion chip and a hub destination at 375 px. **44 × 44 px.** No gate measures a rendered box, and chips are the smallest controls this project has shipped. |
| **T098** | By hand | Scroll both chip rows sideways on a real phone. **Can a learner tell there is more?** The defect most likely to ship unnoticed, because it looks correct on every desktop. |
| **T099** | By hand | All nine areas at **320 px**. Every mockup was drawn at 375, and the two-column grid is new. |
| **T100** | By hand | The ring with a fresh profile, then with progress. **Does the page jump when the device answers?** Does the drawn arc look like the figure beside it? Does a screen reader say it once? |
| **T101** | **Decision** | **Two steps to a lesson.** This is where you see the result of the one answer you gave against the recommendation. Reach `rolled-rose` from `/es`; then open a unit you have not begun. **Is a unit page better than one long page?** Nobody here can establish it. |
| **T102** | Judgement | The four hub icons on a phone. **Do they read as four different things?** Does a house say *my workshop*? If not, the decision comes back to you. |
| **T103** | Judgement | Every new string in both languages. Do the halves mean the same thing? Does a pluralised count read naturally? |
| **T104** | By hand | A keyboard alone through a step, the designs page and a unit page. Is the focus ring always visible? Does the skip link still come first? |
| **T105** | By hand | **Aeroplane mode on a real phone**, not the browser's offline toggle. Does the course still look right? |
| **T106** | By hand | Installed, from the home screen, with no browser chrome. **The unit page's back link is the thing to check** — that is the whole reason FR-014b is a requirement. |
| **T107** | By hand | All nine areas **in English**, including the four with no mockup. **The gap table was compiled at one width, in one language, on one day**, so a sixth difference nobody noticed is not in it and nothing would report it. |
| **T108** | Judgement | Is it clearer than before? **Nobody here can answer this** — no learners, no analytics, no telemetry. **Record it as an impression and never as a finding.** |

**The numbers, so a later decision has them.** Code **640 KB of 650**, from 638; heaviest step
**763 KB of 780**, from 759; **415** pages, from 403; 145 message keys, from 141; 25 components,
from 24; the stored course **32.12 MB** of bytes, from 31.13.

**One of these numbers needs a decision rather than a reading.** Refusal 10 put a client component
on the step page and it cost **1 KB**: both budgets still passed. So FR-023's protection of the
step page is **a policy this specification kept, not something the gates enforce**, and spec 012's
question — must the next component argue for itself, or do the budgets move? — is still open with
9 KB of code headroom and 17 KB on the step.

## Spec 017 · Paid access

**The largest block this register has ever taken, and the reason is structural rather than
untidiness.** Nothing in this repository can establish that the gate holds on the deployed
application, because every test runs against a build or a jsdom document — honest row 1, and it was
not softened. Four of these need accounts and billing that no agent here has or may have. The
sixteen scenarios are in `specs/017-paid-access/quickstart.md` and the nine maintainer steps
precede them.

| Task | Kind | What is left |
| --- | --- | --- |
| **T117** | ~~Accounts~~ **DONE 2027-01-02** | The Wompi merchant account exists and **all four credentials are in Secret Manager**, verified by name: `WOMPI_PUBLIC_KEY`, `WOMPI_INTEGRITY_SECRET`, `WOMPI_EVENTS_SECRET`, `EMAIL_API_KEY`. **`WOMPI_PRIVATE_KEY` is correctly absent** — declared and deliberately unused, and a stored credential nothing uses is attack surface for free. **No value was seen by an agent at any point**: `gcloud secrets list` prints names and creation dates, which is the whole of what was run. |
| **T118** | ~~Accounts~~ **DONE 2027-01-01** | **Resend, on the `buildlark.com` domain, verified.** The sender is `Craft Course <craftcourse@buildlark.com>` — lower case in the address, capitals in the display name, which is what a buyer reads. **The name is one string for both languages**: it is an email header and does not pass through the i18n layer. `src/access/email.ts` is still one narrow interface with **no adapter**; writing it against Resend API with the platform own `fetch` is spec 018. |
| **T119** | ~~Accounts, billing~~ **DONE 2027-01-02** | **Blaze is active on `crafts-course-buildlark`.** App Hosting needed it; Firestore did not, which is why Firestore being created said nothing about this one. Google own costs page recommends setting a Cloud Run spend limit, because an App Hosting spend limit *is* a Cloud Run spend limit — worth doing before the first deploy rather than after a surprise. |
| **T120** | ~~Decision~~ **DONE 2027-01-01** | The Node floor went to **24.12** (see the commit), and **Firestore is created**: `nam5`, production rules, and **Native mode**. It was created in *Datastore* mode first, which would not have worked at all — the Firebase SDKs do not support it, and `firebase-admin` talks only to Native. It was switched with `gcloud firestore databases update --type=firestore-native` while the database was still empty, which is the only time that change is allowed. **Leave the rules denying everything**: the server SDK bypasses them entirely, so denying costs nothing here and closes the door to everyone else. What is left is the adapter, which is code. |
| **T121** | ~~Reading~~ **READ 2027-01-01** | **Wompi Plan Avanzado: 2,65% + $700 + IVA**, per successful transaction, from `wompi.com/es/co/planes-tarifas/`. On $10,000 COP that is a commission of $965, IVA of $183, **$1,148 in all — 11.5% of the price — leaving $8,852**. Honest row 13 said a provider's fee weighs most heavily on the smallest transaction and it is exactly right: **the $700 fixed part alone is 7% of this price**, and the percentage part is 2.65%. At $20,000 the burden falls to 7.3% and at $30,000 to 5.9%. There is a **special QR rate of 1%** ($119 on this price) but it applies to QR payments only, not to every method. **The price survives; whether 11.5% is acceptable is the maintainer's call, and it is now a number rather than an unknown.** |
| **T122** | ~~Reading~~ **READ 2027-01-01, AND IT CORRECTS HONEST ROW 13a** | From `firebase.google.com/docs/app-hosting/costs`: App Hosting's default Cloud Run configuration is **`minInstances: 0`**, so the backend **scales to zero and bills nothing while nobody is using it**. Row 13a assumed authenticated serving bills monthly whether or not anybody buys; it does not, at this configuration. The Blaze free tier each month covers **2 million requests, 180,000 vCPU-seconds, 360,000 GiB-seconds and 10 GiB of egress**, and Google's own worked example puts 10,000 visits at *"prácticamente no hay costos"*. What is billed regardless of traffic is small and this project sits under every threshold: Artifact Registry over 0.5 GB (the image is ~380 MB), Secret Manager over 6 versions (there are four), Cloud Logging over 50 GiB. **The real cost of scale-to-zero is a cold start on the first request after a quiet spell** — latency in front of the gate, not money. Set a Cloud Run spend limit anyway: Google's own page recommends it, because an App Hosting spend limit is a Cloud Run spend limit. |
| **T123** | ~~Legal~~ **DECLARED 2027-01-02** | **The maintainer declares five days a lawful withdrawal period** for this sale, and the page says so in both languages, in words rather than digits. `npm run deploy` no longer refuses. **This is recorded as the maintainer's own declaration with its date, not as something this repository established** — the same distinction the honest table keeps everywhere else. FR-012b and FR-045f. The data-removal position is covered by the same declaration. |
| **T124** | Device, the most important | **Quickstart scenario 1: the gate, against the deployed site, signed out.** Honest row 1 and the single most important thing a person does here. Open a lesson, a step, a checkpoint, the design library, an occasion page, the workshop, the project page and **a photograph's own address** with no cookie, and confirm each refuses. `/assets/` is guarded on purpose: a course whose pages refuse and whose pictures do not has published its pictures. |
| **T125** | Device, money | **Quickstart scenario 3: buy it once, for real.** There is no substitute. Confirm the provider accepts the integrity signature this course computes, that the event arrives, that the checksum verifies, that the entitlement appears, and that exactly one welcome email is sent carrying a code that works. |
| **T126** | Device | **Quickstart scenario 6: two devices.** Sign in on a phone, then on a tablet, and watch the phone be told why. This is where the maintainer sees the cost of the answer they gave — the friction falls on every honest buyer who owns two devices. |
| **T127** | Device | **Quickstart scenario 8: displaced while offline.** A displaced device with no connection keeps what it opened. That is a **stated property and not a defect**: a cap cannot be enforced with no network to enforce it on, which is FR-076. Confirm it behaves as stated rather than expecting a refusal. |
| **T128** | Device | **Quickstart scenarios 4 and 5: offline.** No gate in this project runs the worker in a browser. Phase 5 added a harness that runs it with fakes — the first gate here ever to execute it — but `redirected` is set by the fake, so what is proven is that the worker *branches* on it, never that a browser reports it. Open a lesson, go offline, reload it; then sign out and confirm the stored course is gone. |
| **T129** | Device | **Refusal 17's uncovered half.** With a credential present, put the integrity secret into a client component and confirm `check-no-secrets.mjs` fires. It could not be run here: the check compares against values in the local `.env`, and no credential is present, so it passed having nothing to compare. The refusal was caught instead by `check-budgets.mjs` at **1069 KB of 650**, naming the chunk. |
| **T130** | Device | **Refusal 22's finding, with a real credential.** A value shaped exactly like a live key shipped into `served/en/welcome.html` and the check reported a clean pass. Confirm that a value which *is* in `.env` is caught, so the backstop is known to work where it claims to. |
| **T131** | Judgement | **The landing page's prose, in both languages.** No gate reads either half. Confirm the Spanish was written for a Spanish reader rather than translated, that the price, what it buys, what it does not, the single-session rule and what removal keeps are all findable by somebody skimming, and that nothing on it has started persuading. |
| **T132** | Judgement | **Quickstart scenario 16, which nobody here can answer**: whether a person who has seen only this page will pay $10,000 COP for a course they have not opened. Honest row 11. Record it as an **impression, not a finding**. |
| **T133** | The cutover | **`npm run deploy` makes 415 public pages private in one go**, and a person browsing at that moment is refused mid-step. That is research D12 and the maintainer's decision, not an implementation step. Nothing in this specification deployed. Pages already crawled while the course was public cannot be retrieved by any gate — honest row 22. |
