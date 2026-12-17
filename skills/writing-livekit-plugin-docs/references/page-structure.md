# Plugin page structure

## Contents

- Why one structure
- The sections, in order
- Fixed sentences
- Feature sections
- Parameters
- Additional resources
- Not allowed

## Why one structure

Developers compare providers by opening several plugin pages in a row. When every page has the same
sections in the same order, they find the install line, the env var and the parameters without
reading. reviewing-livekit-plugin-docs runs a script that fails any page that departs from this
structure, so a draft that follows it passes review on the first try.

## The sections, in order

```
{% availabilityTag pluginKind="<type>" pluginSlug="<slug>" /%}

## Overview
### Installation
### Authentication
### Usage
### <feature sections, optional>
### Parameters

## Additional resources
```

The file has no frontmatter. The form writes the title, description and logo path from the
partner's answers.

`pluginKind` is one of `stt`, `tts`, `llm`, `realtime` or `avatar`. `pluginSlug` is the plugin's
short name in lowercase, the same name used in the package (`livekit-plugins-<slug>` and
`@livekit/agents-plugin-<slug>`).

There are exactly two H2 headings. Everything else is an H3 under Overview. H4 headings are allowed
only inside a feature section.

Every heading needs content of its own before the next heading: a sentence, a code block, or a tag.

## Fixed sentences

These sentences are the same on every plugin page. Use them word for word, filling in the angle
brackets.

**Overview, first sentence:**

- STT: `This plugin allows you to use [<Provider>](<homepage>) as an STT provider for your voice agents.`
- TTS: `This plugin allows you to use [<Provider>](<homepage>) as a TTS provider for your voice agents.`
- LLM: `This plugin allows you to use [<Provider>](<homepage>) as an LLM provider for your voice agents.`
- Realtime: `This plugin allows you to use [<Provider>](<homepage>) as a realtime model for your voice agents.`
- Avatar: `[<Provider>](<homepage>) provides realtime virtual avatars. You can use the open source <Provider> integration for LiveKit Agents to add virtual avatars to your voice AI app.`

One more sentence is allowed after it, stating a fact about what the provider's models do, such as
the languages they cover. No claims of quality or speed ("fast," "best," "industry-leading").

**Installation:** `Install the plugin:` before tabs, or `Install the plugin from PyPI:` or
`Install the plugin from npm:` for a single SDK.

**Authentication:** exactly two sentences.

```
The <Provider> plugin requires a [<Provider> API key](<console URL>).

Set `<ENV_VAR>` in your `.env` file.
```

When the plugin needs more than one variable, list them in the second sentence: "Set `A` and `B` in
your `.env` file."

When the provider has no self-serve key page and issues keys on request, use this first sentence
instead, linking whatever contact page the partner gives you:

```
The <Provider> plugin requires a <Provider> API key. To get one, [contact <Provider>](<contact URL>).
```

When the credential has another name, such as an API secret, use the provider's name for it.

Don't list `LIVEKIT_URL`, `LIVEKIT_API_KEY` or `LIVEKIT_API_SECRET`, even if the plugin reads them.
Every LiveKit agent sets them, and the quickstart covers them.

**Usage, first sentence:**

- STT: `Use <Provider> STT in an `AgentSession` or as a standalone transcription service. For example, you can use this STT in the [Voice AI quickstart](/agents/start/voice-ai).`
- TTS: `Use <Provider> TTS in an `AgentSession` or as a standalone speech generator. For example, you can use this TTS in the [Voice AI quickstart](/agents/start/voice-ai).`
- LLM: `Use <Provider> in an `AgentSession` or as a standalone LLM service. For example, you can use this LLM in the [Voice AI quickstart](/agents/start/voice-ai).`
- Realtime: `Use <Provider> in an `AgentSession`. For example, you can use it in the [Voice AI quickstart](/agents/start/voice-ai).`
- Avatar: `Use the plugin in an `AgentSession`. For example, you can use this avatar in the [Voice AI quickstart](/agents/start/voice-ai).`

After the code, Usage can add a sentence or two that a developer needs before going further, such as
which mode the example uses. Anything longer is a feature section.

For an STT that can't transcribe a finished recording in one call (its capabilities set
`offline_recognize` to false), drop "or as a standalone transcription service" from the STT
sentence.

Avatar pages add one sentence after the code: `Preview the avatar in the [Agent Console](/testing/agent-console) or a frontend [starter app](/frontends/start/starter-apps) that you build.`

**Parameters, first sentence:** `This section describes some of the available parameters. See the [plugin reference](<reference URL>) for a complete list of all available parameters.`
With both SDKs, link both references: `See the plugin reference for [Python](<url>) or [Node.js](<url>) for a complete list of all available parameters.`

**Additional resources, first sentence:** `The following resources provide more information about using <Provider> with LiveKit Agents.`

## Feature sections

A feature section documents one capability or behavior of the plugin: a constructor parameter, a
method, an event, or a mode the developer chooses between. Examples: speaker diarization, custom
pronunciation, emotion control, call events. When the developer turns the feature on or reacts to it
in code, the section includes a code example. A section that describes fixed behavior, such as
Limitations, needs no code. Each one is an H3 between Usage and Parameters with an explicit anchor:

```
### Speaker diarization {% #speaker-diarization %}
```

Use the standard heading for the model type when one fits, so the same feature has the same name on
every page:

| Type | Standard feature headings |
|---|---|
| STT | Speaker diarization, Keyterms, Turn detection, Realtime translation |
| TTS | Voices, Customizing pronunciation, Transcription timing, Expressive mode |
| LLM | Provider tools, Reasoning |
| Realtime | Turn detection, Initiating speech, Limitations |

Turn detection means the plugin decides when the user's turn ends, for example by emitting
end-of-turn or end-of-speech events, so the session can rely on it.
| Avatar | Avatar setup, Emotion control |

Use a standard heading only when the plugin really has that capability in LiveKit's sense. For
example, Keyterms means the STT declares keyterm support in its capabilities, so LiveKit's keyterm
features work with it. An STT that boosts words through its own parameter gets its own heading,
such as "Word boosting," and doesn't link to the keyterms page.

When none fits, write a new heading in sentence case that names the capability. Don't repeat a
heading that's already on the page.

Plugin-specific events, such as a call-ended event, go in a feature section that names each event,
says when it fires and what it carries, and shows a handler.

Some sections are required for some plugins:

- An avatar plugin that needs a face, avatar or persona ID has an Avatar setup section that says
  where developers find or create one.
- An STT plugin that doesn't stream needs a sentence in Usage saying that it requires a VAD in the
  pipeline, because LiveKit wraps a non-streaming STT in a `StreamAdapter` automatically.

Callouts are allowed only inside feature sections, and every callout has a `title`.

## Parameters

Document the parameters a developer is likely to set: the model, the voice, the language, and the
options behind each feature section. Leave out HTTP sessions, retry and timeout settings, base URLs
and anything internal. The plugin reference lists everything else.

- The parameter that selects the model comes first, whatever the plugin calls it (`model`,
  `recognition_model`), then the rest in constructor order. A plugin with no model parameter starts
  with the constructor order, and its Usage example drops the `model` line. When only one SDK has a
  model parameter, document it with an availability tag and leave it out of the other SDK's
  example.
- `default` shows the Python default. When Node.js has a different default or none, say so in the
  description. Write every default as a quoted string, such as `default="1.0"`.
- Document a parameter only for what it does. Check in the source whether the plugin sends it to the
  provider or uses it locally. A `language` parameter that only labels transcripts doesn't change
  what the provider recognizes, and the description says so.
- When the plugin extends another LiveKit plugin, document the parameters it defines. Document an
  inherited parameter only when the partner confirms their service supports it.
- Use the Python name in `name`, spelled as the source spells it, even when a Python config object
  uses camelCase field names. When the Node.js name or default differs, say so in the
  description: "In Node.js, this parameter is called `languageHints`."
- Set `type` to the type in the source. For a literal set of values, write the union in pipe style,
  for example `"pcm" | "mp3"`, or `str | None`. For a literal set that also accepts any string,
  write `"a" | "b" | str`. Never write "or" in a type.
- For a Python parameter typed `NotGivenOr[X]`, write `X` as the type. If the plugin falls back to a
  value of its own when the parameter isn't given, that value is the default. If it doesn't send the
  parameter at all, leave `default` out, because the provider's own default applies, and say so in
  the description when the provider's default matters.
- Write the type as the source writes it: the Python type for a parameter in Python, and the
  TypeScript type for a parameter that exists only in Node.js.
- Set `optional=true` when the parameter has a default, and `default` to the default in the source.
- Start the description with what the parameter does, then its valid values. A sentence fragment is
  fine.
- When a parameter exists in only one SDK, put an availability tag first in its description:
  `{% availabilityTag prepend="Only" python=true nodejs=false /%}`.

## Additional resources

The resources are a grid of `recipeBox` tags in this order, keeping only the ones that apply:

1. Python package
2. Node.js package
3. Plugin reference
4. GitHub repo
5. `<Provider>` docs, or `<Provider>` website when the provider has no public docs
6. Voice AI quickstart (STT, TTS, LLM, realtime) or Agent Console and Frontend starter apps (avatar)

For a plugin in both SDKs, the Plugin reference and GitHub repo cards point to the Python reference
and the `livekit/agents` folder. The Parameters sentence links both references. For a plugin in one
SDK, drop the other SDK's package card and link only its reference.

The templates contain each card with its URL pattern. Some of these URLs don't resolve until LiveKit
releases the plugin: the PyPI and npm pages, the plugin reference and the GitHub folder. That's
expected. Keep the URL pattern exactly as the template has it, even where an older published page
uses a different one.

## Not allowed

- H2 headings other than Overview and Additional resources
- Images, videos and diagrams. LiveKit adds the avatar demo video after submission.
- Callouts outside feature sections, and callouts without a title
- Partials, except the shared LLM parameter descriptions in `references/markdoc.md`
- Headings with the same name
- Placeholders, TODOs or unconfirmed facts
