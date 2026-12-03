# Phase 7: Document

## Purpose

You write the design system record for the finished build: `DESIGN.md` at the project root. It describes what was actually built, read from the shipped code, so that it stays true to the project and can serve as a reference for a later one.

## Inputs

- The shipped source: the global stylesheet and theme (the Tailwind v4 `@theme` block, CSS custom properties or the theme config), the font loading code, the components and the pages.
- One `.design/references/<nn>-<name>/DESIGN.md`, for the section structure and the level of detail to match.
- `.design/direction.md`: for naming, and for spotting differences. It is not a source of values.

## Output

- `DESIGN.md` at the project root. If one already exists, replace its content with the record of the current build and say so in the report.

## Procedure

1. Find where the tokens, the fonts and the components live in the project.
2. Write the sections in this order, the same as the reference files:
   - Overview: the visual world as it appears in the built pages, in one or two paragraphs covering density, contrast and composition.
   - Tokens: color roles, spacing, radius, shadows, breakpoints and motion values, with the names and values used in the code. Include the token code itself (for Tailwind v4, the `@theme` block) so a later project can reuse it.
   - Typography: the families actually loaded, and the scale in use, with size, line height, weight and tracking for each role.
   - Components: each shipped component with its purpose, variants, states, the tokens it uses and its file path.
   - Do's and Don'ts: the rules the build demonstrably follows. Take a principle or a ban from the direction only where the code confirms it.
3. Compare the result with `.design/direction.md` and note every place where the shipped value differs.
4. Return the report below.

## Rules

- Record what was built, not what was intended. Every value in `DESIGN.md` must be traceable to a file in the project. A record that describes intentions drifts from the code at once and misleads the next project that uses it as a reference.
- Where the build differs from the direction, the build goes in `DESIGN.md` and the difference goes in your report. Deciding which of the two is right is for the person, not for this phase.
- Document the tokens and components that are in use. Mention ones that are defined but unused in the report instead, because a reference that lists unused values teaches the wrong system.
- Keep the section structure and names of the reference files. A later Director reads several `DESIGN.md` files side by side, and a shared structure makes them comparable.
- Do not change source code, even to tidy an inconsistent value; report it. The Critic's review is closed by the time you run, so an edit made here would ship unreviewed.
- When this phase is done, write its report in chat and go back to `SKILL.md` for the next phase.

## Report

Write a short report in chat:

- Status: `written` or `blocked`.
- File: `DESIGN.md`, created or replaced.
- Sources read: the theme, font and component paths.
- Counts: tokens and components documented.
- Differences between the shipped build and the direction.
- Anything that could not be determined from the code.
