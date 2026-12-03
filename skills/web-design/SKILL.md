---
name: web-design
description: Creates, redesigns or reorganizes landing pages, dashboards and product UI that do not look AI-generated, by working from a brief interview and real reference designs, then building, critiquing against screenshots and fixing. Use whenever someone asks to create, design, redesign, restyle or reorganize a web page, landing, dashboard, panel or app screen.
---

# Web design

A generic, AI-looking page comes from a missing process, not a bad prompt: no concrete direction going in, and no review against real designs coming out. This skill enforces both. Work through the phases below in order, one at a time. Each phase file says what to read, what to write and what to report.

The phase files name the hat you wear in each: Director (3, direction), Builder (4, build), Critic (5, critique), Motion (6) and Documenter (7). Paths that start with `.design/` are in the project. Every other path (`phases/`, `checklist/`, `templates/`) is inside this skill's folder.

## Before starting

1. Check that the `impeccable` skill is available (all modes) and `emil-design-eng` (create and redesign). If one is missing, stop and tell the person to install the design kit in this project: `/design-kit:install` if they use the plugin, or `agentesweb install` if they use the command. Do not continue without them: they are what lifts the craft above the default.
2. Make sure `.gitignore` lists `.design/cache/` and `.design/shots/`; add the lines if missing.

## Choose the mode

| The person wants | Mode |
|---|---|
| A new page or screen | create |
| A new look for an existing one, keeping content and functionality | redesign |
| A better structure (sections, hierarchy, navigation, density) with the same look | organize |

If the request fits more than one, ask which one applies before anything else.

## Phases per mode

| Phase | File | create | redesign | organize |
|---|---|---|---|---|
| 1. Brief interview | `phases/1-brief.md` | if the brief is missing or incomplete | same | same |
| 2. References | `phases/2-references.md` | if fewer than two are ready | same, excluding looks close to the current page | skip |
| Baseline critique of the current UI | `phases/5-critique.md` (round: baseline) | skip | yes | skip |
| 3. Direction | `phases/3-direction.md` | yes | yes, the old look is an anti-reference | skip: the current look is the contract |
| Checkpoint | below | yes | yes | skip |
| 4. Build | `phases/4-build.md` | yes | yes, keep content and functionality | yes, structure only |
| 5. Critique, full round | `phases/5-critique.md` | yes | yes | yes |
| 4. Build, fix pass | `phases/4-build.md` | if the critique lists fixes | same | same |
| 6. Motion | `phases/6-motion.md` | yes | yes | skip |
| 5. Critique, confirmation | `phases/5-critique.md` | if anything changed since the full round | same | same |
| 7. Document | `phases/7-document.md` | yes | yes, replaces the old `DESIGN.md` | skip |

## Rules

- **Checkpoint.** After the direction, show the person the user's path (their questions in order and the section that answers each), the visual world in one sentence, what each reference contributed and the open questions. Build only after they approve. Changing course here is cheap; after the build every change costs a rebuild.
- **Bounded review.** One full critique and at most one confirmation. Never a third round: what is still open goes to the person as follow-ups.
- **Independent critique.** If your harness can launch a subagent with a free prompt (Claude Code: Agent tool; OpenCode: `general`; Codex: `default`), run each critique in a fresh one: "Read `<skill folder>/phases/5-critique.md` and follow it. Round: <round>. Preview: <url>." A reviewer who did not build the page sees it more honestly. Otherwise do it yourself, and switch hats completely: no edits while critiquing.
- **Real content only.** Never invent prices, testimonials, names, numbers or copy. Missing content is left out and reported.
- **Stop on blockers.** If a phase reports it is blocked, tell the person what is missing and resolve it before going on. Do not skip the phase or improvise around it.
- **Preview.** Start the project's dev server yourself before a critique, check the route responds, and say at the end whether it is still running.

## Screenshots

Every harness has a shell, so screenshots use the Playwright CLI with the Chrome already installed on the machine (no browser download, no MCP setup):

```bash
npx -y playwright@latest screenshot --channel chrome --full-page --wait-for-timeout 1500 --viewport-size "1440,900" <url> .design/shots/<name>-1440.png
```

Use `--viewport-size "768,1024"` and `"375,812"` for the other widths. If Chrome is not installed, use `--channel msedge`. Open every image after capturing it; a screenshot you did not look at is not a review.

## Files in the project

```
.design/
  references/brief.md          the brief (phase 1)
  references/<nn>-<name>/      DESIGN.md, SOURCE.md, screenshots (phase 2)
  direction.md                 the contract (phase 3)
  critique-<n>.md              critiques (phase 5)
  shots/                       screenshots, git-ignored
  cache/                       reference catalog, git-ignored
DESIGN.md                      the record of what was built (phase 7)
```

## Final report

What was built and how to open it, the last critique's status and path, and the follow-ups left open (from the last critique, the build gaps, motion limits and the differences phase 7 found).
