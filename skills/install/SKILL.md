---
name: install
description: Installs only what the current project needs from the design kit (skills, Impeccable and its agents, kit reference documents). Use only when the user types /design-kit:install.
disable-model-invocation: true
---

# Install the design kit in this project

The kit lives here: `${CLAUDE_PLUGIN_ROOT}`

## 1. Choose the profile

The user's argument, if any: `$ARGUMENTS`. If it is `minimal`, `create` or `full`, use it and skip the question.

Otherwise ask the user ONE question and wait for the answer: "What will you do in this project?"

- **A. Create or redesign pages** (recommended): installs web-design, impeccable, frontend-design and emil-design-eng. Profile `create`.
- **B. Only audit or reorganize what exists**: installs web-design and impeccable. Profile `minimal`.
- **C. Everything, including modern-web-guidance**: it adds about 200 files per skills folder and the installer flags it with a Socket alert and a Snyk medium risk. Profile `full`.

## 2. Run the installer agent

Run the `design-installer` agent (from this plugin; its full name may be `design-kit:design-installer`). Do not change its model. Start its prompt with exactly these four lines, with the real absolute path of the current working directory on the last one and the chosen profile on the second:

```
Mode: INSTALL
Profile: <minimal, create or full>
Kit folder: ${CLAUDE_PLUGIN_ROOT}
Target project folder: <absolute path of the current working directory>
```

## 3. Report

When it returns, give the user its report in short form: what was installed, what was skipped, which tools it is set up for. Then ask the user, once, the optional-tools question the agent lists. If the agent says it cannot find the kit or the project, show the message as it is. Do not guess a path.
