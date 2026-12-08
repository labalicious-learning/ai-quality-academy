# Session 04 — What a good charter looks like

[Back to the lab](../labs/04-allocation-test-charter.md) · [Step-by-step walkthrough](04-allocation-test-charter.md) · [Charter template](../templates/test-charter.md)

This page shows the [charter template](../templates/test-charter.md) partly filled in for the Lab 04 feature request. Some parts are complete to show the pattern. The parts marked **Your turn** are yours to finish. Copy the pattern, not the words.

## The big idea

You cannot test everything. A charter answers three questions:

1. **What could go wrong** that would actually hurt someone?
2. **How would we check** for it, and what would we look at to know?
3. **What should we check first**, and why?

If you get stuck on any row, ask: **"What would the customer see or lose if this broke?"**

## The story and its words

> "A concierge can reserve an allocation after confirming a deposit, and the customer receives an update."

- **Allocation:** a reserved spot at the fictional Community Launch event. **AL-01** is one spot's ID; new reservations in the practice app get the next numbers (AL-02, AL-03).
- **Concierge:** the person who talks to customers. Allowed to send customer updates (R1).
- **Staff:** an internal helper. Not allowed to send customer updates (R1).
- **Atlas** and **Beacon:** two separate companies using the same app. Neither may see the other's customers (R2).

The steps a reservation goes through: inquiry → allocation candidate → deposit pending → reserved → customer notified. At each step, ask what is allowed, what must be refused, and how we recover if it fails there.

The story is incomplete **on purpose**. Finding the gaps is the lab.

**Plan first, then run it.** Write the charter before you touch the app, the way an inspector plans inspections from the blueprints before walking the site. Then run your first three tests in the practice app: the **Events** screen has a Reserve button, a pretend deposit step, a **Customer inbox** and an **Activity log**. In the evidence column, write what you will capture. After you run a test, record what you actually saw. Where R8 has no rule, the app shows one behavior. It is not the rule.

## Rules you have, and rules you don't

| You have a rule: cite it | You don't have a rule: ask |
| --- | --- |
| R1: owner or concierge may send; staff may not. R2: companies only see their own customers. R4: a message is processed once. R5: no update without consent. R7: works at phone width and by keyboard. | R8 says these are **not decided yet**: how a deposit is confirmed, what happens on cancel or refund, and what happens if two people reserve the same spot at once. |

**The most common mistake** is inventing a rule:

- **Weak:** "Refunds are allowed within 48 hours, so test that a refund on day 3 is refused."
- **Strong:** "R8 does not say what happens to the spot when a deposit is refunded. **Who decides:** product owner. **If** the spot is released, **then check** it shows as available again and the customer is told."

A good question earns full credit. A made-up rule does not.

## The charter, filled in

**Feature/workflow:** A concierge reserves an event allocation after a deposit is confirmed, and the customer receives an update.

**User and goal:** An Atlas concierge wants to lock in a seat (an allocation) at the Spring Community Festival for a customer who paid a deposit, and let that customer know it is done.

**Why this matters:** Money changes hands and a customer is promised something. A mistake can mean a customer pays and gets no spot, two customers are promised one spot, another company sees the customer, or a customer is messaged against their wishes.

**In scope / out of scope:** In: who may reserve, one reservation per spot, deposit before reservation, the customer update, consent, phone and keyboard use, the record of what happened. Out: real payment processing, real email delivery, the wording of the message.

**Top risks:**

| Risk (H/M/L) | Who is harmed? | Test idea | Expected result: requirement, or question + who decides + conditional test | Evidence that would prove it |
| --- | --- | --- | --- | --- |
| **High.** Wrong role or company: staff, or a Beacon concierge, reserves or messages an Atlas customer. | The customer, whose data reaches another company; the business, bound by someone not allowed to act. | Try as Atlas staff. Try as a Beacon concierge on an Atlas customer. | **R1 + R2:** the action is refused and nothing changes. | A screenshot of the refusal with the Test setup bar visible, plus the reservations table, Customer inbox and Activity log showing nothing new. |
| **High.** Two at once: two concierges, or one double click, reserve the same seat at the same moment. | Two customers promised one spot, or one customer charged for two; the business must break a promise. | Double-click Reserve a seat once. Reserve the last seat from two browser windows at once. | **R8 question:** who wins? **Decides:** product owner. **If** "first confirmed deposit wins", **then check** exactly one reservation exists and the second attempt is refused with a clear message. | The number of rows in the reservations table, Seats left before and after, and both concierges' screens. |
| **High.** Consent: a customer who opted out, or never gave consent, still gets the update. | The customer's trust; possible legal trouble for the business. | Reserve for a customer with consent off, and for one with consent missing. | **R5:** no update is queued for either customer. | The Customer inbox for the opted-out customer (Avery Example in the practice app), showing no update, and the Activity log line for that step. |
| **Your turn.** Happy path. | | | Hint: how many reservations and how many updates? Label your expected result as a proposal. | |
| **Your turn.** Deposit fails or is late. | | | Hint: R8 does not define "confirmed". Write the question, who decides, and an "if…, then check…" test. | |
| **Your turn.** Phone and keyboard. | | | Hint: R7. What happens if a concierge can't see the confirmation and clicks again? | |
| **Your turn.** Recovery and record. | | | Hint: if something goes wrong, can anyone tell who reserved what, and when? | |

**Happy path:** An Atlas concierge, a customer who opted in, and a confirmed test deposit → the reservation shows Reserved **once**, Seats left drops by **one** → **one** update in that customer's inbox. These counts are a **proposal** until approved.

**Negative and boundary cases:** staff tries; a Beacon concierge tries; double click; two concierges at once; deposit fails; deposit is late; customer opted out; consent missing; the last seat already taken; 375px phone width; keyboard only. **Your turn:** add any others you find.

**Synthetic data/accounts required:** Atlas concierge, Atlas staff, Beacon concierge. One customer who opted in (Alex Example), one who opted out (Avery Example), one with consent missing (not in the practice app: note it as data you would need). The Spring Community Festival (EV-01) with 3 seats left. A successful, a failed and a late test deposit, chosen on the pretend payment desk. No real people and no real payments.

**AI assistance requested:** "Using only this request and requirements R1 to R8, what test cases am I missing? Do not invent business rules. If R8 leaves something undecided, list it as a question."

**AI suggestions reviewed:**

| AI suggestion | Keep / Reject / Needs clarification | Why |
| --- | --- | --- |
| "Test a double click on Reserve." | Keep | Real risk: a duplicate reservation. |
| "Verify refunds are blocked after 48 hours." | Reject | Made-up rule. R8 says refunds are undecided. |
| "What if the deposit is reversed after the spot is reserved?" | Needs clarification | A good case, but the answer depends on an R8 decision. |

**Human decision required before:** testing two reservations at once, deposit failure, and cancel or refund behavior. These are R8 questions for the product owner. **Your turn:** say which of your tests wait on each one.

**First three tests and why:**

1. **Wrong role or company.** High harm, the rules already exist (R1, R2), and it can be tested today.
2. **Consent.** Legal and trust harm, the rule exists (R5), and it is cheap to check.
3. **Two at once.** The highest harm and easy to miss. Send the R8 question now so the test is ready when the answer comes.

Your order can differ. The reasons are what get reviewed.

**Test write-ups (first three tests):**

- **Test:** Staff cannot message a customer
- **Requirement or open question:** R1: staff may not send a customer update.
- **Setup:** Organization Atlas, role staff, a test customer who opted in.
- **Steps:** In the practice app, set Test setup to Organization **Atlas** and Training role **Staff**. Open **Contacts** and press **Send inquiry update (simulation)**.
- **Expected result:** refused. The app shows status 403, which means "not allowed", and `allowed: false`.
- **Evidence to capture:** a screenshot showing the role you picked and the 403 result.
- **What I saw when I ran it (Candidate A / Candidate B):** **Your turn:** run it on Contacts with Training role Staff and write what each candidate showed.
- **Run it as:** automated check, because the rule is clear and must never break.

---

- **Test:** Two concierges reserve the same spot (waiting on a decision)
- **Requirement or open question:** R8, not decided. Question sent to the product owner: "Who wins when two reservations for one spot arrive together?"
- **Setup:** Atlas concierge, Candidate A, then Candidate B. Press **Start Lab 04 over** first. Customer Alex Example.
- **Steps:** 1. Note Seats left. 2. Double-click **Reserve a seat** once. 3. Count the rows in the reservations table and note Seats left again. 4. For two concierges at once: open the app in two browser windows and press **Reserve a seat** in both at the same moment.
- **Expected result:** **if** the owner decides "first confirmed deposit wins", exactly one reservation exists; the other concierge sees a clear message; the second customer is not told they have the spot.
- **Evidence to capture:** Seats left before and after, the number of reservations, the Activity log, and both screens.
- **What I saw when I ran it (Candidate A / Candidate B):** **Your turn.** Until the owner answers, write the behavior and the question, not a pass or a fail.
- **Run it as:** manual exploration first, then an automated check once the rule is decided.

**Your turn:** write up your third test the same way.

Remember: run your three tests on Candidate A and on Candidate B, and record what you saw. The practice app only pretends to take a deposit. Where R8 has no rule, what the app does is one behavior to observe, not the rule.

**Definition of done:** every required area has a row; every expected result cites a requirement or is a question with a decision owner and a conditional test; the first three tests are chosen, explained, written up and run on Candidate A and Candidate B in the practice app.

## Am I done?

- Every required area has at least one row: happy path, two at once, deposit failure, wrong role or company, consent, phone and keyboard, recovery and record.
- Every expected result cites a requirement (R1 to R7) **or** is a question with who decides and an "if…, then check…" test.
- No invented business rules. Proposals are labeled as proposals.
- Each risk says who gets hurt, not just "it breaks".
- AI suggestions are marked keep, reject or needs clarification, with a reason.
- Your first three tests are ranked, explained and written up, and you ran them on Candidate A and Candidate B and wrote what you saw.
- Saved as `submissions/session-04/charter.md` and submitted using [the submission guide](../SUBMISSIONS.md).

© 2026 Jared Cluff.
