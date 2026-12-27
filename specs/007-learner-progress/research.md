# Research: Learner progress

**Branch**: `007-learner-progress` · Decisions D1 to D10, each with what it costs.

---

## D1 · The version goes in the key name, not only in the value

**Decision**. One key holds the whole record, and its name carries the shape version:
`crafts-course.progress.v2`. Spec 004's per-lesson keys, `crafts-course.progress.<lessonId>`, become
"v1" retrospectively — they are identified by their suffix not matching `v<digits>`.

**Rationale**. FR-008 says a record this version cannot read must be left exactly as it is, and the
specification warned against an answer that depends on reading a shape that has already failed to
parse. Putting the version in the *key* removes the problem rather than solving it: **a reader only
ever touches its own key.** It never has to decide whether a foreign record is corrupt, newer, or
something else entirely, because it never opens it. A v3 reader will leave v2 alone for the same
reason, without needing to be told to.

Had the version lived only inside the value, a v2 writer would have had to write into the same key it
had just failed to read — which is the deletion FR-008 forbids, dressed as an upgrade.

**What one key costs.** Every write touches the whole record, so two tabs collide even when they are
on different lessons; with one key per lesson they would only collide on the same lesson. That cost
is paid for in D3 and it is worth paying: a reset becomes one removal instead of a prefix scan, and a
course summary becomes one read. A prefix scan would also have to decide what to do with keys it did
not recognise, which is the question this decision exists to avoid asking.

**Alternatives considered**. Per-lesson keys with a version inside each: keeps writes small, but
leaves the parse-then-overwrite problem and makes "clear everything" a scan. A single key with a
version field inside: same problem, no benefit.

---

## D2 · The old record is carried forward by what it actually meant

**Decision**. On the first read where no `v2` key exists, every legacy key is read and merged into a
new v2 record, which is then written. The legacy keys are **left in place**.

The mapping, and nothing beyond it:

| Old | New | Why |
| --- | --- | --- |
| `position: n` | `lastVisited: n` | The same fact, renamed |
| `position: n` | `completed: [1 … n−1]` | Reaching step `n` means moving on from the ones before it. Step `n` itself is where they were, not something they finished |
| `reachedEnd: true` | `finished: true` | **Not an invention.** Reaching the end *was* spec 004's definition of done: `openingView` sent such a learner to the materials page rather than back into the lesson. Carrying it forward keeps the promise the learner was already given; the stricter definition in FR-003 applies to work done from now on |
| anything else | nothing | |

**The understatement is real and deliberate.** A learner who finished a lesson under the old shape
gets `finished: true` but a step count of `n−1` out of however many, because the old record never knew
how many steps there were and `src/ui` may not ask the content. FR-010 permits understating and
SC-002 only requires that their place still be there. Showing work left to do is the safe direction;
crediting work nobody did is not.

**Why the old keys stay.** FR-012 says nothing but an explicit reset removes progress. Deleting them
after a successful migration would be convenient and would also mean that a learner who later
downgraded, or whose v2 write failed between the read and the delete, had lost everything.

**The consequence that has to be handled.** If legacy keys survive and the learner then clears all
progress, a later read would find no v2 key and migrate the legacy keys again, resurrecting what they
asked to destroy. So **the reset removes the legacy keys as well as the v2 key** — which is not a
contradiction of FR-012 but an instance of it: the learner asked.

---

## D3 · Merge before every write, and listen for the other tab

**Decision**. Two mechanisms, both from the browser, neither a dependency:

1. **Every write is read-merge-write.** Load the stored record, union the completed sets, take the
   later `lastVisited` for the lesson being written, OR the `finished` flags, then store. Never
   replace a record with one built from memory.
2. **A `storage` event listener** re-reads the record when another tab writes it, so what is on
   screen stops being stale.

**What this prevents**: the loss that matters. With a set union immediately before storing, a second
tab's completions are read and written back rather than overwritten, so last-write-wins loses
nothing — the last write contains both. Without the merge, last-write-wins would lose every
completion the other tab had made, which is the whole of its work.

**What it does not prevent**: a true interleaving. If tab A reads, tab B reads, tab A writes and tab
B writes, B's write merged a record that did not yet contain A's change. The window is the few
microseconds between the read and the store inside one function, rather than the minutes between one
page load and the next, and what is lost is at most the completions made inside that window.
`localStorage` offers no compare-and-swap and no lock, and a lock implemented over it would be a
larger risk than the one it removes. This is stated rather than hidden: FR-011 says completions must
not be lost *silently*, and the quickstart records the remaining window as a known limit.

---

## D4 · The engine learns what completion means; only the composition root learns what exists

**Decision**.

`LessonProgress` in `src/engine` becomes:

```text
completed   : readonly number[]   sorted, unique, step positions
lastVisited : number
finished    : boolean
```

A sorted array rather than a `Set`, because this value is serialised and read back and a `Set` is not
JSON. The ordering is maintained so that two records that mean the same thing look the same, which
makes tests compare values rather than contents.

`openingView(progress, total)` keeps its signature and its promise, which is FR-016's: it offers and
never redirects. Materials when there is nothing
to resume or the lesson is finished, otherwise the step. Only the field it consults changes, from
`reachedEnd` to `finished`.

The engine gains two pure functions and no knowledge of what exists:

- `lessonSummary(progress, totalSteps)` → how many steps are done, out of how many, and whether the
  lesson is finished.
- `summariseLessons(lessons, record)` → for a **list the caller supplies** of lesson identifiers and
  their step counts, how many of them are finished out of how many.

  One function, not two. FR-013 wants a figure per unit *and* for the whole course, and a unit is a
  list of lessons exactly as the course is. Calling the same function with different lists is what
  keeps those two figures from being computed two different ways and disagreeing — which is the same
  argument the `started` field below rests on.

`src/app` supplies that list, because it is the only layer that may read `src/content`. The engine
could not enumerate lessons without importing content, which rule R2 forbids and which would make
the engine know about a particular course.

---

## D5a · A step is completed by activating the control that leaves it

**Decision**. The step the learner is on is added to `completed` when they activate the control that
takes them onward — the next-step control, or on the last step the finish control of D5. Not on
arrival, not on a timer, not on scroll.

**Rationale**. FR-002 forbids counting a step merely because it was displayed, and the site cannot
observe an intention. Activating a control is the nearest thing to one it can see, it is a single
deliberate act, and it is exactly what a learner would describe as "I did that step and moved on".

**What this means at the edges**. A learner who jumps straight to step 5 by its address completes
nothing by arriving; moving on from step 5 completes step 5 and leaves 1 to 4 untouched, which is
true. Going back and forward again re-completes a step already in the set, and a union makes that a
no-op. A learner who reads the last step and closes the tab has not finished the lesson, which is
D5's point and FR-003's.

**Alternative considered and rejected**: completing a step on arrival at the *next* one. It is the
same event seen from the other side, and it breaks for the last step, which has no next — the place
where spec 004's `reachedEnd` had to invent something.

---

## D5 · Finishing is something the learner says, once, and can see they said

**Decision**. The last step of a lesson carries a control reading **"I have finished this lesson"**
(`He terminado esta lección`). It sits where the next-step control would be, inside the navigation
block, not inside spec 004's ordered content blocks: those are hazards, precaution, image,
instruction and tip, and they are what the step *is*. A control is not part of the step.

Pressing it twice does nothing the second time: `finished` is a boolean and setting it again is the
same record. Leaving and returning shows the control in its finished state rather than removing it,
so a learner who wonders whether it registered can see that it did. Removing it would make the
answer to "did that work?" be "nothing is there", which is the same thing a failure looks like.

---

## D6 · One reset component, two scopes, and a second deliberate action

**Decision**. One component, used twice (FR-018, FR-019). On a lesson's materials page it clears that
lesson; on the course page it clears everything. Clearing one leaves every other lesson alone
(FR-023), which contract C2 behaviour 8 asserts.

The confirmation is a second explicit action in the page, not a dialog: the control reveals a plain
sentence — *this cannot be undone* — and a confirm control beside it. No countdown, no timer, no
"you will lose your progress if you leave", which FR-021 forbids and which the constitution's sixth
principle forbids more generally. The sentence states a fact about the action; it does not try to
make the learner feel anything about it.

A dialog was considered and rejected for being harder to leave than the thing it guards.

---

## D7 · "Once per visit" means once per load of the app, and says so

**Decision**. When a write fails, the learner is told once, by a module-level flag in the browser
that is set the first time and checked afterwards.

**Why not `sessionStorage`**: the situations that stop `localStorage` working — storage disabled,
quota exhausted — generally stop `sessionStorage` working too. Remembering "I already said this" in
the thing that is broken is not a plan.

FR-025 is what makes this a decision rather than a detail: being told again on every step is what the
flag exists to prevent.

**Corrected during implementation, by a real browser.** The paragraph that stood here said a visit
lasted from one load of the application until a reload, on the grounds that moving between steps is
a client-side transition. **It is not.** This course navigates with plain anchors, so every step is
a whole new page: a marker set on `window` was gone after one click on *next*. A module-level flag
would therefore have told a learner with storage blocked on **every single step**, which is what
FR-025 exists to prevent.

So the fact that the learner has been told is kept in `sessionStorage`, and this decision's original
objection to that is answered rather than dropped. It said the conditions that break `localStorage`
break `sessionStorage` too. That is true of one condition and false of the other:

| | What happens |
| --- | --- |
| **Quota exhausted** — the ordinary case | `sessionStorage` has its own quota and holds one
character. The learner is told once per visit, as FR-025 asks |
| **All storage disabled** | `sessionStorage` fails too. There is nowhere left to remember anything,
so the learner is told once per page. Nothing can do better, and quickstart §6 says so |

**What "a visit" therefore means**: until the tab is closed. Longer and more honest than the page
load this decision first promised.

**Where it appears**: at the top of the step page, which is the only place a write is attempted, and
phrased as a fact about the browser rather than as an error the learner caused.

---

## D8 · The absence check examines our own code, because that is where a true answer lives

**Decision**. `scripts/check-no-exfiltration.mjs`, in `lint`, asserts three things and prints what it
examined:

1. `dependencies` is exactly `next`, `react`, `react-dom` — the same assertion spec 005 makes, and
   for the same reason: an analytics package is how progress would leave without anyone writing a
   line of code to send it.
2. No file under `src/` mentions `fetch(`, `XMLHttpRequest`, `sendBeacon`, or an absolute `http://`
   or `https://` URL.
3. The progress key name does not appear in `out/` inside anything that looks like a URL.

**What this establishes**: this project's own code contains no means of sending anything anywhere,
and no installed package exists whose job is to.

**What it cannot establish** — FR-028 requires this to be written down rather than assumed:

- Nothing about the framework. Next.js's client runtime contains `fetch` for its own route
  prefetching, which is why check 2 scans `src/` and not `out/` — a check over the built output
  would have to pass something it cannot distinguish from an exfiltration, or fail always.
- Nothing about a future dependency, a browser extension, or the hosting provider's own logging.
- Nothing about behaviour. It is an argument from absence, as spec 005's three were.

**It prints `src/ NOT SCANNED` or `out/ NOT SCANNED` rather than passing quietly** when a surface is
missing. That is spec 005's lesson, learned when `out/` was absent and a green check meant nothing.

---

## D9 · Eleven message keys, and the one that must not be assembled

**Decision**.

FR-017: every one of these goes through the i18n layer with a required half per locale.

| Key | English | Note |
| --- | --- | --- |
| `progress.notStarted` | Not started | FR-015: not "0 of 8" |
| `progress.stepsDone.one` / `.other` | {done} of {total} steps done | One sentence, parameterised |
| `progress.lessonsDone.one` / `.other` | {done} of {total} lessons done | Follows `course.lessonCount` |
| `progress.finishLesson` | I have finished this lesson | |
| `progress.lessonFinished` | Finished | The state after |
| `progress.clearLesson` | Clear this lesson's progress | |
| `progress.clearAll` | Clear all progress | |
| `progress.cannotBeUndone` | This cannot be undone. | The whole warning, one sentence |
| `progress.confirmClear` | Yes, clear it | |
| `progress.keepIt` | Keep it | |
| `storage.cannotSave` | This browser cannot save your place, so you will start each lesson from the beginning. | One sentence |

**The ones that would be tempting to assemble** are the two counts. "3", "of" and "8 steps" are three
pieces in English and do not divide the same way in Spanish, where the plural agreement reaches the
noun. Each is one key with two parameters and a plural form, never a template joining translated
fragments. `scripts/check-no-hardcoded-text.mjs` already refuses the visible half of that mistake, as
spec 006 found when it refused three warning sentences separated by spaces.

---

## D10 · What the gates will not catch, and who has to look

| Requirement | No gate can establish | Who checks |
| --- | --- | --- |
| FR-011, two tabs | That a real second tab behaves as modelled. jsdom has no second browsing context; the tests drive two store instances over one fake storage and dispatch the event by hand | The maintainer, with two real tabs on one lesson |
| FR-024 to FR-026, storage unavailable | That a real private window throws where the tests make it throw | The maintainer, in a private window with storage disabled |
| FR-020, FR-021, the confirmation | That the wording reads as unhurried rather than as a warning | The maintainer, reading both languages |
| FR-027, nothing is sent | Behaviour. D8 is an argument from absence over our own code | Nobody; the limit is recorded instead |
| FR-015, the empty state | That "Not started" does not read as failure to a learner | The maintainer |

**Recommended review order**: the data model and D1 first, because the key-naming decision is the one
that is expensive to reverse once a learner's device holds a v2 record; then D2's migration table,
which is where a learner's existing work is either kept or lost; then the two languages of D9; then
the code.
