# RN perspective and nonblocking evidence anchors

For the writer and corrective reviewer in Fall, Wound, Infection and Note Generator, use the documenting RN’s perspective, not commentary about a questionnaire or the input. First person is allowed only when the original source explicitly identifies the documenting RN as the actor. Keep third-party reports and source uncertainty attributed; use neutral wording for an unknown actor. This replaces the blanket third-person wording below, not the existing audience rules or factual requirements. The common GP and NOK guidance applies across incident pathways; their structures and any pathway-specific clinical rules remain. Optional evidence anchors need not cover every document and must not suppress readable drafts. The reviewer checks the original material regardless of anchors. See docs/api-evaluation.md for acceptance and limits.

# Editable results and corrective review — 25 November 2026

Felix explicitly approved returning editable results without blocking on AI review concerns. The second existing provider call compares the draft with original facts, corrects supported drafting errors and returns only unresolved material alerts. No third call or automatic retry. Concerns in GP/NOK wording must not discard incident outputs. Incomplete optional metadata, unresolved source uncertainty and stylistic preferences do not block drafts. Review unavailable: return the readable writer draft with a clear alert. Writer unavailable/unreadable: return labelled local incident drafts or the Note Generator original source for editing. Never label an unchecked result as reviewed. Manual edits, source ownership, stale-response checks, Copy verification, facts/status/uncertainty and the page-memory/private/server-key boundaries remain. Prior review-veto and total-failure-retention requirements below are superseded for generation; manual edits still require explicit replacement approval. Clinical alerts are advisory and outside copied text. See docs/api-evaluation.md for the changed acceptance contract.

# Direct clinical account and output language — 24 November 2026

Felix approved direct third-person clinical accounts. Describe supported findings and actions directly. Avoid commentary such as “the note says”, “the details state” or “the plan records”. Preserve actual clinical actors and reported accounts, prescription versus administration, pending contact and future review. Put genuine input contradictions in external alerts rather than describing questionnaire fields in copied text. RiskMan summary, details, actions and investigation expand clear clinical abbreviations and duration/frequency shorthand. Only GP and progress notes may retain familiar clinical abbreviations; family, manager and pharmacy messages use full words. Standard measurement units remain as previously approved. An unresolved abbreviation must be preserved with an alert rather than guessed. The incident summary is a brief event sentence without resident identifiers. Shared instructions reach both writing and independent review; no new lexical veto or provider call is added. Local templates retain supplied free text; natural language rewriting and contextual expansion use the AI path.

# Meaning-based review update — 20 November 2026

Felix approved input assessment and independent output review in place of rigid numeric-format rejection. Production first asks the writer to assess original facts, context, status and unresolved ambiguity, then draft with external input alerts. The second call independently checks the draft against the complete original source. Production structural checks bound readable output and required document fields/headings; numeric-token membership and blanket contact-word matching no longer veto a candidate before semantic review or in the browser. Strict numeric helper defaults remain for legacy comparisons and targeted tests. Actual changed facts still require correction; review rejection returns specific reasons. This supersedes numeric-veto requirements below. There are still two provider calls. Source ambiguity may be preserved with warnings. Model review is fallible and does not establish live usability.

# Current natural-rewriting contract

See [the 20 November repair contract](docs/natural-rewrite-repair.md): equivalent numeric notation is accepted; production quotation matching is a review aid, not a hard veto. Independent original-source review, fact/status protections and manual-edit retention remain required. This supersedes older production exact-quotation statements below.

# Incident Studio / AfterFall — project instructions
Approved documentation setup: 11 November 2026. Historical falls baseline: v3. Wound/infection released in v4; read current Sites metadata and issue evidence for the active release.
This is one existing Site growing into an incident generator; no second Site or duplicate application is created by this documentation task.

## Read before any task
1. Read [current General AGENTS](https://github.com/wanghinfelix1997715-arch/General/blob/main/AGENTS.md), relevant General issues/comments and task-selected full upstream skills first. Then complete this project layer. Record the General revision actually read. engineering-adoption.json records historical integration; it is not a permission gate or a reason to ignore current General. If a required source is unavailable, report source, impact and next action.
2. Read README, docs/requirements.md, docs/verification.md, docs/incident-roadmap.md and the relevant project issue body/comments, including open and closed history. Search labels AND keywords.
3. Falls/shared-output/API changes must read docs/afterfall/AGENTS.md. Wound work must read docs/wound-questionnaire.md and relevant INC issues.
4. Existing development principles remain preserved in docs/legacy-development-principles.md with their origin. Its ShiftBrief issue numbers and clinical modules are historical cross-project references, not this project's issue IDs or product scope.
5. Read the actual changed source/tests and approved examples. This file is an entry point, not a substitute for task requirements.

## Product boundaries
- Keep the working forest-green AfterFall six-section questionnaire, all retained fields and four document groups. No redesign or conflation of pathways unless separately requested.
- RiskMan retains Summary, Details, Immediate Action Taken and Investigation. Falls eCase retains six existing headings; wound/infection progress notes combine the four incident sections into paragraphs. GP is a concise clinical request; NOK a plain-language family update.
- Incident type selects its own questions, data and drafting rules. Share review/edit/Copy only where behavior remains compatible. Never let a wound field or previous incident contaminate falls.
- Existing defaults GP/NOK/FRAT Completed were explicitly approved for the falls workflow; retain its verification gate. Do not silently extend those defaults to new pathways.
- Wound plan/notification status is explicit: completed/pending/not required as applicable. GP notified, awaiting response and reviewed are distinct.
- Severity matrix supplied by Felix uses Minor/Moderate/Major/Extreme. Severity is user-selected (unconfirmed allowed); no automatic alternative-scale conversion or escalation derived from size/classification alone.
- Wound and infection questionnaire/output directions were approved for implementation on 12 November 2026; see docs/incident-pathways.md. Medication remains planning work. Verify current delivery evidence rather than inferring implementation from an issue.

## Facts, API and edits
Preserve uncertainty, chronology, initial versus later assessment, baseline versus new, values/site/side and action status. Missing observation never becomes normal. Do not invent treatment, review, notification or drug detail.
For shared abbreviation/language changes, follow [the current approved workflow](docs/note-abbreviation-workflow.md): Tx treatment, t/f transfer, CNS central nervous system, OT occupational therapist; retain familiar clinical abbreviations and units where appropriate, preserve clear numeric notation, and alert only for unresolved meaning. This supersedes historical tx-transfer instructions.
Felix approved the [shared rewriting and source-review contract](docs/shared-language-workflow.md) on 13 November 2026: incident AI may correct spelling, expand clear shorthand and restructure prose after source/number/heading checks and independent review. The original exact comparator remains a legacy test contract, not the production reviewed-rewrite gate. Note Generator uses the same language policy with its own source/status/number checks and review. Neither contract proves semantic accuracy; user review remains required. Failed AI results must retain existing drafts rather than replace them with fallback text.
Protect independent manual edits on regeneration; replacement requires existing explicit confirmation. Changed input resets Copy verification; stale async output must not overwrite newer work.
App currently keeps assessments/drafts in page memory. API is optional, server-key only. No new cloud clinical storage or browser persistence in this setup.
Name pseudonymization is proposed for this project, not established as implemented. Refer to ShiftBrief #7 as an engineering source; verify actual local-before-transmission behavior before claiming privacy.
Use synthetic fixtures only. No resident records, original incident screenshots, name maps or credentials in code/issues/logs.

## Verification and delivery
Read [CONSTRAINTS.md](CONSTRAINTS.md), the [task checklist](docs/task-checklist.md) and [API evaluation contract](docs/api-evaluation.md). Entry point: [START-HERE.md](START-HERE.md).
Authoritative commands: npm test (all top-level tests/*.test.mjs), npm run check:repo, npm run typecheck; build using the supported Sites build helper. Discover installed tool paths/runtime again rather than copying old machine paths.
Use foundation / confirmed rules / issue reproductions. Shared changes must run ordinary success plus existing falls cases through the new path. Record any changed expected answer with source and reason.
Mocks, browser UI, real OpenAI response, deployment and user feedback are separate evidence.
Classify the current request before changing anything: a setup/documentation task does not authorize clinical behavior changes; an authorized feature/fix proceeds within its own scope and acceptance. Publish application behavior through the supported Sites workflow when required by that implementation task.
Keep actual GitHub/source/hosting correspondence in docs/source-status.md. GitHub history and Sites source/deployment are separate; verify their actual content correspondence each time.

