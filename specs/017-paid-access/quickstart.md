# Quickstart: Paid access

**Spec**: [spec.md](../017-paid-access/spec.md) · **Date**: 2027-01-01

**Sixteen scenarios, and they carry more of this specification than any quickstart before them.**
Forty-two rows of the honest table have a person as their only verifier. Scenario 1 is the one
that matters most: **nothing in this repository can establish that the gate holds on the deployed
application.**

## Before any of this, the maintainer's own work (phase 9)

None of it can be done by an agent, and scenarios 2 onward cannot run until it is.

1. Create the Wompi merchant account. Note that there are **four** credentials and that only the
   public key may ship.
2. Create the transactional email provider account and verify a sending domain.
3. **Enable the Blaze plan** on `crafts-course-buildlark`. App Hosting's documentation requires
   it in those words.
4. Enable Firestore.
5. Place the three secrets and the email key in the hosting provider's secret store. **Never in
   the repository, and never pasted into a chat.**
6. Configure the Wompi event URL, per environment, in the merchant dashboard.
7. **Read Wompi's published rates** and decide whether $10,000 COP survives them. Honest row 13.
8. **Read what idle Cloud Run capacity costs.** Honest rows 13a and 37. No figure for this appears
   anywhere in these artefacts because none could be read.
9. Supply the withdrawal period and have it, and the data-removal position, checked by somebody
   qualified. FR-012b and FR-045f. **The page may not be published with a placeholder.**

## The scenarios

1. **The gate, signed out, against the deployed site.** Request every address: the six public ones
   must answer, and every course page, photograph and template must refuse. **Do this with a
   browser that has never signed in, not a logged-out tab**, and include a direct request for a
   lesson photograph. This is the single most important thing a person does in this specification.
2. **Buy it, in the sandbox.** Landing page to open lesson. Time it against SC-002's five minutes.
3. **Buy it for real, once.** There is no substitute and no test for this.
4. **The welcome email** in three clients, including a phone. Does it arrive, does it render, is
   it filed as spam, and is the code readable without a magnifying glass?
5. **Type the code on a different device** from the one that received it. That is the whole reason
   it is a code and not only a link.
6. **Two devices.** Sign in on the second; confirm the first is told **why** and offered the way
   back. Then do it four times in ten minutes and ask yourself honestly whether this reads as a
   rule or as a broken application. **Honest row 29, and it is the maintainer's own decision to
   revisit.**
7. **Aeroplane mode on a real phone**, having opened three steps. All three must render,
   precaution first. Spec 012 recorded that the browser's offline toggle is not the same thing.
8. **Displaced while offline.** Sign in elsewhere while the phone has no signal; confirm the phone
   keeps working and is signed out only when the network returns. FR-076, which is a stated
   property and not a defect.
9. **Sign out** and confirm the course is gone from the cache, with developer tools open.
10. **The landing page, read aloud, in both languages.** Price, what it buys, what it does not,
    the withdrawal period, the single-session rule, what removal keeps. **Then ask whether any
    sentence manufactures urgency** — principle VI, on the one page in this course that asks for
    money.
11. **A declined payment.** Confirm nothing is granted, no email is sent, and the page says so
    without claiming a failure it does not know about.
12. **A payment whose event never arrives.** Block the event URL and confirm the buyer sees *not
    yet known* rather than *approved* or *declined*, and has a way to tell somebody.
13. **A mistyped email at Wompi.** Walk the human recovery path end to end, as the buyer and as
    the maintainer.
14. **Ask to be forgotten**, then confirm in the store that the address is gone and the purchase
    proof remains. Honest row 31: a requirement is not a deletion.
15. **The installed application**, signed out, from the home screen. What does it open to? Spec
    015's manifests were not changed and this is where that decision is judged.
16. **Judgement, and nobody here can answer it**: is a landing page with photographs enough to
    sell a course nobody can sample? Honest rows 11 and 32. **Record it as an impression and
    never as a finding.**
