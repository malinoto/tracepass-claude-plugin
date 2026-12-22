---
name: dpp-law-changes
description: Report what changed in EU Digital Product Passport law and standards for the user's product categories since a date, using the TracePass DPP Assistant. Use for "what's new", "what changed since last month", "has the act for X been adopted", or a regular catch-up on DPP rules.
---

# What changed in DPP law

Uses `what_changed` from the TracePass DPP Assistant. Follow the answer rules in the
`dpp-assistant` skill.

## Steps

1. **Categories:** use the ones the user names. Otherwise leave them out, and the tool
   uses the categories saved in the company profile. If the profile has none, ask which
   categories to cover (and offer to save them with `update_profile` if the user agrees).
2. **Period:** pass `since` (an ISO date) when the user names one. Otherwise leave it out;
   the tool looks back from the last time this account asked.
3. **Present the result grouped by category,** newest first. Keep each item's date,
   citation and status label exactly as returned. An item marked "Planned, not law yet"
   is an upcoming change, not an obligation in force: keep the label at the start of the
   line.
4. **Nothing returned** means the tool records no change for those categories in that
   period. Say exactly that; do not fill the gap with news from elsewhere.
5. **Close with** the Sources list and the disclaimer from the result. Offer to re-check a
   product's scope (`scope_check`) when a change affects one the user has named.
