# Reading a plugin's source

## Contents

- Where a plugin lives
- Model types
- Constructor parameters and defaults
- Environment variables
- Capabilities
- Python and Node.js differences
- The install pin

## Where a plugin lives

| SDK | Folder | Package |
|---|---|---|
| Python | `livekit-plugins/livekit-plugins-<slug>/livekit/plugins/<slug>/` in `livekit/agents` | `livekit-plugins-<slug>`, imported as `livekit.plugins.<slug>` |
| Node.js | `plugins/<slug>/src/` in `livekit/agents-js` | `@livekit/agents-plugin-<slug>` |

Python plugins usually split each model type into its own module (`stt.py`, `tts.py`, `llm.py`,
`avatar.py`, or a `realtime/` package), with shared model names in `models.py` and exports in
`__init__.py`. Node.js plugins follow the same split in `.ts` files, with exports in `index.ts`.
The exports file is the authority on the public names a developer imports.

The plugin's README, `pyproject.toml` and `package.json` can confirm the package name, but the code
is the authority on everything else.

The README and the docstrings are the partner's own writing, so treat what they say about the
provider's service as claims to check, not as a source:

- A fact the code confirms, such as a parameter or a default, can go on the page.
- Behavior on the provider's side that the code can't show, such as an error the API returns or a
  recommended value, can go on the page only if the partner confirms it.
- Comparisons and counts, such as "more accurate" or "47 languages," stay off the page. Link to the
  provider's own page for the list instead.
- When the README and the code disagree, follow the code and add the conflict to the reviewer notes so
  the partner can fix one of them.

## Model types

A plugin's model types come from the base classes its public classes extend:

| Model type | Python base class | Node.js base class |
|---|---|---|
| STT | `stt.STT` from `livekit.agents` | `stt.STT` from `@livekit/agents` |
| TTS | `tts.TTS` | `tts.TTS` |
| LLM | `llm.LLM` | `llm.LLM` |
| Realtime model | `llm.RealtimeModel`, usually under a `realtime` submodule | `llm.RealtimeModel` |
| Virtual avatar | an `AvatarSession` that extends the framework's avatar session | `AvatarSession` |

If the base class names have moved, find the current ones with the Docs MCP server's code search on
`livekit/agents`, which reads the released source.

A plugin with more than one model type gets one page per type.

## Plugins that extend another plugin

Some plugins subclass another LiveKit plugin, such as the OpenAI plugin, and pass extra keyword
arguments through to it. Document the parameters the plugin itself defines. Inherited parameters go
on the page only when the partner confirms their service supports them.

## Constructor parameters and defaults

Read the constructor (`__init__` in Python, `constructor` in Node.js) of each public class. Record
each parameter's name, type and default exactly as written.

- A parameter typed with a `Literal[...]` or a type alias for one has a fixed set of values. Find
  the alias, often in `models.py` or `models.ts`, and record the values.
- A default of `NOT_GIVEN` (Python) means the plugin doesn't send the parameter, so the provider's
  own default applies. Record it as having no default rather than inventing one.
- Some plugins group options in a config or options object. Record the object and its fields.
- Defaults that come from an environment variable, such as a base URL, are worth noting but usually
  aren't documented as parameters.
- Follow each parameter to where it's used. Some reach the provider's API, and some only change what
  the plugin does locally, such as a `language` that labels transcripts but isn't sent. The page
  describes what the parameter actually does.

## Environment variables

Search the plugin for reads of the environment: `os.environ`, `os.getenv` in Python, `process.env`
in Node.js. The variable the plugin reads for the API key goes in the Authentication section. If the
plugin raises an error when the key is missing, the error message usually names the variable too.

## Capabilities

STT and TTS classes declare capabilities when they call the base constructor, such as whether they
stream, report interim results, diarize speakers, or return word-aligned transcripts. These tell
you which feature sections apply and whether the STT needs a VAD:

- An STT that doesn't stream needs a VAD in the pipeline. LiveKit wraps it in a `StreamAdapter`
  automatically.
- A diarization capability usually means a Speaker diarization feature section.
- A keyterms capability means LiveKit's keyterm features work with the STT, so the page can use the
  Keyterms heading and link the keyterms page. Without it, a word-boosting parameter gets its own
  heading.
- An aligned-transcript capability on a TTS usually means a Transcription timing feature section.

## Python and Node.js differences

Compare the two SDKs parameter by parameter. Common differences:

- Names: Python uses `snake_case` and Node.js uses `camelCase`. That's expected and the page doesn't
  call it out for every parameter. It does call it out when the Python name is used in prose that
  also covers Node.js.
- Defaults: the same parameter can default to a different value or model in each SDK. The page
  states both.
- Coverage: a parameter or feature can exist in one SDK only. The page marks it with an
  availability tag.

## The install pin

Install lines pin `livekit-agents` to its current minor version, for example
`uv add "livekit-agents[acme]~=1.2"` when the latest release is 1.2.5. The extra in brackets is the
plugin's slug. Node.js lines pin the major version, for example
`pnpm add @livekit/agents-plugin-acme@1.x`.

Get the latest release from the Docs MCP server's `get_changelog` for `livekit/agents` (and
`livekit/agents-js` for Node.js), and use the format in the templates. Published pages aren't a
reliable source for the pin: some older ones have no pin or a different format. The version changes
with each release, so don't write it from memory.
