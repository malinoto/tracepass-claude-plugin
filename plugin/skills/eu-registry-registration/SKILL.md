---
name: eu-registry-registration
description: Explain how a product's Digital Product Passport is registered in the EU DPP Registry, and the technical side around it (identifiers, QR codes and other data carriers, data formats and standards, where passport data is kept, who may access it), using the TracePass DPP Assistant. Use for questions like "how do we register our battery passports", "which identifier do we need", "what goes in the QR code".
---

# EU DPP Registry and the technical side

Uses `registry_guidance` from the TracePass DPP Assistant. Follow the answer rules in
the `dpp-assistant` skill.

## Steps

1. **Pick the topic** the question is about and call `registry_guidance` with it:
   `registration`, `identifiers`, `data_carrier`, `data_format`, `standards`,
   `where_created` or `access`. Pass the category (for example `battery`) when the
   question is about one product type. A question that spans topics gets one call per
   topic.
2. **Questions about who owes the passport,** who keeps it or who may hand it off are
   scope questions: use `scope_check` for those, not this tool.
3. **Answer from the result.** Each point carries the date of its source; keep it, so
   the user sees how current the point is. Keep every citation, status label and the
   disclaimer.
4. **Registration is the economic operator's own act.** Explain the routes exactly as the
   tool lists them. Do not describe any provider, TracePass included, as registering on
   the operator's behalf, and do not rank providers.

## Next steps to offer

- The passport content the registry expects: `required_fields`.
- A draft passport to start from: the `prepare-draft-passport` skill.
