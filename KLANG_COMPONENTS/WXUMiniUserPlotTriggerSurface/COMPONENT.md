# Slow Wave — first-pass component knowledge

User-defined curve/wavetable used as clocked control material.

First-pass user-facing source and authentic DARK_MODE MASTER review, 2026-12-21. Source-derived and screenshot-observed knowledge; not runtime QA or release certification.

## Initial state

![Slow Wave — DARK_MODE as added](../../KLANG_IMAGES/WXUMiniUserPlotTriggerSurface/07.png)

- Step size 1
- Length 256 observed in MASTER
- Dynamic position 0 in constructor

## Controls and properties

- Edit button opens waveform editing
- Step size and length fields
- Waveform preview
- Dynamic Position inspector control
- Common sequence timing controls

See [common Surface controls](../../KLANG_FAMILIES/SURFACE_COMMON_INTERFACE.md) for shared features; not every Surface exposes every control.

## Inputs

- Sequence clock/start controls where enabled
- Curve editing, step size, length and dynamic position inputs

## Outputs

- One primary trigger
- One value output (0–127 nominal)
- Loop trigger function

## Behaviour

- The sequence traverses the editable waveform and outputs a mapped sample on each step.
- Generated value may be used for event pitch or velocity.

## Further validation

- Exact curve editor gestures, waveform presets and length constraints not exhaustively reviewed.

Musical patch examples and runtime verification remain pending. Do not infer unsupported defaults, routing, connector meanings or other display modes.
