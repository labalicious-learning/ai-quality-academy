---
marp: true
theme: default
paginate: true
footer: "© 2026 Jared Cluff · Labalicious · Lesson 4 · 90 min live · labs after class"
---

<!-- _class: lead -->

# Requirements to Risk-Based Test Design

## Lesson 4 · Test what matters first

<!--
Open on this slide while people join. Say: "Tonight has more new words than any other night in this course. That is normal. Every word tonight has a version you already know from a job site, a shop or a yard. We'll start with that version every time."
-->

---

<!-- _class: instructor -->

# Tonight at a glance

**Goal:** students leave knowing that *testing everything is not a plan*. A tester decides what could hurt people or the business, and checks that first.

| Clock | Min | Block | Slides |
| --- | --- | --- | --- |
| 7:30 | 10 | Opener: what could go wrong? | You already do this → What could go wrong |
| 7:40 | 15 | Words, steps, checkable results, scope | Words for tonight → Four ways to find trouble |
| 7:55 | 15 | AI demo + when the rule isn't written down | AI is a helper → R8 |
| 8:10 | 10 | Guided practice | Your turn together |
| 8:20 | 10 | Break | |
| 8:30 | 5 | Lab handoff | The lab → Seven areas |
| 8:35 | 15 | Rate the risk + risk poker | How bad, how likely → Risk poker |
| 8:50 | 10 | Charter to release, exit ticket, project | Last four slides |

---

<!-- _class: instructor -->

# Before class

- Open: these slides, the [lab](https://learn.labalicious.com/labs/04-allocation-test-charter.html), the [charter builder](https://learn.labalicious.com/charter-builder.html), the [worked example](https://learn.labalicious.com/walkthroughs/04-charter-example.html), and `fixtures/allocation-requirements.md` scrolled to **R8**.
- Have your AI client open in the course folder for the demo. The local app is **not** needed tonight: this is a plan-on-paper session.
- Lab 04 videos · [Before you start · 3:14](https://labalicious-videos.jaredcluff.com/lab-videos-20261214/04-intro/) · [Step by step · 24:25](https://labalicious-videos.jaredcluff.com/lab-videos-20261214/04-walkthrough/)
- Answer key: [instructor/ANSWER_KEY.md § 4](https://learn.labalicious.com/instructor/ANSWER_KEY.html). Keep it out of any AI prompt.

---

<!-- _class: instructor -->

# Why this session loses people

The ideas are easy. **The words are the wall.** Most of tonight's vocabulary comes from IT and project management, and nobody in construction, maintenance or landscaping says "acceptance criteria" out loud.

- Say the trade version **first**, then the course word: "the inspector's checklist, which software people call acceptance criteria."
- Never stack two new words in one sentence.
- When someone goes quiet, ask "what would this be on a job site?" instead of "any questions?"
- Point to the [glossary](https://learn.labalicious.com/GLOSSARY.html). Every word tonight is in it with an everyday comparison.

---

<!-- _class: instructor -->

# Words that will lose people, and what to say

| Word | Say instead |
| --- | --- |
| Requirement | "What the customer's contract says the work must do" |
| Acceptance criteria | "The inspector's checklist: how we'll know it passed" |
| Scope | "What's in the contract, and what's a different job" |
| State / state change | "Which step the job is on: framed, inspected, drywalled" |
| Boundary | "The limit on the sign: max 2,000 lbs. Test right at it." |
| Role / permission | "Who has keys to which rooms" |
| Concurrency | "Two crews booked the same crane for Tuesday" |
| Audit trail | "The job log: who did what, when" |
| Decision owner | "The person who signs the change order" |

---

<!-- _class: instructor -->

# How tonight lines up with the lab

| In class tonight | Lab step | Charter builder section |
| --- | --- | --- |
| The story, the steps diagram | 1 · user, goal, before/after | Part 1: feature, user, why |
| Scope (landscaping contract) | 1 · non-goals | In scope / out of scope |
| AI is a helper | 2 · keep / reject / clarify | AI suggestions reviewed |
| R8: when the rule isn't written down | Deliverables: blocker + owner | Rule or question switch |
| How bad, how likely | 3 · rank the risks | Risk cards (H/M/L) |
| Seven areas | Required coverage | The 7 risk cards |
| Risk poker | 5 · first three tests and why | First three tests |

---

<!-- _class: instructor -->

# Common mistakes, and your answer

| You'll hear | Answer with |
| --- | --- |
| "Refunds take 3 days" (a made-up rule) | "Where is that written? If nowhere, it's a question. Who decides it?" |
| A list of 40 tests | "If you could only run three tonight, which three, and who gets hurt if you skip the rest?" |
| "The page should work" | "What would you *see* if it worked? Count it, name it, point at it." |
| Pasting the AI's list as-is | "Which of these did you reject? Why?" |
| "Can I just start clicking Reserve?" | "Plan first, like a bid before the build. Then run your top three tests on Candidate A and B." |
| "Candidate B kept the seat after a failed deposit, so that's the rule" | "That's one behavior. R8 hasn't decided. Write what you saw and the question." |

---

<!-- _class: instructor -->

# If you carry Session 04 into next week

This is the session most likely to need a second pass. A 30-minute reprise at the start of the next class:

1. **5 min:** the words slide again. Ask students to give the trade version back to you.
2. **10 min:** one student shares one risk card from their charter. The class asks "rule or question? Who decides?"
3. **10 min:** risk poker on two real student charters.
4. **5 min:** collect blockers. Anyone without a started charter gets a coaching slot this week.

Then cut the next session's demo to 10 minutes to stay inside 90.

---

# Tonight, in plain words

- Take a vague request and write down **how we'd know it worked**
- Find the places it could **go wrong**
- Decide **what to check first**, because there's never time to check everything
- Use AI to **suggest** ideas, while **you** decide what matters

<!--
Say: "Notice none of these say 'write code.' Tonight is planning. Think of it as the bid and the punch list before anyone picks up a tool."
-->

---

# You already do this

| On the job | In software testing |
| --- | --- |
| Final walkthrough with the customer | Checking the work against the request |
| Punch list | List of things to test or fix |
| Inspector's checklist | Acceptance criteria |
| "That's not in the contract" | Out of scope |
| Photo of the finished work | Evidence |
| Asking the architect when the plans are unclear | A clarification question |

<!--
Spend real time here; this slide is the bridge for the whole night. Ask two or three people: "What's a time a job looked done but wasn't?" Their answers are tonight's examples. Come back to them later ("remember Maria's railing?").
-->

---

# Tonight's story

> “A concierge can reserve an allocation after confirming a deposit, and the customer receives an update.”

- **Concierge:** the staff person who books things for customers
- **Allocation:** one reserved spot, like booking the crane for Tuesday
- **Deposit:** the down payment
- **Update:** a text or email telling the customer it's booked

<!--
Read the sentence aloud, then translate each word. Say clearly: "This request is incomplete on purpose. The gaps are not a mistake in the materials. Finding them is the job."
This is the same story as the lab's scenario.
-->

---

# What could go wrong?

One sentence. One way this simple booking could **hurt a customer**.

*Example: "The customer pays the deposit, but nobody actually reserves the spot."*

<!--
0–10 minutes (7:30–7:40). Everyone writes one in chat. Read three aloud. Sort them out loud as you go: money, the wrong person, a message, a double booking. You are previewing the seven lab areas without naming them yet.
-->

---

<!-- _class: words -->

# Words for tonight

| Course word | What it means | On a job site |
| --- | --- | --- |
| Requirement | What the work must do | The contract and the plans |
| Acceptance criteria | How we'll know it passed | The inspector's checklist |
| Scope | What's included | What's in the contract |
| Risk | Something that could go wrong, and how bad | A safety hazard on the walkthrough |
| Test | Trying it to see if it passes | Load-testing the new beam |
| Evidence | Proof you can show someone | The photo, the inspection sticker |

<!--
7:40. Don't read the table. Pick two rows and ask the class for their own job's version. Tell them every one of these is in the glossary on the site, with the same comparisons.
-->

---

# The steps, and where each can break

![w:1100](img/04-reservation-steps.svg)

Green: what should happen. Red: what could go wrong at that step.

<!--
Software people call these steps "states." Say: "Like a job: framed, inspected, drywalled. You can't drywall before the inspection. Software has the same rule: some moves between steps must be refused."
For each step ask: what move is allowed, what must be refused, and how do we recover if it fails right here?
Every red box is a row in the lab's risk table.
-->

---

# Vague vs. checkable

| Vague | Checkable |
| --- | --- |
| "The deck looks good." | "Railing is 36 inches high. Joists are 16 inches apart." |
| "The booking works." | "An allowed concierge sees **one** confirmed booking. A customer who said yes to messages gets **one** update." |

If you can't point at it, count it or photograph it, it's not checkable yet.

<!--
Ask: "What makes the right side better?" Fish for three answers: it names who is allowed, it says ONE (not 'some'), and it names something you can see.
Course word: "acceptance criteria." Say it once, after they've understood the idea.
-->

---

# A checkable result has three parts

**Who** · **does what** · **what you can see afterward**

> A *concierge at Atlas* · *reserves a spot after the deposit clears* · *the booking shows "Reserved" once, and the customer has one update waiting*

<!--
Write a second one live with the class's help. Keep it on screen during guided practice later.
-->

---

# In scope, out of scope

![w:760](img/04-scope-landscaping.svg)

Out of scope doesn't mean unimportant. It means **a different job**, maybe a change order.

<!--
Ask a landscaper or contractor in the room: "Customer asks you to fix the sprinklers while you're there. What do you say?" That answer IS out of scope.
For tonight's story, out of scope: real payments, the exact wording of the message, real email delivery.
-->

---

# Four ways to find trouble

| Look for | On the job | In tonight's story |
| --- | --- | --- |
| **Order of steps** | No drywall before inspection | No "reserved" before the deposit |
| **Limits** | Max load 2,000 lbs: test at 2,000 | The last spot available |
| **Who's allowed** | Who has keys to which rooms | Wrong company's staff can't book |
| **Doubles** | Two crews booked one crane | Two people grab the same spot |

<!--
These are the four big testing techniques with their jargon removed. If anyone asks for the technical names: order of steps = state transitions, limits = boundaries, who's allowed = roles and permissions, doubles = concurrency or duplicates. Don't lead with those names.
-->

---

# AI is a helper, not the foreman

Ask it for test ideas. It gives you a long list fast. Then check what it **missed**:

- the same request sent twice
- the wrong person or wrong company
- a deposit that fails or arrives late
- a customer who said **no** to messages
- someone using a phone, or a keyboard only

**AI gives more ideas. It doesn't decide which ones matter.**

<!--
7:55–8:10. Live demo: ask your AI client for test cases for the story. Let it run. Then hunt with the class for the gaps listed here.
If the model invents a refund rule or a cancellation window, STOP on it. That is the best teaching moment of the night; it leads straight into the next slide.
-->

---

# When the rule isn't written down

On a job: the plans don't say which tile. You **don't pick one yourself**. You send a question to the architect, and note what changes depending on the answer.

Here, rule **R8** leaves open: how a deposit is confirmed, what happens on a refund, and what happens when two people book at once.

**Write:** the question · who decides · the test you'll run once they answer.

<!--
This is the heart of the lab. R8 is unresolved ON PURPOSE.
Strong student: "Question: can two concierges hold the same spot? Decides: product owner. Once decided: if no, the second attempt is refused with a clear message."
Weak student: "Refunds take 3 days." Reward the question. Never reward the invented rule.
Construction people may know this as an RFI, a request for information. Use that if it lands.
-->

---

# Your turn, together

Vague: **“The customer receives an update.”**

Write three checkable results, and two things that are out of scope.

<!--
8:10–8:20. Build it in the chat or on a shared screen. A good finish:
In: one update per booking, never two · only customers who said yes to messages · if sending fails, staff can see that it failed.
Out: the wording of the message · real email or text delivery.
-->

---

<!-- _class: lead -->

# Break

## 10 minutes · back at 8:30

---

# The lab: plan it, then run it

You'll build a **test charter**: a one-page plan for testing this booking feature, like a bid and a punch list before the build. Then you run your first three tests in the practice app.

- Start here: **learn.labalicious.com/charter-builder.html**
- It explains every box, with an example
- Download your charter when you're done; it's saved only in your browser
- About 35 minutes for the charter, then about 20 to run three tests

<!--
8:30–8:35. Show the builder on screen. Open one "What goes here?" box so they see the help exists. Show the Download button and the backup warning.
Say: "Plan first. The practice app has a Reserve button now, but don't touch it until your charter says what you're checking and why. Then run your top three tests on Candidate A and Candidate B and write down what you saw."
Demo only on Candidate B, so you don't hand out the answers: npm start → Start here → Lab 04 → Set up and open Events → switch Candidate to B → Reserve a seat for Alex → Deposit received → Confirm deposit → open Customer inbox, then Activity log. Planted Candidate A defects are in instructor/ANSWER_KEY.md, section 4.
-->

---

# Seven things your plan must cover

1. The normal booking works and the update is sent
2. Two people try the same spot at once
3. The deposit fails or shows up late
4. The wrong person or the wrong company tries it
5. A customer who said no to messages
6. Someone on a phone or using only a keyboard
7. A record of who did what, and how to undo a mistake

Each one gets a **rule** it must follow, or a **question** and who decides.

---

# Then run your first three tests

1. `npm start`, open **127.0.0.1:4178**, choose **Lab 04**, press **Set up and open Events**
2. Press **Start Lab 04 over** before each test
3. Do the steps from your write-up: **Reserve a seat**, **Confirm deposit**, **Undo**
4. Check **Seats left**, the **Customer inbox** and the **Activity log**
5. Same three tests on **Candidate A**, then **Candidate B**. Write what you saw.

Where R8 has no rule, the app shows **one behavior**. It is not the rule.

<!--
Homework, not class time, unless you finish early. The Test setup bar switches candidate, organization (Atlas/Beacon) and role (concierge, staff, owner, customer).
If a student reports "B is right because it does X" on an R8 item, send them back to the question and the decision owner.
-->

<!--
These are the lab's seven required areas in plain words, in the same order as the risk cards in the builder.
Item 7 is "recovery and audit trail" in the lab. Say: "the job log."
-->

---

# How bad? How likely?

![w:620](img/04-risk-grid.svg)

Bump a risk **up** if nobody would notice it failing. Hidden rot under the decking is worse than a loose railing you can see.

<!--
8:35. This is the H/M/L level on each risk card. Ask: "Two people grab the same spot. How bad? How likely?" Let them argue; there is no single right answer, only a defended one.
-->

---

# Risk poker

Show your **top three tests**. Defend them.

- Who gets hurt if this breaks?
- How likely is it?
- Would anyone notice?

The longest checklist doesn't win. The best use of limited time does.

<!--
8:35–8:50. Pick three or four students with charters started, or use the class's opener answers. Push with the three questions. Celebrate a good question over a confident made-up answer.
-->

---

# From plan to proof

Plan (charter) → try it by hand → automate the repeat checks → collect the proof → recommend: ship or hold

The same idea survives every step.

<!--
8:50. Point forward: later sessions do each of these steps. The charter they write this week is the plan those sessions follow.
-->

---

# Exit ticket

Think of a job you know. Write one thing that must **not** happen.

*"The crew must not pour concrete before the forms are inspected."*

<!--
8:55. This is a "negative acceptance criterion" — don't use that phrase unless someone asks. Read a few aloud and praise the specific ones.
-->

---

# Your own project this week

Do the same for **your** product: checkable results, a risk-ranked plan, and your first three checks.

Save it in **your own project repository**, separate from the lab.

**Course project → [COURSE_PROJECT.md](https://learn.labalicious.com/COURSE_PROJECT.html)**

<!--
Also due: finalize the assessment agreement. Reuse the charter; don't make it a second assignment.
Budget: two to three hours. Anyone who can't fit that should tell you this week, not next Monday.
-->
