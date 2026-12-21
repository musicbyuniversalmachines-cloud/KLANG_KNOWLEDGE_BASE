# Multi-Stage — first-pass component knowledge

Editable multi-stage envelope used as sequenced modulation material.

First-pass user-facing source and authentic DARK_MODE MASTER review, 2026-12-21. Source-derived and screenshot-observed knowledge; not runtime QA or release certification.

## Initial state

![Multi-Stage — DARK_MODE as added](../../KLANG_IMAGES/WXUMiniADSRTriggerSurface/06.png)

- Step size 1
- Initial envelope visible in MASTER

## Controls and properties

- Multi-stage breakpoint graph
- Step size
- Envelope selection/editing controls
- Common sequence timing controls

See [common Surface controls](../../KLANG_FAMILIES/SURFACE_COMMON_INTERFACE.md) for shared features; not every Surface exposes every control.

## Inputs

- Sequence clock/start controls where enabled
- Envelope points and step size

## Outputs

- One primary trigger
- One nominal MIDI-range value output
- Loop trigger function

## Behaviour

- The interface provides a multi-stage envelope for clocked value generation.
- Generated pitch/velocity routing is available, but envelope-to-output correspondence is awaiting QA.

## Further validation

- Output correspondence is not confirmed for the supplied development revision; do not present envelope-following output as runtime-verified.

Musical patch examples and runtime verification remain pending. Do not infer unsupported defaults, routing, connector meanings or other display modes.
