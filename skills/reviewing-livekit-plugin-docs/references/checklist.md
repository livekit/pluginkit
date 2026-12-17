# Review checklist

Go through this once before reporting. Each item is a question with a yes answer for a ready page.

## Structure

- Does `scripts/check-page.mjs` report zero errors?
- Is there one file per model type, named after the type (`stt.md`, `tts.md`, `llm.md`,
  `realtime.md`, `avatar.md`)?
- Does every feature section document a capability the plugin has, with a code example when the
  developer turns it on or reacts to it in code?
- Does every standard heading match a real capability, such as Keyterms only for an STT that declares
  keyterm support?
- Does an avatar page that needs an avatar ID have an Avatar setup section?
- Does a non-streaming STT page say that it requires a VAD?
- Is the page free of images, videos and demo placeholders?

## Facts

- Does every documented parameter, type and default match the source, in each SDK the page covers?
- Does each parameter description match what the plugin does with it, sent to the provider or used
  locally?
- Is every claim taken from the plugin README confirmed by the code or the partner?
- Is the env var in Authentication the one the plugin reads?
- Do the code examples use the plugin's public import path and class names?
- Does every code block with imports have all the imports it needs?
- Do the Python and Node.js tabs do the same thing with the same values?
- Does the page state every place where Python and Node.js differ?
- Does the install line use the current `livekit-agents` pin from the changelog?
- Is every model and voice name real?

## Links

- Does every LiveKit docs link resolve, apart from the release-dependent package, reference and
  GitHub links?
- Do the release-dependent links match the template patterns exactly?
- Do external links point to the provider's own pages?
- Does the page link to LiveKit's concept pages instead of re-explaining them?

## Style

- Is the page free of marketing claims and editorializing?
- Is every sentence in present tense, addressed to "you," with no "we"?
- Does each feature section open with what the feature does?
- Does each parameter description start with what the parameter does?

## Extra notes

- Is everything that couldn't be confirmed out of the page and on the list for the form's extra
  notes?
