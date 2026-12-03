---
name: update
description: Updates the design kit already installed in the current project to the latest versions, keeping the profile chosen at install time. Use only when the user types /design-kit:update.
disable-model-invocation: true
---

# Update the design kit in this project

The kit lives here: `${CLAUDE_PLUGIN_ROOT}`

The user's argument, if any: `$ARGUMENTS`. If it is `minimal`, `create` or `full`, it changes the profile. Otherwise the agent keeps the profile recorded in `.design/kit/install.json`.

1. Run the `design-installer` agent (from this plugin; its full name may be `design-kit:design-installer`). Do not change its model.
2. Start its prompt with exactly these lines, with the real absolute path of the current working directory on the last one. Add the `Profile:` line only if the user passed an argument:

```
Mode: UPDATE
Kit folder: ${CLAUDE_PLUGIN_ROOT}
Target project folder: <absolute path of the current working directory>
```

3. When it returns, give the user what changed since the last record in `.design/installed.md`, in short form. Then ask the user, once, the optional-tools question the agent lists.
4. If the agent says it cannot find the kit or the project, show the message as it is. Do not guess a path.
