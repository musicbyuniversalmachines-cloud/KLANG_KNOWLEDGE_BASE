# Common Timeline interface — first pass

User-facing shared interface knowledge reviewed 21 December 2026 against six registered Timeline model-to-view bindings, their DARK_MODE MASTER captures and archived view source. This is view-derived knowledge; it is not a complete Timeline runtime specification. Individual model behaviour, connector counts and parameter mappings must be verified independently.

## Controls and connections

- The six reviewed Timeline panels show a duration stretch strip ×1 to ×8 with ×1 selected in their as-added captures. View source confirms duration stretch controls and, where present, a duration stretch input connection. Exact real-time and PPQ conversion depends on the model and timing configuration; do not assume Surface clock stepping semantics.
- The lower input area lists available named model parameters. Use each component's master and interface record for its exact set. Range 1, Range 2, Range Transpose, Range Ceiling and Range Floor appear on all six reviewed panels; this is not a claim that every Timeline component exposes them.
- Some editors support a graphical material view, scope display, editable curves and/or simulation renders. Display mode changes presentation; do not infer signal-processing changes merely from a different plot.
- Value output, trigger output and module-event/CV connections have different roles. The generic morpher view provides module-event and FH-2 connection UI, and the dedicated 1V/OCT + ADSR view separates pitch and VCA module events. Exact output topology and hardware mapping remain model-specific.
- Timeline models and Surface sequencers are distinct registration families. Shared-looking controls or plots do not establish identical ticking, event timing or signal output behaviour.

## Evidence boundary

DARK_MODE MASTER captures establish observed initial presentation, not all property defaults. The six registered model implementations were not available for this first pass; do not claim runtime timing, modulation ranges, CV calibration, exact mathematical evolution or connector routing without source or hardware verification.
