# Implementation Plan: Interface and momentum

**Branch**: `014-interface-and-momentum` · **Spec**: [spec.md](./spec.md) · **Date**: 2026-12-31

**Input**: 36 requirements, 14 success criteria, 5 clarifications, a sixteen-row honest table,
16/16 on the quality checklist, committed at `031c501`.

## Summary

The course has nineteen lessons and forty-five designs behind an interface with **no persistent
navigation anywhere** and a motivation layer that is one sentence reporting a count. This plan adds
a navigation to 96 of the 403 built pages, a visual system over the tokens that already exist, a
personal destination at its own address, and a momentum layer that **stores nothing new**.

**There is no money stop in this specification.** 0 images, $0.00, already declared in
`docs/ROADMAP.md` and `imagery/budgets.json` and already committed. Nothing generates and nothing
spends, so no phase gates a spend and none should be invented.

## Technical Context

**Language** TypeScript 7 strict with `noUncheckedIndexedAccess` · **Runtime** Node 22.23.1 ·
**Framework** Next.js 16.5.3, `output: 'export'`, fully pre-rendered · **Styling** the stylesheet
facilities already in use, no package · **Testing** Vitest with jsdom 31 · **Lint** Biome 2.6.12,
dependency-cruiser R1–R8, nine project scripts.

**Scale** 8 routes becoming 9; 401 built pages becoming 403; 20 exported components becoming 25;
118 message keys becoming about 144; 169 lines of global stylesheet and 507 across seven modules.

**Budgets** 650 KB for the application's own code and 780 KB for one lesson step, whose worst page
measured 744 KB — about **36 KB of headroom**, and the whole 656-to-744 KB spread was the
photograph. Both are measured after the change, not reasoned about.

## Constitution Check

| Principle | How this plan satisfies it |
| --- | --- |
| I · Content-engine separation | No content changes. `src/app` resolves content to plain values; `src/ui` never imports `src/content`. R1–R8 unchanged |
| II · English codebase, bilingual interface | About 26 new keys, both halves required. D11 records the constraint that a label must reach a client component already resolved, or the cross-locale built test fails |
| III · One spec, one branch, one PR | This branch, one pull request, reviewed before 015 begins |
| IV · Tested before merge | `npm run check` and `npm run check:built` green at every phase commit |
| V · Secrets never in the repository | Nothing here touches a credential |
| VI · Honest and safe instruction | **FR-009 is this principle restated**: no streak, no countdown, no figure that falls. FR-021 refuses a celebration that could not still be meant on the hundredth visit. No precaution moves, and `precaution-order` passes untouched |

**Gate: PASS.** No violation, and one deliberate reinforcement — the plan's single sharpest
decision, D7, declines motion precisely so that an accommodation is not owed and then forgotten.

## The ten decisions

Taken in [research.md](./research.md) as D1–D12. In short:

1. **The navigation renders per page, not in a layout** (D1), because App Router layouts nest and
   cannot be removed by a child, so "in the layout" and "absent from 304 step pages" cannot both
   hold. Seven localised pages include it; the entry address and the step page do not.
2. **`/{locale}/workshop`** (D2), no parameter, locales enumerated — spec 011's project page is the
   exact precedent.
3. **The page formula is untouched** (D3), verified by reading `built-pages.test.ts:157-172` rather
   than assumed: it walks `out/{locale}/lesson` and `out/{locale}.html`, and the new page is in
   neither. 401 becomes 403.
4. **Five components** (D6): `SiteNavigation`, `ResumeCard`, `MomentumPanel`, `UnitProgress`,
   `StepProgress`.
5. **Every figure is split by layer** (D4), with the build-time half and the browser half named
   separately in a table, because spec 009 paid for getting this wrong and 010 and 011 confirmed it.
6. **An unknown figure renders as nothing, never as zero** (D5): a zero that becomes six is a false
   statement briefly shown.
7. **Two accents, each with a non-colour companion** (D8): completion carries a tick and a word; the
   primary action is distinguished by position and weight.
8. **One layout at every width** (D9): the navigation stays bottom-fixed and its row is capped at
   the reading measure and centred, rather than stretched across a wide window.
9. **No motion at all** (D7). The zero stays zero and `prefers-reduced-motion` stays unowed.
10. **FR-013b ships nothing** (D10). A disabled control is still a control a learner can be
    disappointed by.

## Phases

One commit per phase. Both gates green at every commit.

| # | What | Stories | New components | Pages |
| --- | --- | --- | --- | --- |
| 1 | The visual system: tokens, type scale, radius, card surfaces, focus states. No new component and no new route | — | 0 | 401 |
| 2 | `SiteNavigation`, its strings, inclusion on seven pages, and the `workshop` route as a page that exists and says what it is for | US2 | 1 | **403** |
| 3 | `MomentumPanel`, and the gallery moves from the project page to the workshop | US3 | 1 | 403 |
| 4 | The course home: `ResumeCard` in its three states, `UnitProgress` with the finished state, the first-visit state | US1 | 2 | 403 |
| 5 | The step screen: `StepProgress` and the restyle, with no navigation and no moved precaution | US1 | 1 | 403 |
| 6 | Checkpoint and design library restyle, and the sentence that says nothing is graded | US3 | 0 | 403 |
| 7 | Measurements, the numbered refusals, `CLAUDE.md`, the records | — | 0 | 403 |
| 8 | The by-hand quickstart | — | 0 | 403 |

**Why phase 1 is alone.** A token change touches every page and nothing else. If it lands with a
component, a regression in either is attributed to both.

**Why the workshop route arrives in phase 2 rather than phase 3.** The navigation has four
destinations and one of them must exist, or phase 2 ships a control that leads nowhere — which is
the thing FR-013b forbids elsewhere and would be no better here.

## What must not change

Twelve checks, each with an empty `git diff --stat`, and why this specification cannot legitimately
need to change it.

| Check | Why it cannot need to change |
| --- | --- |
| `tests/unit/optional-fields-documented.test.ts` | No field is added anywhere. This would be the **eighth** consecutive specification |
| `tests/built/built-pages.test.ts` | D3. The new route is outside the walk |
| `tests/unit/progress-store.test.ts` | The stored shapes are excluded absolutely since clarification |
| `tests/unit/checkpoint-answers.test.ts` | As above |
| `tests/unit/gallery-store.test.ts` | As above. The gallery **moves page**; its record does not move |
| `tests/built/precaution-order.test.ts` | A restyle must not move a precaution, and phase 5 is where that could happen |
| `tests/unit/design-entries.test.ts` | The engine is untouched |
| `tests/unit/design-occasions.test.ts` | As above |
| `tests/unit/catalogue-coverage.test.ts` | As above |
| `tests/integration/real-content.test.ts` | No content changes, so no diagnostic changes |
| `tests/unit/checkpoint-pictures.test.ts` | As above |
| `tests/unit/content-edibility.test.ts` | As above |

**Three will legitimately change, with intent.** `tests/unit/player-surface.test.ts` gains five
components. `tests/built/accessibility.test.ts` examines 403 pages instead of 401. `tests/built/
offline.test.ts` may need the new route in whatever it enumerates, and if it does not, that is
reported rather than assumed.

## What the gates will not catch

Nineteen rows. This specification is almost entirely about how something looks, which is where
automated checking is weakest.

| # | The claim | What a gate establishes | What only a person can |
| --- | --- | --- | --- |
| 1 | The interface is good-looking | Nothing | Look at all nine routes in both languages |
| 2 | The methodology prevents abandonment | Nothing — **and nor can a person**. No learners, no analytics, no telemetry | Nothing. It is a belief with its reasoning and must never read as a measured outcome |
| 3 | A finished unit reads as earned | That it appears only on true completion | Read it after finishing a unit |
| 4 | 44 × 44 is really hit | The class and the rule. jsdom does no layout | Measure at 375 px |
| 5 | The Spanish half of a promise means the English half | Both halves exist and neither is blank | Read them. *Nothing here ever goes down* is a promise |
| 6 | The navigation does not fight the step control | That it is absent from 304 step pages | Work a lesson on a phone |
| 7 | An unknown figure never shows as zero | That the figure is absent from the built markup | Watch a slow device |
| 8 | The first-visit state invites rather than reproaches | That it renders | Judge the tone |
| 9 | The accents are distinguishable | Contrast ratios | Judge the pairs spec 012 exempted as decorative |
| 10 | Completion is not signalled by colour alone | That a tick and a word are present | Confirm the word is the signal and the colour is the decoration |
| 11 | Both budgets hold | Both, exactly | Nothing |
| 12 | No address moved and two were added | The count: 401 → 403, formula untouched | Open a real bookmark of the project page |
| 13 | The gallery still works where it now lives | That the component renders and the record is unchanged | Add a photograph on the new page |
| 14 | The interface works offline | That the worker ships and is network-first. **No gate runs the service worker** | Aeroplane mode on a real phone |
| 15 | No motion exists | Four counts at zero, comments stripped | Nothing |
| 16 | Nothing ships pointing at *create your own designs* | That no such control is in the markup | Judge whether reserving the place reads as a plan or a gap |
| 17 | A label is not assembled from two translated strings | The visible half | **It cannot see a sentence joined inside a client component from two props** (D11) |
| 18 | The resume card opens the right step | That it uses the last visited value | Leave mid-lesson, come back, check it is the same step |
| 19 | A wide window is not absurd | Nothing | Open it at 1,600 px |

| 20 | **Nothing established that the skip link precedes the navigation.** `accessibility.test.ts` pairs the link with its target — spec 012 recorded that a link pointing at nothing focuses nothing — but says nothing about ORDER, which is the whole of what a skip link is for. Found by refusal 3 having no assertion to fail. An assertion now exists; before this specification, nothing did. |
| 21 | **Nothing refused a second direct reader of `localStorage`, or a storage key nobody declared.** Spec 012's note says `globalThis.localStorage` appears in exactly one file in `src/`; that was true the way an unguarded invariant is true. Refusal 11 introduced an undeclared key AND a second reader and **the entire gate stayed green — 1,689 tests**. `tests/unit/storage-single-reader.test.ts` now refuses both, naming the file and naming the key. |
| 22 | **Nothing could see a fifth navigation destination**, because the honest reading of FR-013b is that there is nothing to look for. The only checkable property is how many destinations are really there, so the assertion counts four. A label that says something other than what it links to is still invisible to every gate. |
| 23 | **Whether 638 KB of 650 is comfortable is a judgement, not a measurement.** The gate passes. The interface spent roughly 15 KB of the step page's 36 KB of headroom and left the application's own code 12 KB below its ceiling. Whether that is fine or whether the budget was always going to be reached is quickstart §9 and the maintainer's call. |

## Deviations

| # | The spec says | What this plan does | Why |
| --- | --- | --- | --- |
| 1 | FR-004 requires the navigation on "every localised page" | Every localised page **except the 304 step pages**, per FR-008 | The two requirements are in tension in the spec's own text. FR-008 is the later and more specific, and it was settled by clarification; FR-004's wording is corrected in the spec by this plan rather than quietly reinterpreted |
| 2 | Nothing under `src/content` changes | `src/content/messages/{en,es}.ts` gain about 26 keys | The exclusion means lessons, decorations and craft vocabulary. D11 records this so the exclusion is not read too literally |

### Found while implementing

3. **`StepProgress` reads no record, where the plan had it marking the completed steps.** That
   needs a client component on the thinnest-budget page in the course, landing on 304 of the 403
   pages, to re-say what the position already says — and FR-008 keeps the navigation off exactly
   those pages to protect that headroom, so spending it here would undo the saving inside one
   specification. It is also the only version with no moment at which it is wrong.

4. **The plan predicted three tests would legitimately change. One of the three did; the other two
   did not; and two it did not predict did.**

   | Test | Predicted | Actual |
   | --- | --- | --- |
   | `player-surface` | changes | **changed**, 19 components to 24 |
   | `accessibility` | changes, 401 → 403 | **UNCHANGED, empty diff.** It walks `out/` rather than asserting a count, so it examined the two new pages and stayed green with no edit |
   | `offline` | may need the new route | **UNCHANGED, empty diff.** It enumerates nothing route-shaped, so it needed nothing. Reported rather than assumed |
   | `final-project` | not predicted | **changed.** It asserted spec 011's no-script guarantees at the project address, and the gallery moved |
   | `checkpoint-questions` | not predicted | **changed.** `toHaveLength(11)` over the checkpoint keys, which a twelfth key turned red |

5. **The message-key count was 109, not the 118 the specification stated**, and this specification
   added **28**, where research D11 estimated about 26. 137 now. The 118 counted something else.

6. **Two components were named in the plan and two guarantees it relied on were held by nothing.**
   See rows 20 and 21 below.

## Complexity Tracking## Complexity Tracking

| # | The complexity | Why it is accepted |
| --- | --- | --- |
| 1 | The navigation is repeated in seven page files rather than declared once | D1. The alternative hides the rule in the directory structure. A built test counts the pages that carry it, so the repetition cannot drift silently |
| 2 | Five new components on a surface deliberately hard to grow | D6 names each and says what it earns. `ResumeCard` is one component in three states rather than three components |
| 3 | Every figure is read twice — once as content at build time, once as a record in the browser | D4. It is the only arrangement the layer rules permit, and three specifications have already paid for the alternative |
| 4 | A ninth route | D2. It is what makes the personal destination reachable, which is the whole of US3 |
