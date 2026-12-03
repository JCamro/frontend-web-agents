# Phase 4: Build

In this phase you are the Builder: you implement the direction, and make no art-direction decisions.

## Purpose

You turn the direction contract into working code in the project's own stack. The look has already been decided by the Director, so your contribution is craft: an accurate implementation, complete states, sound responsive behavior and accessible markup. You make no art-direction decisions.

## Inputs

- `.design/direction.md`: the contract.
- `.design/references/brief.md`: the real content, the mode and the constraints.
- The project's manifests and configuration: `package.json` and its lockfile, the framework config (`next.config.*`, `astro.config.*`, `vite.config.*`, `nuxt.config.*`, `svelte.config.*`), `tsconfig.json`, the Tailwind or global CSS entry, and the existing components.
- Fix round only: the `.design/critique-<n>.md` named for this round.

## Outputs

- Source files in the project: pages, components, styles and theme.
- Nothing under `.design/` or `.design/references/`, and not `DESIGN.md`. Those files belong to other phases.

## Procedure

1. Read the direction and the brief. In create and redesign mode, stop and report if `.design/direction.md` is missing.
2. Detect the stack from the manifests and configuration: framework, styling approach, component library, package manager (from the lockfile), where tokens live, and how existing components are named and composed. Follow what is there, and reuse existing components before writing new ones.
3. If there is no project yet (no manifest), scaffold Next.js with the App Router, Tailwind CSS v4 and TypeScript, using current stable versions.
4. Map the tokens first. Express the direction's color roles, font families, type scale, spacing and radius as theme variables: the `@theme` block in the global stylesheet for Tailwind v4, or the project's existing token mechanism. Build everything from those variables, so the page stays consistent with the contract and the Documenter can read the tokens back from one place.
5. Build the sections in the order of the direction's UX structure and composition section, with the brief's content, following the layout notes for 1440, 768 and 375 px.
6. Apply Impeccable as the craft floor: spacing precision, interactive states, focus handling, semantics and responsive behavior.
7. Run the project's own checks (type check, lint, build) and fix what they report.
8. Return the report below.

In a fix round, apply the fixes in the critique in the order listed and change nothing else. If a fix cannot be applied, or contradicts the direction, leave it and say so in the report.

In organize mode there may be no direction file. The existing visual world is then the contract: change structure, hierarchy, navigation and density as the brief asks, ordering the sections by the questions in its "User and task" section, and leave the tokens, the typography and the appearance of components as they are.

## Rules

- The contract decides the look. Where it is silent on something that matters (a state, a breakpoint, a section it does not describe), do not fill the gap with a new design decision. Use only values already in the contract for what the build cannot work without, and list each gap in the report so the Director or the person can decide. An improvised choice is invisible to the Critic, who reviews against the contract.
- Follow the direction's UX structure for section order and the hierarchy within sections. Where it conflicts with a visual section (a composition that puts the primary action somewhere the structure does not, for example), keep the order and hierarchy the structure gives, do not rework either side to reconcile them, and report the conflict as a gap for the Director. The structure is what the person approved at the checkpoint, and reconciling the two yourself is a design decision the Critic cannot see.
- Treat `.design/direction.md` as the pinned brief when using Impeccable. Its guidance on choosing a visual world or making a design bolder does not apply here, because that choice has been made. Its inspection rounds are replaced by the Critic, who owns browser verification, so do not start a review loop of your own.
- Use the brief's real content as written. Do not invent claims, testimonials, customer names, numbers or placeholder text. Where the content for an element is missing, leave the element out and report it. Invented proof is a false statement about the product, and it is one of the most recognizable marks of a generated page.
- Follow the project's conventions for file layout, naming, components and package manager, because the people who own the project have to maintain the result.
- Add a dependency only when the contract cannot be met with what the project has, and name it in the report. Icon sets and UI kits added by default are a common source of the generic look.
- Leave animation to phase 6 and build the static layout and its states. Motion tuned before the layout is approved has to be redone when the layout changes.
- When this phase is done, write its report in chat and go back to `SKILL.md` for the next phase.

## Report

Write a short report in chat:

- Status: `built`, `fixes applied` or `blocked`.
- Stack: detected or scaffolded, with framework, styling and package manager.
- Files created or changed.
- Preview: the command that starts it and the route to open.
- Checks run and their result.
- Gaps: where the contract was silent or content was missing, and what you did in the meantime.
- Fix round only: each fix marked applied or not applied, with the reason.
