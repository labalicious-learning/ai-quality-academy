# Session 04 — Test Charter, one step at a time

> **Lab 04 videos** · [Before you start · 3:14](https://labalicious-videos.jaredcluff.com/lab-videos-20261214/04-intro/) · [Step by step · 24:25](https://labalicious-videos.jaredcluff.com/lab-videos-20261214/04-walkthrough/) · [New to labs? Start here](../VIDEO_GUIDES.md#start-here).

**When to do this:** Complete this lab on your own time after the Monday class. Live classes run 7:30–9:00 p.m. Central. Use the linked resources and walkthrough, then bring a result or blocker to the next class. Work solo or arrange a partner outside class.

[Back to the lab](../labs/04-allocation-test-charter.md) · [All help guides](../LAB_HELP.md)

**Finish with:** a risk-ranked charter, your first three tests, and what you saw when you ran them in the practice app. Plan for about 35 minutes on the charter and 20 minutes running the tests. No real payment happens and you do not build anything.

## 1. Open the request and template

Read [the feature request and required coverage](../labs/04-allocation-test-charter.md), then [the classroom requirements](../fixtures/allocation-requirements.md), especially R8. Open the [charter builder](https://learn.labalicious.com/charter-builder.html), which explains every box and downloads your finished `charter.md`. Or copy [the charter template](../templates/test-charter.md) into local `submissions/session-04/charter.md`. Use a text editor or approved document app on any OS. Keep [the worked example](04-charter-example.md) open beside it to see what each part should look like.

**Charter** means a focused plan describing what to investigate, why it matters and what evidence to gather. **Risk** means something that could cause harm. You do not have to know a formal scoring system.

## 2. State the journey and its limits

Fill in user, goal, before/after state and in/out of scope. Separate approved requirements from missing rules. For example, if a refund rule is absent, write a question and who should decide it; do not turn a suggested rule into an approved one.

**Checkpoint:** every stated expected result either cites a requirement or is labeled a proposal awaiting a decision.

## 3. Cover each required area

Create one or more rows for each area in the lab: successful reservation/update, duplicate/concurrent attempt, deposit delay/failure, wrong role/organization, consent, accessible/mobile confirmation, and recovery/audit evidence.

For each row, record who could be harmed, what you would do, what you would inspect and the requirement or clarification blocker. If a rule is missing, include a conditional test: “If the owner approves ___, then check ___.” The practice app pretends to take a deposit; no real payment happens, and its behavior on an open question is not an approved rule.

## 4. Ask AI to challenge your coverage

Provide the request, approved requirements and your draft. Ask for missing cases, then label each suggestion **keep**, **reject**, or **needs clarification**, with a reason. If AI is unavailable, have a partner challenge your list and disclose that route.

Rank risks using harm, likelihood and how easily failure could escape detection. A plain-language high/medium/low assessment with reasons is enough.

## 5. Save and check your work

Choose the first three checks you would perform and explain their order. Ensure every required coverage area has an observable result or a named decision owner and conditional test.

## 6. Run your first three tests in the practice app

In a terminal in the course folder, run `npm start` (`npm.cmd start` in Windows PowerShell if needed). Open http://127.0.0.1:4178. On **Start here**, choose **Lab 04** and press **Set up and open Events**. That selects Candidate A, Atlas and Concierge.

For each of your three tests:

1. Press **Start Lab 04 over** so the event starts clean.
2. Set the **Test setup** bar for the test: the candidate, the organization and the role your test needs.
3. Do the steps from your write-up: pick a customer, press **Reserve a seat**, choose what the payment desk reported, press **Confirm deposit**, or press **Undo** on a reservation.
4. After each step, look at **Seats left**, the reservations table, the **Customer inbox** and the **Activity log**. Take a screenshot that includes the Test setup bar.
5. Write down what you saw, not what you expected.

Then switch **Candidate** to **Candidate B** and run the same three tests the same way. Compare the two.

**Checkpoint:** each result names the candidate, organization and role; cites the requirement it checks, or the R8 question it waits on; and says what you saw. The app's behavior on an R8 question is one behavior to observe. It is not the rule, so write the behavior and the question, not a pass or a fail.

Review with your group, then use [the practice submission workflow](../SUBMISSIONS.md). Product Studio's charter belongs in your own product repository.

## If you get stuck

Ask: “What would the user see or lose if this failed?” Then name a specific observation that would settle the question. Missing business rules are valid blockers; ask the instructor rather than inventing them. [Help checklist](../LAB_HELP.md).

© 2026 Jared Cluff.
