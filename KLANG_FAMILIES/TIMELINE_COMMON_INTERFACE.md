# Common Timeline interface — first pass

User-facing shared interface knowledge reviewed 21 December 2026 against six registered Timeline model-to-view bindings, their DARK_MODE MASTER captures and archived view source. This is view-derived knowledge; it is not a complete Timeline runtime specification. Individual model behaviour, connector counts and parameter mappings must be verified independently.

## Controls and connections

- The six reviewed Timeline panels show a duration stretch strip ×1 to ×8 with ×1 selected in their as-added captures. View source confirms duration stretch controls and, where present, a duration stretch input connection. Exact real-time and PPQ conversion depends on the model and timing configuration; do not assume Surface clock stepping semantics.
- The lower input area lists available named model parameters. Use each component's master and interface record for its exact set. Range 1, Range 2, Range Transpose, Range Ceiling and Range Floor appear on all six reviewed panels; this is not a claim that every Timeline component exposes them.
- Some editors support a graphical material view, scope display, editable curves and/or simulation renders. Display mode changes presentation; do not infer signal-processing changes merely from a different plot.
- Value output, trigger output and module-event/CV connections have different roles. The generic morpher view provides module-event and FH-2 connection UI, and the dedicated 1V/OCT + ADSR view separates pitch and VCA module events. Exact output topology and hardware mapping remain model-specific.
- Timeline models and Surface sequencers are distinct registration families. Shared-looking controls or plots do not establish identical ticking, event timing or signal output behaviour.

## Evidence boundary

DARK_MODE MASTER captures establish observed initial presentation, not all property defaults. All six registered model implementations were subsequently recovered from the comprehensive private source snapshot on 21 December 2026. Component records now distinguish actual model behaviour from visual observations. Runtime timing, CV calibration and verified patches still require testing.

## Model-backed family distinctions

- Five reviewed processes directly derive from WXUGangBangProcess; Sine derives from WXCalculatorBasic via the morpher family. Do not infer a common scheduler implementation from appearance alone.
- ADSR and 1V/OCT + ADSR share a multi-slope envelope calculator; the latter separates pitch-at-trigger and VCA envelope routing.
- Impulse and Turbulent Impulse share an impact-driven architecture but have distinct excitation models. Their cessation follows excitation completion rather than just duration.
- Wavetable traverses a stored/drawn control curve, with a bounded back-and-forth sustain region; Sine evaluates a degree-defined mathematical curve. These are control signals, not internal audio synthesis.
