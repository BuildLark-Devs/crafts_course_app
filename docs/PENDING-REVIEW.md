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
| **T114** | Bookkeeping | Both gates a final time, then commit phase 8. |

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

- **009 T089** — a seventh image is a seventh charge against a budget declared for six. That needs
  the maintainer's yes before anything is generated, under the same rule as every other spend.
