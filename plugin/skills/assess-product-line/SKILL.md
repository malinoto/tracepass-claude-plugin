---
name: assess-product-line
description: Go through a list of products (a product line, a catalogue, a spreadsheet the user pastes or uploads) and show, for each, whether its product type needs an EU Digital Product Passport, from when, under which act, and what the passport must contain. Use when the user asks "which of our products need a DPP", "assess my product line", or shares several products at once.
---

# Assess a product line

Uses the TracePass DPP Assistant tools. Follow the answer rules in the `dpp-assistant`
skill: facts only from tool results, product-type phrasing, citations and the disclaimer
kept.

## Steps

1. **Collect the list.** Take the products from the user's message or file: name, what it
   is, and any facts already given (capacity, use, market). Read `get_profile` for the
   company's role and markets; if they are missing, ask once for the role and markets
   that apply to the whole list.
2. **Group before you check.** Map each product to a category key the tools accept.
   Products with the same category and the same relevant facts share one check; say which
   products you grouped.
3. **Check scope per group** with `scope_check` (category, role, the facts, and when the
   product is or will be placed on the market if known). When the result asks for a
   missing fact, collect all such questions across the groups and ask them in one message,
   then re-run only the affected checks.
4. **Fields for the groups that need a passport.** Call `required_fields` once per
   category (and battery sub-type). Give the summary per group of fields, not every field,
   unless the user asks.
5. **Present one table:**

   | Product(s) | Passport needed? | From | Act and article | Field groups |
   |---|---|---|---|---|

   Use the tool's own status words ("yes", "no", "depends on …", "Planned, not law yet").
   Leave "From" empty when the tool gives no date; never estimate one.
6. **Close with** the Sources list and the disclaimer from the tool results, then offer the
   next steps that fit: save the products to the profile (`update_profile`, only if the
   user agrees), create draft passports (`prepare-draft-passport` skill), or registry
   guidance (`eu-registry-registration` skill).

## Limits

Each tool call counts toward the company's daily answer cap. For a long list, check the
groups, not every product, and tell the user how many checks the list needs before
running more than about twenty.
