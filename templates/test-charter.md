# Test Charter

A charter is a short plan that answers three questions: what could go wrong that would hurt someone, how would we check for it, and what should we check first? You cannot test everything, so the charter decides what matters most.

If you get stuck on any part, ask: **"What would the user see or lose if this broke?"**

Every expected result in this charter must come from one of two places:

- **A requirement exists:** cite it (for example, R1 or R5).
- **No requirement exists:** write a question, name who should decide it, and add a conditional test: "If the owner approves ___, then check ___." Never invent a business rule. Label your own suggested results as **proposals**.

[See a worked example of this charter](../walkthroughs/04-charter-example.md).

**Feature/workflow:**

_The feature or request being tested, in one sentence._

**User and goal:**

_Who is using it, and what they are trying to get done._

**Why this matters:**

_What a customer or the business could lose if this goes wrong: money, trust, privacy, a broken promise._

**In scope / out of scope:**

_In: what this charter covers. Out: what it deliberately does not cover, such as real payments or message wording._

**Top risks:**

_One or more rows for each required coverage area. Risk: High, Medium or Low, then what could go wrong. Expected result: the requirement it comes from, or the question, who decides, and an "if…, then check…" test. Evidence: what you would look at or capture to know._

| Risk (H/M/L) | Who is harmed? | Test idea | Expected result: requirement, or question + who decides + conditional test | Evidence that would prove it |
| --- | --- | --- | --- | --- |
| | | | | |

**Happy path:**

_What "it worked" looks like, with exact counts where possible ("one reservation", "one update")._

**Negative and boundary cases:**

_Wrong user, wrong organization, duplicates, failures, delays, limits, phone width, keyboard only._

**Synthetic data/accounts required:**

_The fictional users, records and test data you need. No real people and no real payments._

**AI assistance requested:**

_The prompt you gave the AI tool, limited to the request and approved requirements, asking it not to invent rules._

**AI suggestions reviewed:**

| AI suggestion | Keep / Reject / Needs clarification | Why |
| --- | --- | --- |
| | | |

**Human decision required before:**

_Each open question, who must decide it, and which tests wait on it._

**First three tests and why:**

_Rank by harm, likelihood, and whether anyone would notice a failure. Explain the order._

1.
2.
3.

**Test write-ups (first three tests):**

_Write each so someone else could run it without asking you anything. Copy this block for each test._

- **Test:**
- **Requirement or open question:**
- **Setup:**
- **Steps:**
- **Expected result:**
- **Evidence to capture:**
- **What I saw when I ran it (Candidate A / Candidate B):**
- **Run it as:** manual exploration, automated check, AI-assisted exploration, or human approval

**Definition of done:**

_Every required area has a row; every expected result cites a requirement or is a question with a decision owner and a conditional test; the first three tests are chosen, explained, written up and run on Candidate A and Candidate B in the practice app._
