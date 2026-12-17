#!/usr/bin/env node
// Checks a LiveKit plugin docs draft against the plugin page structure and the mechanical style
// rules. Prints one finding per line and exits 1 when any error is found.
//
//   node check-page.mjs <file>... [--json] [--changes]
//
// --changes checks a Path 2 changes file: style rules only, no page structure.

import { readFileSync } from 'node:fs';

const args = process.argv.slice(2);
const asJson = args.includes('--json');
const changesMode = args.includes('--changes');
const files = args.filter((a) => !a.startsWith('--'));
if (files.length === 0) {
  console.error('usage: node check-page.mjs <file>... [--json] [--changes]');
  process.exit(2);
}

const KINDS = ['stt', 'tts', 'llm', 'realtime', 'avatar'];
const FIXED_H3 = ['Installation', 'Authentication', 'Usage'];
const ALLOWED_TAGS = new Set([
  'availabilityTag', 'tabs', 'tab', 'parameter', 'callout', 'grid', 'recipeBox', 'partial',
]);
const ALLOWED_PARTIALS = new Set([
  'agents-plugins/p_param-temperature.mdoc',
  'agents-plugins/p_param-tool_choice.mdoc',
  'agents-plugins/p_param-parallel_tool_calls.mdoc',
]);
const RESOURCE_ORDER = [
  'Python package', 'Node.js package', 'Plugin reference', 'GitHub repo', '<provider docs>',
  'Voice AI quickstart', 'Agent Console', 'Frontend starter apps',
];
const HYPE = /\b(powerful|seamless(ly)?|effortless(ly)?|cutting-edge|revolutionary|world-class|blazing[- ]fast|robust|unlock|supercharge|game-changing|best-in-class|industry-leading|state-of-the-art)\b/i;
const CASUAL = /\b(simply|easily|let's)\b/i;
const SOFT_CASUAL = /\b(just|easy)\b/i;
const FILLER = /\b(in order to|utilize|leverage|please note|it is important to note|facilitate)\b/i;
const PENDING_LINK = [
  /^https:\/\/pypi\.org\/project\/livekit-plugins-/,
  /^https:\/\/www\.npmjs\.com\/package\/@livekit\/agents-plugin-/,
  /^\/reference\//,
  /^https:\/\/github\.com\/livekit\/agents(-js)?\/tree\/main\/(livekit-)?plugins\//,
];

const prose = (line) =>
  line
    .replace(/`[^`]*`/g, '\u0000')
    .replace(/\{%[^%]*%\}/g, '')
    .replace(/\]\([^)]*\)/g, ']');

function check(file) {
  const findings = [];
  const add = (line, level, rule, message) => findings.push({ file, line, level, rule, message });
  const pending = [];
  const externalHosts = new Set();
  const lines = readFileSync(file, 'utf8').split('\n');

  // Placeholders and comments left from the template.
  lines.forEach((l, i) => {
    if (/<!--/.test(l)) add(i + 1, 'error', 'template-comment', 'Delete the template comments.');
    if (/<(Provider|slug|ENV_VAR|model|voice|language|default|homepage URL|type from source|current[^>]*)>/.test(l))
      add(i + 1, 'error', 'placeholder', 'Fill in every <placeholder> from the template.');
    if (/\b(TODO|TBD|FIXME)\b|\[UNVERIFIED\]/.test(l))
      add(i + 1, 'error', 'unverified', 'Remove unconfirmed content. List it in the reviewer notes instead.');
  });

  let inFence = false;
  let fenceOpen = 0;
  const headings = [];
  const anchors = new Map();
  const tagStack = [];
  const resources = [];
  let currentH2 = null;
  let currentH3 = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const n = i + 1;

    const fence = /^\s*(`{3,})(.*)$/.exec(line);
    if (fence) {
      if (!inFence) {
        inFence = true;
        fenceOpen = n;
        if (!fence[2].trim()) add(n, 'error', 'code-language', 'Give every code block a language: shell, python or typescript.');
      } else inFence = false;
      continue;
    }
    if (inFence) {
      if (/(#|\/\/).*\b(may|will)\b/.test(line))
        add(n, 'warning', 'code-comment', 'Code comments follow the prose rules: present tense, no "may."');
      continue;
    }

    if (/^\s*>/.test(line)) continue;

    // Tags. A changes file follows the existing page's tags and tabs, so it skips these rules.
    for (const m of changesMode ? [] : line.matchAll(/\{%\s*(\/?)([A-Za-z]+)\b([^%]*?)(\/?)\s*%\}/g)) {
      const [, closing, name, attrs, selfClose] = m;
      if (!ALLOWED_TAGS.has(name)) {
        add(n, 'error', 'tag', `The {% ${name} %} tag isn't allowed on a plugin page.`);
        continue;
      }
      if (closing) {
        const top = tagStack.pop();
        if (!top || top.name !== name) add(n, 'error', 'tag-nesting', `{% /${name} %} doesn't close the open tag.`);
        continue;
      }
      if (name === 'callout') {
        if (!/\btitle="[^"]+"/.test(attrs)) add(n, 'error', 'callout-title', 'Every callout needs a title.');
        if (currentH2 !== 'Overview' || !currentH3 || [...FIXED_H3, 'Parameters'].includes(currentH3))
          add(n, 'error', 'callout-place', 'Callouts are allowed only inside feature sections.');
      }
      if (name === 'tabs' && !/rememberAs="agents-sdk"/.test(attrs))
        add(n, 'error', 'tabs', 'Use {% tabs rememberAs="agents-sdk" %}.');
      if (name === 'tab' && !/label="(Python|Node\.js)"/.test(attrs))
        add(n, 'error', 'tab-label', 'Tab labels are "Python" and "Node.js".');
      if (name === 'partial') {
        const f = /file="([^"]+)"/.exec(attrs)?.[1];
        if (!ALLOWED_PARTIALS.has(f)) add(n, 'error', 'partial', `The partial "${f}" isn't allowed on a plugin page.`);
      }
      if (name === 'recipeBox') {
        let title = /title="([^"]+)"/.exec(attrs)?.[1];
        let j = i;
        while (!title && j < i + 6 && j < lines.length - 1) title = /title="([^"]+)"/.exec(lines[++j])?.[1];
        if (title) resources.push({ n, title: RESOURCE_ORDER.includes(title) ? title : '<provider docs>', raw: title });
      }
      const opensBlock = !selfClose && !['availabilityTag', 'partial'].includes(name) && !/\/\s*$/.test(attrs);
      if (opensBlock) tagStack.push({ name, n });
    }
    // A recipeBox spread over several lines closes its opening tag on a later line.
    if (/^\s*\{%\s*(recipeBox|parameter)\s*$/.test(line)) {
      tagStack.push({ name: /recipeBox/.test(line) ? 'recipeBox' : 'parameter', n });
      if (/recipeBox/.test(line)) {
        let title;
        for (let j = i + 1; j < Math.min(i + 6, lines.length) && !title; j++) title = /title="([^"]+)"/.exec(lines[j])?.[1];
        if (title) resources.push({ n, title: RESOURCE_ORDER.includes(title) ? title : '<provider docs>', raw: title });
      }
    }

    // Links.
    for (const m of line.matchAll(/(?:\]\(|url=")([^)"\s]+)/g)) {
      const host = /^https?:\/\/([^/]+)/.exec(m[1])?.[1];
      if (host) externalHosts.add(host);
      if (/^http:\/\//.test(m[1])) add(n, 'warning', 'http', 'Use an https link.');
      if (PENDING_LINK.some((re) => re.test(m[1]))) pending.push({ line: n, url: m[1] });
      if (/^https:\/\/docs\.livekit\.io\//.test(m[1]))
        add(n, 'warning', 'link', 'Link to LiveKit docs with a path that starts with "/", not the full URL.');
    }

    // Images and other Markdown that isn't allowed.
    if (/!\[[^\]]*\]\(/.test(line)) add(n, 'error', 'image', "Images aren't allowed on a plugin page.");

    // Headings.
    const h = /^(#{1,6})\s+(.+?)\s*$/.exec(line);
    if (h) {
      const level = h[1].length;
      const text = h[2].replace(/\{%[^%]*%\}/g, '').trim();
      const explicit = /\{%\s*#([a-z0-9-]+)\s*%\}/.exec(h[2])?.[1];
      headings.push({ n, level, text, explicit });
      if (/[.!?,;:]$/.test(text)) add(n, 'error', 'heading-punctuation', 'Headings take no end punctuation.');
      const id = explicit || text.toLowerCase().replace(/[^a-z0-9 -]/g, '').trim().replace(/\s+/g, '-');
      if (anchors.has(id) && !changesMode) add(n, 'error', 'duplicate-heading', `This heading repeats one at line ${anchors.get(id)}.`);
      else anchors.set(id, n);
      const words = text.split(/\s+/);
      if (words.slice(1).some((w) => /^[A-Z][a-z]+$/.test(w) && !['LiveKit', 'Python', 'Node.js', 'AI', 'API', 'STT', 'TTS', 'LLM'].includes(w)))
        add(n, 'warning', 'sentence-case', 'Headings are sentence case. Check that each capitalized word is a proper noun.');
      if (level === 2) {
        currentH2 = text;
        currentH3 = null;
      }
      if (level === 3) currentH3 = text;
      continue;
    }

    // Prose rules.
    if (/^\s*\{%|^\s*\||^\s*$/.test(line)) continue;
    const p = prose(line);
    if (/\S—|—\S/.test(p)) add(n, 'error', 'em-dash', 'Put a space on each side of an em dash.');
    else if (/—/.test(p)) add(n, 'warning', 'em-dash', 'Check whether a period, a comma or parentheses would read more clearly than the em dash.');
    if ((p.match(/;/g) || []).length > 0) add(n, 'warning', 'semicolon', 'Check whether two sentences would read more clearly than the semicolon.');
    if (/\s[–-]\s/.test(p.replace(/^\s*(?:[-*]|\d+\.)\s+/, ''))) add(n, 'error', 'dash', 'A spaced hyphen or en dash reads as an em dash. Rewrite the sentence.');
    if (/\b(e\.g\.|i\.e\.|etc\.)/i.test(p)) add(n, 'error', 'latin', 'Write "for example," "that is," or "and so on."');
    if (/\band\/or\b/i.test(p)) add(n, 'error', 'and-or', 'Write "and" or "or."');
    if (/\bmay\b/.test(p)) add(n, 'error', 'may', 'Use "can" for capability or "might" for possibility.');
    if (/\b(will|you'll|we'll|it'll)\b/i.test(p)) add(n, 'error', 'future-tense', 'Write in the present tense.');
    if (/\b(we|our|us)\b/i.test(p.replace(/\bUS\b/g, ''))) add(n, 'error', 'we', 'Address the reader as "you." Name the provider or LiveKit instead of "we."');
    if (/!(\s|$)/.test(p)) add(n, 'error', 'exclamation', 'No exclamation points.');
    if (/\breal[- ]time\b/i.test(p)) add(n, 'error', 'realtime', 'Write "realtime" as one word.');
    if (/\b(see|shown|described|listed|mentioned|outlined|explained)\s+(in\s+the\s+(section\s+)?)?(above|below)\b/i.test(p) ||
        /\bthe\s+(section|table|example|list|code|steps?|diagram|parameters?)\s+(above|below)\b/i.test(p) ||
        /^\s*(above|below)\b/i.test(p))
      add(n, 'error', 'above-below', 'Refer to later content as "the following," and name earlier content.');
    if (/\bcheap\b/i.test(p)) add(n, 'error', 'cheap', 'Write "low-cost" or state the price.');
    const hype = HYPE.exec(p);
    if (hype) add(n, 'error', 'marketing', `Cut "${hype[0]}". State the factual capability instead.`);
    const casual = CASUAL.exec(p);
    if (casual) add(n, 'error', 'casual', `Cut "${casual[0]}".`);
    const softCasual = SOFT_CASUAL.exec(p);
    if (softCasual) add(n, 'warning', 'casual', `Check "${softCasual[0]}". Cut it if it plays down how hard a step is.`);
    const filler = FILLER.exec(p);
    if (filler) add(n, 'warning', 'filler', `Replace "${filler[0]}" with a simpler word, or cut it.`);
    if (/^\s*(?:[-*]\s+|\d+\.\s+)?`[^`]+`/.test(line) && !/^\s*[-*]\s+\{%/.test(line))
      add(n, 'warning', 'code-start', "Don't start a sentence with a code-formatted string. Lead with an article and a noun.");
    if (/\b(as of|new in) (version|v\d)/i.test(p)) add(n, 'error', 'version-note', 'Remove the version note.');
  }
  if (inFence) add(fenceOpen, 'error', 'code-fence', 'This code block is never closed.');
  if (!changesMode) for (const t of tagStack) add(t.n, 'error', 'tag-nesting', `{% ${t.name} %} is never closed.`);

  if (!changesMode) checkStructure(lines, headings, resources, add);

  return { findings, pending, hosts: [...externalHosts].sort() };
}

function checkStructure(lines, headings, resources, add) {
  const first = lines.findIndex((l) => l.trim() !== '');
  if (lines[first]?.trim() === '---') add(first + 1, 'error', 'frontmatter', 'Remove the frontmatter. The form writes it.');
  const tag = lines.findIndex((l) => /\{%\s*availabilityTag\b[^%]*pluginKind=/.test(l));
  if (tag === -1) add(1, 'error', 'availability-tag', 'Start the page with {% availabilityTag pluginKind="…" pluginSlug="…" /%}.');
  else {
    const kind = /pluginKind="([^"]+)"/.exec(lines[tag])?.[1];
    if (!KINDS.includes(kind)) add(tag + 1, 'error', 'availability-tag', `pluginKind must be one of ${KINDS.join(', ')}.`);
    if (!/pluginSlug="[a-z0-9-]+"/.test(lines[tag])) add(tag + 1, 'error', 'availability-tag', 'Set pluginSlug to the plugin slug in lowercase.');
    const firstHeading = headings[0]?.n ?? Infinity;
    if (tag + 1 > firstHeading) add(tag + 1, 'error', 'availability-tag', 'The availability tag comes before the first heading.');
  }

  const h2 = headings.filter((h) => h.level === 2).map((h) => h.text);
  if (headings.some((h) => h.level === 1)) add(headings.find((h) => h.level === 1).n, 'error', 'h1', 'The page has no H1. The form writes the title.');
  if (h2.join('|') !== 'Overview|Additional resources')
    add(headings.find((h) => h.level === 2)?.n ?? 1, 'error', 'h2', `The page has exactly two H2 headings, Overview and Additional resources, in that order. Found: ${h2.join(', ') || 'none'}.`);

  const overview = headings.findIndex((h) => h.level === 2 && h.text === 'Overview');
  const resourcesH2 = headings.findIndex((h) => h.level === 2 && h.text === 'Additional resources');
  if (overview !== -1) {
    const end = resourcesH2 === -1 ? headings.length : resourcesH2;
    const h3 = headings.slice(overview + 1, end).filter((h) => h.level === 3);
    FIXED_H3.forEach((name, idx) => {
      if (h3[idx]?.text !== name) add(h3[idx]?.n ?? headings[overview].n, 'error', 'h3-order', `The H3 headings under Overview start with ${FIXED_H3.join(', ')}, in that order.`);
    });
    const last = h3[h3.length - 1];
    if (!last || last.text !== 'Parameters') add(last?.n ?? headings[overview].n, 'error', 'h3-order', 'Parameters is the last H3 under Overview.');
    for (const f of h3.slice(FIXED_H3.length, -1)) {
      if (!f.explicit) add(f.n, 'error', 'anchor', 'Give each feature section an explicit anchor, such as {% #speaker-diarization %}.');
    }
    // H4 only inside feature sections.
    let section = null;
    for (const h of headings.slice(overview + 1, end)) {
      if (h.level === 3) section = h.text;
      if (h.level >= 4 && (!section || [...FIXED_H3, 'Parameters'].includes(section)))
        add(h.n, 'error', 'h4', 'H4 headings are allowed only inside feature sections.');
    }
  }
  for (const h of headings) {
    const next = lines.slice(h.n).find((l) => l.trim() !== '');
    if (next && /^#{1,6}\s/.test(next)) add(h.n, 'error', 'empty-section', `"${h.text}" has no content before the next heading.`);
  }

  checkSentence(lines, headings, 'Parameters', /^This section describes some of the available parameters\./, add);
  checkSentence(lines, headings, 'Additional resources', /^The following resources provide more information about using .+ with LiveKit Agents\./, add);
  checkSentence(lines, headings, 'Authentication', /^The .+ plugin requires an? /, add);
  checkSentence(lines, headings, 'Installation', /^Install the plugin( from (PyPI|npm))?:$/, add);

  const kind = /pluginKind="([^"]+)"/.exec(lines[tag] ?? '')?.[1];
  const slug = /pluginSlug="([^"]+)"/.exec(lines[tag] ?? '')?.[1];
  const OVERVIEW = {
    stt: /^This plugin allows you to use \[.+\]\(.+\) as an STT provider for your voice agents\./,
    tts: /^This plugin allows you to use \[.+\]\(.+\) as a TTS provider for your voice agents\./,
    llm: /^This plugin allows you to use \[.+\]\(.+\) as an LLM provider for your voice agents\./,
    realtime: /^This plugin allows you to use \[.+\]\(.+\) as a realtime model for your voice agents\./,
    avatar: /^\[.+\]\(.+\) provides realtime virtual avatars\. You can use the open source .+ integration for LiveKit Agents to add virtual avatars to your voice AI app\./,
  };
  const USAGE = {
    stt: /^Use .+ STT in an `AgentSession`( or as a standalone transcription service)?\. For example, you can use this STT in the \[Voice AI quickstart\]\(\/agents\/start\/voice-ai\)\./,
    tts: /^Use .+ TTS in an `AgentSession` or as a standalone speech generator\. For example, you can use this TTS in the \[Voice AI quickstart\]\(\/agents\/start\/voice-ai\)\./,
    llm: /^Use .+ in an `AgentSession` or as a standalone LLM service\. For example, you can use this LLM in the \[Voice AI quickstart\]\(\/agents\/start\/voice-ai\)\./,
    realtime: /^Use .+ in an `AgentSession`\. For example, you can use it in the \[Voice AI quickstart\]\(\/agents\/start\/voice-ai\)\./,
    avatar: /^Use the plugin in an `AgentSession`\. For example, you can use this avatar in the \[Voice AI quickstart\]\(\/agents\/start\/voice-ai\)\./,
  };
  if (OVERVIEW[kind]) checkSentence(lines, headings, 'Overview', OVERVIEW[kind], add);
  if (USAGE[kind]) checkSentence(lines, headings, 'Usage', USAGE[kind], add);

  // The second Authentication paragraph names the env vars.
  const auth = headings.find((x) => x.text === 'Authentication');
  if (auth) {
    const paras = lines.slice(auth.n).join('\n').split(/\n#{1,6}\s/)[0].split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
    if (!paras.some((s) => /^Set `[A-Z0-9_]+`( (and|,) `[A-Z0-9_]+`)*.* in your `\.env` file\.$/.test(s)))
      add(auth.n, 'error', 'fixed-sentence', 'Authentication names the env var: "Set `<ENV_VAR>` in your `.env` file."');
    if (paras.length > 2) add(auth.n, 'warning', 'authentication', 'Authentication is two sentences: where to get the key, and the env var to set.');
  }

  // Package, reference and repo links all name the same package. The package name can differ from
  // the page slug (the google plugin's pages are under gemini), so they're compared to each other.
  {
    const names = new Map();
    lines.forEach((l, i) => {
      for (const m of l.matchAll(/(\/reference\/python\/livekit\/plugins\/|plugins_agents_plugin_|livekit-plugins-|agents-plugin-)([a-z0-9_-]+)/g)) {
        const found = m[2].replace(/[._].*$/, '');
        if (m[1] === 'livekit-plugins-' && found === 'livekit') continue;
        if (!names.has(found)) names.set(found, i + 1);
      }
      if (/\/reference\/python\//.test(l) && !/\/reference\/python\/livekit\/plugins\/[a-z0-9_-]+\/(realtime\/)?index\.html/.test(l))
        add(i + 1, 'error', 'reference-url', 'Use the plugin reference URL pattern from the template.');
    });
    if (names.size > 1)
      add([...names.values()][1], 'error', 'package-name', `The package, reference and repo links name different packages: ${[...names.keys()].join(', ')}. They all name the plugin's package.`);
  }

  const text = lines.join('\n');
  const hasPython = /label="Python"|```python/.test(text);
  const hasNode = /label="Node\.js"|```typescript/.test(text);
  if (hasPython && !hasNode && /npmjs\.com\/package\/@livekit\/agents-plugin-|\/reference\/agents-js\/|livekit\/agents-js/.test(text))
    add(1, 'error', 'sdk-links', 'The page shows only Python, but links the Node.js package, reference or repo.');
  if (hasNode && !hasPython && /pypi\.org\/project\/livekit-plugins-|\/reference\/python\//.test(text))
    add(1, 'error', 'sdk-links', 'The page shows only Node.js, but links the Python package or reference.');

  let last = -1;
  for (const r of resources) {
    const idx = RESOURCE_ORDER.indexOf(r.title);
    if (idx < last) add(r.n, 'error', 'resource-order', `Resource cards go in this order: ${RESOURCE_ORDER.join(', ')}. "${r.raw}" is out of place.`);
    last = Math.max(last, idx);
  }
}

function checkSentence(lines, headings, name, re, add) {
  const h = headings.find((x) => x.text === name);
  if (!h) return;
  const next = lines.slice(h.n).find((l) => l.trim() !== '');
  if (!next || !re.test(next.trim())) add(h.n, 'error', 'fixed-sentence', `The ${name} section opens with its fixed sentence. See page-structure.md in writing-livekit-plugin-docs.`);
}

const results = files.map(check);
const findings = results.flatMap((r) => r.findings).sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line);
const pending = results.flatMap((r, i) => r.pending.map((p) => ({ file: files[i], ...p })));

if (asJson) {
  console.log(JSON.stringify({ findings, pending, hosts: [...new Set(results.flatMap((r) => r.hosts))].sort() }, null, 2));
} else {
  for (const f of findings) console.log(`${f.file}:${f.line}  ${f.level.toUpperCase()}  ${f.rule}  ${f.message}`);
  const hosts = [...new Set(results.flatMap((r) => r.hosts))].sort();
  if (hosts.length) console.log(`\nExternal domains linked (each should be the provider's own or one the partner gave you): ${hosts.join(', ')}`);
  if (pending.length) {
    console.log('\nLinks that resolve only after LiveKit releases the plugin (check the pattern, not the link):');
    for (const p of pending) console.log(`${p.file}:${p.line}  ${p.url}`);
  }
  const errors = findings.filter((f) => f.level === 'error').length;
  console.log(`\n${errors} error(s), ${findings.length - errors} warning(s)`);
}
process.exit(findings.some((f) => f.level === 'error') ? 1 : 0);
