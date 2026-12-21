# Wool — first-pass component knowledge

Gestural graphic surface that produces control values from a moving trace.

First-pass user-facing source and authentic DARK_MODE MASTER review, 2026-12-21. Source-derived and screenshot-observed knowledge; not runtime QA or release certification.

## Initial state

![Wool — DARK_MODE as added](../../KLANG_IMAGES/WXUMiniWoolView/07.png)

- Auto Pulse on
- Span 100%
- Centre X/Y 50%
- Repeat Chance 10; Repeat Level 10

## Controls and properties

- Interactive wool trace canvas
- Auto Pulse
- Repeat Chance and Repeat Level
- Span Percent and centre X/Y parameters

See [common Surface controls](../../KLANG_FAMILIES/SURFACE_COMMON_INTERFACE.md) for shared features; not every Surface exposes every control.

## Inputs

- Gesture interaction
- Pulse parameters; clock/start where enabled

## Outputs

- One primary trigger
- Seven values: Spread Average, Vector Average, X Spread, Y Spread, X Zonation, Y Zonation, Summation

## Behaviour

- Trace geometry is analysed to produce seven mapped control streams.
- Auto Pulse can animate the trace using span, centre and repetition settings.

## Further validation

- Exact gesture modes and geometric measurement formulas not exhaustively reviewed.

Musical patch examples and runtime verification remain pending. Do not infer unsupported defaults, routing, connector meanings or other display modes.
