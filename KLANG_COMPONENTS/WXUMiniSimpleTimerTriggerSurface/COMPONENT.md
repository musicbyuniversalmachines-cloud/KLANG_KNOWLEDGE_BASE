# Simple Trigger — first-pass component knowledge

Millisecond-based repeating trigger source.

First-pass user-facing class source and authentic DARK_MODE MASTER review, 2026-12-21. Source-derived and screenshot-observed knowledge, not live runtime QA.

## Initial state

![Simple Trigger — DARK_MODE as added](../../KLANG_IMAGES/WXUMiniSimpleTimerTriggerSurface/04.png)

- 1000 ms
- Minimum 1 ms and quantisation 1 ms in source initializer

## Controls and properties

- Editable rate in milliseconds
- Activation control
- Rate, minimum rate and quantisation settings in inspector

See [common Surface controls](../../KLANG_FAMILIES/SURFACE_COMMON_INTERFACE.md) for shared features; specific component controls take precedence.

## Inputs

- Master playback starts timer scheduling
- Rate and activation settings; reset chaining where enabled

## Outputs

- One primary trigger output; no declared numeric value outputs

## Behaviour

- While enabled, each millisecond timer tick issues a trigger and schedules its off event.
- The selected interval also supplies the initial duration passed through common duration processing. Changing rate updates scheduling.

## Further validation

- Timing precision, simultaneous off/on ordering and actual output delivery are not runtime-tested.

Musical patch examples and runtime verification remain pending. Do not infer unsupported defaults, routing, connector meanings or other display modes.
