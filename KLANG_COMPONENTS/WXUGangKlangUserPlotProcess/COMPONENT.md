# WAVE TABLE PROCESS — first-pass component knowledge

Timeline process for editable user-defined waveform/control-curve material.

First-pass user-facing Timeline view source and authentic DARK_MODE MASTER review, 2026-12-21. Registered model implementation not reviewed; interface/visual knowledge only and tentative purpose, not live runtime QA.

## Initial state

![WAVE TABLE PROCESS — DARK_MODE as added](../../KLANG_IMAGES/WXUTimeLineUserPlotProcessView/01.png)

- Flat horizontal curve in MASTER
- ×1 selected; shape tabs present; numeric parameter defaults not shown

## Controls and properties

- Edit button; plot editor
- Shape tabs Draw, Soft, Line, Exp, Log, Smt, Inc, Dec
- Phase and Transpose sliders; Range 1 and Range 2
- Sustain toggle and wavefold button
- Duration stretch ×1–×8

See [common Timeline controls](../../KLANG_FAMILIES/TIMELINE_COMMON_INTERFACE.md) for shared features; specific component controls take precedence.

## Inputs

- Visible inputs: Cycles, Range 1, Range 2, Range Transpose, Range Ceiling, Range Floor, Phase, Sustain Start, Sustain End, Sustain Rate
- Duration stretch input when exposed

## Outputs

- Timeline process connector areas; exact output stream count and hardware mapping require model review

## Behaviour

- The curve editor binds to the process's curve model; shape modes, phase, sustain-region controls and wavefold availability are exposed.
- This supports designing a control trajectory for Timeline use; exact traversal and mapping behaviour require the registered process model.

## Further validation

- Registered model implementation was not found; exact sustain timing, phase units, wavefold algorithm and output routing remain unverified.

Musical patch examples and runtime verification remain pending. Do not infer unsupported defaults, routing, connector meanings or other display modes.
