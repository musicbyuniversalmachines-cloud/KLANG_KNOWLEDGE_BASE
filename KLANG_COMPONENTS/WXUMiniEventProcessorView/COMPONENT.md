# Processor — first-pass component knowledge

Transforms incoming KLANG trigger events before forwarding.

First-pass user-facing source and authentic DARK_MODE MASTER review, 2026-12-21. Source-derived and screenshot-observed knowledge; not runtime QA or release certification.

## Initial state

![Processor — DARK_MODE as added](../../KLANG_IMAGES/WXUMiniEventProcessorView/05.png)

- Pitch Inversion selected in MASTER
- Axis 60 (0–127)

## Controls and properties

- Process selector
- Process-specific controls; pitch inversion Axis slider/edit field
- Small Presentation
- Show Input Visualiser / Show Output Visualiser
- Optional metadata inheritance

See [common Surface controls](../../KLANG_FAMILIES/SURFACE_COMMON_INTERFACE.md) for shared features; not every Surface exposes every control.

## Inputs

- Incoming KLANG trigger event
- Two normalized parameter modulation inputs; second unused for single-parameter processors

## Outputs

- One processed trigger output
- No separate numeric value outputs

## Behaviour

- Selected processor transforms incoming events and emits the result when active.
- Available definitions: Pitch Inversion (Axis 60), Pitch Modulo (Modulo 12, Base 36), Interval Expansion (Axis 60, Factor 2), Velocity Scaling (Factor 0.5).

## Further validation

- Live hardware and chained-event behaviour not tested.

Musical patch examples and runtime verification remain pending. Do not infer unsupported defaults, routing, connector meanings or other display modes.
