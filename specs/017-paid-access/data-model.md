# Data model: Paid access

**Spec**: [spec.md](./spec.md) · **Plan**: [plan.md](./plan.md) · **Date**: 2027-01-01

**This project has never stored anything off the learner's device.** Three specifications put
progress, checkpoint answers and photographs in `localStorage` and a fourth made that
constitutional. What follows is the first server-side data this course has ever held, and the
design principle throughout is **how little can be kept**, not how much might be useful.

## 1 · What stays on the device, and does not move

| Key | Owner | Holds | Moves? |
| --- | --- | --- | --- |
| `crafts-course.progress.v2` | spec 007 | Steps completed, lessons finished | **No** |
| `crafts-course.checkpoints.v1` | spec 010 | Questions answered correctly | **No** |
| `crafts-course.gallery.v1` | spec 011 | The learner's own photographs | **No** |
| `crafts-course.milestone.*` | spec 014 | Momentum figures' inputs | **No** |

**None of these is read, written, copied or mirrored by this specification.** FR-042 and FR-043
require it, and v2.0.0 put it in the constitution: *"a purchase record is not progress and MUST
NOT be used to reconstruct it."* `tests/unit/progress-store.test.ts`,
`checkpoint-answers.test.ts`, `gallery-store.test.ts` and `storage-single-reader.test.ts` are all
expected to pass with **empty diffs**, and that is the check on this table.

One new key is added on the device, and it is not progress:

| Key | Holds | Why on the device |
| --- | --- | --- |
| `crafts-course.session.v1` | The session id this browser presents | It is this browser's half of the comparison in §3. It carries no entitlement and grants nothing on its own |

## 2 · Entitlement

> **Corrected in phase 3, and the original is left as it was written.** Two things below turned
> out to be wrong when they were built, and both are recorded as deviations 12 and 13 in
> [plan.md](./plan.md): **removal cannot keep this document**, because it is *named by the*
> *address* and a blanked document named for a person still names them — the proof moves to a
> record named by the payment instead. And §3 needs **a second field**, because a displaced
> session stops matching the only field that identified it.

One document per email address that has bought the course.

| Field | Required | Holds | Why so little |
| --- | --- | --- | --- |
| `email` | yes | The address the payment reported | The only identifier there is. Also the document's name, so a second purchase by the same address cannot create a second entitlement |
| `grantedAt` | yes | When access began | Needed to answer "did this person pay, and when", which is all FR-033 allows |
| `reference` | yes | The provider's transaction reference | What ties the entitlement to a payment without storing the payment |
| `amountInCents` | yes | What was charged | Kept for FR-045d, so the purchase proof survives removal |
| `currentSessionId` | no | Which session is the live one | **Absent until the first sign-in.** Absent is not a session; see §3 |
| `forgottenAt` | no | When the person was removed | Present only after FR-045c. Its presence means `email` is gone |

**No name. No telephone number. No address. No password. No card detail of any kind**, which the
constitution forbids in those words.

**After removal** the document keeps `grantedAt`, `reference`, `amountInCents` and `forgottenAt`,
and loses `email` and `currentSessionId`. That is FR-045d: the proof that a purchase happened,
with nobody attached. **It is also the one thing kept after somebody asked to be forgotten**,
which is why FR-045e makes the landing page say so before payment.

## 3 · The session, which is a comparison and not a registry

> **Corrected in phase 3.** The table below has five rows and **four of them are**
> **distinguishable by a server**. "Signed out here" is a browser with no cookie, and so is a
> browser that never had one: the thing that would tell them apart is the thing that was
> deleted. A fifth refusal would have been a branch nothing could produce. The device may still
> remember and go to the sign-in page — that is the device knowing, not the server. Deviation 12.

**There is no session collection.** A session is one field on the entitlement and one value in
the browser, and a request is admitted when they match.

| State | Entitlement's `currentSessionId` | Browser's cookie | Outcome |
| --- | --- | --- | --- |
| Never signed in | absent | absent | Refused to the landing page |
| Signed in here | `abc` | `abc` | **Admitted** |
| Displaced | `xyz` | `abc` | Refused, and **told it was displaced** |
| Signed out here | `xyz` | absent | Refused to sign-in |
| No entitlement at all | — | anything | Refused to the landing page |

**Why one field rather than a list of sessions.** Nothing to prune, nothing to expire in a sweep,
no list that can grow, and FR-072 becomes an equality rather than a policy. It also makes FR-074
possible: a cookie holding a session that *was* current is distinguishable from one that never
was, so the displaced device can be told **why** rather than merely refused.

**Two near-simultaneous sign-ins settle** because a single-document write has one winner, and
nothing retries.

**This cannot be enforced offline, by construction.** A device with no network makes no request,
so there is nothing to compare. FR-076 states that as a property. No design closes it without
breaking the offline clause v2.0.0 added.

## 4 · Sign-in code

Held only until it is used or dies.

| Field | Holds | Decided in |
| --- | --- | --- |
| `codeHash` | The code, hashed. **Never the code** | A store that held codes would be a store that hands out access |
| `email` | Who asked | |
| `expiresAt` | Fifteen minutes on | research D4 |
| `attempts` | Wrong tries so far, dead at five | FR-041b, found while planning |

Eight characters, from an alphabet with no `0`/`O` and no `1`/`I`/`l`, because a person reads it
on a phone and types it on a tablet.

## 5 · Processed event

| Field | Holds |
| --- | --- |
| *document name* | The provider event's own identity |
| `handledAt` | When |

**This collection exists only to make FR-030 true.** The receiver creates the document; a create
that collides is a repeat, and a repeat does nothing. Wompi retries three times within 24 hours
unless it gets a 200, so a duplicate is ordinary rather than exceptional — and idempotency
becomes a property of a document name rather than a thing the code must remember.

## 6 · The four credentials

| | Reaches the browser? | Lives |
| --- | --- | --- |
| Wompi public key | **Yes, by design** | Build configuration. `check-no-secrets.mjs` needs an allowance for it **by name** |
| Wompi private key | No | Hosting provider's secret store |
| Wompi integrity secret | No | Same |
| Wompi events secret | No | Same |
| Email provider key | No | Same |

**No value, no length and no prefix of any of them appears in this repository**, which includes
these artefacts. The maintainer places them; phase 9.

## 7 · Routes

| Address | New? | Session needed |
| --- | --- | --- |
| `/` | no | no — still chooses a language, still links no manifest |
| `/{locale}` | no | **yes** |
| `/{locale}/welcome` | **yes** | no |
| `/{locale}/sign-in` | **yes** | no |
| `/{locale}/payment` | **yes** | no |
| `/{locale}/unit/…`, `lesson/…`, `designs/…`, `workshop`, `project` | no | **yes** |
| `/{locale}/manifest.webmanifest` | no | no |
| `/api/wompi-event` | **yes** | n/a — verified by checksum, not by session |

**415 pages become 421.** Nothing that existed moves, which is what lets FR-065 be satisfied by
changing neither manifest.

## 8 · Layers

`src/access` is a fifth layer, and **rule R9** gives it the shape `tools` already has:

| Layer | May import |
| --- | --- |
| `src/access` | `core` only |
| `src/proxy.ts` | `access` |
| `src/app` | all of them |

It may not import `src/ui` or `src/content`. A gate that knew what a lesson was would be a gate
with an opinion about what it is admitting people to.
