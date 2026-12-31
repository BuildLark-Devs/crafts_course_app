# Quickstart: Accessibility, performance and offline

**Every scenario here exists because no gate in this project can establish it.** That is not a
disclaimer — it is the reason this file is longer than any previous one. jsdom does no layout, no
painting, no network and no Cache Storage, so the focus ring, the contrast as rendered, the reading
order, the touch targets and **the entire service worker** are outside every automated check this
repository has.

Three specs recorded the same limit before this one: spec 008 for its 44 × 44 touch target, spec 010
for a notice on a checkpoint page, spec 011 for whether a reduced photograph is still recognisable.
**Spec 010's quickstart and spec 011's quickstart each found a real defect that every gate had
passed.** Expect this one to as well; record what it finds rather than tidying it away.

## Prerequisites

```bash
npm run check          # must be green before starting
npm run check:built    # must be green before starting
npm run build          # out/ must exist for §2, §3, §4 and §9
```

---

## §1 · The focus ring, on a real screen

**Why no gate**: jsdom paints nothing. The gates establish that a rule exists and that nothing removes
one without a replacement. Whether a human eye can find it is this scenario.

1. Serve `out/` and open a lesson step at **375 px** wide.
2. Press Tab from the top. Record, for **each** stop: what it is, and whether the indicator is
   visible.
3. Repeat on: the course page, the designs page, a checkpoint, the project page — in **both**
   languages.
4. Check the ring on the two hardest surfaces: a control inside a **warning** block, and a control
   inside a **gallery card**.

**Expected**: every stop visibly indicated. **Record the number of stops per page**; a page where Tab
reaches fewer controls than it has is a finding.

---

## §2 · The skip link actually skips

**Why no gate**: a gate can see the anchor and its target in the markup. Whether focus lands in the
main content is browser behaviour.

1. Load any page, press Tab **once**.
2. Confirm the first stop is the skip link and that it is visible when focused (it may be hidden
   otherwise).
3. Activate it. Confirm focus is **inside** `<main>` — then press Tab again and confirm the next stop
   is the first control of the content, not back in the navigation.
4. Repeat in both locales and on both route groups: a localised page **and** the entry address.

**Expected**: one keystroke to the content, from every page, in both languages.

---

## §3 · A visited lesson, with the radio off

**Why no gate**: **the service worker never executes in any gate in this project.** jsdom has no Cache
Storage and no network. This scenario is the only place the central capability of this specification
runs at all.

1. Serve `out/`. Open a lesson, walk **all eight steps**, open its checkpoint, print-preview its
   template.
2. In the browser's own tools, confirm the worker is active and record **what the cache holds** —
   count the entries and note whether the photographs and the template are among them.
3. **Go offline** (the browser's offline toggle, then — separately — aeroplane mode on a real phone,
   which is not the same thing).
4. Reload the lesson. Walk every step again. Open the checkpoint. **Print the template.**
5. Record what worked and what did not, step by step.

**Expected**: every page, photograph and template of that lesson available. **Record the cache size in
MB** and compare it with the plan's figure of ~757 KB for one lesson in one locale plus 628 KB shared.

---

## §4 · A lesson never visited, with the radio off

**Why no gate**: there is deliberately no message key for this, and the plan says the browser's own
failure is what a learner sees. That decision deserves to be looked at rather than assumed tolerable.

1. Still offline, open a lesson you did **not** visit in §3.
2. Record **exactly what the learner sees** — the browser's wording, in both languages if it differs.
3. Judge it: is this acceptable, or does the absence of a sentence read as the course being broken?

**Expected**: a browser failure page. **If it reads as the course being broken, say so** — that is a
finding against D2 and the plan's decision to add no key, not a confirmation of it.

---

## §5 · An online learner cannot be served a stale lesson

**Why no gate**: the gates establish the order of preference in this project's own code. What a
browser does with a copy it already holds is not in any build.

1. Online, with §3's cache populated, **change a step's text** in the content and rebuild.
2. Reload that step **with a connection**.
3. Confirm the **new** text is shown, not the stored copy.
4. Go offline and reload. Confirm the **stored** copy appears, and that `offline.storedCopy` is shown
   with it, in the learner's language.
5. Come back online and reload once. Confirm the stored copy has been replaced.

**Expected**: the published lesson always wins while there is a connection. **This is the scenario the
whole network-first decision exists for** — three lessons declare hazards and a precaution reaching a
learner late defeats the four checks spec 004 placed on precaution order.

---

## §6 · The reset leaves the stored lessons alone

**Why no gate**: `clearAllProgress` not naming the cache is checkable. That a learner is not surprised
is not.

1. With §3's cache populated and some progress recorded, read the confirmation wording for
   **clear everything** in both languages.
2. Confirm it does **not** claim to remove the stored lessons.
3. Clear everything. Confirm the progress, the checkpoints and the photographs are gone and the
   **cache is still there**.
4. Go offline and confirm the lesson still opens.

**Expected**: exactly that. Also confirm that the browser's own *clear site data* removes the cache —
that is the learner's own act and nothing here prevents it, which is an honest-table row, not a bug.

---

## §7 · A screen reader hears the messages

**Why no gate**: **no gate in this project runs a screen reader.**

1. With a screen reader, trigger each message that appears after an action: a refused photograph, a
   storage refusal, a checkpoint answer, the offline notice.
2. Record for each: **was it announced without moving focus?**
3. Walk a lesson step by heading. Confirm the order makes sense and nothing is skipped.
4. Walk the designs page by heading and confirm the fix: `h1` then `h2`, never `h1` then `h3`.
5. Confirm a photograph's description comes from the course's catalogue, and that a learner's caption
   is read **beside** it rather than in place of it.

**Expected**: every message announced. Record the screen reader and browser used — a result from one
pairing is not a result from all.

---

## §8 · The by-hand audit

**Why no gate**: FR-028 keeps the tool out of `package.json` and out of every gate, on purpose. A
green build reporting "accessible" because a tool did not complain is the unverifiable claim the
constitution forbids.

1. Run a rendering accessibility tool against each page kind, in both locales, **by hand**.
2. Record **every** finding, including the ones already fixed by this spec, so the list is a record of
   what the tool sees and not only of what was left.
3. Fix what is real. For anything not fixed, say why **in the artefacts**, not in a commit message.
4. Confirm the tool reaches neither `package.json` nor any gate.

**Expected**: a recorded list. **The honest table keeps saying that a later regression is caught by no
tool here** — that is the cost of this decision and it is paid knowingly.

---

## §9 · The budgets, and the figure that was narrowed

**Why partly a gate**: the figures are checkable; whether they are the *right* figures is not.

1. Run `npm run check` and record what `check-budgets.mjs` printed — the figures, the measured values,
   and **what it said it scanned**.
2. Delete `out/` and run it again. Confirm it prints `out/ NOT SCANNED` and **fails**.
3. Throttle to a slow connection on a mid-range phone and time opening a lesson step. Record it.
4. Read the plan's narrowing of FR-013a and confirm the measurement independently: a step page
   references 606 KB; the course page, the designs page and the project page reference 598 KB each.
   **The spread across the whole application is 8 KB.**

**Expected**: the budgets hold. **Record the real load time** — it is the only number in this spec that
describes what a learner experiences, and no gate produces it.

---

## §10 · Contrast and touch targets as rendered

**Why no gate**: the gates compute ratios from declared values. A browser renders.

1. Sample the **rendered** contrast of body text, secondary text, warning text, the focus ring and
   any border that alone distinguishes a control.
2. Confirm text reaches 4.5:1 and every such border reaches 3:1.
3. At 375 px, confirm by hand that every control is at least 44 × 44 px — spec 008's figure, still
   measured by nobody automatically.
4. Confirm the decorative borders at 1.35:1 are genuinely decorative: cover them and check that
   nothing becomes ambiguous.

**Expected**: FR-008 and FR-010 hold as rendered. **Step 4 is a judgement the spec made and recorded as
a judgement** — if covering the borders makes a card hard to tell from the next one, FR-009 is wrong
and should be changed rather than defended.

---

## After the walkthrough

Record, in this file:

- What each scenario **actually showed**, not what it was expected to show.
- Any defect found here that every gate passed. **Specs 010 and 011 each found one.** If this
  walkthrough finds none, say that plainly too — but look first.
- The measured load time from §9 and the cache size from §3.
- Whether §4's browser failure page is acceptable, as a decision rather than an omission.
- Both gates' final timings against the baselines: 18,747 ms with 940 unit tests, and 7,119 ms with
  176 built tests.
