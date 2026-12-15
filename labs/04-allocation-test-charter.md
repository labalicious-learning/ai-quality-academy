# Lab 4 — Allocation-to-Delivery Test Charter

> **Lab 04 videos** · [Before you start · 3:14](https://labalicious-videos.jaredcluff.com/lab-videos-20261214/04-intro/) · [Step by step · 24:25](https://labalicious-videos.jaredcluff.com/lab-videos-20261214/04-walkthrough/) · [New to labs? Start here](../VIDEO_GUIDES.md#start-here).

**When to do this:** Complete this lab on your own time after the Monday class. Live classes run 7:30–9:00 p.m. Central. Use the linked resources and walkthrough, then bring a result or blocker to the next class. Work solo or arrange a partner outside class.

**Independent practice estimate:** 35 minutes  
**Team:** groups of three


## Quick start

**First action:** Read the feature request and R8, then open the [charter builder](https://learn.labalicious.com/charter-builder.html). It walks you through every part of the charter, with a plain-language explanation and example for each box. Prefer a plain file? Copy [the charter template](../templates/test-charter.md) instead.

**Then:** Start the practice app (`npm start`), open http://127.0.0.1:4178, choose **Lab 04** on the Start here screen, and run your first three tests on the **Events** screen. The app now has a Reserve button, a pretend deposit step, a customer inbox and an activity log.

**Finish with:** A risk-ranked charter covering every required area, your first three tests, and what you saw when you ran them on Candidate A and Candidate B.

[Step-by-step help for Session 04](../walkthroughs/04-allocation-test-charter.md) — smaller steps, checkpoints and troubleshooting. [See what a good charter looks like](../walkthroughs/04-charter-example.md) — a partly filled-in example of the template. [Saving and asking for help](../LAB_HELP.md).

## Mac / Linux / Windows

**Submission:** prepare the deliverables below using [the public-safe packet and review workflow](../SUBMISSIONS.md). One PR per lab; private review is equally available. Never publish grades or personal information.

Complete the charter in a plain-text/Markdown editor or an approved browser document on any OS. Include Mac/Linux/Windows and browser differences in your test matrix where relevant, with separate coverage for keyboard settings and rendering. Platform coverage is not proof until tested.

See the [platform guide](../PLATFORM_GUIDE.md) and [included local lab track](../LAB_SETUP.md).

## Scenario

Feature request: “A concierge can reserve an event allocation after confirming a deposit, and the customer receives an update.” The request is intentionally incomplete.

## Mission

Create a risk-based test charter that a manual tester, an automation engineer, and a product owner can all use. Then run your first three tests against the practice app and record what you saw.

## The practice app for this lab

The **Events** screen shows one fictional event, Atlas's Spring Community Festival, with its seats left. A concierge picks a customer and presses **Reserve a seat**. A pretend payment desk then lets you choose what the payment company reported: deposit received, failed or still processing. Press **Confirm deposit**. A customer who accepts messages should get an update in the **Customer inbox**, and every step is listed in the **Activity log**. Use the **Test setup** bar to switch between Candidate A and Candidate B, between the Atlas and Beacon organizations, and between the concierge, staff, owner and customer roles. **Start Lab 04 over** puts the event back to its starting state for the candidate you are on.

The app shows **one behavior** for each situation R8 leaves open. That behavior is something to observe and question. It is not the business rule, and it does not settle R8.

## Required coverage

- successful allocation and notification;
- duplicate/concurrent attempt;
- failed or delayed deposit confirmation;
- wrong user role/organization;
- consent or communication-preference boundary;
- accessible and mobile-visible confirmation;
- recovery/audit-trail behavior.

## Steps

1. List the user, goal, state before/after, and non-goals.
2. Ask an AI tool for additional cases, then label which you keep, reject, or need clarified.
3. Rank the top risks by harm, likelihood, and detectability.
4. Use [the charter template](../templates/test-charter.md) to specify evidence and synthetic data needs. It has places for your AI suggestion labels, your first three tests and their write-ups. [Worked example](../walkthroughs/04-charter-example.md).
5. Present the three tests you would run first and why.
6. Run those three tests in the practice app, first on Candidate A, then on Candidate B. Press **Start Lab 04 over** before each test. For each run, record the Test setup (candidate, organization, role), what you did, what you saw on the Events screen, in the Customer inbox and in the Activity log, and a screenshot. Where a test waits on an R8 decision, record the behavior you saw and your question; do not call it a pass or a fail.

## Deliverables and rubric

Ready for review when risks are tied to people/business outcomes, not generic “test everything” language. For each coverage area, give either a requirement-backed observable result or an explicit clarification blocker with the decision owner and a conditional test. R8 deliberately leaves deposit/refund/concurrency rules unresolved: a well-scoped question demonstrates good reasoning; an invented business rule does not. Label proposed criteria as proposals, not approved requirements. The run results are evidence, not a release verdict: report what each candidate did against an approved requirement, or the behavior you observed for an open R8 question. No real payment happens, and no separate learner examination is required.

## Stretch

Mark each case: manual exploratory, deterministic automated, AI-assisted exploration, or human approval. Defend the boundary.

## Product Studio homework — Define what quality means

Write acceptance criteria and a risk-ranked charter for your product. Include success, negative and boundary cases, the first three checks and any unresolved rules requiring instructor input.

Budget two to three hours, including evidence and review preparation; ask for coaching or scope adjustment if blocked. Record progress using [the milestone template](../templates/project-milestone.md) in **your own product repository**, not the practice packet. See [the complete project roadmap](../COURSE_PROJECT.md), [GitHub workflow](../PROJECT_GITHUB.md) and [small-model guide](../SMALL_MODEL_GUIDE.md). The practice lab above remains separate from your individual product.
