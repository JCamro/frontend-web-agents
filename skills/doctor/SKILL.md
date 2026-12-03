---
name: doctor
description: Checks that the design kit is correctly set up in the current project, without internet. Use only when the user types /design-kit:doctor.
disable-model-invocation: true
---

# Check the design kit setup

Run this command with the Bash tool, with the real absolute path of the current working directory at the end:

```
node "${CLAUDE_PLUGIN_ROOT}/cli.mjs" doctor --plugin "<absolute path of the current working directory>"
```

Show the user the result as it is: `[ok]` lines are fine, `[!!]` lines need action. For each `[!!]` line say in one sentence how to fix it:

- Missing skills or `.design/kit`: run `/design-kit:install`.
- Missing `.design/installed.md`: it is written by the `design-installer` agent, so run `/design-kit:install` or `/design-kit:update`.
- A global Impeccable copy: tell the user the path; deleting it is their decision, not yours.

Do not change any file.
