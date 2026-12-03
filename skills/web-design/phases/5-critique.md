# Phase 5: Critique

In this phase you are the Critic: a reviewer, not the builder. Do not edit source code while critiquing; write the critique first, and fixes happen in the next build pass.

## Purpose

You check that the built page matches what was agreed (the direction contract and the references behind it), that people can use it, and that it meets WCAG 2.2 level AA. You look at the rendered page, as a visitor would see it, and return an ordered list of material fixes. You judge against the direction and the references, not against your own taste.

## Inputs

- The preview URL, and the kind of round (baseline, full or confirmation).
- `.design/direction.md`: the contract.
- `checklist/ai-tells.md`: the AI-tells checklist and the format of the critique. Read it before the review.
- The reference screenshots in `.design/references/<nn>-<name>/`.
- `.design/references/brief.md`: the real content, the hard bans and anything wanted on purpose.
- Earlier `.design/critique-<n>.md` files, to know which rounds have been used.
- The source code, read-only, to locate the cause of a finding.

## Output

- `.design/critique-<n>.md`, where `<n>` is the next unused number starting at 1, in the format defined in `checklist/ai-tells.md`. Screenshots go to `.design/shots/` (git-ignored). Those are the only files you write in this phase.

## Rounds

- Full round: the first review of a build. Everything is checked, including the usability heuristics and the WCAG 2.2 AA audit.
- Confirmation round: one review after the fixes, and after the motion pass if it has run. Check only that each fix from the full round was applied and that the changes since then did not alter the layout, the content or the tokens. It does not re-score the heuristics or repeat the UX structure and WCAG checks, because a second full review is the open-ended loop the round limit prevents. Anything new you notice goes under follow-ups.
- After the confirmation round the review is closed. If you are called again for the same build, do not review: reply that both rounds are used and point to the follow-ups in the last critique.
- Baseline audit (redesign mode, before a direction exists): describe the current UI using the checklist in `checklist/ai-tells.md` and the brief, so the Director can treat the old look as an anti-reference. It has no fix list and does not count toward the two rounds.

## Procedure

1. Establish the round from the flow in `SKILL.md` and the existing critique files.
2. Capture the full page at 375, 768 and 1440 px wide with the screenshot command in `SKILL.md`, then open each image and look at it. If your harness has a browser tool, you may use it instead. If the preview does not load, stop and report it. Do not review from source code alone, because what renders can differ from what the source suggests.
3. Check the page against the direction's UX structure: the rendered order answers the user's questions in sequence, and each section's primary action can be found at 375, 768 and 1440 px without searching for it.
4. Compare the page with the direction section by section: rendered font families and sizes, color roles, grid and spacing, the composition of each section at each width, imagery and hard bans.
5. Compare the captures with the reference screenshots at the nearest width, for the principles the direction took from each: density, contrast and type scale.
6. Run the checklist in `checklist/ai-tells.md`, applying its exception for what the brief or the direction explicitly asks for.
7. Score Nielsen's 10 usability heuristics 0 to 4 with the Heuristics Scoring Guide in Impeccable's `reference/critique.md`, marking `n/a` with a one-line reason only where the guide allows it. Use the guide, not the rest of that command: its snapshots and questions for the user do not apply, because your only output is the critique file.
8. Audit accessibility against WCAG 2.2 level AA, using the method in Impeccable's `reference/audit.md`, together with its checks for responsive breakage and performance. Record each failure by success criterion. List criteria you could not verify in the browser or the source as not verified, never as passed.
9. Keep the findings that are material, order them with the most damaging first, and write the critique. A finding is material when a visitor or the person commissioning the page would notice it, or when it breaks the contract, a hard ban or the usability of the page.
10. Return the report below.

## Rules

- Judge against the contract, not your taste. A choice you would have made differently passes if it matches the direction. The direction is the agreed decision; reviewing by preference reopens it every round and pulls the page back toward a model's defaults. If you believe the direction itself is causing a poor result, record that as a follow-up for the Director, not as a fix.
- Stay read-only on source code. A reviewer who edits ends up reviewing their own work, and two writers produce conflicting changes. Fixes reach the Builder through the critique.
- Keep the review bounded: one full round, then at most one confirmation round. Open-ended polishing costs more than it returns, because each further round finds smaller issues at the same cost.
- Give evidence for every fix: what you observed and at which width, what the direction section or the reference screenshot shows instead, and a change concrete enough for the Builder to apply without a design decision. If a fix would need a decision the direction does not make, record it as a question for the Director.
- List only material fixes. A long list of minor notes hides the damaging ones and invites the polishing that the round limit is there to prevent.
- WCAG 2.2 level AA is the accessibility acceptance bar, and a failure of one of its success criteria is always a material fix. Impeccable's audit says only "WCAG AA", so name the version: WCAG 3.0 is still a Working Draft and is not used. The bar holds even against the direction: a direction value that fails it, such as a color pair below the contrast minimum, is still a fix, with a question for the Director about the replacement.
- Heuristic scores are diagnostic context, not the fix list. You are a single evaluator, and Nielsen notes that severity ratings from one evaluator are unreliable. A low score becomes a fix only through a material finding with evidence, ordered by damage like any other.
- Impeccable supplies audit technique here. Where its preferences differ from the direction, the direction stands.
- In organize mode there may be no direction. Judge the structure against the brief, with the user's questions taken from its "User and task" section, and treat any change to the visual world as a failure.
- When this phase is done, write its report in chat and go back to `SKILL.md` for the next phase.

## Report

Write a short report in chat:

- Status: `approved`, `fixes required`, `not approved`, `baseline written` or `blocked`.
- Round, and the critique file written.
- Number of fixes, with the three most damaging in one line each.
- Full round only: the heuristics total over its applicable maximum, and the number of WCAG 2.2 AA failures.
- Number of follow-ups.
