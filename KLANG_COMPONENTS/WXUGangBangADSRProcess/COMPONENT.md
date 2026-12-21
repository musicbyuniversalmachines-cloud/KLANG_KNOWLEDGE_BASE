# ADSR PROCESS — component knowledge

Shape a triggered control envelope for external instrument parameters.

Source-derived user-facing model and view review, 2026-12-21; verified original model .h/.m pairs from comprehensive private snapshot 2026-12-21_01, with selected dependencies. Not runtime/hardware validation.

## Initial state

![ADSR PROCESS — DARK_MODE as added](../../KLANG_IMAGES/WXUTimeLineADSRProcessView/01.png)

- Envelope rises to a peak then descends through multiple points
- ×1 selected; parameter values not shown in MASTER

### Source-derived defaults

- Constructor: sustain off, rate 1, range −1 to +1, range transpose 0; continuous and loop mode off. Saved envelope data may override the graph.

## Controls and properties

- Editable multi-stage envelope graph
- Range 1, Range 2 and Range Transpose sliders
- Sustain toggle; material selection and scope/plotter
- Duration stretch ×1–×8
- Sustain On; rate/cycles, range controls and duration/fire-rate properties in Inspector.

[Common Timeline interface](../../KLANG_FAMILIES/TIMELINE_COMMON_INTERFACE.md).

## Inputs

- Visible named inputs: Cycles, Range 1, Range 2, Range Transpose, Range Ceiling, Range Floor
- Duration stretch input when exposed

## Outputs

- One process-value output (nominal bipolar −1 to +1) and one default module-event destination; forward trigger at accepted start.

## Behaviour

- Trigger-driven start, active-state and every-N-trigger gating; duration stretch, optional custom duration and trigger extensions can alter the process scheduling.
- Parametrix is triggered at process start; a scheduler tick generates the value stream. Output values are passed through component-specific shaping and routing.
- The graph defines a multi-stage control envelope, not audio DSP. A trigger starts the calculator using the scheduled duration; the calculator advances across envelope stages and maps the value to the configured range.
- With sustain enabled the calculator holds its current value at the sustain stage; trigger-off advances toward release (an early release can jump to the final stage from the current value). Completion mode and sustain are mutually exclusive in the model.
- Process tick applies modifiers, glitches, signal extensions, range shifting and floor/ceiling handling before sending the control value. The process stops at scheduled end or when the envelope calculator finishes.

## Further validation

- Exact stage times depend on envelope material, timing and placement; hardware scaling and live termination/retrigger behavior remain untested.

Verified musical patch examples remain pending.
