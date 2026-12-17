# Pages to read before drafting

Read these through the Docs MCP server (`get_pages`) or by adding `.md` to the URL. Use them for
voice, depth and how feature sections are written. Some predate the current structure. Where a page
puts a feature under its own H2, uses a different install pin, or links the reference with a
different URL pattern, follow `page-structure.md` and the templates instead.

## By model type

| Type | Pages |
|---|---|
| STT | `/agents/models/stt/soniox`, `/agents/models/stt/gnani`, `/agents/models/stt/mistralai` |
| TTS | `/agents/models/tts/speechify`, `/agents/models/tts/cambai`, `/agents/models/tts/lmnt` |
| LLM | `/agents/models/llm/anthropic`, `/agents/models/llm/mistralai` |
| Realtime | `/agents/models/realtime/phonic`, `/agents/models/realtime/rime`, `/agents/models/realtime/ultravox` |
| Avatar, hosted | `/agents/models/avatar/plugins/simli`, `/agents/models/avatar/plugins/anam` |
| Avatar, local | `/agents/models/avatar/plugins/bithuman` |

The overview page for each type, such as `/agents/models/stt`, lists every plugin of that type.

## By feature

When the plugin has one of these features, read the page that already explains it. Link to the
shared concept page instead of explaining the concept again.

| Feature | Plugin page that shows it | Concept page to link |
|---|---|---|
| Speaker diarization | `/agents/models/stt/soniox` | `/agents/models/stt/diarization` |
| Keyterms | `/agents/models/stt/deepgram` | `/agents/models/stt/keyterms` |
| Non-streaming STT | `/agents/models/stt/gnani` | |
| Custom pronunciation | `/agents/models/tts/cartesia` | |
| Transcription timing | `/agents/models/tts/speechify` | `/agents/multimodality/text` |
| Expressive mode | `/agents/models/tts/cartesia` | `/agents/models/tts/expressive` |
| Provider tools | `/agents/models/llm/anthropic` | `/agents/logic/tools` |
| Initiating speech | `/agents/models/realtime/phonic` | |
| Avatar setup | `/agents/models/avatar/plugins/anam` | |
| Emotion control | `/agents/models/avatar/plugins/keyframe` | |

Concept pages move. Before linking one, confirm it exists with `get_pages`, or find the current page
with `docs_search`.
