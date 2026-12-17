<!--
Virtual avatar plugin page template, for an avatar the provider hosts. Replace every <placeholder>,
then delete every comment. Leave out any demo video: LiveKit records and adds it after submission.
This template shows both SDKs. For a plugin in one SDK, replace each tab group with a single code
block, use the single-SDK install sentence, link only that SDK's reference in the Parameters
sentence, and drop the other SDK's package card.
-->
{% availabilityTag pluginKind="avatar" pluginSlug="<slug>" /%}

## Overview

[<Provider>](<homepage URL>) provides realtime virtual avatars. You can use the open source <Provider> integration for LiveKit Agents to add virtual avatars to your voice AI app.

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

Use the plugin in an `AgentSession`. For example, you can use this avatar in the [Voice AI quickstart](/agents/start/voice-ai).

{% tabs rememberAs="agents-sdk" %}
{% tab label="Python" %}
```python
from livekit import agents
from livekit.agents import AgentServer, AgentSession
from livekit.plugins import <slug>

server = AgentServer()

@server.rtc_session(agent_name="my-agent")
async def my_agent(ctx: agents.JobContext):
   session = AgentSession(
      # ... stt, llm, tts, etc.
   )

   avatar = <slug>.AvatarSession(
      <avatar_id_param>="...",  # ID of the avatar to use. See "Avatar setup" for details.
   )

   # Start the avatar and wait for it to join
   await avatar.start(session, room=ctx.room)

   # Start your agent session with the user
   await session.start(
      # ... room, agent, room_options, etc.
   )
```
{% /tab %}

{% tab label="Node.js" %}
```typescript
import { voice } from '@livekit/agents';
import * as <slug> from '@livekit/agents-plugin-<slug>';

const session = new voice.AgentSession({
   // ... stt, llm, tts, etc.
});

// Inside your agent's entry function, where ctx is the JobContext
const avatar = new <slug>.AvatarSession({
   <avatarIdParam>: '...', // ID of the avatar to use. See "Avatar setup" for details.
});

// Start the avatar and wait for it to join
await avatar.start(session, ctx.room);

// Start your agent session with the user
await session.start(
   // ... room, agent, room_options, etc.
);
```
{% /tab %}
{% /tabs %}

Preview the avatar in the [Agent Console](/testing/agent-console) or a frontend [starter app](/frontends/start/starter-apps) that you build.

### Avatar setup {% #avatar-setup %}

<!--
Required when the plugin needs a face, avatar or persona ID. Delete it otherwise.
If the ID goes inside a config object rather than a top-level parameter, show the object here and in
Usage, and document the object in Parameters with its fields as nested parameters.
-->

<How developers choose an avatar: a default library, an upload, or both, with links to the provider's console.>

Pass the avatar ID as `<avatar_id_param>` when you create the `AvatarSession`.

<!--
Other optional feature sections go here, one H3 each, with an explicit anchor and a code example.
Standard headings for avatars: Emotion control.
-->

### Parameters

This section describes some of the available parameters. See the plugin reference for [Python](/reference/python/livekit/plugins/<slug>/index.html#livekit.plugins.<slug>.AvatarSession) or [Node.js](/reference/agents-js/classes/plugins_agents_plugin_<slug>.AvatarSession.html) for a complete list of all available parameters.

{% parameter name="<avatar_id_param>" type="<type from source>" %}
ID of the <Provider> avatar to use. See [Avatar setup](#avatar-setup) for details.
{% /parameter %}

{% parameter
   name="avatar_participant_name"
   type="<type from source>"
   optional=true
   default="<default from source>" %}
The name of the participant to use for the avatar.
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
   url="/reference/python/livekit/plugins/<slug>/index.html#livekit.plugins.<slug>.AvatarSession"
   icon="FileTextIcon" %}
Reference for the <Provider> avatar plugin.
{% /recipeBox %}

{% recipeBox
   title="GitHub repo"
   url="https://github.com/livekit/agents/tree/main/livekit-plugins/livekit-plugins-<slug>"
   icon="GithubIcon" %}
View the source or contribute to the LiveKit <Provider> avatar plugin.
{% /recipeBox %}

<!-- No public docs? Title this card "<Provider> website" and link the homepage. -->
{% recipeBox
   title="<Provider> docs"
   url="<provider docs URL>"
   icon="BookIcon" %}
The <Provider> docs site.
{% /recipeBox %}

{% recipeBox
   title="Agent Console"
   url="/testing/agent-console"
   icon="ConsoleSimpleIcon" %}
A virtual workbench to test your avatar agent.
{% /recipeBox %}

{% recipeBox
   title="Frontend starter apps"
   url="/frontends/start/starter-apps"
   icon="PassportIcon" %}
Ready-to-use frontend apps with avatar support.
{% /recipeBox %}
{% /grid %}
