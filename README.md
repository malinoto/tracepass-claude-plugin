# TracePass DPP Assistant for Claude

Answers about EU Digital Product Passports (DPP), with the article of EU law behind each
answer, and draft passports in your TracePass account. The plugin is in
[`plugin/`](plugin/): its [README](plugin/README.md) says what it does, what it sends where,
and its limits.

## Install

In Claude, add the plugin from the directory. In Claude Code you can also add this
repository as a marketplace:

```
/plugin marketplace add malinoto/tracepass-claude-plugin
/plugin install tracepass-dpp-assistant@tracepass
```

## This repository

- `plugin/` is the plugin itself: the connector declaration and five skills, Markdown and
  JSON only.
- `.claude-plugin/marketplace.json` makes the repository a plugin marketplace.
- `tests/check.mjs` checks the plugin's structure (`node tests/check.mjs`) and, with
  `--live`, compares it with the live connector. CI runs both on every push and daily.
- `assets/icon.png` is the listing icon.

## Licence

Apache License 2.0. See [LICENSE](LICENSE).
