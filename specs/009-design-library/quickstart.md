# Quickstart: validating the design library

Seven scenarios. Five can be run in a browser; two are the maintainer's eye and no gate replaces them.

## Before anything

```bash
npm ci
npm run check          # both gates green before you start
npm run check:built
```

Start the application with `npm run dev` and open `http://localhost:3000/es` and `/en`.

## §1 — The library lists what the course teaches

Open `/es/designs`. Confirm:

- Every design the course teaches is listed, and nothing else. Count them against
  `src/content/catalogue/decorations.ts`.
- Each entry shows a picture, a name, the craft, **the materials**, whether it is edible, and the
  difficulty. The materials are the point: principle VI asks for the material and a craft is not one.
- Designs appear in course order — the order of the lessons that teach them.
- The same holds at `/en/designs`, in English, including every picture's alternative text.

## §2 — Reaching the library, and an occasion

From `/es`, confirm the library is reachable in one step. Then open an occasion's address, for
example `/es/designs/occasion/wedding`, and confirm:

- Exactly the designs declaring that occasion are listed.
- Reloading it shows the same designs, and the address can be copied and sent.
- There is a way back to the whole library that is not the browser's back button.
- `/es/designs/occasion/<something nobody declares>` does not exist.

## §3 — Ink, food and children

Open the library and find the cold porcelain design. Confirm:

- It says it is **not** edible, in the same place and with the same prominence as an edible design
  says it is.
- It carries the choking warning, word for word the same sentence the materials page uses.
- **No edible design carries that warning.** A caution on everything is read on nothing.

## §4 — Refinement, and the dead end that must not exist

With scripts running, confirm:

- The craft and difficulty controls are present.
- `advanced` is **not** offered, because no lesson is advanced. This is the live half of FR-014.
- Choosing wedding and cold porcelain together lists nothing, says so plainly, and offers to clear
  the filters — and clearing them works.

Then **disable JavaScript and reload**. Confirm:

- The whole library is listed.
- **There is no filter control at all.** Not a disabled one, not an inert one — none. A control a
  learner can click that does nothing is worse than no control, which is why the controls render only
  after mount.

## §5 — From a design to how to make it

For every listed design:

- Follow its lesson link and confirm it arrives at a lesson that produces that design.
- Where the design has a printable sheet, follow that link and confirm it lands on the sheet.
- Where it has none — the colour strip and the figure — confirm **nothing offers one**.

## §6 — What a learner has made

Finish a lesson, then open the library. Confirm the design it produces is marked as made, and that no
other is. Clear all progress and confirm every mark is gone and nothing else changed.

Then, in the browser's storage inspector, read `crafts-course.progress.v2` and confirm it holds no
date, no timestamp and no visit count. Spec 007 forbade it and a test scans for it; this is the
human confirmation that the test is looking at the right thing.

## §7 — The two that need your eye, and nothing else can do

**These settle SC-010, and no gate establishes any of it.**

Look at all six pictures together, beside the fifty-four that already exist.

1. **Is each picture the decoration it is labelled with?** A picture of the wrong decoration passes
   every automated check there is.
2. **Is each framed as FR-002a requires** — the finished piece alone, on a plain background, at a
   consistent distance? No cake, no hand, no group. The build can check that the six share one aspect
   ratio, which is necessary and tells you nothing about what is in the frame.

If a picture is wrong, it is regenerated in place. The seventh image is a seventh charge against a
budget declared for six, so raising that figure is your decision and a visible edit to
`imagery/budgets.json` and `docs/ROADMAP.md` together.

Read the twelve new strings in both languages, especially `designs.noMatches`, which is the sentence
somebody would be tempted to assemble from two translated fragments. `check-no-hardcoded-text.mjs`
does not catch that; specs 003, 007 and 008 each confirmed it by running it.
