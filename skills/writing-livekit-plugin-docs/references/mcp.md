# Connecting the LiveKit Docs MCP server

The LiveKit Docs MCP server gives coding agents the current LiveKit docs, a search across the docs
and the public LiveKit repos, and the SDK changelogs. It needs no account or API key.

The server URL is `https://docs.livekit.io/mcp`. It uses the streamable HTTP transport.

## Adding it

The `pluginkit` Claude Code plugin adds the server automatically. Otherwise, add it with the coding
agent's own command or config file. For example, in Claude Code:

```shell
claude mcp add --transport http livekit-docs https://docs.livekit.io/mcp
```

For other coding agents, the setup page lists the steps for each one:
`https://docs.livekit.io/intro/coding-agents`. Read it with a plain web fetch if the server isn't
connected yet.

After adding the server, the coding agent usually needs a restart before the tools appear.

## What to use it for

| Task | Tool |
|---|---|
| Read a published page | `get_pages` with a docs path, such as `/agents/models/tts/speechify` |
| Find the page that covers a concept | `docs_search` |
| Read released LiveKit Agents source, such as a base class | `code_search` on `livekit/agents` or `livekit/agents-js` |
| Find the current version, for the install pin | `get_changelog` |

`code_search` reads released code on the default branch. It can't see a plugin PR that isn't merged.
Read the partner's checkout for that.

## Without the server

If the partner can't add the server, every docs page also serves Markdown at the same URL with `.md`
appended, for example `https://docs.livekit.io/agents/models/stt.md`. Released source is on GitHub
in `livekit/agents` and `livekit/agents-js`. Tell the partner the drafts were written without the
server, so the review step should check links and the install pin by hand.
