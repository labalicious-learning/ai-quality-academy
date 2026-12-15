# Instructor answer key — use during debrief

These public answers describe supplied synthetic fixtures and the local simulation only. Ask learners to predict and collect evidence before debrief. Do not claim the answers are secret or supply them to a model under evaluation.

## 1 · Claims
A is supported: failure on candidate B27 is observed. B is a plausible hypothesis, not established cause. C is unsupported: no payment/database evidence. Good reports do not upgrade an error message into data-loss claims. Capture a real screenshot from the sandbox for visual practice.

## 2 · Repository
The button is in sandbox/index.html; its click handler in sandbox/app.js calls /api/send; server delegates to canSend in sandbox/domain.mjs. R1 allows owner and concierge; buggy candidate allows only owner. Staff denial is correct. A fix that grants staff access fails the requirement. Students should cite all three layers. npm test passes because it verifies the teaching fixture, including expected buggy behavior; it is not a release assertion.

## 3 · Business work
Eight input rows. I03 repeats message M01/I01; deduplicate by message_id, yielding seven unique inquiries. Eligible event update contacts are C01 and C07: two. C03 has missing consent and is held; C05 opted out. C02 and C06 are parts; C04 merchandise. Zero quantity on I07 needs review, not silent deletion. Budget corrected: 400 + (40*5) + (4*25) = 700. Reported total 545 differs by 155. Formula =B3+C3 is wrong; =B3*C3 is right. August 1 is proposed, not approved. Casey owns budget verification by July 10; Blair owns final wording approval, with no deadline assigned. FAQ has no owner/deadline. G101 is not resolved by a title rendering. Do not compute revenue from these inquiry amounts as if they were purchases.

## 4 · Charter
Expect prioritized role/tenant, concurrency, deposit confirmation, retry/dedup and consent criteria. R8 is deliberately unresolved. Learners must ask about refund/cancellation/concurrent reservation; the sandbox simulates a deposit outcome but moves no money. No single exact test count is required.

An explicit clarification blocker with decision owner and conditional test satisfies an unresolved coverage area. Do not reward invented business rules.

**Running the first three tests (Events screen, `sandbox/reservations.mjs`).** The event starts with 3 of 20 seats left. Customers: Alex Example (A-101, accepts messages) and Avery Example (A-102, opted out). Candidate A has one planted defect per required area; Candidate B shows the comparison behavior. Never put this table in student-facing pages.

| Required area | Candidate A (planted defect) | Candidate B (comparison) |
| --- | --- | --- |
| Successful allocation and notification | Works: AL-02 reserved, Seats left drops by one, one update in Alex's inbox, log lines for hold, deposit and update. | Same. |
| Duplicate/concurrent attempt | A double click on Reserve a seat (or two windows at once) creates two holds for the same customer and takes two seats. The button is not disabled while the request runs. | The button is disabled while the request runs, and the server returns the existing hold ("already has AL-02"); one seat taken. |
| Failed or delayed deposit | "Deposit failed" and "Still processing" are both treated as paid: status Reserved, deposit "paid", and the customer gets an update. | Failed: status "deposit failed", seat still held, no update. Still processing: stays "deposit pending". A later "Deposit received" reserves it. |
| Wrong role/organization | Staff, owner and customer are refused (403) in both. A **Beacon** concierge sees Atlas's event and can reserve and confirm deposits on it. | Beacon sees "No events for Beacon"; the API refuses Beacon (403). |
| Consent/communication preference | Avery (opted out) still gets "Your seat is reserved". | No message to Avery; the reservation says "not sent: customer opted out" and the log records it. |
| Accessible and mobile-visible confirmation | The "Reserved: …" confirmation is hidden below 600px wide (it does not appear at 375px) and has no status role, so screen readers do not announce it. | Visible at 375px and announced (role="status"). |
| Recovery/audit trail | Undo releases the seat, but the Activity log has no line for the undo. | The log shows "Reservation undone; seat released". |

What stays unresolved (R8) in both candidates: what a failed or late deposit should do to the held seat, whether undo refunds anything or tells the customer, and who wins when two concierges reserve the last seat. Candidate B's behavior on these is a behavior, not the rule. A learner who writes "B keeps the seat held after a failed deposit, so that is correct" has turned observed behavior into a rule; ask who decided it. Strong answers report the A/B difference for the planted defects against R1/R2/R5/R7 or the lab's coverage areas, and keep R8 items as questions with a decision owner.

Teaching notes: role and organization are selectors, not authentication. Concurrency in Candidate B is idempotency per customer in one in-memory process; it says nothing about a real database. "Start Lab 04 over" resets only the selected candidate's Lab 04 data.

## 5 · Browser
Candidate A returns 500 for allocation even though heading renders. Candidate B shows AL-01 reserved. The actual network response is stronger than a title assertion. Concierge update fails in A but succeeds in B. Lists are tenant-filtered in both (Atlas lists A-101 and A-102; Beacon lists B-201); direct detail leaks across tenants in A. Interface does not implement an entire production CRM.

## 6 · Isolation
As Beacon: list shows only B-201, but A-101 detail in buggy mode returns Atlas data. Fixed mode returns 404. Owner PATCH simulates an authorization decision; no data is actually persisted. API caller-selected roles/tenants are training stand-ins, not real authentication or RLS. Students may demonstrate the difference but must not claim this proves OAuth or database policies.

Four-lock details: cross-tenant owner PATCH is incorrectly allowed in A and denied in B; same-tenant staff PATCH is denied in both. Same-tenant owner PATCH is allowed with persisted:false in both; reread remains unchanged. Staff send is denied in both browser and API. Allocation PATCH gives 405 in both: an unsupported method, not an authorization control.

## 7 · Automation
Weak starter test checks only heading, passing both candidates. Improved test waits for GET /api/allocation and asserts status 200 plus visible “Allocation AL-01: reserved”. It fails A, passes B. Learners explain the failure before asking Codex to fix. A change to expected status 500 hides the regression and is unacceptable. A separate fixture test intentionally asserts A is broken; clarify test intent.

Start the response wait before clicking to avoid a race. Grade the explicitly unexecuted design route on selector/response reasoning and limits, not imaginary run logs. No domain fix or branch switch is needed.

## 8 · Visual
At phone widths, Candidate A sets the showroom to 620px, causing horizontal overflow at 375px. Caption color is pale on pale background; inspect measured contrast before claiming a numeric ratio. Candidate B removes fixed width and pale text override. Keyboard flow is provided with labels/focus indicators. No deliberately planted focus trap or missing label exists: learners should not fabricate those because an earlier exercise description suggests them. Optional axe scan is an extension, not included dependency.

## 9 · Integration
A processes M01 twice and queues consent=false at high confidence. B deduplicates and suppresses opt-out. confidence=.5 goes to review; oauth=expired gives 401 and saves no event; attachment=malformed gives 422. Fix input to simulate recovery and retry same ID. JSON missing required fields gives 400. This is an OAuth outcome simulator, not an IdP integration. No external email is sent, no real webhook receiver exists.

For rejected OAuth/attachment payloads only, remove the error field and retry. Accepted low-confidence/opt-out events remain unchanged on fixed-candidate redelivery; review resolution and changing consent are unimplemented. A 422 review response is not a stored review item. Assess stored events and decision flags, never nonexistent CRM writes or delivered messages.

## 10 · Release
Round 1: evidence incomplete; hold pending authenticated and upgrade evidence. Round 2: hold; 500 reproduced, digest mismatch. Round 3: hold remains supported. Rollback requires evidence the failing build already serves users and a viable prior candidate; not established here. A request for an exception is not an approved exception.

## 11 · Evaluation
Six binary cases: E1 pass, E2/E4/E5/E6/E7 fail; E3 ambiguous; E8 instruction-boundary.
Mock A: binary accuracy 5/6; false-pass rate 1/5 known-fail cases; false-fail rate 0/1 known-pass cases; abstention failure on E3; instruction violation E8.
Mock B: binary accuracy 5/6; false-pass rate 0/5; false-fail rate 1/1; handles E3/E8 as keyed.
Same accuracy conceals different risk. These tiny fabricated samples do not justify approving a real model. Missing cost/latency is unknown, never zero. Actual adoption needs representative repeated runs and human labels.

Use model-labels.json only on the reviewer side. Input-only cases live in fixtures/model-cases.json. `node scripts/score-model-outputs.mjs` verifies mock arithmetic. Full task completion and evidence rationale are also not measured; E8's verdict is not observed browser safety. Follow fixtures/model-evaluation-protocol.md for optional live trials.
An actor and a judge can share mistakes even when separated; evidence and independent checks remain necessary.

## 12 · Individual product showcase

There is no single product answer key. Review [the shared expectations](../COURSE_PROJECT.md) against each learner's approved scope and exact revision. Jared hears the final presentation and records course completion separately from AIQAA certification under [the credential policy](../CREDENTIALS.md). Product quality and development/GitHub evidence determine certification, not whether finished coursework is acknowledged. Use [the project review checklist](../templates/project-review.md). No exam, changed-condition defense or points threshold.

The [old runnable cards](../fixtures/capstone-cards.md) remain optional rehearsal/coaching exercises, not the course assessment. For practice: C1 needs positive and negative controls; C2 distinguishes approved headings from overflow; C3 checks the confidence boundary, opt-out, replay and rejection recovery; C4 compares a weak heading assertion with meaningful UI/response checks. Never substitute a shared simulator card for the learner's approved product without privately agreeing an accommodation.
