# Quickstart: validating the two languages

**Feature**: 003-i18n-en-es

Each section names the criterion it settles. Run from the repository root on branch
`003-i18n-en-es`.

## 0 · Prerequisites

```bash
npm ci
npm run check
```

## 1 · Nothing is half translated — SC-002

```bash
npm run test -- catalogue-completeness
```

Both catalogues must hold exactly the keys in `MESSAGE_KEYS`, no more and no fewer, and no
translation may be blank.

Then break it by hand, one way at a time:

```bash
# delete one key from the Spanish catalogue
npm run typecheck     # must fail: the catalogue is no longer total
```

```bash
# add a key to the Spanish catalogue that MESSAGE_KEYS does not list
npm run test          # must fail: the completeness test catches the extra
```

```bash
# blank one translation, leaving the key in place
npm run test          # must fail: blank is missing
```

The first failing at the type level and the second at the test level is the split research D3
describes. If the first one only fails the test, the catalogue type has stopped being total.

## 2 · A missing translation in content is a compile error — SC-002

```bash
# in src/content, delete the es half of any title
npm run typecheck
```

Must fail. If it only fails `npm run test`, `LocalisedText` has stopped requiring both locales and
the safety guarantee in section 4 has gone with it.

## 3 · No user-facing string escapes the layer — SC-001

```bash
npm run lint
```

Then add a visible literal to a component and run it again. It must fail and point at the line.
Add `{t('x') + ' ' + t('y')}` and it must also fail: a sentence may not be assembled from
separately translated pieces.

## 4 · A safety warning cannot be half translated — SC-003

Three attempts, all of which must fail:

1. Remove the Spanish half of a step's `precaution`. `npm run typecheck` fails. This is the one
   that matters: a learner who reads Spanish must never meet an English warning before a blade.
2. Remove a safety key from one catalogue. `npm run typecheck` fails.
3. Blank a safety translation, leaving the key. `npm run test` fails.

Then look for the thing that should not exist:

```bash
grep -rn "catalogues\[" src/ ; grep -rn "fallback" src/
```

Nothing that reaches one locale's catalogue from the other. The resolver is handed one catalogue; if
anything in `src` can see both at once, research D2's guarantee is gone and the review should stop
there.

## 5 · Every page exists in both languages — SC-004

```bash
npm run build
```

```bash
# count the pages built under each locale: the two numbers must match
```

A page that exists in one locale only is a page a learner can be sent to and not read.

## 6 · Switching keeps your place — SC-005, SC-007

```bash
npm run dev
```

Open a page that is not the home page, switch language, and confirm you are on the same content in
the other language rather than back at the start. Copy the address, open it in a private window,
and confirm it opens in the language it was copied from even though that window has chosen nothing.

## 7 · The choice survives — SC-006

Choose a language, close the browser entirely, reopen it, and open the root address. The course
opens in the chosen language.

Then open a `/en/` address while the stored choice is Spanish. English wins: the address always
does.

## 8 · No page changes language after it appears — SC-008, SC-009

```bash
npm run build
npm run test -- built-pages
```

The test reads the built HTML: each page already contains its own locale's text and none of the
other's, and declares a matching document language. The root contains no course text at all.

This is checked in the artefact rather than in a browser on purpose (research D7): if the right
words are already in the file, there is nothing left for client code to replace.

---

## Results, recorded on 2026-12-26

Every scenario was run on branch `003-i18n-en-es`. Sections 1 to 5 and 8 are covered by the gates;
sections 6 and 7 are browser steps that no test covers end to end, so they were done in a browser
against `npm run dev`.

| Section | Result |
| --- | --- |
| 1 · catalogue completeness | A missing key fails the type gate (`TS2741`). An **extra** key fails it too, by excess property checking (`TS2353`), which research D3 had predicted would need the test. A blank translation fails the test gate |
| 2 · content completeness | Removing the `es` half of a title fails the type gate (`TS2741`) |
| 3 · no string escapes the layer | `npm run lint` green. A visible literal and two joined translation calls each fail it, naming the file and line |
| 4 · safety | Removing the Spanish half of the blade step's precaution fails the type gate and `next build` refuses it. One module reaches both catalogues, the dispatcher, and the test names it; the resolver reaches neither and contains no fallback expression |
| 5 · pages per locale | `out/en.html` and `out/es.html`, one page each |
| 6 · switching keeps your place | Clicking the switcher on `/es` went to `/en` and the whole page was English |
| 7 · the choice survives, and the address wins | With `en` stored, `/` resolved to `/en`. Then `/es` rendered Spanish with `lang="es"` **while the stored choice was still `en`**: the address wins, as FR-015 requires |
| 8 · nothing changes language after it appears | 8 assertions over `out/`. With `out/` absent all 8 fail loudly rather than skipping |

Two incidental observations from the browser run. The plural forms resolve correctly through
`Intl.PluralRules`: the page reads "1 unidad" and "1 unit", not "1 unidades". And `hrefLang` on the
switcher's link is read back from the DOM as `hreflang`, so the capitalisation in the emitted HTML
is the attribute HTML parses, not a stray one.
