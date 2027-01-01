# Quickstart: Installable application

**Feature**: 015 · Installable application

**This is most of the feature.** No gate in this project installs anything: the test environment
has no manifest parser, no install flow, no home screen, no Cache Storage and no layout engine.
Every scenario below is a person with a phone, and each records **what it actually showed** rather
than being ticked.

The quickstarts of specs 010, 011, 012, 013 and 014 each found a real defect that every gate had
passed. Expect this one to as well.

## Before any of it

```bash
npm run check          # lint, format, types, unit tests
npm run check:built    # builds, then the built-output suite
```

Both green before anything here is attempted. Then publish, because **an installed application
cannot be judged on `localhost`**: install offers depend on a secure origin and on a manifest
served at a real address.

```bash
npm run deploy
```

---

## §1 · The install offer actually appears · **Android**

Open the published address on an Android phone in Chrome. Choose a language. Wait.

**Record**: whether an install offer appeared, where (menu, banner, address bar), what the prompt
said, and the exact name it showed. **Every gate in this specification can be green while this
does not happen**, which is row 1 of the plan's honest table — so this is the scenario that
decides whether the feature works at all.

## §2 · The install offer actually appears · **iPhone**

Same, in Safari: Share → Add to Home Screen.

**Record**: the name Safari pre-filled, whether it came from `short_name` or from the page title,
and whether the icon shown in the sheet is the one this specification ships or a screenshot. iOS
reads a different subset of what is declared and changes it between versions (row 8).

## §3 · The icon at the size a home screen draws it

Put the installed icon on a **crowded** home screen, beside other applications.

**Record**: whether the blossom and the cutter both still read, or whether they have become a
blur. **This is the scenario FR-012a exists for.** The combination was chosen with its risk
stated, and if the two elements cannot both be legible, **say so and send the decision back** —
do not ship a muddle and note it for later.

Then look at it inside the device's own crop: circle on one launcher, rounded square on another.
**Record** whether anything is cut.

## §4 · The label under the icon

**Record the label exactly as it appears, on both platforms, in both languages** — including where
it truncates. `short_name` is budgeted at about twelve characters, which is a convention and not a
limit, and no gate should guess it (row 7). If Spanish truncates mid-word, it is rewritten before
the pull request, not noted for later.

## §5 · Standalone, on a lesson step, with no way back but the page

Install. Open a lesson — one with eight steps — and walk to step 4. There is no address bar and no
browser back button.

**Record**: how you got back to the lesson, how you got to the course home, and how long it took
to work out. Spec 014 keeps the section navigation off the 304 step pages on purpose, so what is
there is the step's own back link and its previous and next controls. `no-dead-ends` proves an
anchor exists and **never that it is the one you wanted** (row 3).

Do this with something on your fingers. That is how this course is used.

## §6 · Every section, in both languages, installed

Walk all nine routes from the installed icon: course home, designs, an occasion, a lesson, a step,
a checkpoint, the project, the workshop, and the language switcher.

**Record** anything that feels like a browser leaking through, and in particular **what the
language switcher does** — `scope` is `/` so it should stay inside the installed application. If
it opens a browser window, that is the failure `scope` was widened to prevent.

## §7 · Two languages, two icons

Install from `/en` **and** from `/es` on the same phone.

**Record**: whether two icons appear, whether they are distinguishable, and whether installing the
second replaced the first. The second outcome means the two `id` values collided and the gate
missed it. **Record it even if it is fine**, because nobody has seen this before.

## §8 · The entry address offers no install

Open the published address at `/`, which asks which language.

**Record** whether the absence of an install offer here reads as a plan or as a missing button
(row 10). FR-007a makes it correct; correct and confusing are not exclusive.

## §9 · Offline, from the home screen, in aeroplane mode

Use the course online for a while. Then **aeroplane mode — not the browser's offline toggle**,
which spec 012 recorded is not the same thing. Launch from the icon.

**Record** what opened and what did not.

## §10 · The first offline launch, which is supposed to fail

On a phone that has **never** opened the course: install from a page you reached once, then go to
aeroplane mode and launch from the icon.

**Record exactly what the learner sees.** FR-022a leaves this failing on purpose and FR-022
requires that nothing in the course has claimed otherwise. **Check that nothing has**: read the
offline notice spec 012 ships and confirm it does not promise something this does not do.

## §11 · Read every new sentence in both languages

`app.title`, `app.name`, `app.shortName`, `app.description`, in English and in Spanish.

**Record** whether the two halves mean the same thing. No gate can see a mistranslation, and a
name is the thing a learner sees most often.

## §12 · A wide window

Open the published course at 1,600 pixels and install it on a desktop browser if it offers.

**Record** whether a standalone window at that width holds up. Spec 014 left the same question
open for its bottom-fixed navigation; this adds a window with no chrome to it. **Say so rather
than letting it ship unexamined.**

---

## What to do with what you find

A defect found here is fixed **before the pull request** if it is about a word, a size or a
missing link. A defect that is an interface decision inside spec 014's territory is **reported,
not invented** — this specification does not get to redesign the step page on the way past.

Anything that cannot be settled now goes into `docs/PENDING-REVIEW.md` with spec 013's twelve and
spec 014's twelve, which are still open.
