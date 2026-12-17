<!--
realtime model plugin page template. Replace every <placeholder>, then delete every comment.
This template shows both SDKs. For a plugin in one SDK, replace each tab group with a single code
block, use the single-SDK install sentence, link only that SDK's reference in the Parameters
sentence, and drop the other SDK's package card.
-->
{% availabilityTag pluginKind="realtime" pluginSlug="<slug>" /%}

## Overview

This plugin allows you to use [<Provider>](<homepage URL>) as a realtime model for your voice agents.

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

Use <Provider> in an `AgentSession`. For example, you can use it in the [Voice AI quickstart](/agents/start/voice-ai).

{% tabs rememberAs="agents-sdk" %}
{% tab label="Python" %}
```python
from livekit.agents import AgentSession
from livekit.plugins import <slug>

session = AgentSession(
   llm=<slug>.realtime.RealtimeModel(
      model="<model>",
      voice="<voice>",
   ),
)
```
{% /tab %}

{% tab label="Node.js" %}
```typescript
import { voice } from '@livekit/agents';
import * as <slug> from '@livekit/agents-plugin-<slug>';

const session = new voice.AgentSession({
   llm: new <slug>.realtime.RealtimeModel({
      model: '<model>',
      voice: '<voice>',
   }),
});
```
{% /tab %}
{% /tabs %}

<!--
Optional feature sections go here, one H3 each, with an explicit anchor and a code example.
Standard headings for realtime models: Turn detection, Initiating speech, Limitations.
Delete this block if the plugin has none.
-->

### Parameters

This section describes some of the available parameters. See the plugin reference for [Python](/reference/python/livekit/plugins/<slug>/realtime/index.html) or [Node.js](/reference/agents-js/modules/plugins_agents_plugin_<slug>.realtime.html) for a complete list of all available parameters.

{% parameter name="model" type="<type from source>" optional=true default="<default>" %}
The <Provider> model to use. See [<Provider> models](<provider models URL>) for the full list.
{% /parameter %}

{% parameter name="voice" type="<type from source>" optional=true default="<default>" %}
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
   url="/reference/python/livekit/plugins/<slug>/realtime/index.html"
   icon="FileTextIcon" %}
Reference for the <Provider> realtime model plugin.
{% /recipeBox %}

{% recipeBox
   title="GitHub repo"
   url="https://github.com/livekit/agents/tree/main/livekit-plugins/livekit-plugins-<slug>"
   icon="GithubIcon" %}
View the source or contribute to the LiveKit <Provider> realtime model plugin.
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
