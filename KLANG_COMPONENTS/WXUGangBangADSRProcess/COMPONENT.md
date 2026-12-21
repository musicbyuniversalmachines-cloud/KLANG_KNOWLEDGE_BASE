# ADSR PROCESS — first-pass component knowledge

Timeline envelope editor/process for shaping control material over time.

First-pass user-facing Timeline view source and authentic DARK_MODE MASTER review, 2026-12-21. Registered model implementation not reviewed; interface/visual knowledge only and tentative purpose, not live runtime QA.

## Initial state

![ADSR PROCESS — DARK_MODE as added](../../KLANG_IMAGES/WXUTimeLineADSRProcessView/01.png)

- Envelope rises to a peak then descends through multiple points
- ×1 selected; parameter values not shown in MASTER

## Controls and properties

- Editable multi-stage envelope graph
- Range 1, Range 2 and Range Transpose sliders
- Sustain toggle; material selection and scope/plotter
- Duration stretch ×1–×8

See [common Timeline controls](../../KLANG_FAMILIES/TIMELINE_COMMON_INTERFACE.md) for shared features; specific component controls take precedence.

## Inputs

- Visible named inputs: Cycles, Range 1, Range 2, Range Transpose, Range Ceiling, Range Floor
- Duration stretch input when exposed

## Outputs

- Process value and module-event connection areas; exact stream count, output ranges and routing require model review

## Behaviour

- The view binds the envelope editor to the ADSR calculator model and exposes envelope transformations and sustain controls.
- Enables shaping control values across a Timeline process; underlying event start, stage interpolation and timing still need source verification.

## Further validation

- Registered model implementation was not available from searched sources; stage semantics, exact defaults and actual output routing remain unverified.

Musical patch examples and runtime verification remain pending. Do not infer unsupported defaults, routing, connector meanings or other display modes.
