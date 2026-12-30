# Quickstart: Practice checkpoints

**Feature**: spec 010 | **Date**: 2026-12-30

What to run, and what each scenario must show. §8 and §9 are the maintainer's and nothing here
replaces them.

## Before anything

```bash
npm run check        # lint, depcruise, the absence checks, format, types, 758+ unit tests
npm run check:built  # builds, then reads out/
npm run dev          # http://localhost:3000
```

Both gates must be green before a scenario is believed. The baselines on this branch are **16,468 ms**
and **6,494 ms**.

## §1 — Every lesson has a check, and every question belongs to it

Open `/en/lesson/fondant-conditioning/checkpoint` and the same address in `es`.

Expect: between one and three questions; each naming the step it checks; each with at least two
options; exactly one of them the answer. Do the same for all six lessons — **there must be no lesson
without a checkpoint**, and the only way to have one would be for the build to have let a lesson ship
without one, which the type forbids.

## §2 — Answering tells you why, whichever answer you gave

Choose the answer. Expect: the course says it is the one it would choose, and gives that option's
reason.

Choose any other option. Expect: the course says the answer is a different one, gives the chosen
option's reason, **and** gives the answer's reason. Change the answer three or four times. Expect:
each new reason replaces the last, and **nothing anywhere counts how many times**.

## §3 — With no scripts, the whole check is readable

Disable JavaScript and reload a checkpoint.

Expect: every question present; a disclosure under each; opening it shows every option, the answer and
every reason. Expect **no way to choose an option at all** — not a disabled control, not an inert one,
none. Look at the markup, not only at the page.

```bash
node -e "const h=require('fs').readFileSync('out/en/lesson/fondant-conditioning/checkpoint.html','utf8').replace(/<script[\s\S]*?<\/script>/g,'');console.log('details:',(h.match(/<details/g)||[]).length,'inputs:',(h.match(/<input/g)||[]).length)"
```

## §4 — The check stops nothing

Walk the whole course without answering a single question. Expect: every lesson, every step, every
design and every printable sheet reachable, and **nowhere any suggestion that something was skipped**.

Open a checkpoint's address first, before reading a step of its lesson. Expect: it loads, the lesson
is one link away, and nothing remarks on the order.

## §5 — What is remembered, and what is not

Answer one question correctly and one incorrectly. Reload.

Expect: the one answered correctly is shown as answered correctly, with its reason. The one answered
incorrectly is shown **unanswered**. Then read the record in the browser's storage inspector:

- `crafts-course.checkpoints.v1` holds question identifiers per lesson and nothing else.
- **No date, no timestamp, no attempt count, no score, no chosen option.**
- `crafts-course.progress.v2` is exactly what it was.

Open the same checkpoint in a second tab, answer a different question correctly there, and reload the
first. Expect: **both answers survive.** Neither tab lost the other's work.

## §6 — Clearing takes it with it

Clear all progress from the home page and confirm. Expect: `crafts-course.checkpoints.v1` is gone,
`crafts-course.progress.v2` is gone, `crafts-course.locale` is untouched, and every checkpoint shows
every question unanswered.

## §7 — A browser that cannot store anything

Block storage for the site and reload a checkpoint. Expect: the check still works for the whole visit,
and the page says so using the sentence the course already has for a browser that cannot save — **not
a second wording of it**.

## §8 — The first of the two that need your eye

Look at the twelve pictures, six pairs, beside the sixty that already exist. For each pair confirm:

- it shows **the fault `faults.md` names**, and not a different one;
- the two halves are **a matched pair** — the same subject, the same framing, the same distance,
  differing in the fault;
- neither looks like it was framed to illustrate an instruction rather than to be compared.

**A picture of the wrong fault passes every automated check there is.** The aspect-ratio assertion
says so in its own words.

## §9 — The second

Read the eleven new strings in both languages, and every prompt, option label and reason in both.
Confirm the Spanish carries the same care as the English, and confirm that **nothing reads as a
verdict**: no *you got most of these*, no *nearly*, nothing that would make a learner at their kitchen
table feel marked.
