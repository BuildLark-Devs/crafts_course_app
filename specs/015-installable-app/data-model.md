# Data model: Installable application

**Feature**: 015 · Installable application

**This specification models no new stored data, and that is the point.** It adds no key, no field
and no record on a learner's device. What follows is a **declaration design**: what each value is,
where it comes from, and which layer resolves it — because the recurring defect in this project
has been resolving something in the layer that cannot see it.

---

## The three stored records, NONE of which this specification writes

Quoted so that nobody has to go looking, and so that a later reader can see at a glance that this
feature is not among their writers.

| Key | Owner | What it holds | Written here? |
| --- | --- | --- | --- |
| `crafts-course.progress.v2` | Spec 007 | Per lesson: `completed`, `lastVisited`, `finished` | **No** |
| `crafts-course.checkpoints.v1` | Spec 010 | The questions answered correctly, and nothing else | **No** |
| `crafts-course.gallery.v1` | Spec 011 | The learner's own photographs | **No** |

FR-027 forbids adding a fourth. `storage-keys-known` and `storage-single-reader`, which spec 014
added after a refusal passed the whole gate, both pass untouched.

---

## The two manifests, member by member

One per locale, served at `/{locale}/manifest.webmanifest`. Every value below is the same in both
**except** the four marked *per locale*.

| Member | Value | Where the value comes from | Resolved in |
| --- | --- | --- | --- |
| `id` | `/en`, `/es` — *per locale* | `manifest-values.ts` | `src/app` |
| `start_url` | `/en`, `/es` — *per locale* | `manifest-values.ts` | `src/app` |
| `scope` | `/` | `manifest-values.ts` | `src/app` |
| `display` | `standalone` | `manifest-values.ts` | `src/app` |
| `theme_color` | `#fdfbf8`, paired with `--paper` | `manifest-values.ts`, **checked against `global.css`** | `src/app` |
| `background_color` | `#fdfbf8`, paired with `--paper` | same | `src/app` |
| `name` | *per locale* | `app.name` in the catalogue | `src/content/messages` |
| `short_name` | *per locale* | `app.shortName` in the catalogue | `src/content/messages` |
| `description` | *per locale* | `app.description` in the catalogue | `src/content/messages` |
| `lang` | `en`, `es` — *per locale* | the locale's `documentLanguage` | `src/core` |
| `icons` | the four below | `manifest-values.ts` | `src/app` |
| `orientation` | **absent** | FR-004 | — |

**`id` and `start_url` hold the same string today and are declared separately on purpose.** They
answer different questions — *which installation is this* and *where does it open* — and a future
change to where the course opens must not hand a learner a second icon. Research D4.

**`scope` is wider than `start_url`, deliberately.** A scope narrowed to the start address would
throw a learner out of the installed application the moment they used the language switcher.

---

## The icon set

| File | Declared `sizes` | `purpose` | Read by |
| --- | --- | --- | --- |
| `public/icons/icon-192.png` | `192x192` | `any` | Android; the smallest size that makes an install offer possible |
| `public/icons/icon-512.png` | `512x512` | `any` | The install prompt and the launch screen |
| `public/icons/icon-maskable-512.png` | `512x512` | `maskable` | Android's adaptive crop. **A separate file**: maskable art is inset, plain art must not be |
| `public/icons/apple-touch-icon-180.png` | — | — | iOS, through a `<link>`. It ignores the manifest's icons entirely |

All four are produced from **one** drawing, `tools/icon/source.svg`, by `tools/icon/build.ts`, and
are **committed**. Nothing in any gate runs that tool and nothing in a gate needs `sharp`.

**What the drawing shows** (FR-008a): the five-petal blossom together with the cutter. The two must
fit without crowding and read as an ordinary mark. This was chosen with its risk stated — two
overlapping shapes lose definition first at 48 pixels — so FR-011 is unchanged and FR-012a requires
a person to see it at that size before it ships.

---

## The four message keys

Against the 137 that exist since spec 014.

| Key | Read by | Constraint |
| --- | --- | --- |
| `app.title` | Both root layouts' document title | Replaces the untranslated English string on all 403 pages |
| `app.name` | Each manifest's `name` | Shown in the install prompt, read once |
| `app.shortName` | Each manifest's `short_name` | **About twelve characters before a home screen truncates it.** No type can express that and no gate should guess it; it is a catalogue comment and a person's eye |
| `app.description` | Each manifest's `description` | One sentence, as every value in this catalogue is |

Each has a required half per locale. A missing half is a compile error; a blank half is what the
validator catches, because a type cannot see inside a string.

---

## Where each thing is resolved, and why it could not be elsewhere

| Thing | Layer | Why not another |
| --- | --- | --- |
| The locale's document language | `src/core` | It is a fact about a locale, not about this feature |
| The two names and the description | `src/content/messages` | Catalogues are content. `src/ui` may not import them, which is why no component is involved |
| The manifest's members | `src/app` | The only layer that may see the content, the catalogue and the addresses at once. This is the same reason spec 004 put address-building there |
| The colours | `src/app/manifest-values.ts`, paired with `src/app/global.css` | One source of truth a test can read. Two places would be two truths |
| The title | `generateMetadata` in the localised layout; a static export in the entry one | A static `metadata` object cannot see route parameters, and the localised layout needs the locale to pick a catalogue |

**Nothing is resolved in the browser.** Every value here is known at build time, which is what
makes this specification different from spec 014, where every figure had a half that could only be
read after mount. There is no after-mount half at all, so the defect specs 009, 010, 011 and 014
each recorded has nowhere to happen here.
