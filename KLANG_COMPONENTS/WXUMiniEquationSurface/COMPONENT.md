# Equation — first-pass component knowledge

Mathematical trajectory generator with multiple derived values.

First-pass user-facing source and authentic DARK_MODE MASTER review, 2026-12-21. Source-derived and screenshot-observed knowledge; not runtime QA or release certification.

## Initial state

![Equation — DARK_MODE as added](../../KLANG_IMAGES/WXUMiniEquationSurface/06.png)

- Circle is owner-confirmed initial equation
- Time Δ 0.050
- Pitch and Volume ranges 0–127
- Displayed derived functions Radius, Sum, Product

## Controls and properties

- Equation selector
- Three derived-output function selectors
- XY trajectory plot
- Time Δ control and reset
- Pitch and Volume min/max ranges
- Inspector output mappings for Pitch, Volume and Duration

See [common Surface controls](../../KLANG_FAMILIES/SURFACE_COMMON_INTERFACE.md) for shared features; not every Surface exposes every control.

## Inputs

- Sequence clock/start controls where enabled
- Equation, time increment and output selection/range controls

## Outputs

- One primary trigger
- Six values: X, Y, Z and three selectable derived functions

## Behaviour

- Each tick advances equation time by Time Δ and wraps at the equation period.
- Selected equation outputs can map event pitch and velocity into their chosen ranges and scale duration; unmapped fields retain incoming/default event values.

## Further validation

- Other equations and derived functions not exhaustively enumerated.
- XY Lissajous is a general variant, not the initial state.

Musical patch examples and runtime verification remain pending. Do not infer unsupported defaults, routing, connector meanings or other display modes.
