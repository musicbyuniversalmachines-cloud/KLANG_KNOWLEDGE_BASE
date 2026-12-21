# Generator — first-pass component knowledge

Clocked mathematical value generator.

First-pass user-facing source and authentic DARK_MODE MASTER review, 2026-12-21. Source-derived and screenshot-observed knowledge; not runtime QA or release certification.

## Initial state

![Generator — DARK_MODE as added](../../KLANG_IMAGES/WXUMiniCalculatorSurfaceView/07.png)

- Sine Wave selected in MASTER
- Calculator selector begins at index 0

## Controls and properties

- Generator type selector
- Waveform preview
- Cycles inspector control
- Calculator-specific parameters depend on selected type
- Common sequence timing controls

See [common Surface controls](../../KLANG_FAMILIES/SURFACE_COMMON_INTERFACE.md) for shared features; not every Surface exposes every control.

## Inputs

- Sequence clock/start controls where enabled
- Calculator-specific parameter inputs

## Outputs

- One primary trigger
- One generated value output (0–127 nominal)
- Loop trigger function

## Behaviour

- Each tick samples the selected generator, applies configured signal/glitch processing and maps the result to a MIDI-range value.
- Generated value can be used for event pitch or velocity through shared controls.

## Further validation

- Complete generator type list and per-type parameters require calculator model review.

Musical patch examples and runtime verification remain pending. Do not infer unsupported defaults, routing, connector meanings or other display modes.
