# Changes file format

A changes file tells the docs team exactly what to change on an existing plugin page for a new
model. Name it after the model type, such as `stt-changes.md`. One change per section:

````
## Change 1: Parameters, model

Replaces:

> STT model to use. Accepted options are `universal-3-6-pro` and `universal-3-5-pro`.

New text:

{% parameter name="model" type="string" optional=true default="universal-3-6-pro" %}
STT model to use. Accepted options are `universal-3-6-pro`, `universal-3-5-pro` and
`universal-3-7-realtime`. The `universal-3-7-realtime` model is available in Python only.
{% /parameter %}

## Change 2: Turn detection

Add after the first paragraph:

The `universal-3-7-realtime` model uses the same turn detection and defaults.
````

- Name each change by its location on the published page, using the page's own headings, such as
  "Parameters, model" or "Turn detection, Universal-3.6 Pro tab".
- Say what the change does: "Replaces," "Add after the first paragraph," or "New section after
  Usage."
- Quote the replaced text as a blockquote, copied from the rendered page. It only has to locate the
  text, so a sentence or two is enough. The check script ignores blockquotes.
- Write the new text as plain Markdoc, not inside a code fence, so the check script can check it.
- Keep the type of a changed parameter as the page already shows it, unless the change is about the
  type.
