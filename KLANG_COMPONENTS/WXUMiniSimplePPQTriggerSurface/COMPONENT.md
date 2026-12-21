# Simple Pulse — first-pass component knowledge

Clock-synchronised trigger source with a selectable timing division.

First-pass user-facing class source and authentic DARK_MODE MASTER review, 2026-12-21. Source-derived and screenshot-observed knowledge, not live runtime QA.

## Initial state

![Simple Pulse — DARK_MODE as added](../../KLANG_IMAGES/WXUMiniSimplePPQTriggerSurface/05.png)

- 16 selected in MASTER

## Controls and properties

- Division selectors 1, 2, 4, 8, 16, 32, 64, 128, 256
- Active-state control

See [common Surface controls](../../KLANG_FAMILIES/SURFACE_COMMON_INTERFACE.md) for shared features; specific component controls take precedence.

## Inputs

- Shared sequencer clock/start where enabled
- Timing division selection

## Outputs

- One primary trigger output; no declared numeric value outputs

## Behaviour

- Each sequence step schedules a KLANG trigger and trigger-off, subject to configured extensions and trigger suppression.
- The division selector determines pulse timing through the shared sequence engine.

## Further validation

- Exact timing conversion for all divisions, clock configuration dependencies and live trigger duration not verified.

Musical patch examples and runtime verification remain pending. Do not infer unsupported defaults, routing, connector meanings or other display modes.
