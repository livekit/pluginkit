# Markdoc tags for plugin pages

## Contents

- Basics
- Availability tag
- Tabs
- Parameters
- Shared LLM parameter descriptions
- Callouts
- Resource cards
- Headings and anchors

## Basics

LiveKit docs pages are Markdown with Markdoc tags. A tag opens with `{% name attr="value" %}` and
closes with `{% /name %}`. A tag with no content closes itself: `{% name attr="value" /%}`.

Code blocks are fenced with three backticks and always have a language: `shell`, `python` or
`typescript`.

Only the tags on this page are allowed on a plugin page.

## Availability tag

The first line of the page. It renders the badge that shows which SDKs support the plugin, using
data LiveKit adds when it registers the plugin.

```
{% availabilityTag pluginKind="tts" pluginSlug="acme" /%}
```

Inside a parameter or a feature section, it marks something available in one SDK only:

```
{% availabilityTag prepend="Only" python=true nodejs=false /%}
```

## Tabs

Use tabs when the plugin ships in both SDKs. Python always comes first, and every tab group uses the
same `rememberAs` value, so a reader's choice carries across the page.

````
{% tabs rememberAs="agents-sdk" %}
{% tab label="Python" %}
```python
from livekit.plugins import acme
```
{% /tab %}

{% tab label="Node.js" %}
```typescript
import * as acme from '@livekit/agents-plugin-acme';
```
{% /tab %}
{% /tabs %}
````

Both tabs show the same operation with the same values. Only the language idioms differ, such as
`snake_case` in Python and `camelCase` in Node.js.

## Parameters

```
{% parameter name="voice" type="string" optional=true default="aria" %}
The voice to use for speech. See [voices](https://docs.acme.example/voices) for the full list.
{% /parameter %}
```

For long attribute lists, put each attribute on its own line:

```
{% parameter
   name="encoding"
   type="\"pcm\" | \"mp3\""
   optional=true
   default="pcm" %}
Audio encoding of the output.
{% /parameter %}
```

A parameter with nested fields, such as a config object, lists the fields as bullets of parameters
right after it:

```
{% parameter name="config" type="acme.Config" optional=true %}
Configuration for the avatar.
{% /parameter %}

- {% parameter name="face_id" type="string" %}ID of the face to use.{% /parameter %}
```

## Shared LLM parameter descriptions

Every LLM page describes `temperature`, `tool_choice` and `parallel_tool_calls` with the same shared
text. Use these partials when the plugin supports the parameter, and add a sentence after the
partial only for what's specific to the provider:

```
{% parameter name="temperature" type="float" optional=true default=1 %}
{% partial file="agents-plugins/p_param-temperature.mdoc" /%}

Valid values are between `0` and `1`.
{% /parameter %}
```

The three partials are `agents-plugins/p_param-temperature.mdoc`,
`agents-plugins/p_param-tool_choice.mdoc` and `agents-plugins/p_param-parallel_tool_calls.mdoc`. No
other partials are allowed.

## Callouts

Allowed only inside feature sections. Every callout has a short sentence-case title, and the body
doesn't repeat it. Types are `note`, `tip`, `info` and `caution`.

```
{% callout type="caution" title="Local models use more CPU" %}
Running the model on the agent's machine increases CPU use for each session.
{% /callout %}
```

## Resource cards

```
{% grid %}
{% recipeBox
   title="Python package"
   url="https://pypi.org/project/livekit-plugins-acme/"
   icon="/images/sdks/python-greyscale.svg" %}
The `livekit-plugins-acme` package on PyPI.
{% /recipeBox %}
{% /grid %}
```

The templates contain every card with its title, URL pattern and icon. Copy them from there.

## Headings and anchors

Headings are sentence case with no end punctuation. Feature sections set an explicit anchor so links
to them don't break when the heading changes:

```
### Customizing pronunciation {% #customizing-pronunciation %}
```

Link to a section on the same page with its anchor: `[speaker diarization](#speaker-diarization)`.
Link to other LiveKit docs pages with a path that starts with `/`, such as `/agents/start/voice-ai`.
