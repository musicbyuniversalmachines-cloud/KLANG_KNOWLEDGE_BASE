# TURBULENT IMPULSE — first-pass component knowledge

Timeline excitable control process with a turbulent/chaotic visualisation variant.

First-pass user-facing Timeline view source and authentic DARK_MODE MASTER review, 2026-12-21. Registered model implementation not reviewed; interface/visual knowledge only and tentative purpose, not live runtime QA.

## Initial state

![TURBULENT IMPULSE — DARK_MODE as added](../../KLANG_IMAGES/WXUTimeLineBopImpulseProcessView/01.png)

- Plot area with crossed axes; third display selector highlighted
- ×1 selected; exact numeric property defaults not displayed

## Controls and properties

- Simulation/plot view selector (membrane, energy field, and Lorenz where supported)
- Range 1, Range 2 and Range Transpose sliders
- Duration stretch ×1–×8

See [common Timeline controls](../../KLANG_FAMILIES/TIMELINE_COMMON_INTERFACE.md) for shared features; specific component controls take precedence.

## Inputs

- Visible inputs: Range 1, Range 2, Range Transpose, Range Ceiling, Range Floor, Tension, Damping, Pressure, Radial, Turbulence
- Duration stretch input when exposed

## Outputs

- Timeline process connector areas; generated value stream count and CV/MIDI routing require model review

## Behaviour

- The dedicated view inherits the Impulse interface and supports a Lorenz-style display for compatible chaotic models, alongside membrane and energy-field views.
- Named tension, damping, pressure, radial and turbulence parameters are available as controls; their exact dynamic equations and response remain unverified.

## Further validation

- Registered model implementation was not found; excitation, evolution, reset and signal-output behaviour need model review. Visual mode is not proof of the mathematical output.

Musical patch examples and runtime verification remain pending. Do not infer unsupported defaults, routing, connector meanings or other display modes.
