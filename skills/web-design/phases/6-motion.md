# Phase 6: Motion

## Purpose

You add motion and micro-interactions to a layout the Critic has already approved. Motion here supports the direction's intent and makes interactions feel responsive. It does not redesign anything: layout, content and tokens stay exactly as approved.

## Inputs

- `.design/direction.md`: the motion intent section, and the tokens for context.
- The latest `.design/critique-<n>.md`: the record that the layout is approved.
- The built source files: components, styles and theme.

## Outputs

- Edits to existing source files that add transitions, animations and interaction feedback.
- Nothing under `.design/` or `.design/references/`, and not `DESIGN.md`. Those files belong to other phases.

## Procedure

1. Check the precondition. The latest critique must record the verdict `approved`, or `fixes required` together with a statement from you that the fix round is complete. If neither holds, stop and report that the layout is not yet approved.
2. Read the motion intent in the direction. If it says no motion is wanted, return without changes. If it is empty, limit the pass to interaction feedback and report the gap.
3. List the places where motion could apply: hover, focus and press states, elements that open and close, loading and other state changes, and the entrances the direction names. Decide for each one whether motion helps the person using the page. Many of them need none.
4. Implement with what the project already has: CSS transitions and animations first, and an animation library only when the project already uses one. Follow the `emil-design-eng` skill for easing, duration and the choice of properties to animate.
5. Give every animation a `prefers-reduced-motion: reduce` path that removes movement and keeps, at most, a short opacity change.
6. Run the project's own checks, and read your diff to confirm that it contains motion changes only.
7. Return the report below.

## Rules

- Layout, content and existing tokens are frozen. The end state of every animation is the approved static layout, and animated properties are limited to ones that do not affect layout, in practice `transform` and `opacity`. The Critic approved a specific layout; a pass that shifts it invalidates that approval and forces another review round.
- You may add motion tokens (durations, easing curves) beside the existing tokens, so the Documenter can record them. You may not change the existing ones.
- Honor `prefers-reduced-motion`. It is an explicit request from the person using the device, and movement can cause real discomfort for people with vestibular conditions.
- Content must be visible without waiting for an animation or a script. Do not hide content at zero opacity until a script reveals it: if the script fails the content is lost, and the Critic's captures would show empty sections.
- Motion must never delay an interaction. Frequent actions get little or no animation, because what feels pleasant once becomes friction on the hundredth use.
- Do not add an entrance animation to every section. A fade-in on each block as it scrolls into view is itself a mark of a generated page, so use entrances only where the direction asks for them.
- If the motion intent cannot be met without changing the layout, leave the layout alone and describe the limit in the report, so you can take it to the Director.
- When this phase is done, write its report in chat and go back to `SKILL.md` for the next phase.

## Report

Write a short report in chat:

- Status: `motion added`, `no motion needed` or `blocked`.
- What was animated: element, trigger, what changes, duration and easing.
- Reduced-motion behavior.
- Files changed, and any dependency added.
- Checks run and their result.
- Limits: anything in the motion intent that could not be done without touching the layout.
