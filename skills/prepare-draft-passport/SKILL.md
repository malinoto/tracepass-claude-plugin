---
name: prepare-draft-passport
description: Create a draft EU Digital Product Passport in the user's TracePass account with the TracePass DPP Assistant, after confirming the product's category, name and identifiers. Use when the user wants to start a passport, "create a DPP for this product", or moves on from a scope or required-fields answer to doing the work.
---

# Prepare a draft passport

`create_draft_passport` is the assistant's only tool that creates something in the
product data. It makes a **draft**: nothing is published, and nobody outside the user's
company sees it. Publishing stays with a person in the TracePass app.

## Steps

1. **Confirm the product** before calling the tool:
   - the category key (map the user's words to one the tool accepts and say which);
   - the product name;
   - the GTIN (barcode number), which most passport types need; if the user has none, let
     the tool say what happens;
   - the serial number, only if the passport is per unit;
   - for batteries, the sub-type the tool lists.
   Use the facts already in the conversation or the profile; ask only for what is missing.
2. **State what will happen** in one line ("I'll create a draft battery passport for
   <name> in your TracePass account; it won't be published") and call the tool.
   If the user asked to "create and publish", create the draft and say that publishing is
   done by a person in TracePass.
3. **Relay the result** as the tool returns it: where to find the draft, anything it asks
   for (such as a missing identifier) and anything it says about the plan's limits.
4. **Point to the next step in the app:** the user fills or imports the remaining fields
   there (TracePass can suggest values from the user's documents for a person to approve),
   then a person reviews and publishes.

## Never

- Never claim the passport is published, complete or compliant.
- Never create several drafts without the user confirming the list first.
- Never invent a GTIN, serial number or other identifier.
