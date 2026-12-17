# LiveKit docs style for plugin pages

## Contents

- The voice
- Settled rules
- Word choices
- LiveKit naming
- Code examples
- Parameter descriptions
- Judgment calls

## The voice

Direct, confident and plain. Lead with what a thing is and what it does, then how to use it. Address
the reader as "you." Sound like an engineer explaining something to a colleague, not a marketer
selling it.

Every page has two readers at once: an experienced developer who wants the install line and the
parameters, and someone newer to voice AI deciding whether the provider fits. Keep the reading level
low and the technical accuracy high.

## Settled rules

These are rules, not suggestions. A draft that breaks one gets sent back.

- **No marketing.** Cut hype words: powerful, seamless, effortless, cutting-edge, revolutionary,
  world-class, blazing-fast, robust, unlock, supercharge, game-changing, best-in-class,
  industry-leading. State the factual capability instead. "Supports 40 languages" is a fact.
  "Best-in-class multilingual support" is a claim.
- **No editorializing.** Cut "great for," "well suited to," "the best way to." State what the thing
  does and let the reader decide.
- **Not casual.** No exclamation points, no rhetorical questions, no "let's," no "simply," "just" or
  "easy."
- **Address the reader as "you."** Don't use "we," "our" or "us." When an actor is needed, name the
  provider or LiveKit.
- **Present tense.** Avoid "will" and "you'll." "This causes an error," not "This will cause an
  error."
- **No "may."** Use "can" for capability and "might" for possibility.
- **No Latin abbreviations.** Write "for example," "that is" and "and so on."
- **No "and/or."** Pick "and" or "or."
- **Use em dashes and semicolons sparingly.** They fragment sentences and make technical writing
  harder to scan, so prefer a period, a comma or parentheses when one works. When you do use an em
  dash, put a space on each side ("the agent — which handles routing — joins the room"). Never use
  an en dash or a hyphen in place of an em dash.
- **"Following," not "below."** Refer to later content as "the following example," never "the
  example below." Never "above" either.
- **Introduce lists with a full sentence ending in a colon.** List items that are full sentences end
  with a period. Use numbered lists only for ordered steps. No one-item lists.
- **Don't start a sentence with a code-formatted string.** Write "The `voice` parameter sets…"
  rather than "`voice` sets…"
- **Headings are sentence case**, with no end punctuation.
- **Hyphenate compound adjectives, not compound nouns.** "A low-latency model" but "keep latency
  low."
- **No future features.** Don't mention anything that isn't released.
- **No version notes.** Don't write "as of version X" or "new in." The page describes the plugin as it
  is.

## Word choices

| Instead of | Write |
|---|---|
| utilize, leverage | use |
| in order to | to |
| facilitate | help |
| regarding | about |
| application | app |
| real-time, real time | realtime |
| please note that, it is important to note | (cut) |
| the ability to | (cut, or "can") |
| a variety of | (name the things, or cut) |
| cheap | low-cost, or state the price |

## LiveKit naming

- LiveKit Agents framework, LiveKit Cloud, LiveKit Inference: capitalized.
- "Realtime" is one word, with no space or hyphen.
- The SDKs are "Python" and "Node.js."
- `AgentSession` in code font when it refers to the class.

## Code examples

- Every code block has a language: `shell`, `python` or `typescript`.
- When a block includes imports, it includes all of them. A short snippet with no imports is fine.
- Python and Node.js tabs show the same operation with the same values.
- Comments in code follow the prose rules: present tense, no "may."
- Use placeholder comments like `# ... llm, tts, etc.` for the parts of the session the example
  doesn't cover, matching the templates.

## Parameter descriptions

- Start with what the parameter does, then its valid values or a link to them. A sentence fragment
  is fine: "The voice to use for speech."
- Don't restate the type or default. The `parameter` tag already shows them.
- When Python and Node.js differ, say how: "In Node.js, this parameter is called `languageHints` and
  defaults to `true`."

## Judgment calls

These need a reading of the sentence, so the reviewer proposes a fix and the partner decides:

- **Purpose before mechanism.** Open a feature section by saying what the feature does and why a
  developer would use it, then how to turn it on.
- **Precise, not vague.** "Higher values finalize segments sooner" beats "tunes behavior."
- **Not too dense.** Split sentences past about 30 words. Define a term the first time it appears.
- **Tighten.** Cut sentences that repeat the previous one or describe what the code already shows.
