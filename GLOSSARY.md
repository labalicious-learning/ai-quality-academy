# Glossary

Plain-language meanings for every term used in this course. Written for people coming from other kinds of work: no technical background needed. Where it helps, each term has an everyday comparison from trades work such as construction, maintenance or landscaping.

Jump to a letter: [0–9](#09) · [A](#a) · [B](#b) · [C](#c) · [D](#d) · [E](#e) · [F](#f) · [G](#g) · [H](#h) · [I](#i) · [J](#j) · [L](#l) · [M](#m) · [N](#n) · [O](#o) · [P](#p) · [Q](#q) · [R](#r) · [S](#s) · [T](#t) · [U](#u) · [V](#v) · [W](#w) · [Z](#z)

## 0–9

| Term | What it means | Everyday comparison | First used in session |
| --- | --- | --- | --- |
| **200 (HTTP status)** | The server's "OK" answer. It only means the request went through. It does not prove the right thing happened. | The supplier confirms they got your order. That does not mean the lumber arrived. | 01 |
| **403 (HTTP status)** | "Not allowed." The server understood the request, but this user or role may not do it. | The counter clerk says, "You're not on this account." | 02 |
| **404 (HTTP status)** | "Not found." In this course it is also used to hide records you are not allowed to see. | "We have nothing by that number for you." | 06 |
| **405 (HTTP status)** | "That kind of request isn't supported here." It is not a permission answer. | "We don't do that at this counter." | 06 |
| **500 (HTTP status)** | "Server error." Something broke on the server side. It does not say why. | "Our system is down." | 01 |

## A

| Term | What it means | Everyday comparison | First used in session |
| --- | --- | --- | --- |
| **A-101 / B-201** | The IDs of the two sample contacts in the practice app. A-101 belongs to Atlas. B-201 belongs to Beacon. |   | 05 |
| **Abstention** | When an AI or a person says "I can't tell from this evidence" instead of guessing. Scored separately in Lab 11. | An inspector writing "no access, not inspected" instead of guessing. | 11 |
| **Acceptance criteria** | Short, checkable statements of what "done and working" looks like. | Punch-list items the customer signs off on: "Door closes and latches without force." | 02 |
| **Accessibility** | Making software usable by people with disabilities, for example people who use only a keyboard, a screen reader, or large text. | Ramps, door widths and grab bars. | 04 |
| **Accessibility tree** | The browser's behind-the-scenes list of what is on the page, as assistive tools such as screen readers see it. |   | 05 |
| **Accessible name** | The label a screen reader reads out for a button or field. | A tag on a valve so anyone knows what it shuts off. | 08 |
| **Advisory check** | A check whose result is useful information but does not block a release by itself. | A "recommended" note on an inspection, as opposed to a code requirement. | 10 |
| **Agent (AI agent)** | An AI tool that can take actions, such as reading files or running commands, not only chat. | An apprentice with tools. You still check the work. | 02 |
| **AGENTS.md** | A file in the course folder that gives the AI helper its instructions and limits. | Site rules posted at the gate. | 02 |
| **AI client** | The program you type into that talks to an AI model, such as Codex or OpenCode. | The truck cab and dashboard you drive from. | 00 |
| **AIQAA (Labalicious Certified AIQAA)** | The course's skills certification. Jared awards it after reviewing your product, its history and your GitHub practice. AIQAA stands for AI Quality Assurance Analyst. | Like a manufacturer's installer certification: one company reviewed your work. It is not a state license. | 00 |
| **AIQAA-1.0** | The version name of the certification standard your project is judged against. | The code edition the inspection is based on. | 04 |
| **AL-01** | The ID of the one sample allocation (reserved spot) in the practice app. | A lot number. | 00 |
| **Alias** | A made-up name you use in public course work instead of your real name. |   | 00 |
| **Allocation** | In this course, a reserved spot at the fictional Community Launch event. | A booked install slot on the schedule. | 00 |
| **Allocation candidate** | One step in the Session 04 reservation process: a spot has been offered but not yet paid for. Not related to Candidate A/B. | A tentative hold on the schedule. | 04 |
| **Anomaly** | Something in data that looks wrong or unusual. | One meter reading way off from the rest. | 03 |
| **API** | A set way for one program to ask another for data or to do something. | The supply-house counter: you ask in a standard way, and they hand back the item or say no. | 00 |
| **API key** | A secret code that lets a program use a paid service. Treat it like a password. | A fuel card. | 00 |
| **Artifact** | Two meanings. (1) A work product you hand in, such as a memo or table. (2) In releases, the exact packaged build of the software. | (1) A deliverable. (2) The sealed, tagged unit off the line. | 01 |
| **Assertion** | One line in an automated test that checks one specific thing is true. | One line on an inspection checklist, answered yes or no. | 07 |
| **Assessment agreement** | Your written agreement with the instructor about what your project must do and how it will be checked. Drafted in Session 02, finished in Session 04. | The contract scope and acceptance terms. | 02 |
| **Atlas / Beacon** | Two fictional organizations that share the practice app. Each may see only its own customers. | Two tenants in the same building. | 01 |
| **Audit trail** | A record of who did what, and when. | The daily job log, or a signed inspection card. | 03 |
| **Authentication** | Proving who you are, usually by logging in. | Showing your ID at the gate. | 05 |
| **Authorization** | Deciding what you are allowed to do once the system knows who you are. | Whether your badge opens this particular door. | 06 |
| **Automated test / automation** | A check written as code that a computer runs the same way every time. | A test rig instead of checking by hand. | 04 |
| **axe scan** | An automatic tool that checks a web page for common accessibility problems. Passing it does not prove the page is fully accessible. | A moisture meter: useful, but it does not replace an inspection. | 08 |

## B

| Term | What it means | Everyday comparison | First used in session |
| --- | --- | --- | --- |
| **B27 / training:27 / training:26** | Fictional build labels used in Sessions 01 and 10. B27 and training:27 are the same build. training:26 is a different, older one. B27 is not Candidate B. | Lot numbers. An inspection card for lot 26 does not count for lot 27. | 01 |
| **Backend** | The part of the software that runs on the server, out of sight of the user. | What's behind the drywall. | 01 |
| **Backfill** | Filling in data for older records after a change. | Going back to label all the old parts bins after you change the labeling system. | 10 |
| **Baseline (visual)** | The "before" picture you compare a new version against. | The before photo. | 08 |
| **bash / zsh** | Kinds of shell (command language) used in Mac and Linux terminals. |   | 00 |
| **Binary accuracy** | The share of pass/fail calls an AI got right, counting only the cases with a clear right answer. |   | 11 |
| **Boundary** | Two meanings. (1) A safety boundary: a limit on what you may do. (2) A boundary case: testing right at a limit. | (2) If the fence limit is 6 feet, measure at exactly 6 feet. | 01 |
| **Branch** | A separate line of work in Git where you can change files without touching the main version. | A copy of the plan set to try a change before it goes on the master set. | 00 |
| **Break-glass** | An emergency override of normal release rules. It needs a named approver, a written reason and required follow-up. It never turns a failed check into a pass. | A temporary certificate of occupancy signed by a named official. | 10 |
| **Browser developer tools** | Panels built into the browser that show the page's code, its network requests and its error messages. | Taking the panel cover off to see the wiring. | 01 |
| **Bug / defect** | Software doing something other than what it should. |   | 01 |
| **Build** | A packaged version of the software made from the code at one point in time. |   | 01 |
| **Builder / Foundation / Stretch routes** | Three ways to do the practice labs. Foundation: browser, files and writing, no typing code. Builder: add a test and run it. Stretch: extra experiments. |   | 00 |

## C

| Term | What it means | Everyday comparison | First used in session |
| --- | --- | --- | --- |
| **Cached / stale data** | Old saved data shown instead of the current data. | Yesterday's schedule still taped to the wall. | 04 |
| **Calibrated** | Sounding only as sure as your evidence allows. | Don't call it rot until you've probed it. | 01 |
| **Canary release** | Releasing to a small group first and watching for problems before releasing to everyone. | Run one irrigation zone first before turning on all of them. | 10 |
| **Candidate (A / B)** | The two versions of the practice app. Candidate A has mistakes on purpose (called `buggy` in commands). Candidate B is the corrected version (called `fixed`). | A bad install and a good install side by side. | 00 |
| **Candidate (release candidate)** | A version of the software being considered for release. | The finished job ready for final walkthrough. | 10 |
| **Charter (test charter)** | A short plan: what could go wrong that would hurt someone, how you would check it, and what to check first. | The job walk sheet you fill out before a bid. | 04 |
| **CI (continuous integration)** | Automatic checks that run every time someone submits a change to the code. | An automatic inspection every time a change is submitted. | 00 |
| **Claim** | A statement someone, or an AI, makes. It may or may not be backed by evidence. |   | 01 |
| **Classifier / confidence** | A classifier is an automatic sorter that labels messages. Confidence is how sure it is, from 0 (not sure) to 1 (sure). | An apprentice sorting service calls and saying how sure they are. | 09 |
| **Clone** | A full copy of a repository on your computer, including its history of changes. | Downloading the whole plan set, with every revision, to the laptop in your truck. | 00 |
| **Codebase** | All of the code for a piece of software. |   | 02 |
| **Codex** | The main AI coding helper used in the course. |   | 00 |
| **Cohort** | Your class group. | Your crew or class. | 00 |
| **Command / command line** | A typed instruction you enter in a terminal. |   | 00 |
| **Command Prompt / PowerShell** | Two terminal programs on Windows. Some commands differ between them. |   | 00 |
| **Commit** | A saved snapshot of changes in Git, with a short note about what changed. | A dated revision on the drawings. | 00 |
| **Completion certificate** | The award for finishing the course activities and presentation. It is separate from AIQAA certification. | Proof you put in the hours. | 01 |
| **Concierge** | A fictional role that talks with customers. It is allowed to send customer updates (R1). | The front-office scheduler. | 01 |
| **Concurrent** | Two actions happening at the same moment. | Two crews booked on the same lift at 8 a.m. | 04 |
| **Conditional test** | A test that waits on a decision: "If the owner decides ___, then check ___." | "If the architect says the beam stays, we inspect the bearing points." | 04 |
| **Connector** | A link that lets an AI tool read or act inside another app, such as Google Docs or GitHub. |   | 03 |
| **Consent** | A customer's permission to be contacted. In the app it is `consent: true` or `false`. | The "OK to text me" box; the do-not-call list. | 03 |
| **Console** | A browser panel that shows error and status messages from the page. | Fault codes on a furnace display. | 01 |
| **Contact** | A customer record in the practice app (A-101 or B-201). | A customer card. | 05 |
| **Containment** | Stopping harm from spreading before you know the cause. | Shutting off the water main. | 10 |
| **Cookie** | A small piece of data a website stores in your browser, often to keep you logged in. Treat it as a secret. |   | 06 |
| **CRM** | Customer relationship management: software for keeping customers, contacts and follow-ups. | A digital customer card file and job board. | 00 |
| **CSS pixel** | The unit browsers use to measure page width. It is not the same as the physical dots on your screen. |   | 05 |
| **CSV** | A plain-text table file where values are separated by commas. It opens in a spreadsheet. |   | 03 |
| **Ctrl+C (Control+C)** | The key combination that stops a program running in a terminal. On a Mac it is also Control+C, not Command+C. | A kill switch. | 00 |

## D

| Term | What it means | Everyday comparison | First used in session |
| --- | --- | --- | --- |
| **Database** | Organized storage where an app keeps its records. | A filing cabinet. | 01 |
| **Decision memo** | A one-page recommendation where every number and decision points to a source. |   | 03 |
| **Decision owner** | The person who has the authority to answer an open question. | The architect or owner who answers your RFI. | 04 |
| **Deck** | A slide presentation. |   | 00 |
| **Deduplication** | Finding duplicate records and merging or ignoring the extras. |   | 03 |
| **Deploy / deployment** | Putting a version of software where people can use it. | Installing at the customer's site. | 01 |
| **Deposit** | Money paid upfront to hold a reservation. Fictional only in this course. | Same as a job deposit. | 04 |
| **Deterministic** | Gives the same result every time under the same conditions. | A tape measure, as opposed to eyeballing it. | 04 |
| **Diff** | An exact display of what changed between two versions of a file. | A redlined drawing. | 02 |
| **Directory / folder** | A container for files on your computer. "Directory" and "folder" mean the same thing. |   | 00 |
| **Display scaling** | A computer setting that makes everything on screen larger. It changes how screenshots look. |   | 08 |
| **DOM** | The browser's structured model of every element on a page. | The framing behind the finish. | 08 |
| **Downstream** | Later steps in a process that depend on earlier ones. | The trades that come after framing. | 09 |
| **Driver / verifier** | Pair roles. The driver does the steps. The verifier checks the evidence and asks "what proves that?" | One person runs the saw, the other measures. | 01 |

## E

| Term | What it means | Everyday comparison | First used in session |
| --- | --- | --- | --- |
| **E01–E05** | Evidence labels inside the Session 01 claim packet. They are sections, not separate files. | Photo numbers in an inspection report. | 01 |
| **E1–E8** | The eight case labels in the Session 11 model-evaluation files. |   | 11 |
| **Edge case** | An unusual situation at the edges of normal use. This course usually says "boundary case" or "negative case" instead. | A job on a 45-degree slope. | 04 |
| **Editor (code editor, VS Code)** | A program for opening and editing text and code files. |   | 00 |
| **End-to-end (E2E) test** | A test that runs a full user journey in a real browser, start to finish. | A full commissioning test of a system. | 07 |
| **Environment** | The setup where software runs: computer, operating system, browser, server and data. | Job-site conditions. | 01 |
| **Environment parity / drift** | Parity: the test setup matches the real one. Drift: they have grown apart over time. | Testing a concrete mix in the same weather as the real pour. | 10 |
| **Environment variable** | A named setting a program reads when it starts, such as `CANDIDATE=buggy`. | Setting a dial on a machine before you start it. | 00 |
| **Equivalence (partitioning)** | Grouping inputs that should behave the same, then testing one from each group. Named once, in the Session 04 lesson plan. | Test one board from each bundle, not every board. | 04 |
| **Event / event store** | In Session 09, an event is one incoming message. The event store is where the app keeps them, in memory. | The stack of incoming work orders. | 09 |
| **Evidence index** | The list in your final project that links every piece of evidence. | The closeout binder with tabs. | 12 |
| **Evidence packet** | A write-up of one finding: expected, observed, steps to repeat, evidence, limits and next action. | An inspection report with photos and measurements. | 01 |
| **Execution policy** | A Windows PowerShell safety setting. Don't change it. Use `npm.cmd` instead. |   | 00 |
| **Exit ticket** | A short question answered at the end of class. |   | 01 |
| **Expected vs. observed** | What should happen vs. what actually happened. | Spec vs. as-built. | 01 |
| **Exploratory testing** | Hands-on investigation with a plan, guided by risk, not a fixed script. | A walk-through inspection with a plan. | 05 |

## F

| Term | What it means | Everyday comparison | First used in session |
| --- | --- | --- | --- |
| **Fail closed** | When a check fails or does not run, the answer is "no." | A breaker that trips off when something is wrong. | 10 |
| **False fail** | A check wrongly says something good is broken. | Red-tagging work that was fine. | 11 |
| **False pass** | A check wrongly says something broken is fine. The most dangerous error in QA. | Signing off on bad wiring. | 11 |
| **Feature freeze / frozen** | Agreeing to stop adding features or changing a document so it can be reviewed. | Freezing the plan set before inspection. | 10 |
| **Finding** | A problem, or a confirmed result, backed by evidence that someone else can repeat. | The dye test confirmed the leak. | 01 |
| **Fixture** | Prepared sample data and files used for practice and tests. The course keeps them in `fixtures/`. | A jig: it holds the part the same way every time. | 00 |
| **Flaky test** | A test that sometimes passes and sometimes fails with no change to the code. | A GFCI that trips at random. | 07 |
| **Focus / visible focus** | Focus is which button or field the keyboard is on. Visible focus is the outline that shows it. |   | 08 |
| **Focus trap** | When the keyboard gets stuck inside one part of a page. Not present in the Session 08 app. |   | 08 |
| **Fork** | Your own copy of someone else's repository, on GitHub. | Your own full copy of the plan set. | 00 |
| **Formula** | A spreadsheet calculation. Inside a CSV file it is saved as text and does not calculate. |   | 03 |

## G

| Term | What it means | Everyday comparison | First used in session |
| --- | --- | --- | --- |
| **G102** | The label of one issue inside `github-issues.json`. It is not a file name. |   | 02 |
| **GET** | A request type that reads data without changing it. | Asking for the price list. | 01 |
| **Git** | A tool that tracks every change to a set of files. | The revision log on a plan set. | 00 |
| **GitHub** | A website that stores Git repositories and handles issues and pull requests. | An online plan room. | 00 |
| **GitHub Desktop** | An optional Mac and Windows app for using GitHub without typing commands. |   | 00 |
| **Given / When / Then** | A way to write a test: Given the setup, When an action happens, Then this result. | "Given the panel is on, when I flip breaker 3, then the kitchen lights come on." | 07 |
| **Golden corpus** | A fixed set of example cases with known correct answers, used to test AI tools. | Sample welds with known grades, used to test a new inspector. | 11 |
| **Green / red** | Green means a test passed. Red means it failed. In Session 10, "green" is also used, without explanation, as the name of a deployment environment. |   | 02 |

## H

| Term | What it means | Everyday comparison | First used in session |
| --- | --- | --- | --- |
| **Happy path** | The case where everything goes as planned. | The job goes exactly to schedule. | 04 |
| **Harm / likelihood / detectability** | Three questions for ranking risk: how bad, how likely, and would anyone notice before the customer did. | Punch-list triage: a gas smell before a paint touch-up. | 04 |
| **Header (HTTP)** | Extra information sent with a request. It can contain secrets, so black it out before sharing. |   | 06 |
| **Host / hosting** | Where an AI model or app runs: your own computer or a paid service. | The garage the engine sits in. | 00 |
| **HTTP** | The language browsers and servers use to talk. Status codes such as 200 and 403 come from it. |   | 01 |
| **Hypothesis** | A possible explanation that has not been checked yet. | "Maybe it's the wax ring." | 01 |

## I

| Term | What it means | Everyday comparison | First used in session |
| --- | --- | --- | --- |
| **Idempotency / idempotency key** | Doing the same request twice has the same result as doing it once. The key is the ID that marks repeats. | The same purchase order faxed twice still means one delivery. | 09 |
| **Immutable artifact** | A build that cannot be changed after it is made, so the version tested is the version shipped. | A sealed, tagged sample. | 10 |
| **In memory** | Kept only while the program runs. Erased when it restarts. | A whiteboard wiped every night. | 09 |
| **In scope / out of scope** | What a plan covers vs. what it deliberately leaves out. | What's in the contract vs. what would be a change order. | 01 |
| **Incident / incident update** | An incident is something going wrong while people use the software. The update lists facts, impact, unknowns, containment, next evidence and owner. |   | 10 |
| **Inference** | Running an AI model to get answers. "Local inference" means running it on your own computer. |   | 00 |
| **Inquiry** | A customer's question or request in the fictional business. | A service call. | 02 |
| **Integration** | The place where two systems connect and pass data. | Where the plumber's work meets the electrician's. | 04 |
| **Issue (GitHub)** | A tracked task or problem report on GitHub. | A service ticket. | 02 |

## J

| Term | What it means | Everyday comparison | First used in session |
| --- | --- | --- | --- |
| **JSON** | A text format for structured data, using braces, quotes and commas. | A form filled out in a strict layout. | 02 |
| **Journey (user journey)** | The steps a user takes to get something done. | A customer's path from first call to finished job. | 01 |

## L

| Term | What it means | Everyday comparison | First used in session |
| --- | --- | --- | --- |
| **Latency** | How long a response takes. | Response time on a service call. | 11 |
| **Lead (vs. defect)** | Used in the Session 01 exit ticket but never defined. A lead is a clue worth checking that is not yet confirmed. | A soft spot in the floor, before you pull the board. | 01 |
| **Load allocation** | The practice-app button that reads AL-01 and shows its status. It does not reserve anything. |   | 00 |
| **Localhost / 127.0.0.1** | Your own computer. `http://127.0.0.1:4178` is the practice app's address there. | Your own shop. Nobody outside can walk in. | 00 |
| **Locator / selector (in test code)** | The way a test finds a button or text on the page, best done by role and name. | Labeling a breaker "Kitchen outlets" instead of "third from the top." | 07 |
| **LTS** | Long-term support: a stable version of a program that is supported for longer. | A proven tool model, not the beta. | 00 |

## M

| Term | What it means | Everyday comparison | First used in session |
| --- | --- | --- | --- |
| **Malformed** | Broken or in the wrong format. | A torn, illegible work order. | 06 |
| **Markdown (.md)** | Plain text with simple marks for headings, lists and tables. |   | 00 |
| **MCP** | Model Context Protocol: a standard way to connect AI agents to outside tools and data. |   | 02 |
| **Merge / squash merge** | Merging adds a branch's changes into the main version. A squash merge combines them into one commit first. | Adding approved changes to the master plan set. | 02 |
| **Message ID** | A unique ID for each incoming message, used to spot duplicates. | A purchase order number. | 09 |
| **Migration** | A planned change to a database's structure or data during a release. | Moving everything into the remodeled shop while staying open. | 01 |
| **Mock / mock outputs** | Pretend data or results that stand in for real ones. | A mock-up. | 04 |
| **Model (AI model)** | The AI "brain" that produces answers, such as Qwen3.8-27B. | The engine. | 00 |

## N

| Term | What it means | Everyday comparison | First used in session |
| --- | --- | --- | --- |
| **Negative control** | A test set up on purpose to fail, to prove the test can catch a failure. | Pressing the test button on a smoke detector. | 12 |
| **Negative test / negative path** | A test that checks something not allowed is refused. | Try the wrong key and make sure the door stays shut. | 04 |
| **Network panel** | The developer-tools tab that lists each request the page makes and the answer it got. |   | 01 |
| **Node.js** | The program that runs the practice app on your computer. | The motor that drives the tool. | 00 |
| **Non-goals** | Things a plan deliberately will not do. | Exclusions in a bid. | 04 |
| **npm / npm start / npm test / npm ci / npx** | npm is Node's tool for running and installing things. `npm start` runs the app. `npm test` runs the course checks. `npm ci` installs exact dependencies. `npx` runs a tool. |   | 00 |
| **npm.cmd / npx.cmd** | Windows names to use when PowerShell blocks `npm` or `npx`. |   | 00 |

## O

| Term | What it means | Everyday comparison | First used in session |
| --- | --- | --- | --- |
| **OAuth** | A standard way for one app to get permission to use your account at another service without your password, like "Sign in with Google." Only simulated in this course. | A valet key. | 00 |
| **Observable** | Something you can see or measure directly. |   | 04 |
| **Observation** | What you actually saw, with no explanation added. | "There's a brown stain on the ceiling." | 01 |
| **Opt in / opt out** | The customer agreed, or declined, to be contacted. |   | 04 |
| **Organization** | Two meanings. (1) In the app: Atlas or Beacon (also called a tenant). (2) On GitHub: an account that owns repositories. |   | 00 |
| **OS (operating system)** | Windows, macOS or Linux. |   | 00 |
| **Override** | A request to release even though a check failed. | The customer wants to move in before final inspection. | 10 |
| **Owner (role)** | A fictional role with the most permissions. It may send updates and is the only role allowed to change contacts. | The property owner. | 01 |

## P

| Term | What it means | Everyday comparison | First used in session |
| --- | --- | --- | --- |
| **package.json** | A file that marks the top of the course folder. You must be in the folder that holds it when you run `npm`. | The nameplate that tells you you're at the right panel. | 00 |
| **PATCH** | A request type that changes part of a record. In the lab it only asks "would this be allowed?" and never saves. | Asking the manager, "Would you let me into 2B?" without going in. | 06 |
| **Patch** | A set of code changes, often saved as a file. | A field fix written up as the exact change. | 00 |
| **PATH** | The computer's list of folders where it looks for programs. Don't edit it by guessing. |   | 00 |
| **Payload** | The data carried inside a request or message. | The load on the truck. | 09 |
| **Permission** | What a role is allowed to do. |   | 02 |
| **Persistence / persisted** | Whether a change is actually saved. `persisted:false` means nothing was saved. | Concrete that set vs. concrete still in the forms. | 06 |
| **Persona** | A type of user with their own goals. | The homeowner, the renter and the inspector each walk the house differently. | 04 |
| **PII** | Personally identifiable information: name, phone, address, email. | A customer's home address and gate code. | 06 |
| **Playbook** | Saved, reusable written steps for a task you do again and again. | A standard operating procedure. | 02 |
| **Playwright** | A tool that drives a browser automatically to run tests. Optional in this course. | A test rig. | 00 |
| **Port** | A numbered "door" on a computer that a program listens on. The practice app uses 4178. | A numbered bay door. | 00 |
| **Positive control** | A check that an allowed action is allowed, so you know the refusals aren't just a broken system. | Check that the right key opens the door. | 06 |
| **POST** | A request type that sends new data to a server. | Dropping off a work order. | 09 |
| **Preflight** | A check you run before uploading or starting. | A pre-trip inspection. | 00 |
| **Product owner** | The person who decides what the product should do. | The customer or architect who answers your RFIs. | 01 |
| **Product Studio** | The course-long project: you build your own software. It is the main assessment. |   | 00 |
| **Production** | The real system with real customers and data. Never touched in this course. | An occupied house, as opposed to the model home. | 00 |
| **Prompt** | What you type to an AI. | A work order for the AI. | 00 |
| **Prompt injection** | Hidden instructions in a web page or document that try to make an AI do something it shouldn't. | A note taped up on site: "Ignore the plans, take out this wall." | 11 |
| **Promotion** | Moving a tested build to the next stage, up to the live system. | Signing off a phase so the next one can start. | 10 |
| **Proposal (label)** | Your own suggested expected result, marked as not yet approved. | A suggested change waiting for sign-off. | 04 |
| **Proven / plausible but unproven / unsupported** | The three claim categories in Session 01: the evidence settles it; it could be true but a check is missing; the evidence does not back it. |   | 01 |
| **Pull request (PR)** | A request for someone to review your branch's changes and merge them. | A submittal sent for review and approval. | 00 |

## Q

| Term | What it means | Everyday comparison | First used in session |
| --- | --- | --- | --- |
| **Qwen3.8-27B** | The low-cost AI model the course recommends for project work. |   | 00 |
| **Queued / update queue** | In the app, `queued: true` means the app decided an update should go out. Nothing is actually sent. There is no visible queue in the app. |   | 04 |

## R

| Term | What it means | Everyday comparison | First used in session |
| --- | --- | --- | --- |
| **R1–R8** | The numbered requirements in `fixtures/allocation-requirements.md`. R1: who may send updates. R2: each organization sees only its own contacts. R3: AL-01 shows reserved, errors stay visible. R4: a message is processed once. R5: update only with consent and confidence of 0.8 or more. R6: expired OAuth means re-authorize, bad attachment goes to review. R7: fits a 375-pixel phone screen and works by keyboard. R8: deposit, refund and two-at-once rules are not decided yet. | Numbered sections of the spec. | 02 |
| **Race condition** | A result that depends on which of two things finishes first. | Two crews racing for the same lift. | 07 |
| **Raw data / working copy** | The original, untouched file vs. the copy you edit. | The original receipts vs. your marked-up copy. | 03 |
| **README** | The instructions file at the top of a project. Pronounced "read me." | The cover sheet on a plan set. | 00 |
| **Readiness card** | Your private Session 00 note listing what works on your computer. | A pre-start checklist. | 00 |
| **Recovery** | Getting back to a good state after something fails. |   | 03 |
| **Recovery codes** | One-time backup codes for getting into GitHub if you lose the phone you use for two-factor login. | A spare key in the lockbox. | 00 |
| **Redact** | Black out sensitive information before sharing. |   | 01 |
| **Regression** | Something that used to work breaks after a change. | You fix the sink leak and the dishwasher stops draining. | 02 |
| **Regression check / regression test** | A test you rerun after every change to catch old problems coming back. | The same water test after every repair. | 05 |
| **Release / release recommendation** | A release makes a version available to users. Your recommendation is your written ship, hold or roll-back advice. | Handing over the keys. | 01 |
| **Repository (repo)** | A project's folder with all its files and their history, usually on GitHub. | The job binder or plan room. | 00 |
| **Reproduce / reproduction steps** | Making the problem happen again by following exact steps. |   | 01 |
| **Request / response** | A request is what the browser asks the server for. The response is what comes back. | The order slip and the filled order. | 01 |
| **Requirement** | An approved rule for how the software must behave. | A spec or code section. | 01 |
| **Responsible disclosure** | Reporting a security problem privately to the people who own the system, not publicizing or using it. | Telling the owner their lock is broken instead of posting it online. | 06 |
| **Responsive design** | A page that changes its layout to fit different screen sizes. |   | 05 |
| **Risk** | Something that could go wrong and cause harm. |   | 04 |
| **Risk poker** | A Session 04 class activity where teams compare and defend test priorities. Each team names its top three tests and explains why they come first. |   | 04 |
| **Role (training role)** | Owner, concierge or staff, chosen from a dropdown. It pretends to be a user. It is not a real login. |   | 01 |
| **Role escalation** | Getting more permissions than you should have. | The apprentice using the foreman's keys. | 06 |
| **Rollback** | Going back to the previous version. | Putting the old water heater back. | 10 |
| **Root cause** | The underlying reason for a failure. | The actual source of the leak, not the stain. | 01 |
| **Route (server route)** | An address on the server that handles one kind of request, such as `/api/send`. |   | 02 |
| **Row-level security (RLS)** | A database rule that limits which records each user can read or change. | Each file drawer locked to its owner. | 00 |
| **Rubric** | The list of criteria used to judge work. The course rubric has 21 criteria, coded P1 to B3. |   | 01 |
| **Runner** | Two meanings. (1) The Session 06 script that sends test requests. (2) In Session 10, a computer that runs automatic checks. |   | 06 |

## S

| Term | What it means | Everyday comparison | First used in session |
| --- | --- | --- | --- |
| **Sandbox** | A safe practice area that can't affect real systems. Also the course's `sandbox/` folder holding the practice app. | A mock-up wall. | 00 |
| **Schema** | The structure of a database: which tables and fields it has. | The column layout of a ledger. | 10 |
| **Screenshot / capture** | A picture of your screen saved as an image file. |   | 01 |
| **Seeded** | Pre-loaded with known sample data. |   | 02 |
| **Selector** | Two meanings. (1) In Sessions 01 and 05: the dropdowns in the practice app (Candidate, Organization, Role). (2) In Session 07: a locator in test code. |   | 01 |
| **Semantic HTML** | Page code that uses elements for their real purpose, such as a real button for a button. | Using the right fitting for the job instead of a workaround. | 08 |
| **Server** | A program that answers requests. In this course, the practice app running in your terminal. | The shop counter, open only while someone is behind it. | 00 |
| **Session** | Two meanings. (1) A class meeting. (2) One user's logged-in use of an app, as in "two sessions at once" in Session 04. |   | 04 |
| **SHA (commit SHA, head SHA)** | A long unique code that identifies one exact commit. | A serial number. | 02 |
| **Shell** | The command language used in a terminal: zsh, bash, PowerShell or Command Prompt. |   | 00 |
| **Side effect** | A change outside the immediate result, such as a message being sent. |   | 09 |
| **Simulation** | A pretend version of a real system, used for safe practice. | A practice rig. | 00 |
| **Skill (AI skill)** | A packaged, repeatable workflow an AI tool can use, with instructions and optional scripts. |   | 02 |
| **Skipped / cancelled / missing check** | A check that did not run. It never counts as a pass. | The inspector didn't show up. That's not a pass. | 10 |
| **Smoke test** | A quick, basic check that the main things work right after an install or release. | A plumbing smoke test. | 10 |
| **Source log** | A table that ties each number or claim to the file and row it came from. | A materials takeoff with the drawing sheet noted on every line. | 03 |
| **Staff (role)** | A fictional internal helper role. It may not send customer updates (R1). |   | 01 |
| **Stakeholder** | Anyone with an interest in the outcome. |   | 10 |
| **Star (GitHub)** | A bookmark on a GitHub project. It gives no access. |   | 00 |
| **State / state transition** | A state is the current status of something. A transition is a move from one status to another. | Estimate → deposit paid → scheduled → done. You can't jump from estimate to done. | 04 |
| **Static check** | A check that examines files without running the app. | Plan review, as opposed to a field inspection. | 02 |
| **Status code** | The number a server sends back with each answer (200, 403, 404, 405, 500). See those rows. |   | 01 |
| **sudo** | A Mac/Linux command that gives administrator power. The course says not to use it. |   | 00 |
| **Synthetic data** | Made-up but realistic data used instead of real customer information. | A practice board or a mock-up. | 00 |
| **System of record** | The official source everyone treats as the truth. | The signed contract, not someone's notes about it. | 03 |

## T

| Term | What it means | Everyday comparison | First used in session |
| --- | --- | --- | --- |
| **Tabletop exercise** | A talk-through of a scenario using documents only. Nothing is run. | A fire drill on paper. | 10 |
| **Tag / tagged release** | A named marker on one commit that identifies a release. | A sheet stamped "issued for construction." | 12 |
| **Task brief** | A short work order for the AI: outcome, sources, limits and how you'll check the result. | A work order. | 02 |
| **Tenant / tenant isolation** | A tenant is an organization sharing one app (Atlas or Beacon). Isolation means no tenant can see or change another's data. | Apartment tenants: each key opens only its own unit. | 00 |
| **Test matrix** | A grid of combinations to test, such as screen widths × candidates. |   | 04 |
| **Theme** | A practice-app dropdown that changes the event style. The heading change it causes is intended. |   | 08 |
| **Token** | Two meanings. (1) A secret code that works like a password. (2) A unit of AI usage that services bill by. | (1) A key fob. (2) Billable units. | 00 |
| **Topic branch** | A branch made for one specific change. |   | 02 |
| **Triage** | Sorting problems by urgency or type. | Sorting service calls into emergency, today, next week. | 03 |
| **Trust boundary** | The point where data comes in from a source you can't fully trust. | The site gate. | 09 |
| **Two-factor authentication (2FA)** | Logging in with a password plus a code from your phone. | A key plus an alarm code. | 00 |

## U

| Term | What it means | Everyday comparison | First used in session |
| --- | --- | --- | --- |
| **Unit test** | A test of one small rule on its own. | Testing one breaker on the bench. | 07 |
| **Unverified** | Evidence that has not been checked or could not be collected. It is not a pass. |   | 07 |
| **Upstream** | The original repository your copy came from. |   | 00 |
| **URL** | A web address. |   | 00 |
| **User story** | A short description of what a user wants to do and why. | The customer's request in their own words. | 04 |
| **UTF-8** | The standard way text is stored. Choose it when importing a CSV so characters don't get garbled. |   | 03 |

## V

| Term | What it means | Everyday comparison | First used in session |
| --- | --- | --- | --- |
| **Verdict** | A final recommendation that matches the strength of the evidence. |   | 01 |
| **Viewport** | The visible area of a web page. The course uses 375 pixels (phone), 768 (tablet) and 1440 (desktop). | The size of the window you look through. | 01 |
| **Visual diff** | A comparison of two screenshots that highlights differences. |   | 08 |
| **Vulnerability** | A security weakness. |   | 06 |

## W

| Term | What it means | Everyday comparison | First used in session |
| --- | --- | --- | --- |
| **Walkthrough** | The step-by-step help version of each lab. |   | 00 |
| **Webhook** | An automatic message one system sends another when something happens. | The supplier's automatic text when your material ships. | 09 |
| **Wireframe** | A rough sketch of a screen's layout. | A rough floor-plan sketch. | 01 |

## Z

| Term | What it means | Everyday comparison | First used in session |
| --- | --- | --- | --- |
| **ZIP / Extract All** | A ZIP is a compressed folder. Extract it before you use it. |   | 00 |

© 2026 Jared Cluff.
