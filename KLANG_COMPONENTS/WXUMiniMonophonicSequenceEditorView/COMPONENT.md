# Pitch Sequence — first-pass component knowledge

Step-wise pitched note pattern editor.

First-pass user-facing source and authentic DARK_MODE MASTER review, 2026-12-21. Source-derived and screenshot-observed knowledge; not runtime QA or release certification.

## Initial state

![Pitch Sequence — DARK_MODE as added](../../KLANG_IMAGES/WXUMiniMonophonicSequenceEditorView/05.png)

- 16 steps
- Octave 2
- One octave / 12 pitch rows
- One bank
- No programmed notes in MASTER

## Controls and properties

- Pitch-grid editing
- Octave selector
- Step count and octave span
- Key/scale controls
- Transpose, Center and Size inspector controls
- Shift editing of note duration

See [common Surface controls](../../KLANG_FAMILIES/SURFACE_COMMON_INTERFACE.md) for shared features; not every Surface exposes every control.

## Inputs

- Sequence clock/start controls where enabled
- Pitch-grid input; key, scale and transpose settings

## Outputs

- One primary note trigger
- One declared pitch value output
- Loop and sequence tick trigger functions

## Behaviour

- Grid hits produce note events at the selected pitch; note-duration and tuplet handling are present.
- Pitch is sent as a value separately from the note trigger.

## Further validation

- A second value-send attempt appears in the source although only one value output is declared; do not document a separate velocity output until runtime confirmed.

Musical patch examples and runtime verification remain pending. Do not infer unsupported defaults, routing, connector meanings or other display modes.
