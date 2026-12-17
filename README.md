# LiveKit pluginkit

Agent skills for AI providers who build a [LiveKit Agents](https://docs.livekit.io/agents) plugin.
They take you from an open plugin PR to a ready submission: a docs page for each model type your
plugin supports, written in the LiveKit docs style and checked against your plugin code.

These skills are for plugin partners. If you're building a voice agent, install the
[LiveKit agent skills](https://github.com/livekit/agent-skills) instead.

## What you get

| Skill | What it does |
|---|---|
| **submitting-livekit-plugins** | The starting point. Checks your plugin PR, runs the other two skills, and lists what to attach and note on the plugin partner form or launch form. |
| **writing-livekit-plugin-docs** | Drafts one docs page per model type (STT, TTS, LLM, realtime model, virtual avatar), or the changes to your existing page for a new model. |
| **reviewing-livekit-plugin-docs** | Checks a draft for structure, accuracy and style, and updates it when LiveKit sends review comments. |

The kit includes the LiveKit Docs MCP server, which gives your coding agent the current LiveKit docs
and source.

## Install

### Claude Code

```
/plugin marketplace add livekit/pluginkit
/plugin install pluginkit@livekit-pluginkit
```

### Other coding agents

Install the skills with the [skills CLI](https://github.com/vercel-labs/skills):

```shell
npx skills add livekit/pluginkit
```

Then add the LiveKit Docs MCP server by following
[Coding agents](https://docs.livekit.io/intro/coding-agents).

## Where to submit

The [Contributing plugins](https://docs.livekit.io/agents/models/contributing) page links the two
forms: the new plugin partner form, and the new model launch form for a plugin LiveKit already
lists. Run the skills before you fill in either one.

## Use

Open your checkout of `livekit/agents` or `livekit/agents-js` on your plugin branch, and ask your
coding agent:

> Prepare my plugin for submission to LiveKit.

For a new model on a plugin LiveKit already lists:

> We're launching a new model on our LiveKit plugin. Prepare the docs for the launch form.

The skills ask you for anything the code doesn't show, such as your API key console URL, and show
you an outline before they draft. They don't submit the form for you, because it includes accepting
the Plugin Partner Terms on your company's behalf.

## Requirements

- A coding agent that supports [Agent Skills](https://agentskills.io).
- Node.js, for the review script.
- The GitHub CLI (`gh`), to list open review comments on your PR. Optional.
