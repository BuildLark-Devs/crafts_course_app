# Feature Specification: Paid access

**Feature Branch**: `017-paid-access`

**Created**: 2027-01-01

**Status**: Draft

**Input**: A single payment buys access to the course. A learner arrives at a page that explains
what the application is for, pays through Wompi, and is let in. Everything except that page is
behind a server that decides whether this learner is entitled to what they asked for.

## Why this specification exists, and what it costs

Sixteen specifications built a course that anybody can read. This one makes it a product that
must be bought, and **that is not a feature added to the side of the application — it changes
what the application is.** Saying so first is the point of this section.

### The constitution was amended before a line of this was written

`.specify/memory/constitution.md` went from **v1.2.0 to v2.0.0** in its own pull request, #20,
merged at `aa214a1`, because the document forbade what this specification requires: the published
application had to need *"no server-side execution to serve a lesson"*. An amendment MUST NOT be
bundled with feature work, so it went first and alone.

The sentence this entire specification is held against is now:

> Serving a page MAY require the server to decide whether this learner is entitled to it. **That
> decision MUST be the only thing the server contributes: it admits or it refuses, and it MUST NOT
> alter, assemble, reorder or personalise what is then served.**

That is the line between a gate and a rendering server. A specification that blurs it has spent
an amendment on nothing. Every requirement below that touches the server is written to stay on
the gate side of it, and the one place where somebody will be tempted to cross it — a page that
greets the learner by name, or a lesson list filtered to what they have bought — is refused
explicitly in FR-056 and FR-057.

### The decision was the maintainer's and it went against the recommendation

Three options were put to the maintainer with their costs stated in advance:

| Option | What it buys | What it costs |
| --- | --- | --- |
| A licence token, no server gate | The purchase unlocks the interface; content stays public at its URL | Honest but unenforced. Recommended. |
| **Real authentication** | A server refuses anyone who has not paid | **Chosen.** Reverses the static export, the eight systems below, and the offline model |
| Two origins | Marketing public, course private | Real, but specs 012 and 015 rebuilt for the closed origin |

**The maintainer chose real authentication knowing that.** A later reader will ask why this
project abandoned a static export after defending it through fifteen specifications; this table is
the answer, and it is recorded here rather than reconstructed later.

The second decision, also made against the recommendation: **there is no free sample.** A buyer
pays having seen the landing page and not one lesson. Unit 1 as a free sample was recommended and
overruled. Honest row 26 records that nothing in this repository can establish whether a person
will pay for a course they have not seen, and this specification does not pretend otherwise.

### Imagery: 0 images, $0.00

The third consecutive specification that spends nothing, and the fourth overall. **259
photographs already ship** — nineteen lesson covers, forty-five decoration pictures, twelve
comparison pictures, five for the final project, and 152 step photographs. A page that sells a
craft course should show that course's own work, which is also the only honest thing to show:
a bought stock photograph of somebody else's cake is a claim about what this course produces.

**If any decision in planning or implementation wants a bespoke image, that is a budget raise
needing the maintainer's explicit yes, not a rounding of zero.** The roadmap total stays 283
images and $2.83.

### The roadmap entry this displaces has now been renumbered three times

`docs/ROADMAP.md` holds `### 017 · Create your own designs`. It was 015, then 016, then 017, and
it becomes **018**. Its own line already says being renumbered twice "is worth noticing about
placeholders"; three times is past noticing. **An entry with no specification behind it has now
been overtaken by three that had one**, and the lesson is not that the numbering is unlucky: it is
that reserving a number for work nobody has specified reserves nothing and costs an edit every
time. The pointer line must say so in those words.

The roadmap row and the `"017"` entry in `imagery/budgets.json` land together in phase 1, because
`check-imagery-budgets.mjs` matches three-digit rows and names the file that lacks one.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - A stranger buys the course (Priority: P1)

Somebody who has never seen the application opens its address. They get a page that says what the
course teaches, shows work from the course itself, says what it costs and what the price does not
include, and offers one control: buy. That control takes them to Wompi's own payment page, where
they pay. They come back to a page that tells them their payment is being confirmed. Shortly
afterwards an email arrives: the payment is approved, they are welcome, and a link signs them in.
They follow it and the course opens.

**Why this priority**: Without it there is no product to sell and no revenue. It is also the only
journey that a person who is not already a user can take, which makes it the only one that can be
tested with no prior state at all.

**Independent Test**: In Wompi's sandbox, complete a purchase end to end with a test card and
confirm that access is granted, that exactly one email arrives, and that the course opens. Fully
testable without any other story existing.

**Acceptance Scenarios**:

1. **Given** a person who has never visited, **When** they open the application's address,
   **Then** they see the landing page, and no lesson, unit, design, checkpoint, workshop or
   project page is reachable from it or by typing its address.
2. **Given** the landing page, **When** they read it, **Then** the price, the currency, what the
   payment buys and what it does not buy are all stated before any control that takes money.
3. **Given** the buy control, **When** they activate it, **Then** they arrive at Wompi's hosted
   page, and no field on any page of this application has asked for a card number.
4. **Given** a payment Wompi reports as approved, **When** the verified event reaches this
   application, **Then** the entitlement is recorded against the payer's email address and one
   welcome email is sent.
5. **Given** that welcome email, **When** the buyer follows its sign-in link, **Then** the course
   opens, and the first page they see is the course page and not a page about their purchase.
6. **Given** a payment Wompi reports as declined, **When** the verified event reaches this
   application, **Then** no entitlement is recorded, no welcome email is sent, and the buyer is
   told plainly on returning that the payment did not go through and how to try again.

---

### User Story 2 - A learner who has bought comes back (Priority: P2)

A learner who bought the course last week opens the application on a different device. They are
asked for their email address, a link arrives, they follow it, and the course opens where they
left it on *that* device — which, because progress lives on the device, means at the beginning on
a new one.

**Why this priority**: A purchase that cannot be reclaimed on a second device is a purchase the
buyer will believe they lost. It is second only because nobody can come back before the first
person has bought.

**Independent Test**: With an entitlement recorded by hand, sign in on a clean browser profile and
confirm the course opens and that no progress has travelled with the account.

**Acceptance Scenarios**:

1. **Given** a recorded entitlement, **When** the learner asks to sign in with that email address,
   **Then** a sign-in link is sent to it and nothing in the application's reply reveals whether
   that address has bought anything.
2. **Given** a signed-in learner on a new device, **When** the course opens, **Then** their
   progress is empty, because progress is on the device and a purchase record MUST NOT be used to
   reconstruct it.
3. **Given** an email address with no entitlement, **When** it asks to sign in, **Then** the reply
   is indistinguishable from the reply to an address that has one.
4. **Given** a signed-in learner, **When** they sign out, **Then** the course is no longer served
   to that browser and their progress on that device is left untouched.

---

### User Story 3 - A learner works offline, having paid (Priority: P3)

A learner who has bought the course opens a lesson in the kitchen, puts the phone on the counter
and loses signal halfway through. The step they are on keeps working. The next step, which they
had already opened, keeps working. Nothing asks them to sign in again while their hands are
covered in fondant.

**Why this priority**: It is a constitutional obligation rather than a nicety — *"What a paying
learner has bought MUST stay available to them offline once they have opened it"* — and the
reason the constitution gives is safety: three lessons declare a blade or wire, and a precaution
that fails to load in front of one is a safety failure.

**Independent Test**: Sign in, open a lesson, put a real phone into aeroplane mode, and walk the
steps already opened. Spec 012 recorded that the browser's offline toggle is not the same thing.

**Acceptance Scenarios**:

1. **Given** a signed-in learner who has opened a lesson, **When** the network goes away,
   **Then** every page of that lesson they had already opened still renders, precaution included.
2. **Given** a signed-in learner offline, **When** their session would have expired,
   **Then** what they have already opened still renders, and they are not signed out while
   offline.
3. **Given** a learner who signs out deliberately, **When** they do so, **Then** the cached course
   is removed from that device, because a sign-out is a statement and an expiry is not.

---

### Edge Cases

- **The buyer mistypes their email at Wompi.** The entitlement is recorded against an address that
  reaches nobody. There MUST be a human recovery path, because this will happen and no automatic
  one is possible: the application has no other identifier for that person.
- **The buyer pays with one address and wants access at another.** The same path.
- **Wompi sends the same event four times**, which its retry policy makes ordinary rather than
  exceptional. Access must be granted once and exactly one email sent.
- **Wompi's event never arrives** — a deploy, an outage, a misconfigured event URL. The buyer has
  paid and has nothing. They must be able to tell somebody, and the page they return to must not
  claim the payment failed when the application simply does not know yet.
- **The buyer closes the tab at Wompi's page** and never returns. The event may still arrive.
- **The redirect is forged.** Somebody constructs the return URL with a transaction id by hand.
  Nothing may follow from it, because the redirect MUST NOT by itself grant access.
- **The event is forged.** Somebody posts a well-formed payload at the event endpoint.
- **`signature.properties` changes**, which Wompi's documentation says it may. A verifier that
  hard-coded the field list now rejects every genuine event, silently and completely.
- **A sign-in link is forwarded**, deliberately or by an email client that prefetches links.
- **Two people use one purchase**, sharing the email address. This specification does not prevent
  it and must not claim to.
- **A learner is offline when they first install the application**, which spec 015 decided should
  fail honestly rather than promise anything. A sign-in wall cannot work offline either.
- **The session expires while the learner is mid-step and online.** Different from offline, and
  the answer must not be to lose their place.
- **A search engine, or the Wayback Machine, holds a copy** of pages crawled while the course was
  public. The gate cannot retrieve those, and the course must not imply it can.
- **The maintainer needs to look at the course** without buying it.
- **Somebody asks for their money back**, which is the subject of one of this specification's
  three open questions.
- **A learner changes nothing and simply returns after a year.** A purchase with no expiry must
  still open, though the session will have lapsed and they will sign in again.
- **One buyer, a phone and a tablet.** The single-session rule displaces them every time they
  change device. This is the cost of the rule and it is paid by the honest buyer, not by the
  sharer, who pays the same cost and minds it more.
- **A learner is displaced while offline**, keeps working from the cache, and learns only when
  the network returns. FR-076 makes this a stated property rather than a defect.
- **Two devices sign in within seconds of each other**, each displacing the other. The rule must
  settle rather than oscillate.
- **A buyer asks to be forgotten and then wants back in.** They bought something they can no
  longer reach, and FR-045e is why they were told so before paying.

## Requirements *(mandatory)*

### The gate

- **FR-001**: The application MUST NOT serve any unit, lesson, step, checkpoint, design, occasion,
  workshop or final-project page to a request that carries no valid session.
- **FR-002**: The decision to serve or refuse MUST be the only thing the server contributes. The
  bytes served to an entitled learner MUST be byte-for-byte what the build produced.
- **FR-003**: The server MUST NOT alter, assemble, reorder or personalise a page for the learner
  who asked for it.
- **FR-004**: Every page the learner can reach MUST still be built and validated at authoring
  time. Nothing in this specification may move content assembly to request time.
- **FR-005**: A refused request MUST lead the person to the landing page at
  `/{locale}/welcome`, and MUST NOT disclose whether the address they asked for exists.
  Leading them there is **refusing**, not altering: the page they asked for is not served and
  nothing about it is changed.
- **FR-006**: Six new pages — `/{locale}/welcome`, `/{locale}/sign-in` and
  `/{locale}/payment`, two locales each — MUST be reachable with no session, along with the
  entry address, the two manifests and the application's icons.
- **FR-006a**: **No existing address moves.** `/` keeps choosing a language and keeps linking
  no manifest, which spec 015 decided deliberately and `tests/built/manifest.test.ts` asserts
  of `out/index.html`. `/{locale}` stays the course page. Both manifests keep `start_url` at
  `/en` and `/es` and `scope` at `/`, so **FR-065 is satisfied by changing nothing**: an
  installed application still opens at the course page, and a signed-out visitor is refused
  from there to the landing page.
- **FR-006b**: The built page count rises from **415 to 421**. The guard in FR-060 MUST record
  the new figure and MUST keep proving that no page present before this specification moved.
- **FR-007**: The gate MUST apply to the page's own assets — its photographs and printable
  templates — and not only to its markup, or a lesson's pictures remain public while its words are
  not.

### The landing page

- **FR-008**: The landing page MUST state what the course teaches, in both languages, each half
  required and neither a machine translation of the other.
- **FR-009**: It MUST show work the course itself produces, using photographs that already ship.
- **FR-010**: It MUST state the price, **$10,000 COP**, and the currency, before any control
  that takes money. The price is **content**, not configuration: it is a user-facing string in
  both catalogues, reviewed like any other, and changing it is a release. Configuration would
  let a price change without anyone reading the sentence around it, and that sentence is what
  principle VI governs. The amount sent to the provider is in centavos: **1,000,000**.
- **FR-011**: It MUST state what the payment buys: the whole course, one payment, no expiry.
- **FR-012**: It MUST state what the payment does **not** buy, which principle VI now requires
  in those words.
- **FR-012a**: It MUST state **a concrete period within which a buyer may withdraw and be
  refunded**, and how to ask. Saying nothing about a refund is itself a claim, which is why a
  stated window was chosen over silence.
- **FR-012b**: The length of that period, and whether it satisfies the law where the course is
  sold, MUST be supplied and checked by a person qualified to judge it. **This specification
  states no position on what any law requires and no figure is invented here.** The page MUST
  NOT be published with a placeholder in place of the period.
- **FR-013**: It MUST NOT use a countdown timer, an invented scarcity, a fabricated testimonial, a
  review count, or a struck-through price that was never charged.
- **FR-014**: It MUST NOT imply that the offer expires when it does not.
- **FR-015**: It MUST NOT claim a protection the application does not have. What a purchase
  prevents is stated in FR-055.
- **FR-016**: It MUST NOT promise income, which principle VI forbids for the course and which a
  page that asks for money is the likeliest place to break.
- **FR-017**: It MUST offer exactly one way to proceed to payment, because a page with two buy
  buttons is a page that has started persuading.
- **FR-018**: It MUST be reachable and readable with no scripts running, since it is the only page
  a stranger sees and a blank page sells nothing.

### Payment

- **FR-019**: Payment MUST happen on the payment provider's own hosted page.
- **FR-020**: No field anywhere in this application may accept a card number, a bank detail or any
  other payment instrument, and none may be logged or stored.
- **FR-021**: The checkout MUST carry the public key, the currency, the amount in centavos, a
  reference unique to that attempt, and an integrity signature.
- **FR-022**: The integrity signature MUST be computed where the integrity secret is held and
  never in the browser. Wompi's documentation *recommends* this strongly rather than requiring it;
  under v2.0.0 there is a server, so the recommendation is taken as settled.
- **FR-023**: The reference MUST be unique per attempt and MUST NOT contain anything about the
  person beyond what matching a payment to an entitlement requires.
- **FR-024**: The application MUST learn a payment's outcome only from the provider's verified
  server-to-server event.
- **FR-025**: The browser's redirect back from the provider MUST be treated as informational and
  MUST NOT by itself grant access, record an entitlement or send an email.
- **FR-026**: The page the buyer returns to MUST distinguish three states honestly: approved,
  declined, and **not yet known**, and MUST NOT present the third as either of the others.
- **FR-027**: The application MUST NOT query a transaction from the browser. Wompi's documentation
  states this is no longer supported.

### The event receiver

- **FR-028**: The receiver MUST verify every event's checksum before acting on it, and MUST ignore
  an event whose checksum does not match.
- **FR-029**: The field list used to build the checksum MUST be read from the event's own
  `signature.properties` and MUST NOT be hard-coded, because Wompi's documentation says that list
  can change and a hard-coded copy would reject every genuine event from the day it does.
- **FR-030**: The receiver MUST be idempotent. The same event arriving four times MUST grant
  access once and send one email. Wompi retries up to three times within 24 hours when it does not
  receive HTTP 200, so repetition is ordinary rather than exceptional.
- **FR-031**: The receiver MUST answer HTTP 200 once it has durably recorded the event, and MUST
  NOT answer 200 before that.
- **FR-032**: The receiver MUST distinguish the sandbox environment from production using the
  event's own `environment` field, and MUST NOT grant production access on a test event.
- **FR-033**: The receiver MUST record enough to answer "did this person pay, and when", and no
  more.
- **FR-034**: A failure to verify MUST be recorded in a form a person can investigate, without
  recording any part of any secret.

### Identity and entitlement

- **FR-035**: An account MUST consist of an email address and nothing else. No name, no telephone
  number, no address, no password.
- **FR-036**: Signing in MUST be by **a code sent to that address**, which the learner can read
  on one device and type on another, so that this application never holds a password. A code
  rather than only a link, because the buyer reads their email on a phone and may be signing
  in on a tablet. **One transactional email provider sends both** the code and the welcome
  message — the maintainer chose a single provider over the platform's built-in passwordless
  sign-in, for control over how each message reads in both languages and for one place to look
  when a message does not arrive.
- **FR-036a**: Because sign-in is not delegated to an identity provider, **this application owns
  it**: it MUST generate the code, set its expiry, and enforce that it works once. That is a consequence of the provider choice and is written here so that it is not
  discovered during implementation. It is also the single most security-sensitive piece of code
  this specification adds.
- **FR-037**: An entitlement MUST be recorded against the email address the payment reports.
- **FR-038**: A purchase MUST create the entitlement whether or not anybody has ever signed in
  with that address, because the ordinary case is that the buyer pays first and exists second.
- **FR-039**: Signing in MUST be how a person claims an entitlement that already exists, not a
  step before buying.
- **FR-040**: The reply to a sign-in request MUST be the same whether or not that address has an
  entitlement, so that the application cannot be used to discover who has bought.
- **FR-041**: A sign-in code MUST expire, MUST work once, and MUST NOT be reusable after it has
  been used.
- **FR-041a**: A sign-in code MUST resist guessing. **This requirement was missing and was found
  while planning, not while clarifying** — FR-041 asked for expiry and single use and said
  nothing about an attacker, who does not need a particular buyer's code because any valid one
  opens the course. It is recorded here rather than patched quietly, as spec 013 recorded its
  vacuous coverage check and spec 015 recorded its miscounting icon check.
- **FR-041b**: A code MUST be refused after a small number of wrong attempts, and the limit MUST
  be on the code rather than only on the device asking, or an attacker changes device.
- **FR-041c**: Requesting codes repeatedly for one address MUST be throttled, so that asking
  again cannot widen the window by holding many valid codes open at once.
- **FR-042**: A purchase record MUST NOT be used to reconstruct progress. Progress stays in the
  learner's own device storage, where specs 007, 010 and 011 put it and where v2.0.0 now keeps it
  constitutionally.
- **FR-043**: The application MUST NOT write a learner's progress, gallery or checkpoint answers
  to any server, which `check-no-exfiltration.mjs` already refuses and which this specification
  must not become the reason to relax.
- **FR-044**: There MUST be a way for the maintainer to record, amend or revoke an entitlement by
  hand, because a mistyped address has no automatic remedy.
- **FR-045**: Signing out MUST end the session on that device and MUST leave the learner's
  progress on it untouched.
- **FR-045a**: A session MUST be **long-lived and renewed by use**: it expires only after a
  long period with the application unopened, and every visit renews it. A learner who decorates
  once a fortnight MUST NOT meet the sign-in page again. The exact period is a planning
  decision; that it is renewed rather than fixed is not.
- **FR-045b**: A session expiring while the learner is **online** MUST return them to the page
  they were on once they sign in again. Their position comes from the device, never from the
  purchase record, which FR-042 forbids.
- **FR-045c**: A buyer MUST be able to ask for their personal data to be removed. Removing it
  **ends their access**, because the email address is the only thing that holds it.
- **FR-045d**: Removal MUST delete the email address and everything that identifies the person,
  and MUST keep **the proof that a purchase happened** — the provider reference, the amount and
  the date, with nobody attached to them — so that a later claim or an accounting question can
  be answered.
- **FR-045e**: The landing page MUST say, before payment, that the email address is the only
  thing that holds access, that removing it ends that access, and that **a record of the
  purchase itself is kept**. Keeping something after a person has asked to be forgotten is
  exactly the kind of thing principle VI requires to be said plainly rather than buried.
- **FR-045f**: Whether FR-045d satisfies the law where the course is sold MUST be checked by a
  person qualified to judge it, as FR-012b already requires of the withdrawal period. **This
  specification states no position on what any data-protection law requires.**

### One session at a time

- **FR-072**: An entitlement MUST have **at most one active session**. Signing in on a device
  ends the session on whichever device held it.
- **FR-073**: The device that has just signed in MUST be told that it closed a session
  elsewhere, so that a buyer learns the rule by using the application rather than from a help
  page nobody reads.
- **FR-074**: The displaced device MUST be told **why** it was closed and MUST be offered the
  way back in. Being signed out with no explanation is indistinguishable from a fault, and a
  buyer who believes the application is broken is a refund request.
- **FR-075**: Displacement MUST NOT discard the learner's progress on the displaced device.
  FR-042 and FR-045 already require it; it is restated here because this is the one place in
  the specification where something is taken away from somebody who has paid.
- **FR-076**: **The cap is enforced online and cannot be enforced offline.** A displaced device
  with no network cannot be told, and FR-046 requires it to keep serving what the learner has
  already opened. It learns it was displaced when it next reaches the network. This is written
  as a property rather than left to be discovered: the limit is real against two people using
  the course at the same time, and it is not a lock.
- **FR-077**: No page may claim that the single-session rule prevents sharing. It makes sharing
  inconvenient, which is a different thing, and FR-055 already forbids overstating it.

### Offline
- **FR-046**: Content a learner has opened while entitled MUST keep working offline.
- **FR-047**: A session expiring while the learner is offline MUST NOT take away what they have
  already opened.
- **FR-048**: The application MUST NOT ask a learner to sign in while they are offline.
- **FR-049**: Signing out deliberately MUST remove the cached course from that device.
- **FR-050**: The worker MUST NOT cache a refusal page as though it were content, which would
  leave a paying learner with a permanent sign-in wall in their cache.

### The email

- **FR-051**: Exactly one welcome email MUST be sent per approved purchase.
- **FR-052**: It MUST confirm the payment, welcome the buyer, and carry a link that signs them in.
- **FR-053**: It MUST be in the language the buyer was using when they bought.
- **FR-054**: It MUST NOT contain a tracking pixel, an open-tracking link or any other measurement
  of whether it was read.

### Honesty about what this buys

- **FR-055**: The course MUST NOT claim that a purchase protects the content from copying. The
  gate refuses an unauthenticated request; it does not prevent a person who has paid from keeping
  what they were served. This is stated here so that no page is written as though it were
  otherwise.
- **FR-056**: No page may be personalised to the learner. A page that greeted somebody by name
  would cross the line the amendment drew.
- **FR-057**: No page's content may vary by what the learner has bought. There is one thing to
  buy, so a lesson list filtered by entitlement would be a rendering server built to solve a
  problem that does not exist.

### What this specification must repair

These are not side effects. Eight systems this project built are invalidated by the amendment, and
a specification that left one unmentioned would leave a check that examines nothing.

- **FR-058**: The static export MUST be replaced by a deployment that can refuse a request, and
  `next.config.ts`'s comment citing constitution v1.2.0 MUST be corrected rather than left.
- **FR-059**: The fourteen built test files MUST be repointed at whatever the build now produces,
  and each MUST fail loudly when it finds nothing, never pass silently. This project has been
  caught four times by a check that examined nothing.
- **FR-060**: The page-count guard MUST survive in substance. Pages are still built ahead of time;
  what changes is where they land and who is allowed to fetch them. The guard that proved no
  address moved MUST keep proving it.
- **FR-061**: Both budgets MUST keep being measured — 640 KB of 650 for code, 763 KB of 780 for
  the heaviest of 304 steps — against whatever the build now produces.
- **FR-062**: `check-no-secrets.mjs` MUST keep failing a build when a secret reaches the client.
  Wompi's **public** key is meant to ship, so the check needs an explicit allowance for it by name.
  **The check MUST NOT be weakened to make a build pass**; spec 012 recorded that a figure
  corrected before it landed is not the same thing as one raised to get past a gate.
- **FR-063**: `check-no-exfiltration.mjs` MUST keep refusing network primitives in `src/`. The
  checkout needs a form, an action attribute and an absolute URL; each MUST be pinned **by file
  and by count**, the pattern spec 011 invented for `download` and spec 012 reused for `fetch(`.
  Spec 011 recorded why the count exists: a second occurrence in the pinned file passes the file
  check alone.
- **FR-064**: Spec 012's service worker MUST be reconciled with the gate, keeping its network-first
  behaviour, which was a safety decision and not a preference.
- **FR-065**: Spec 015's two manifests MUST be reconciled with a sign-in wall at what is currently
  their `start_url`, keeping `scope` at `/` so the language switcher does not throw a learner out
  of the installed application.
- **FR-066**: `CLAUDE.md` MUST gain a section for this specification, and any of its statements
  that the amendment falsified MUST be corrected rather than extended.

### Credentials

- **FR-067**: Four credentials exist: a public key, a private key, an integrity secret and an
  events secret. **Only the public key may reach the browser.**
- **FR-068**: No credential may enter the repository, in any form, at any time.
- **FR-069**: The three secrets MUST live in the hosting provider's secret store in production and
  in an ignored local file in development.
- **FR-070**: No log, error message, test fixture or documentation file may contain a credential's
  value, its length, or a prefix of one.
- **FR-071**: Sandbox and production credentials MUST be distinguishable in configuration, so that
  a test key in production fails loudly rather than taking money into the wrong place.

### Key Entities

- **Entitlement**: that an email address has bought the course. Holds the address, the provider's
  transaction reference, and when it was granted. Holds no name, no payment instrument, and
  nothing about what the learner has done.
- **Processed event**: that a given provider event has already been acted on, which is what makes
  FR-030 possible. Holds the event's identity and when it was handled.
- **Session**: that this browser is currently allowed to be served course pages. **There is at
  most one per entitlement**, so signing in elsewhere ends it. It also ends on sign-out and
  expires after long disuse, subject to FR-047. Holding one at a time means the server keeps a
  record of which session is current, which is new state this specification adds and which
  FR-033 limits to what answering "is this the current session" requires.
- **Sign-in code**: a one-time, expiring means of turning an email address into a session,
  readable on one device and usable on another.

## Success Criteria *(mandatory)*

- **SC-001**: A person with no session can reach the landing page, the sign-in page and nothing
  else of the course, verified by requesting every one of the application's addresses.
- **SC-002**: A stranger can go from the landing page to an open lesson, in Wompi's sandbox, in
  under five minutes and without leaving the flow to ask anybody anything.
- **SC-003**: The price, the currency, what the payment buys and what it does not buy are all
  present on the landing page in both languages before any control that takes money.
- **SC-004**: No page of the application contains a field that accepts a card number.
- **SC-005**: The same provider event delivered four times grants access once and sends one email.
- **SC-006**: An event with an altered checksum is refused, and an event whose
  `signature.properties` list differs from the previous event's is still verified correctly.
- **SC-007**: A hand-made request to the return URL carrying a transaction id grants nothing.
- **SC-008**: A sign-in request for an address with no entitlement is indistinguishable in reply,
  in timing and in content, from one for an address that has it.
- **SC-009**: A learner who signs in on a second device sees the course and an empty progress
  record.
- **SC-010**: A learner who has opened three steps can read all three in aeroplane mode on a real
  phone, precaution first.
- **SC-011**: A learner offline is never shown a sign-in prompt.
- **SC-012**: A learner who signs out no longer has the course cached on that device.
- **SC-013**: Exactly one welcome email is sent per approved purchase, in the buyer's language,
  with no tracking of any kind in it.
- **SC-014**: No credential other than the public key appears anywhere in the built output, and
  the build fails if one does.
- **SC-015**: Every one of the fourteen built checks still examines something, and each reports
  what it examined rather than passing silently.
- **SC-016**: Both budgets are still measured and reported at every build.
- **SC-017**: No page served to a signed-in learner differs by a single byte from what the
  build produced for it.
- **SC-018**: Signing in on a second device ends the session on the first, the second is told
  it did so, and the first is told why when it next reaches the network.
- **SC-019**: A device displaced while offline still renders every page the learner had
  already opened, and is signed out only once the network returns.
- **SC-020**: The build emits **421** pages, the six new ones are reachable with no session,
  and every address that existed before this specification is still at the same address.
- **SC-021**: A removal request deletes the email address and every identifier with it, leaves
  the purchase reference, amount and date with nobody attached, and ends that access.
- **SC-022**: The landing page states, before payment, the price, what the payment buys, what
  it does not buy, the withdrawal period, the single-session rule, and what removal keeps.

## This should be two specifications, and here is the cut

**A genuine recommendation, not a formality.** This is larger than anything this project has
carried. Spec 013 was the biggest so far and it changed only content — `git diff --stat main --
src/core src/engine src/ui src/app scripts tools` was empty across the whole of it. This one
changes the hosting, the build output, six gates, fourteen built test files, the service worker,
both manifests, and adds a landing page, a payment flow, an identity model and an email.

The cut that makes two real deliverables, each shippable and each testable:

| | Covers | Deliverable |
| --- | --- | --- |
| **017 · Access** | FR-001 to FR-007, FR-035 to FR-050, FR-058 to FR-071 | The course is private. The maintainer can admit a person by hand. Every one of the eight breakages is repaired here, because they are all caused by the gate and none by the payment. |
| **018 · Purchase** | FR-008 to FR-034, FR-051 to FR-057 | A stranger can buy. The landing page, Wompi, the verified event, the entitlement written automatically, the welcome email. |

**Why this cut and not another.** All eight invalidated systems belong to the gate, not to the
payment: they break the moment the static export goes, which happens in the first half whether or
not anybody can pay. And the first half can be finished and verified with no payment provider
involved at all, which means it can be got right before money is in the path. The second half
then adds one flow to a working application.

**What is lost by splitting**: the first half ships an application nobody can buy, so it cannot
be deployed to the public between the two. That is a real cost and the reason the maintainer may
decline. **What is lost by not splitting**: a single pull request touching the hosting, six gates
and fourteen test files alongside a payment integration, reviewed in one sitting.

**DECIDED ON 2027-01-01: IT STAYS WHOLE.** The maintainer declined the split, having read what each
half would lose. So one branch, one pull request and one specification carry the hosting change,
six gates, fourteen built test files, a landing page, a payment flow, an identity model and an
email. The cut above is left in place rather than deleted, because it is still where the work
divides and the phase order should follow it: **the gate and its eight repairs first, the purchase
second**. A phase that added the payment before the gate held would be taking money to admit
people through a door that does not yet refuse anybody.

## What the gates will not catch

Thirty-four rows. This is the longest honest table in this project, and the length is the finding
rather than an apology for one: **a payment gateway is very nearly unverifiable by anything in
this repository.** No test here can take a real payment, receive a real event, or prove that a
stranger cannot read a lesson on the deployed application.

| # | What is not established | Who would have to establish it |
| --- | --- | --- |
| 1 | **That the gate actually holds on the deployed application.** Every test here runs against a build or a jsdom document; none makes an unauthenticated request to the real origin. A rule that is right in the code and wrong in the hosting configuration looks identical to a correct one from inside this repository. **The sharpest row in this table, and it must never be softened.** | A person, with a signed-out browser and a list of every address, against the deployed site |
| 2 | That a real payment succeeds | A person, with a real card, once |
| 3 | That Wompi's sandbox behaves as its production does | Nobody here. The documentation is the only source, and it is not a guarantee |
| 4 | That the checksum verification accepts a genuine Wompi event | A person, with a sandbox purchase. A fixture proves only that the code agrees with the fixture |
| 5 | That `signature.properties` changing is survived | Nobody, until it changes. FR-029 is written from the documentation's warning, not from an observation |
| 6 | That the retry policy is what the documentation says | Nobody here |
| 7 | That the welcome email arrives, renders, and is not filed as spam | A person, in more than one mail client |
| 8 | That the email's two language halves mean the same thing | A person who reads both |
| 9 | That a sign-in link survives an email client that prefetches links | A person, in the clients their buyers use |
| 10 | That the landing page persuades anybody | Nobody here. No learners, no analytics, no telemetry, and analytics are refused |
| 11 | **That a buyer will pay for a course they have not seen.** The maintainer chose no free sample against the recommendation | Nobody here, and not until real money has been offered |
| 12 | That the price is right | A person, and not this repository |
| 13 | **That Wompi's fees leave a $10,000 COP sale viable.** Their documentation does not state
them and this specification quotes no figure. A fee with any fixed component weighs most heavily
on the smallest transaction, and this is a small one | A person, reading Wompi's published rates |
| 13a | **That the recurring cost of authenticated serving is covered.** The maintainer chose a
server over a licence token; a server bills monthly whether or not anybody buys, and a $10,000
sale must cover it some number of times. Nothing in this repository knows either figure, and the
decision was made before the price was | The maintainer, once both figures are in front of them |
| 14 | That the offline guarantee holds on a real phone in aeroplane mode | A person. Spec 012 recorded that the browser's offline toggle is not the same thing |
| 15 | That a session expiring offline does not lock somebody out mid-step | A person, with a real phone and patience |
| 16 | That signing out really removes the cached course | A person, with developer tools open |
| 17 | That no page served differs from what the build produced. jsdom does not fetch, so FR-002 is asserted and not measured here | A person, comparing bytes against the deployed origin |
| 18 | That the three secrets are actually absent from the hosting provider's client bundle | `check-no-secrets.mjs`, for what it can see — and a person for the hosting configuration it cannot |
| 19 | That a test key is not in production | A person, at deploy time. FR-071 asks for a loud failure; nothing here can prove the configuration is right |
| 20 | That the mistyped-email recovery path works | A person, having mistyped one |
| 21 | That two people sharing one purchase is acceptable to the maintainer as a business matter | The maintainer. FR-055 only requires that nothing claims otherwise |
| 22 | That pages already crawled while the course was public are not still readable elsewhere | Nobody. The gate cannot reach a copy somebody else holds, and the course must not imply it can |
| 23 | That the installed application opens somewhere sensible for a signed-out person | A person, having installed it and signed out |
| 24 | That the landing page reads as a plan rather than as a wall, which is the same judgement spec 015's T062 asked about the entry address | A person |
| 25 | That no page is personalised. FR-056 and FR-057 are prohibitions, and a prohibition is only as good as the next person reading it | A reviewer, each time |
| 26 | That the refund position is lawful where the course is sold. This specification takes no position and names it as an open question | The maintainer, and not an agent |
| 27 | That the email provider's own terms permit this use | The maintainer |
| 28 | That nothing in the purchase flow manufactures urgency. FR-013 and FR-014 forbid it; no gate in this project measures persuasion | A person, reading the finished page |
| 29 | **That the single-session rule does not cost more than it saves.** A buyer with a phone and a tablet is displaced every time they change device. Whether that reads as a reasonable rule or as a broken application is not knowable here, and at $10,000 COP one refund request costs more to handle than the sale earned | A person, using it on two devices for a week |
| 30 | That the displacement message reaches the displaced device soon enough to read as an explanation rather than as a fault. FR-074 requires the message; nothing here measures when it arrives | A person, with two devices |
| 31 | That removal really removes what FR-045d says it removes. A requirement is not a deletion, and the store it deletes from is outside this repository | A person, inspecting the store after a removal |
| 32 | That a landing page showing photographs persuades as well as the design library would have. The library stays behind the gate, so nobody here can compare two pages of which only one was ever built | Nobody, and not without selling both ways |
| 33 | **That this table is complete.** It was compiled before any of the work existed, from documentation and from this repository's own history. Spec 016's equivalent row said the gap table was built at one width, in one language, on one day; this one was built before a single request had been refused | Nobody, and the quickstart is where a thirty-fifth row gets found |

## Assumptions

- **Nobody has bought anything yet**, so there is no existing customer to migrate and no
  entitlement to preserve. The deployed application is currently public and free, and making it
  private takes nothing away from anybody who has paid.
- **The course has no users whose access must be protected across the change.** If that becomes
  untrue before this ships, this assumption is the first thing to revisit.
- **One thing is sold, at one price, to one kind of buyer.** No tiers, no regional pricing, no
  student discount. The moment a second thing is sold, FR-057 stops being free.
- **The buyer reads Spanish or English**, which is what the course already assumes.
- **The buyer has an email address they can reach on the device they are buying from**, which
  sign-in by link requires and which a person buying on a phone ordinarily does.
- **Colombian pesos, because Wompi supports only COP.** That is the documentation's statement, not
  an assumption about the market.
- **The maintainer can reach the hosting provider's secret store and Wompi's merchant dashboard.**
  Neither is something this repository can configure.
- **The hosting target is a planning decision.** This specification requires a deployment that can
  refuse a request and says nothing about which one, because that belongs in `research.md`.
- **Progress stays exactly where it is.** No part of this moves a learner's record off the device,
  and `tests/unit/progress-store.test.ts`, `checkpoint-answers.test.ts` and `gallery-store.test.ts`
  are expected to pass untouched.

## Out of scope

- **A native iOS application.** The maintainer named it as coming later. It is out of scope
  **explicitly** rather than silently, because Apple's rules on selling digital content inside an
  application are a different problem with different constraints, and a design made here without
  them would have to be undone there.
- Subscriptions, recurring billing, and anything that charges a second time.
- Refunds processed inside the application. What a buyer is *told* about refunds is an open
  question below; processing one is not part of this work.
- Coupons, trials, gift codes, referral links, price tiers and regional pricing.
- A second payment provider, and any abstraction written in anticipation of one.
- Analytics, funnels, conversion measurement and session recording of every kind.
  `check-no-exfiltration.mjs` exists to refuse them, and a purchase flow is the first place
  anybody would add one.
- Push notifications, refused by spec 015's FR-024 and pinned by five patterns in that same check.
- Any change to what a lesson teaches, to the content model, to the i18n layer itself, or to the
  imagery pipeline.
- Any change to the stored shapes of specs 007, 010 and 011.
- An administrative interface. FR-044 requires that the maintainer can amend an entitlement; it
  does not require a screen to do it from.
- A dark theme, still.

## Clarifications

### Session 2027-01-01

- Q: What is the price, in Colombian pesos, and is it content or configuration? → A: **$10,000
  COP**, and it is content — a translated string reviewed like any other, so changing it is a
  release. Recorded in FR-010. **This is well below every bracket that was offered**, and two
  consequences are recorded in the honest table rather than argued here: a payment provider's
  fee weighs most heavily on a small transaction, and the authenticated serving the maintainer
  chose carries a recurring cost that a $10,000 sale must cover some number of times a month.
  Neither figure is known to this repository and neither is invented in it.
- Q: How is email sent, given that sign-in links and the welcome message both need it? → A: **a
  single transactional provider for both**, chosen over the platform's own passwordless sign-in.
  Recorded in FR-036. It brings a fourth credential and a third party that will see every
  buyer's address, and it moves the sign-in link's generation, expiry and single use into this
  application, which FR-036a now states explicitly so that it is not met as a surprise.
- Q: What does the page say about refunds? → A: **a concrete withdrawal period, stated on the
  page**, rather than silence or case-by-case discretion. Recorded in FR-012a. The length of the
  period and whether it satisfies the law is FR-012b: a person qualified to judge it supplies
  both, and the page may not be published with a placeholder. **No law is cited in this
  specification and none is summarised in it.**

### Session 2027-01-01 (second pass)

- Q: How many devices may one purchase sign in on? → A: **one at a time.** The email delivers
  a code rather than only a link, so it can be read on one device and typed on another; signing
  in anywhere ends the session wherever it was, and **both devices are told**. Recorded as
  FR-072 to FR-077 and in FR-036. The maintainer chose a cap of one over no limit. Two
  consequences are written into the specification rather than left to implementation: the cap
  **cannot be enforced offline**, because a displaced device with no network cannot be told and
  FR-046 requires it to keep working; and the cost of the rule falls on the honest buyer who
  owns two devices, which is honest row 29.
- Q: Where does the landing page live? → A: **`/{locale}/welcome`**, a new address per locale.
  Recorded as FR-005, FR-006, FR-006a and FR-006b. **Nothing that exists moves**: `/` keeps
  choosing a language and keeps linking no manifest, `/{locale}` stays the course page, and
  both of spec 015's manifests keep their `start_url` and `scope` unchanged — so FR-065 is
  satisfied by changing nothing, which is the rarest way to satisfy a requirement. 415 pages
  become 421.
- Q: Is the design library behind the gate or is it the shop window? → A: **behind the gate**,
  as FR-001 already had it. FR-009 already requires the landing page to show work the course
  produces, so the shop window exists without opening the library. This also avoids a conflict
  that would otherwise have had to be solved: a public design card links to the lesson that
  teaches it, and changing that link according to who is looking would be personalisation,
  which FR-056 and FR-057 forbid.
- Q: How long is a session and what happens when one expires online? → A: **long-lived and
  renewed by use**; expiring online returns the learner to where they were once they sign in
  again, from the device and never from the purchase record. Recorded as FR-045a and FR-045b.
- Q: What happens when a buyer asks to be forgotten? → A: **everything identifying them is
  deleted and the proof of purchase is kept** — reference, amount and date, with nobody
  attached — and access ends with the address. Recorded as FR-045c to FR-045f. Because this
  keeps something after a person asked to be forgotten, **the landing page must say so before
  payment**, and whether it satisfies the law is a qualified person's job, as the withdrawal
  period already is.

## Deferred, and deliberately so

- **Which deployment serves the gate.** FR-058 requires one that can refuse a request and says
  nothing about which, because comparing them needs measurement and belongs in `research.md`.
