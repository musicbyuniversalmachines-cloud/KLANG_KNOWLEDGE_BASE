# 1V/OCT + ADSR — first-pass component knowledge

Timeline envelope process combining pitch and ADSR/VCA control connections.

First-pass user-facing Timeline view source and authentic DARK_MODE MASTER review, 2026-12-21. Registered model implementation not reviewed; interface/visual knowledge only and tentative purpose, not live runtime QA.

## Initial state

![1V/OCT + ADSR — DARK_MODE as added](../../KLANG_IMAGES/WXUTimeLineOneVoltADSRProcessView/01.png)

- Initial breakpoint envelope rises then descends
- ×1 selected; numeric values not displayed

## Controls and properties

- Inherits editable multi-stage envelope, range and sustain controls
- Duration stretch ×1–×8
- Two separate module-event connection areas

See [common Timeline controls](../../KLANG_FAMILIES/TIMELINE_COMMON_INTERFACE.md) for shared features; specific component controls take precedence.

## Inputs

- Visible inputs: Cycles, Range 1, Range 2, Range Transpose, Range Ceiling, Range Floor, Pitch Transpose
- Duration stretch input where exposed

## Outputs

- Two separate module events (pitch and VCA) and two value-output positions (pitch and process value), confirmed in view layout

## Behaviour

- The dedicated view extends ordinary ADSR and keeps pitch and VCA module connections separate.
- Designed for combining pitched and envelope-controlled material in a hybrid setup; exact pitch-to-CV conversion, event timing and hardware mapping require the model.

## Further validation

- Registered model implementation was not found; calibration, pitch range, actual CV assignments and sustain/release behaviour are not verified.

Musical patch examples and runtime verification remain pending. Do not infer unsupported defaults, routing, connector meanings or other display modes.
