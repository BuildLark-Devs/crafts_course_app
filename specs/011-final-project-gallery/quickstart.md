# Quickstart: Final project and personal gallery

**Spec**: [spec.md](./spec.md) · **Contract**: [contracts/final-project.md](./contracts/final-project.md)

Ten scenarios. **Scenarios 3 to 6 cannot be replaced by a gate** — jsdom does no canvas rendering, so
nothing in the test suite ever reduces a real photograph or sees the result. Each records what it
actually showed, not what it should show.

## Prerequisites

```bash
npm run check          # must be green before starting
npm run dev            # or the crafts-course-dev preview
```

Both gates must be green before the walkthrough begins. Run it at **375 pixels** as well as on a
desktop width, as spec 004 established for touch targets.

---

## 1 · The brief, with no scripts at all

Disable JavaScript entirely, then open `/en/project` and `/es/project`.

**Expect**: the title, the brief, the picture of the finished piece, every produced decoration, all
four worked examples with the stage each names, and every checklist item with its contribution.
Plus the sentence saying plainly that adding a photograph needs scripts. **No file chooser, no
add control, no caption field, no remove control.**

Record: the number of checklist items found, the number of worked examples, and the exact sentence
about scripts in both languages.

## 2 · The checklist, derived and never stored

With scripts on and nothing finished, open the project page.

**Expect**: every item present and **none marked**. It reads as what the project needs, never as
what the learner lacks — no count, no fraction, no "0 of 6", nothing suggesting lateness.

Then finish three lessons and return.

**Expect**: exactly three marked, and the three that are marked are the three finished. Then check
the stored bytes: `crafts-course.gallery.v1` must still be `null` — the checklist stores nothing.

Record: what the page reads with nothing marked, and the key's value.

## 3 · Adding a photograph — the part no gate reaches

Choose a real photograph from the device, 2 MB or larger.

**Expect**: it is reduced, kept, and shown. Reload: still there.

Then read the stored record and record **the actual character length** of its `image`. It must be at
or under `MAX_PHOTOGRAPH_CHARS` (280,000).

**This is the scenario that matters most.** Look at the reduced photograph beside the original and
confirm it is a recognisable picture of the same thing. **No gate establishes this**, because
nothing in the test environment draws.

Record: the original file's size, the stored character length, and whether the picture is still
recognisable.

## 4 · The limits, met rather than described

Add photographs until the gallery refuses.

**Expect**: it refuses at the ninth, naming the limit in the learner's own language, and the eight
already there are untouched. The figures were stated **before** the learner met them.

Then offer a file that is not an image at all.

**Expect**: refused outright with a reason, not reduced, nothing stored.

Record: the wording of each refusal in both languages, and confirm neither contains a digit that
reads as a score rather than as a limit.

## 5 · Storage refused, and the progress record still writable

Fill the gallery, then — in the same browser — complete a step and finish a lesson.

**Expect**: the progress record is still written. Read `crafts-course.progress.v2` and confirm it
changed. This is what FR-016's ceiling exists to buy and it is the whole reason the arithmetic in
research D7 was done.

Then block storage entirely (site settings) and reload the project page.

**Expect**: the brief and the checklist are complete and unmarked, and the gallery says this browser
cannot keep photographs **in the sentence the course already has**, word for word, not a second
wording of it.

Record: the progress record before and after, and the exact sentence.

## 6 · What reducing costs

Add a photograph the camera marked as rotated, and one carrying a location.

**Expect**: it may appear rotated, because re-encoding does not carry the orientation flag. That is
FR-026 and it is recorded rather than corrected.

Record: whether it appeared rotated, and confirm the page does not claim to strip metadata
protectively.

## 7 · Two tabs

Open the project page in two tabs. Add a photograph in each.

**Expect**: both survive. Neither tab's photograph replaces the other's. Read the record and confirm
both identifiers are present.

Record: the record's contents after both writes.

## 8 · A caption, and what it is not

Caption a photograph with `<script>alert(1)</script>` and reload.

**Expect**: those literal characters appear, nothing is interpreted, and nothing executes. Then
confirm with a screen reader or the accessibility tree that the photograph's **description comes
from the course's own catalogue** and the caption is read **beside** it rather than in place of it.

Then caption one with nothing but spaces.

**Expect**: treated as no caption; the photograph keeps the course's description.

Record: what the accessibility tree showed for a captioned and an uncaptioned photograph.

## 9 · Removing, and clearing

Remove one photograph.

**Expect**: a confirmation first, then it is gone after a reload, and the others are untouched.

Then clear all progress with photographs in the gallery.

**Expect**: the confirmation says **before** the learner confirms that the photographs will go too.
After confirming, `crafts-course.gallery.v1`, `crafts-course.progress.v2` and
`crafts-course.checkpoints.v1` are all `null` and only `crafts-course.locale` remains.

Record: the confirmation's exact wording, and the keys that remained.

## 10 · Everything finished, and nothing issued

Mark every lesson finished.

**Expect**: the course acknowledges it in plain words and **issues nothing** — no certificate, no
badge, no diploma, no award, no downloadable token. Search the page and the built bytes for an
anchor carrying `download` and confirm the only one in the whole application is spec 008's printable
template.

Record: the acknowledgement's wording in both languages, and what the page offers afterwards.

---

## What this walkthrough establishes that no gate does

| Scenario | What only a person can settle |
| --- | --- |
| 3 | That a reduced photograph is a recognisable picture of what the learner chose |
| 4 | That the three figures are generous enough to be useful and small enough to be safe |
| 5 | That a real browser keeps the photographs, and that the ceiling holds in **that** browser |
| 6 | That the page does not imply a protection re-encoding does not perform |
| 8 | That the course's description is of any use to somebody who cannot see the picture |
| 2, 10 | That no wording reads as a verdict. *"Still to do"* has no digit in it |

---

# What the walkthrough actually showed

**Walked on 2026-12-31** against the dev server at `localhost:3000`, on the branch at `9a8faf6`.
Eight of the ten scenarios were driven end to end in a real browser; two have a half that this
browser pane cannot reach, and that is said below rather than glossed.

**It found one defect and one mismatch.** Both are recorded here in full, neither is fixed, and both
are the reason this walkthrough exists.

## 1 · The brief, with no scripts at all — **passed, both locales**

Fetched the markup and stripped every `<script>`, which is what a learner with scripts off receives.

| | `/en/project` | `/es/project` |
| --- | --- | --- |
| Checklist items | 6 | 6 |
| Worked examples, each naming its stage | 4 | 4 |
| Images | 8 | 8 |
| `<input` | **0** | **0** |
| `<button` | **0** | **0** |
| `type="file"` | **0** | **0** |

The sentence, word for word:

> **en** — Adding photographs needs scripts, which are switched off. Everything else on this page works without them.
> **es** — Para añadir fotografías hacen falta los scripts, que están desactivados. Todo lo demás de esta página funciona sin ellos.

## 2 · The checklist, derived and never stored — **passed**

With nothing finished: **0 marked**, no `n of m`, no fraction, no percentage, nothing about lateness.
`crafts-course.gallery.v1` was **`null`** — the checklist stores nothing of its own.

`colour-basics` was then finished **through the interface**, and the record it wrote was
`{"completed":[8],"lastVisited":8,"finished":true}`; two more lessons were seeded in that same shape.
Back on the project page: **exactly three marked**, and they were the three finished —
`colour-basics`, `cutting-cleanly`, `basic-shapes`. The other three carried **no label at all**,
which is FR-013 behaving as designed: there is no `project.checklist.notYet` to render.
`crafts-course.gallery.v1` was still `null`.

## 3 · Adding a photograph — **passed, and this is the one that matters**

A real file was built from the course's own `celebration-set.webp` enlarged to phone-camera size
with grain added, so that the subject was recognisable and the file genuinely large.

| | |
| --- | --- |
| Original | `IMG_4821.jpg`, **4,045,133 bytes (3.86 MB)**, 4032 × 3024 |
| Stored | **47,527 characters** — 17 % of the 280,000 limit |
| Reduced by | **113.5×** |
| Stored as | `data:image/webp;base64,…` at 1280 × 960 |
| Fields in the record | `id`, `image` — and nothing else |
| Survived a reload | yes |

**Looked at beside the original: still plainly the same picture.** The flower's veined petals, the
five shapes in their row and the standing figure are each identifiable. No gate establishes this and
none can; it was checked by eye.

## 4 · The limits, met rather than described — **passed**

Eight added, then a ninth:

> **The gallery is full. Remove a photograph you no longer need and try again.**

The eight already there were **byte-for-byte unchanged**. Then a `text/plain` file was offered: held
3 before, 3 after, **nothing stored**.

The figures were stated before the learner met them, as one sentence carrying its values:

> You can keep up to 8 photographs here, and each one is stored at about 280 kilobytes.
> Puedes guardar aquí hasta 8 fotografías, y cada una se almacena en unos 280 kilobytes.

No refusal contains a digit of any kind, so none can read as a score.

### ⚠ The defect this scenario found

Five images of **pure random noise** at 1400 × 1400 were refused — correctly, because noise does not
compress and even the lowest quality in the ladder exceeds `MAX_PHOTOGRAPH_CHARS`, so `reduce()`
returns `undefined` and nothing is stored oversize. That is refusal 8 working.

**But the sentence shown was false.** It read:

> That file is not a picture this browser can open, so nothing was kept.

It *was* a picture the browser could open. It simply would not fit. `PersonalGallery.tsx` maps both
`'not-an-image'` **and** `'too-large'` onto `gallery.refused.notAnImage`, because `reduce()` collapses
*not an image* and *will not fit* into the same `undefined`. There is no sentence in the catalogue for
*this picture will not fit*, so there is nowhere truthful to point.

**Not fixed.** It needs a new message key in both catalogues and a reducer that distinguishes its two
failures. Every gate in the repository is green with this defect present, which is the point.

## 5 · Storage refused, and the progress record still writable — **the central half passed**

With the gallery holding **195,553 characters** across eight photographs — 8.7 % of the declared
total — `simple-figure` was finished through the interface. The record **changed**, and
`simple-figure.finished` became `true`. That is exactly what FR-016's ceiling exists to buy, confirmed
rather than assumed.

**The second half could not be driven from here.** Blocking storage needs the browser's site
settings, which this pane does not expose, and every page in this course is a whole load, so an
override cannot survive to the next mount. What *was* confirmed is that the sentence the gallery
would show is spec 007's own, word for word in both locales, and that this feature invented no second
wording of it. Remains for the maintainer, per the honest table.

### ⚠ The mismatch this scenario found

The reused sentence is:

> This browser cannot save your place, so you will start each lesson from the beginning.
> Este navegador no puede guardar tu sitio, así que empezarás cada lección desde el principio.

Under a heading reading **Your photographs**, a learner is told about *lessons*. FR-037 required
reusing the sentence the course already has rather than writing a second one, so this is the
requirement behaving exactly as written — and it is what reuse costs. Recorded for the maintainer to
judge; not changed, because changing it would contradict FR-037.

## 6 · What reducing costs — **checkable half passed**

Re-encoding goes through a `<canvas>`, which carries no EXIF by construction, so orientation, location
and capture time are dropped as a consequence of how the reduction works and not as a protection.

Neither catalogue contains the words *metadata*, *EXIF*, *location* or *strip* — **0 occurrences in
both** — so **the page makes no protective claim it does not perform**, which is the half of FR-026
that could be settled here. A photograph carrying a real camera orientation flag was not available;
whether one appears rotated remains for the maintainer.

## 7 · Two tabs — **passed**

Two tabs on `/en/project`, both mounted with the same two photographs.

| | |
| --- | --- |
| Held at the start | 2 |
| Tab A added one | 3 |
| Tab B added one | **4** |

All four identifiers present. **Neither tab's photograph replaced the other's.** Read-merge-write
unions across tabs exactly as spec 007's record does.

## 8 · A caption, and what it is not — **passed**

A caption of `<script>alert(1)</script>` was written and the page reloaded.

- Stored as those **literal characters**: `"<script>alert(1)</script>"`.
- `window.alert` was replaced with a tripwire: **never called**.
- `document.querySelectorAll('li script').length` → **0**. Nothing was injected.

The accessibility tree showed **four images, every one announced as**:

> image "A photograph you added to your gallery."

The captioned photograph carried **both** that description and its caption as visible text — the
caption is read **beside** the description, never in place of it. The `alt` is identical for the
captioned and the uncaptioned photograph, and is never the caption.

A caption of five spaces was treated as **no caption**: the stored entry's fields were `id`, `image`
only, and that photograph kept the course's description.

## 9 · Removing, and clearing — **passed**

Removing asked first:

> Remove this photograph? A step can be walked again; a photograph cannot be retaken.

Answering **no** left all four untouched. Answering **yes** removed that one and left the other three
byte-for-byte as they were.

Clearing all progress showed, **before** the learner confirmed:

> **This cannot be undone, and it removes the photographs in your gallery as well.**

After confirming, with all four keys present beforehand:

| Key | After |
| --- | --- |
| `crafts-course.gallery.v1` | **null** |
| `crafts-course.progress.v2` | **null** |
| `crafts-course.checkpoints.v1` | **null** |
| `crafts-course.locale` | `"en"` — the only key remaining |

## 10 · Everything finished, and nothing issued — **passed**

All six lessons marked finished. **Six items marked.** The acknowledgement:

> **en** — You have been through every lesson this project draws on. What you make next is yours.
> **es** — Has recorrido todas las lecciones en las que se apoya este proyecto. Lo que hagas a partir de aquí es tuyo.

Searched for *certificate, badge, diploma, award, congratulations* and their Spanish counterparts
*certificado, diploma, insignia, premio, felicidades*: **none present**. No digit, no fraction, no
percentage anywhere on the page.

**Download anchors across the entire built application: 14, and every one of them carries
`class="Qx7I6W_download"`** — `TemplateSheet`'s own CSS-module class, one per template-bearing page in
each locale. `out/en/project.html` and `out/es/project.html` contain the string `download` **zero**
times. The only downloading anchor in this course is still spec 008's printable template.

---

## What is left for the maintainer

| | What remains, and why |
| --- | --- |
| **5** | Blocking storage for real needs the browser's site settings. Every page here is a whole load, so an override cannot survive to the next mount |
| **6** | A photograph carrying a real camera orientation flag, to see whether it appears rotated |
| **3, 4** | Whether the figures are generous enough to be useful in daily use, and whether they hold on a browser nobody has measured — Safari's ~5 MB is documented, Firefox's is neither |
| **4** | **The defect above.** A picture that will not fit is told it is not a picture |
| **5** | **The mismatch above.** The reused sentence speaks of lessons under a heading about photographs |

---

# After the walkthrough

## The defect is fixed — **2026-12-31**

`reduce()` now answers **which** of its two failures happened, instead of collapsing both into
`undefined`:

```ts
type Reduced =
  | { readonly ok: true; readonly image: string }
  | { readonly ok: false; readonly why: 'not-an-image' | 'will-not-fit' };
```

A new key, `gallery.refused.tooLarge`, was added to `MESSAGE_KEYS` and to both catalogues — taking
the catalogue from 106 to **107**. `addPhotograph`'s own `'too-large'` now maps to that same
sentence rather than to *not a picture*, because both mean the picture **was** a picture and would
not fit; they differ only in whether it was measured alone or against what is already stored, and a
learner has the same thing to do about either.

Re-run in a real browser, both locales, with a picture the browser opens perfectly well and cannot
compress under the limit, and with a `text/plain` file:

| What was offered | What it now says |
| --- | --- |
| A real picture that will not fit (**en**) | That photograph is too detailed to store at this size, even made smaller, so nothing was kept. **A picture with less fine detail in it will fit.** |
| A file that is not a picture (**en**) | That file is not a picture this browser can open, so nothing was kept. |
| A real picture that will not fit (**es**) | Esa fotografía tiene demasiado detalle para guardarse a este tamaño, incluso reducida, así que no se guardó nada. **Una imagen con menos detalle fino sí cabrá.** |
| A file that is not a picture (**es**) | Ese fichero no es una imagen que este navegador pueda abrir, así que no se guardó nada. |

Nothing was stored in any of the four cases.

`tests/unit/gallery-refusals.test.ts` pins it. **Proven load-bearing**: with the false sentence put
back on purpose, three of its four assertions fail and the first names the fault exactly —

> `en must not use one sentence for two different refusals: expected 3 to be 4`

That test says in its own body what it cannot do: it can establish that four distinct sentences
exist and that the code has four distinct states to map onto them. **It cannot read a sentence and
decide whether it is true of the case that shows it.** That is why the walkthrough is in the plan.

## §10 · Reading all the strings for a verdict — **passed**

All **23** new strings read in both languages, looking for anything that reads as a verdict, a
deadline or a deficit. SC-012's digit scan cannot catch any of this, because *"Still to do"* has no
digit in it.

What was looked for, and found nowhere: *still, yet, remaining, incomplete, missing, failed, wrong,
should have, must finish, behind, overdue, not done, unfinished* — and in Spanish *todavía, aún,
pendiente, incompleto, falta(n), fallaste, mal, deberías, atrasado, sin terminar*.

**One hit, read by eye and dismissed.** `gallery.needsScripts` in Spanish contains *hacen falta*:

> Para añadir fotografías **hacen falta** los scripts, que están desactivados. Todo lo demás de esta
> página funciona sin ellos.

That is the idiom *to be needed*, said of the browser's scripts, not a deficit attributed to the
learner — and the sentence goes on to say what **does** work. A false positive of the scan, recorded
rather than silently excluded.

Three properties worth naming, because they are what keeps the tone right:

- **Every refusal is about the file or the device, never about the learner.** *That file is not…*,
  *The gallery is full*, *This device would not keep…*. None makes the learner the agent of a
  mistake.
- **The checklist heading describes the project, not the person.** *What this project draws on* —
  and there is no key for an unmarked item, so an unmarked item carries no word at all.
- **The acknowledgement hands it over rather than awarding anything**: *What you make next is
  yours.* / *Lo que hagas a partir de aquí es tuyo.*

No digit appears in any of the 23 but `gallery.limits`, where the figures are the sentence's subject
and are carried as values inside one translatable unit.
