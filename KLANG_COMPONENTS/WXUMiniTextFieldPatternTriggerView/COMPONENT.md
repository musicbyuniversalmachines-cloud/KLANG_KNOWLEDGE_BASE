# Text Trigger — first-pass component knowledge

Text-driven multi-field rhythmic trigger sequencer.

First-pass user-facing source and authentic DARK_MODE MASTER review, 2026-12-21. Source-derived and screenshot-observed knowledge; not runtime QA or release certification.

## Initial state

![Text Trigger — DARK_MODE as added](../../KLANG_IMAGES/WXUMiniTextFieldPatternTriggerView/04.png)

- First text field X-x-
- One active field; four available in model
- Bipolar output mapping off initially

## Controls and properties

- Editable text fields
- Font selector and command insertion
- Number Fields / active fields
- Reset Mode On and Can Loop In Reset Mode
- Map output to +/- 1.0
- Common sequence timing controls

See [common Surface controls](../../KLANG_FAMILIES/SURFACE_COMMON_INTERFACE.md) for shared features; not every Surface exposes every control.

## Inputs

- Sequence clock/start and optional reset triggers
- Text patterns and embedded commands

## Outputs

- Primary triggers per configured track
- Four declared value outputs (individual meanings not yet confirmed)
- Loop and sequence tick trigger functions

## Behaviour

- Each tick interprets active text fields to generate rhythmic events and update pitch, velocity and hit multiplication.
- Reset mode can control looping; command-entry UI supports embedded text commands.

## Further validation

- Exact text-symbol grammar, commands and four output labels require sequence-model review; do not infer X/x meanings from typography alone.

Musical patch examples and runtime verification remain pending. Do not infer unsupported defaults, routing, connector meanings or other display modes.
