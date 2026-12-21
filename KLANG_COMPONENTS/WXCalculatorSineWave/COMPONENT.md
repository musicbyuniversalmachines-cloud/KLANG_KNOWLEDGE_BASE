# SINE — first-pass component knowledge

Timeline sine-wave morpher for cyclic control material.

First-pass user-facing Timeline view source and authentic DARK_MODE MASTER review, 2026-12-21. Registered model implementation not reviewed; interface/visual knowledge only and tentative purpose, not live runtime QA.

## Initial state

![SINE — DARK_MODE as added](../../KLANG_IMAGES/WXUTimeLineProcessMorphBaseView/02.png)

- One sine cycle displayed in MASTER; ×1 selected
- No numeric parameter defaults asserted

## Controls and properties

- Sine waveform preview
- Calculator selector where exposed by generic morpher view
- Duration stretch ×1–×8; range and cycle properties through input section
- Module-event/FH-2 connection controls when exposed

See [common Timeline controls](../../KLANG_FAMILIES/TIMELINE_COMMON_INTERFACE.md) for shared features; specific component controls take precedence.

## Inputs

- Visible inputs: Cycles, Degree 1, Degree 2, Range 1, Range 2, Range Transpose, Range Ceiling, Range Floor, Lo Fi Level

## Outputs

- Generic morpher view provides value outputs and module-event/FH-2 connection; forward trigger is conditional on model support. Exact sine-specific topology needs model review.

## Behaviour

- The registered Sine Wave is bound to the generic Timeline morpher view by owner confirmation.
- The plot visualises the selected morpher; visible cycle/range controls concern the control signal over time.

## Further validation

- Sine model implementation not found; exact formula, phase meaning of Degree 1/2, sample timing, Lo Fi Level behaviour and output configuration remain unverified.

Musical patch examples and runtime verification remain pending. Do not infer unsupported defaults, routing, connector meanings or other display modes.
