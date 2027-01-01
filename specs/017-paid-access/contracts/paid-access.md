# Contract: Paid access

**Spec**: [spec.md](../spec.md) · **Plan**: [plan.md](../plan.md) · **Date**: 2027-01-01

Seven contracts and **twenty-two numbered refusals**. A refusal is run by breaking the guarantee,
confirming it fails where this file promises, restoring **from a backup copy** — never
`git checkout -- <file>`, which has destroyed uncommitted work in this project twice — and
reporting what it printed.

**Four refusals are written as findings in advance** and must be honoured as written: 4, 9, 14
and 22.

## C1 · The gate admits or refuses, and contributes nothing else

The constitutional sentence, as a testable property.

1. A request for a lesson with no session is refused to `/{locale}/welcome`.
2. A request for a lesson with a valid session is served **the bytes the build produced**, compared
   against the pre-rendered file.
3. A request for one of the six public pages is served with no session.
4. A photograph under a lesson is refused with no session. FR-007.

**Refusal 1** — remove the matcher's coverage of a lesson path. The gate test must fail naming the
address that was served.
**Refusal 2** — have the gate rewrite one byte of a served page. The byte-comparison test must
fail naming the offset.
**Refusal 3** — add a greeting with the learner's address to any page. The personalisation test
must fail. FR-056.
**Refusal 4** — **EXPECTED NOT TO FAIL, and that is a finding about the checks.** Make the gate
serve a *different* pre-rendered page than the one requested. Nothing in C1 as written compares
*which* page came back. If it passes, add the assertion; spec 014 found two guarantees held by
nothing this way and spec 016 found three.

## C2 · One session at a time

5. Two sign-ins for one entitlement leave exactly one session matching.
6. The displaced request is refused **with a reason distinguishable from never having signed in**.
7. A cookie holding a session that never existed is refused as a stranger, not as displaced.
8. Near-simultaneous sign-ins settle on one winner and do not oscillate.

**Refusal 5** — make the entitlement hold a list instead of one field. Assertion 5 must fail.
**Refusal 6** — collapse "displaced" and "never signed in" into one refusal. Assertion 6 must fail,
naming what the displaced device would have been told.
**Refusal 7** — have the displaced device retry its old session automatically. Assertion 8 must
fail, and the failure must show the oscillation rather than a timeout.

## C3 · The sign-in code

9. A code works once.
10. A code dies after five wrong attempts. FR-041b.
11. Repeated requests for one address are throttled. FR-041c.
12. The store holds a hash and **never the code**.

**Refusal 8** — accept a used code. Assertion 9 fails.
**Refusal 9** — **EXPECTED TO FAIL ON `main`'S SPEC AND TO PASS HERE**: remove the attempt limit.
Assertion 10 fails. **The finding is that this requirement did not exist until planning found
it** — FR-041 asked only for expiry and single use. Record that the refusal is possible at all.
**Refusal 10** — store the code in clear. Assertion 12 fails naming the field.

## C4 · The event receiver

13. An event whose checksum does not match is ignored and grants nothing.
14. The checksum is built from the event's **own** `signature.properties`, in that order.
15. An event whose `signature.properties` differs from the previous event's still verifies.
16. The same event four times grants once and sends one email. FR-030.
17. A test-environment event grants nothing in production. FR-032.
18. The receiver answers 200 only after recording durably. FR-031.
19. A hand-made request to the return URL carrying a transaction id grants nothing. FR-025.

**Refusal 11** — hard-code the field list. Assertion 15 must fail. This is the defect Wompi's own
documentation warns about and the reason FR-029 exists.
**Refusal 12** — accept an event without verifying. Assertion 13 fails.
**Refusal 13** — drop the processed-event write. Assertion 16 fails, naming how many emails were
sent.
**Refusal 14** — **EXPECTED NOT TO FAIL.** Grant access from the redirect. Assertion 19 should
catch it; if the redirect page shares a code path with the receiver, it may not. **If it passes,
the redirect and the receiver are not as separate as the specification claims**, and that is a
finding about the design, not about the test.

## C5 · No card detail, ever

20. No page of the application contains a field that accepts a card number. FR-020.
21. The integrity secret is not reachable from any browser bundle.
22. The checkout's form, action attribute and absolute URL are pinned **by file and by count**.

**Refusal 15** — add a second `<form` to the pinned file. **The count must catch it while the file
check passes**, which is why spec 011 invented the count.
**Refusal 16** — add an input named for a card. Assertion 20 fails.
**Refusal 17** — compute the integrity signature in the browser. Assertion 21 fails naming the
bundle.

## C6 · Offline survives the gate

23. A refusal is never cached as content. FR-050.
24. A displaced device offline still renders what was opened. FR-046, FR-076.
25. Sign-out removes the cached course. FR-049.
26. The worker is still network-first. Spec 012's safety decision, untouched.

**Refusal 18** — cache a redirect. Assertion 23 fails.
**Refusal 19** — make the worker cache-first. Assertion 26 fails. **Spec 012 chose network-first
because three lessons declare a blade or wire and a corrected precaution arriving late would
defeat four separate checks.**

## C7 · The repairs, and the things that must not move

27. The build emits **421** pages and every pre-existing address is unmoved. FR-006b.
28. `out/index.html`'s equivalent still links no manifest. Spec 015, unchanged.
29. Both budgets are still measured and still pass.
30. `check-no-exfiltration.mjs` still refuses a network primitive that is not pinned.
31. `check-no-secrets.mjs` still fails when a secret reaches the client, and allows the public key
    **by name**.
32. `src/core`, `src/engine` and `src/content` have **empty diffs**.

**Refusal 20** — move one lesson's address. Assertion 27 fails naming it.
**Refusal 21** — add an unpinned `fetch(` to `src/`. Assertion 30 fails.
**Refusal 22** — **EXPECTED NOT TO FAIL.** Put a secret-looking value in the build configuration
under a name `check-no-secrets.mjs` does not know. **Spec 012 found that the exfiltration check
knew one storage key of four; the same shape of gap is likely here**, and if this passes, the
allowance is a list of names rather than a rule and must be said so in `CLAUDE.md`.

---

## What no contract here can establish

Every assertion above runs against a build, a jsdom document or a fake. **None reaches the
deployed application**, none makes a real payment, none receives a real Wompi event, and none
proves a stranger cannot read a lesson at `crafts-course-buildlark.web.app`. That is honest row 1
and rows 2 to 7, and it is not a gap to be closed by adding a twenty-third refusal.
