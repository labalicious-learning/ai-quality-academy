# Lab 5 — CRM Journey Expedition

> **Watch the lab guide:** [Lab 05 · Explore a CRM journey · 3:03](https://labalicious-videos.jaredcluff.com/lab-guides-20261102/05/) — captions, chapters, transcript, and linked resources. New to labs? [Start with the general guide](../VIDEO_GUIDES.md#start-here).

**When to do this:** Complete this lab on your own time after the Monday class. Live classes run 7:30–9:00 p.m. Central. Use the linked resources and walkthrough, then bring a result or blocker to the next class. Work solo or arrange a partner outside class.

**Independent practice estimate:** 35 minutes  
**Team:** pairs; use only simulated identities


## Quick start

**First action:** Start the local app and select Candidate A / Atlas / concierge.

**Finish with:** A journey log, evidence packet, regression idea and product question.

[Step-by-step help for Session 05](../walkthroughs/05-crm-journey-expedition.md) — smaller steps, checkpoints and troubleshooting. [Saving and asking for help](../LAB_HELP.md).

## Mac / Linux / Windows

**Submission:** prepare the deliverables below using [the public-safe packet and review workflow](../SUBMISSIONS.md). One PR per lab; private review is equally available. Never publish grades or personal information.

Run the local lab on the same computer as your browser. Use developer-tools menus if keyboard shortcuts differ, and record OS/browser/zoom for the mobile-width repeat. For the included sandbox, choose a simulated role and tenant rather than signing into a real account; use the local track in Lab setup for the available checkpoints.

See the [platform guide](../PLATFORM_GUIDE.md) and [included local lab track](../LAB_SETUP.md).

## Scenario

As a concierge, inspect an existing synthetic contact, load an allocation, and check permission to send an update. As staff, verify the appropriate visibility and restrictions. Read [requirements R1–R3](../fixtures/allocation-requirements.md) first.

## Mission

Execute one bounded journey and gather enough evidence to decide whether it works for each role. This is open-book investigation: known defects still require your own reproduction and evidence. Contact creation, classification, deduplication and real sign-in are outside this browser exercise.

## Journey checkpoints

1. Start the local app. Select Candidate A, Atlas and concierge. Record these selectors with every result; they are not authentication.
2. On the Contacts screen, click List contacts, then View contact for A-101. Compare list/detail organization and interest fields. Do not edit the record.
3. Open the Allocations screen and click Load allocation. Record the visible state and the `/api/allocation` response against R3. Switch driver/verifier here.
4. On the Contacts screen, click Send inquiry update (simulation). Compare its permission decision with R1; `sent:false` means no message was sent, even if permission is allowed.
5. Select staff and repeat the send check. A denial can be correct behavior.
6. Repeat steps 2–5 on Candidate B. Capture one relevant Network response and console observation; no console error is not proof of success.
7. Repeat contact lookup or the send check at 375px. Record what you tested and any layout limitation separately from the API outcome.

## Rules

- Record URLs, expected/observed state, and evidence as you go.
- Use developer tools for inspection only. Do not alter data or claim these selectors prove real authentication.
- A rendered heading does not prove all required data loaded.

## Deliverables

- completed journey log;
- one defect/no-defect evidence packet;
- one candidate for an automated regression check;
- one uncertain behavior framed as a product question.

## Stretch

Ask AI to propose two alternate routes a real user might take. Choose one to test and explain why its risk justifies the time.

## Product Studio homework — Finish one complete journey

Make a user action lead to a saved, visible result. Record manual evidence and a reproduced issue, then request human feedback on a focused fix/feature PR.

Budget two to three hours, including evidence and review preparation; ask for coaching or scope adjustment if blocked. Record progress using [the milestone template](../templates/project-milestone.md) in **your own product repository**, not the practice packet. See [the complete project roadmap](../COURSE_PROJECT.md), [GitHub workflow](../PROJECT_GITHUB.md) and [small-model guide](../SMALL_MODEL_GUIDE.md). The practice lab above remains separate from your individual product.
