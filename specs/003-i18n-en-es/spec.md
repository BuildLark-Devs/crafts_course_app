# Feature Specification: Internationalisation, English and Spanish

**Feature Branch**: `003-i18n-en-es`

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "003 Internationalisation, English and Spanish. Every interface string
and every piece of course content is available in both locales and switchable at runtime, and
nothing half-translated can be published."

## User Scenarios & Testing *(mandatory)*

Two people are served here. The learner, who reads the course in the language they think in, and
the author, who must not be able to ship a lesson that is only half translated. The second exists
to protect the first, and in one respect protects their safety rather than their comfort.

### User Story 1 - A learner reads the whole course in their own language (Priority: P1)

A learner opens the course. Everything they can read is in one language: the navigation, the lesson,
the list of materials, the warning before the step with the knife. Nothing is in the other language,
and nothing changes language halfway down the page.

**Why this priority**: This is the feature. A course that is bilingual in patches is worse than a
course in one language, because the learner stops trusting which parts were written for them.

**Independent Test**: Walk every page in each locale and confirm that no string from the other
locale appears. Confirm the same for the fixture content.

**Acceptance Scenarios**:

1. **Given** a learner reading in Spanish, **When** they open any page, **Then** every word on it is
   Spanish, including anything that came from course content.
2. **Given** a learner reading in English, **When** they open the same page, **Then** the same is
   true in English, and the two pages carry the same information.
3. **Given** any page in either locale, **When** assistive technology reads it, **Then** the
   document's declared language matches the language of the text on the page.

### User Story 2 - Nothing half-translated can be published (Priority: P1)

An author adds an interface string, or a lesson, in one language and forgets the other. The build
stops and names what is missing and in which language.

**Why this priority**: Shares P1 with story 1 because it is what makes story 1 survive contact with
the second month of the project. A completeness rule enforced by attention lasts until the first
hurried afternoon.

**Independent Test**: Remove one interface string from one catalogue and confirm the build fails
naming the key and the locale. Repeat with one piece of content text.

**Acceptance Scenarios**:

1. **Given** an interface string present in English and missing in Spanish, **When** the build runs,
   **Then** it fails, naming the string and the locale that lacks it.
2. **Given** a lesson whose title exists in one locale only, **When** the build runs, **Then** it
   fails, naming the lesson, the field and the locale.
3. **Given** a user-facing string written directly into a page instead of through the
   internationalisation layer, **When** the quality gates run, **Then** they fail and point at it.
4. **Given** both catalogues complete, **When** the build runs, **Then** it succeeds.

### User Story 3 - A safety warning is never shown in a language the learner is not reading (Priority: P1)

A learner reading in Spanish reaches a step that involves a knife, or a decoration made of cold
porcelain. The precaution and the edibility label are in Spanish. They are never shown in English as
a stand-in, and they are never shown blank.

**Why this priority**: P1, and the reason this specification is not merely about comfort.
Constitution principle VI exists because a learner can be hurt by missing a warning or by mistaking
an inedible figure for food. Spec 002 made those strings impossible to omit. A translation layer
that falls back to the other language would reopen exactly that hole, and would do it silently: the
page would look complete.

**Independent Test**: Attempt to leave a precaution or an edibility label untranslated. Confirm it
cannot be published. Confirm that no code path shows one locale's safety text to a reader of the
other.

**Acceptance Scenarios**:

1. **Given** a step whose precaution exists in English only, **When** the build runs, **Then** it
   fails. It is treated exactly as a missing precaution, which spec 002 already refuses.
2. **Given** a learner reading in either locale, **When** any safety text is displayed, **Then** it
   is in the locale they are reading, and never substituted from the other.
3. **Given** the published site, **When** it is searched for a mechanism that substitutes one
   locale's text for another's, **Then** none exists.

### User Story 4 - A learner chooses a language and the choice sticks (Priority: P2)

A learner switches to the other language from wherever they are, and stays where they were rather
than being sent back to the beginning. They close the browser, come back the next day, and the
course is still in the language they chose.

**Why this priority**: P2 because a learner can read the course without it, by arriving at the right
address. It is what makes the course usable rather than merely available.

**Independent Test**: Switch language on a page other than the first, confirm the same content is
shown in the other language. Close and reopen the browser and confirm the choice survived.

**Acceptance Scenarios**:

1. **Given** a learner part-way through the course, **When** they switch language, **Then** they see
   the same place in the course in the other language, not the home page.
2. **Given** a learner who has chosen a language, **When** they return in a new session, **Then**
   the course opens in that language.
3. **Given** a learner who shares the address they are reading, **When** somebody else opens it,
   **Then** it opens in the language the first learner was reading.
4. **Given** a first-time visitor whose browser prefers a language the course offers, **When** they
   arrive at the address that states no locale, **Then** they are given that language, having been
   shown no course text in the other one on the way.

### Edge Cases

- A learner arrives at a page in a language, having previously chosen the other: the address wins.
  A shared link must open what it shows, or links stop being shareable.
- The one address that states no locale has to choose one, and cannot ask a server. It therefore
  decides on the learner's own device, which is the only place the answer exists. It may show
  nothing of the course until it has decided, because showing English prose and replacing it with
  Spanish a moment later is the flash FR-017 forbids, and on a slow connection it is not a flash at
  all.
- A first-time visitor whose browser prefers neither English nor Spanish: they get the default
  locale, and the switcher is in reach.
- A string exists in both catalogues but one is empty or whitespace: treated as missing. An empty
  translation is a forgotten one.
- A string exists in Spanish and not in English: refused symmetrically. The rule is completeness,
  not a hierarchy between the two languages.
- A key exists in a catalogue and nothing uses it: reported, not refused, like an unused definition
  in spec 002. The catalogue may run ahead of the interface.
- Content text that is deliberately identical in both locales, such as a proper name: must still be
  stated twice. Inferring a translation from a match would make a forgotten field look finished.
- Switching language where the other locale has no equivalent page: cannot arise, because nothing
  can be published in one locale only.
- A number, a quantity or a unit of measure inside a sentence: the sentence must be a single
  translatable string with the value placed into it, never assembled from fragments, because word
  order differs between the two languages.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST support exactly two locales, English and Spanish, and MUST treat them
  symmetrically: neither is a fallback for the other.
- **FR-002**: Every user-facing string MUST resolve through the internationalisation layer. A
  user-facing string written directly into a page or component MUST fail the quality gates.
- **FR-003**: The two interface catalogues MUST contain the same set of keys. The build MUST fail
  when a key exists in one and not the other.
- **FR-004**: A translation that is empty or only whitespace MUST be treated as missing.
- **FR-005**: Every user-facing text field of course content MUST carry a value for both locales,
  and the build MUST fail when one is absent.
- **FR-006**: A build failure for a missing translation MUST name the key or content field, the
  locale that lacks it, and the item it belongs to.
- **FR-007**: The system MUST NOT substitute one locale's text for another's at any point, for any
  string. Completeness is guaranteed before publication, so a substitution could only ever hide a
  defect.
- **FR-008**: Safety text, meaning a step's precaution and the labelling of a decoration's material
  and edibility, MUST be subject to FR-005 and FR-007 without exception, and a missing translation
  of safety text MUST fail the build exactly as a missing precaution does.
- **FR-009**: A user-facing sentence MUST be a single translatable unit. Sentences MUST NOT be
  assembled at display time from separately translated fragments.
- **FR-010**: A value placed inside a sentence, such as a quantity or a count, MUST be inserted into
  a translatable sentence rather than concatenated around it.
- **FR-011**: Every page MUST exist, pre-rendered, in both locales. Locale MUST NOT depend on any
  request-time negotiation, because there is no server.
- **FR-012**: The address of a page MUST determine its locale, so that a learner who shares what
  they are reading shares the language they are reading it in.
- **FR-013**: A language switcher MUST be reachable from every page and MUST take the learner to the
  same place in the other locale, not to the start.
- **FR-014**: The chosen language MUST persist across sessions on the same device, without an
  account.
- **FR-015**: A learner arriving at an address that states a locale MUST be shown that locale, even
  if their stored choice differs. The address wins.
- **FR-016**: A first-time visitor who has stated no choice MUST be given a locale their browser
  prefers, if the course offers it, and the default locale otherwise. This resolution MUST happen
  only at the one address that states no locale, and that address MUST NOT display course text in
  any language while resolving. Every other address states its own locale and resolves nothing.
- **FR-017**: A learner MUST NOT see text in one language replaced by the other after the page has
  appeared.
- **FR-018**: Each page's declared document language MUST match the locale of the text it shows.
- **FR-019**: A catalogue key that nothing uses MUST be reported without failing the build.
- **FR-020**: The engine MUST remain free of any particular craft, as spec 002 requires, and MUST
  NOT gain knowledge of any particular locale's wording. Locale is a parameter, not a branch.

### Key Entities

- **Locale**: one of exactly two, English or Spanish. Has a code, a name shown in its own language,
  and a document language value.
- **Message key**: the stable identifier of one interface string, the same in both catalogues.
- **Interface catalogue**: all interface strings for one locale, keyed by message key.
- **Localised text**: a user-facing text value of course content, carrying one string per locale.
  Replaces the plain string that spec 002's content model used for every text field.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Zero user-facing strings bypass the internationalisation layer, enforced by the
  quality gates rather than by review.
- **SC-002**: The two interface catalogues have identical key sets, and every content text field has
  a value in both locales. Removing any one of them fails the build.
- **SC-003**: No safety text can be published in one locale only, and no mechanism exists that would
  display safety text in a locale the learner is not reading.
- **SC-004**: Every page is reachable, pre-rendered, in both locales, and the number of pages is the
  same in each.
- **SC-005**: Switching language from any page lands on the same content in the other language, in
  100% of pages.
- **SC-006**: A chosen language survives closing and reopening the browser.
- **SC-007**: A shared address opens in the language it was shared from, regardless of the
  recipient's stored choice.
- **SC-008**: Every pre-rendered page declares a document language that matches its content.
- **SC-009**: No page shows text in one language and then replaces it with the other after
  appearing, including the address that states no locale and must choose one.

## Image Budget

Generated imagery is produced by the maintainer before implementation begins, never by the
application and never by a learner. Each specification states what it needs so the balance can be
topped up in advance.

| Need | Count | Resolution | Estimated cost |
| --- | --- | --- | --- |
| None. This feature translates words, and adds no picture. | 0 | n/a | $0.00 |

**Total for this specification: $0.00.** The first real image spend arrives with the first unit of
content in spec 006.

## Assumptions

- Spanish is the default locale. The constitution's own rationale for principle II says the learners
  are Spanish speakers and the course must read naturally to them; defaulting to English would make
  the majority of learners perform a step before they can read anything. English remains equal in
  every other respect, as FR-001 requires.
- The locale appears in the address of every page. It is the only way to satisfy both FR-011 and
  FR-012 without a server: a pre-rendered file has to live at some address, and the address is what
  a learner shares.
- Both catalogues are written by the maintainer. There is no translation workflow, no external
  translator and no machine translation in this specification. A missing translation is therefore a
  mistake rather than a pending task, which is why the build refuses it rather than tracking it.
- Course content text moves from a plain string to a value carrying both locales. This changes the
  content model that spec 002 established, which is expected: plan 002 recorded untranslated
  placeholder text as a deviation expiring with this specification.
- Regional variants are out of scope. One Spanish and one English, not es-CO and es-ES. The course
  is written in Colombia and the vocabulary of sugar craft is regional, but splitting the catalogue
  now would double the work before there is any content to split.
- The language a learner picks is a device preference, not an account setting, consistent with the
  constitution keeping learner state local and accountless.

## Dependencies

- Spec 001, merged: the quality gates this feature adds a rule to, and the pre-rendered build.
- Spec 002, merged: the content model whose text fields this feature localises, and the validator
  this feature extends rather than duplicates.

## Out of Scope

- The lesson player and any new screen, which is spec 004.
- Real course content, which is spec 006. The fixture and the seed course are translated here
  because they must be, not because they are the course.
- Localisation of anything that is not user-facing. The codebase, its comments, its documentation,
  its commit messages and its specifications stay in English, as principle II requires.
- Regional variants, right-to-left layout, and any third language.
- Translation of generated imagery or printable templates, which arrive with specs 005 and 008.
