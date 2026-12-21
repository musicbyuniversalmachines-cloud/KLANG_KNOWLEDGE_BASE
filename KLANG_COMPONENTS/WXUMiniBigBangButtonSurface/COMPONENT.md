# BANG — first-pass component knowledge

Manual or event-driven single trigger with a configurable millisecond duration.

First-pass user-facing class source and authentic DARK_MODE MASTER review, 2026-12-21. Source-derived and screenshot-observed knowledge, not live runtime QA.

## Initial state

![BANG — DARK_MODE as added](../../KLANG_IMAGES/WXUMiniBigBangButtonSurface/01.png)

- 1000 displayed (ms)
- Minimum 10 ms, quantisation 1 ms in source initializer

## Controls and properties

- BANG click area
- Editable millisecond field
- Minimum rate and quantisation rate in the inspector
- Shared trigger pitch/velocity and duration controls where exposed

See [common Surface controls](../../KLANG_FAMILIES/SURFACE_COMMON_INTERFACE.md) for shared features; specific component controls take precedence.

## Inputs

- Manual click or incoming KLANG trigger

## Outputs

- One primary trigger output; no declared numeric value outputs

## Behaviour

- Clicking BANG or receiving a trigger invokes a single event and schedules its trigger-off.
- The millisecond setting supplies the starting duration; common duration processing and configured extensions can affect it.
- Control-click is reserved for moving the surface rather than firing BANG.

## Further validation

- Exact interaction of extension timing and custom duration settings remains to be tested.

Musical patch examples and runtime verification remain pending. Do not infer unsupported defaults, routing, connector meanings or other display modes.
