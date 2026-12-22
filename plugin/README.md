# TracePass DPP Assistant for Claude

Answers about EU Digital Product Passports (DPP), with the sources behind each answer
named. Ask whether a product type needs a passport and from when, which fields the
passport must carry and who holds each one, how passports are registered in the EU DPP
Registry, which identifiers and data carriers to use, and what changed in the law for your
product categories. When you are ready, the same connection creates a **draft** passport
in your TracePass account. It never publishes anything.

Answers are regulatory information about a product type, not legal advice. Every answer
names its sources and carries a disclaimer.

## What is in this plugin

- **The TracePass DPP Assistant connector**, a remote MCP server at
  `https://ai.tracepass.eu/compliance/mcp`. It holds the rules; this plugin holds none.
- **Five skills** that guide Claude through the common tasks:

| Skill | What it does |
|---|---|
| `dpp-assistant` | The answer rules and a short company profile on first use |
| `assess-product-line` | Checks a list of products and returns one table: passport needed, from when, under which act, which fields |
| `prepare-draft-passport` | Confirms the product's details and creates a draft passport in your TracePass account |
| `eu-registry-registration` | Explains EU DPP Registry registration, identifiers, data carriers, data formats and access |
| `dpp-law-changes` | Reports what changed in the law and standards for your categories since a date |

## What it can change

Most tools only read. These act in your own TracePass account, and only when you ask:

- **Create** (`create_draft_passport`): adds a product and a draft passport for it. The
  assistant never publishes; a person in your company publishes the draft in TracePass.
- **Save or correct** (`update_profile`): saves or overwrites the company facts it keeps to
  tailor answers (role, product categories, markets).
- **Delete** (`delete_profile`): deletes all of those company facts. It cannot be undone.
- **Send** (`report_answer`): sends your report of a wrong or unclear answer to the
  TracePass team for review.

It never publishes, pays, or changes who can access anything.

## Install

In Claude, add the plugin from the directory. In Claude Code you can also add this
repository as a marketplace:

```
/plugin marketplace add malinoto/tracepass-claude-plugin
/plugin install tracepass-dpp-assistant@tracepass
```

The first time a tool runs, Claude asks you to sign in to TracePass. A free account is
enough; it needs a verified email address. No API key is needed.

## Example prompts

- "Does an industrial battery we import need a digital product passport, and from when?"
- "Which fields does an EV battery passport need?"
- "Here is our product list. Which of these need a DPP?"
- "How do we register our battery passports in the EU DPP Registry?"
- "What changed in DPP rules for textiles since September?"
- "Create a draft passport for our Home Battery 10."

## What is sent where

This plugin runs no code on your computer. It only declares the connector above.

- **To TracePass (`ai.tracepass.eu`):** the questions Claude passes to the tools and the
  product facts you give in them. TracePass keeps a log of which rules and fields each
  answer used, not the values you gave, for 400 days.
- **Your company profile** (role, product categories, markets, company size, sales
  channels, data systems, named products) is saved in your TracePass account only when you
  agree to it. It holds company facts, never personal data, and is shared by everyone in
  your TracePass company. Ask Claude to show it (`get_profile`) or delete it
  (`delete_profile`) at any time.
- **Draft passports** you ask for are created in your TracePass account and stay private
  until a person in your company publishes them in TracePass.

Nothing is sent to any other service.

## Limits

About 100 answers a day per TracePass company, and 30 a minute, shared with the TracePass
dashboard and API. Drafts follow your TracePass plan.

## Languages

Answers in English, Bulgarian, German and Italian. Other languages get English answers.

## Links

- Documentation: https://www.tracepass.eu/docs/dpp-assistant
- Privacy policy: https://www.tracepass.eu/privacy
- Terms: https://www.tracepass.eu/terms
- Support: info@tracepass.eu

## Licence

Apache License 2.0. See [LICENSE](LICENSE). The connector is a TracePass service under the
TracePass terms; this licence covers the plugin's own files.
