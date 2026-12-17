<!--
STT plugin page template. Replace every <placeholder>, then delete every comment.
This template shows both SDKs. For a plugin in one SDK, replace each tab group with a single code
block, use the single-SDK install sentence, link only that SDK's reference in the Parameters
sentence, and drop the other SDK's package card.
-->
{% availabilityTag pluginKind="stt" pluginSlug="<slug>" /%}

## Overview

This plugin allows you to use [<Provider>](<homepage URL>) as an STT provider for your voice agents.

<!-- Optional: one factual sentence about the models, such as the languages they cover. -->

### Installation

Install the plugin:

{% tabs rememberAs="agents-sdk" %}
{% tab label="Python" %}
```shell
uv add "livekit-agents[<slug>]~=<current livekit-agents minor>"
```
{% /tab %}

{% tab label="Node.js" %}
```shell
pnpm add @livekit/agents-plugin-<slug>@<current major>.x
```
{% /tab %}
{% /tabs %}

### Authentication

The <Provider> plugin requires a [<Provider> API key](<API key console URL>).

Set `<ENV_VAR>` in your `.env` file.

### Usage

Use <Provider> STT in an `AgentSession` or as a standalone transcription service. For example, you can use this STT in the [Voice AI quickstart](/agents/start/voice-ai).

<!--
Required only when the STT doesn't stream:
<Provider> STT doesn't stream, so it requires a VAD in your pipeline. LiveKit wraps it in a `StreamAdapter` automatically.
-->

{% tabs rememberAs="agents-sdk" %}
{% tab label="Python" %}
```python
from livekit.agents import AgentSession
from livekit.plugins import <slug>

session = AgentSession(
   stt=<slug>.STT(
      model="<model>",
      language="<language>",
   ),
   # ... llm, tts, etc.
)
```
{% /tab %}

{% tab label="Node.js" %}
```typescript
import { voice } from '@livekit/agents';
import * as <slug> from '@livekit/agents-plugin-<slug>';

const session = new voice.AgentSession({
   stt: new <slug>.STT({
      model: '<model>',
      language: '<language>',
   }),
   // ... llm, tts, etc.
});
```
{% /tab %}
{% /tabs %}

<!--
Optional feature sections go here, one H3 each, with an explicit anchor and a code example.
Standard headings for STT: Speaker diarization, Keyterms, Turn detection, Realtime translation.
Delete this block if the plugin has none.

### Speaker diarization {% #speaker-diarization %}

<What the feature does and how to turn it on, in one or two sentences.>

<Code example, in tabs when both SDKs support it.>
-->

### Parameters

This section describes some of the available parameters. See the plugin reference for [Python](/reference/python/livekit/plugins/<slug>/index.html#livekit.plugins.<slug>.STT) or [Node.js](/reference/agents-js/classes/plugins_agents_plugin_<slug>.STT.html) for a complete list of all available parameters.

{% parameter name="model" type="<type from source>" optional=true default="<default>" %}
The <Provider> model to use. See [<Provider> models](<provider models URL>) for the full list.
{% /parameter %}

{% parameter name="language" type="<type from source>" optional=true default="<default>" %}
<What the parameter does, then its valid values.>
{% /parameter %}

<!-- Add the other parameters developers commonly set, in constructor order. -->

## Additional resources

The following resources provide more information about using <Provider> with LiveKit Agents.

{% grid %}
{% recipeBox
   title="Python package"
   url="https://pypi.org/project/livekit-plugins-<slug>/"
   icon="/images/sdks/python-greyscale.svg" %}
The `livekit-plugins-<slug>` package on PyPI.
{% /recipeBox %}

{% recipeBox
   title="Node.js package"
   url="https://www.npmjs.com/package/@livekit/agents-plugin-<slug>"
   icon="/images/sdks/nodejs-greyscale.svg" %}
The `@livekit/agents-plugin-<slug>` package on npm.
{% /recipeBox %}

{% recipeBox
   title="Plugin reference"
   url="/reference/python/livekit/plugins/<slug>/index.html#livekit.plugins.<slug>.STT"
   icon="FileTextIcon" %}
Reference for the <Provider> STT plugin.
{% /recipeBox %}

{% recipeBox
   title="GitHub repo"
   url="https://github.com/livekit/agents/tree/main/livekit-plugins/livekit-plugins-<slug>"
   icon="GithubIcon" %}
View the source or contribute to the LiveKit <Provider> STT plugin.
{% /recipeBox %}

<!-- No public docs? Title this card "<Provider> website" and link the homepage. -->
{% recipeBox
   title="<Provider> docs"
   url="<provider docs URL>"
   icon="BookIcon" %}
The <Provider> docs site.
{% /recipeBox %}

{% recipeBox
   title="Voice AI quickstart"
   url="/agents/start/voice-ai"
   icon="RocketIcon" %}
Get started with LiveKit Agents and <Provider>.
{% /recipeBox %}
{% /grid %}
