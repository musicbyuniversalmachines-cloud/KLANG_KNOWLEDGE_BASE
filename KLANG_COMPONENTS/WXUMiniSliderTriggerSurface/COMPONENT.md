# Slider Trigger — first-pass component knowledge

Column-based numeric sequence editor.

First-pass user-facing source and authentic DARK_MODE MASTER review, 2026-12-21. Source-derived and screenshot-observed knowledge; not runtime QA or release certification.

## Initial state

![Slider Trigger — DARK_MODE as added](../../KLANG_IMAGES/WXUMiniSliderTriggerSurface/06.png)

- 16 columns
- 16 levels
- Starting model value 4 per column

## Controls and properties

- Grid of editable slider columns
- Column count and vertical resolution fields
- Common sequence timing controls

See [common Surface controls](../../KLANG_FAMILIES/SURFACE_COMMON_INTERFACE.md) for shared features; not every Surface exposes every control.

## Inputs

- Sequence clock/start controls where enabled
- Slider-column values; column count 1–64; vertical resolution 8–32

## Outputs

- One primary trigger
- One nominal MIDI-range value output
- Loop trigger function

## Behaviour

- Designed to step through a numeric slider sequence.
- Generated pitch/velocity routing is available, but correspondence between slider heights and dispatched values is awaiting QA.

## Further validation

- Output correspondence is not confirmed for the supplied development revision; do not present slider-following output as runtime-verified.

Musical patch examples and runtime verification remain pending. Do not infer unsupported defaults, routing, connector meanings or other display modes.
