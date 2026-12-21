# 1V/OCT + ADSR — component knowledge

Coordinate a triggered pitch control and a time-varying amplitude/control envelope for a hybrid modular voice.

Source-derived user-facing model and view review, 2026-12-21; verified original model .h/.m pairs from comprehensive private snapshot 2026-12-21_01, with selected dependencies. Not runtime/hardware validation.

## Initial state

![1V/OCT + ADSR — DARK_MODE as added](../../KLANG_IMAGES/WXUTimeLineOneVoltADSRProcessView/01.png)

- Initial breakpoint envelope rises then descends
- ×1 selected; numeric values not displayed

### Source-derived defaults

- Constructor: pitch transpose 0 semitones; range −1 to +1; rate 1; range transpose 0; sustain and continuous mode off.

## Controls and properties

- Inherits editable multi-stage envelope, range and sustain controls
- Duration stretch ×1–×8
- Two separate module-event connection areas
- Pitch Transpose −72 to +72 semitones, integer step, Parametrix-enabled; sustain and inherited range/duration controls.

[Common Timeline interface](../../KLANG_FAMILIES/TIMELINE_COMMON_INTERFACE.md).

## Inputs

- Visible inputs: Cycles, Range 1, Range 2, Range Transpose, Range Ceiling, Range Floor, Pitch Transpose
- Duration stretch input where exposed

## Outputs

- Two declared value outputs: Pitch and ADSR. Two separate module events: pitch (FH-2 type by default) and VCA (default module type). Pitch module receives incoming pitch plus transpose at trigger; ADSR output and VCA module receive envelope values on ticks. Forward trigger supported.

## Behaviour

- Trigger-driven start, active-state and every-N-trigger gating; duration stretch, optional custom duration and trigger extensions can alter the process scheduling.
- Parametrix is triggered at process start; a scheduler tick generates the value stream. Output values are passed through component-specific shaping and routing.
- The graph defines a multi-stage control envelope, not audio DSP. A trigger starts the calculator using the scheduled duration; the calculator advances across envelope stages and maps the value to the configured range.
- With sustain enabled the calculator holds its current value at the sustain stage; trigger-off advances toward release (an early release can jump to the final stage from the current value). Completion mode and sustain are mutually exclusive in the model.
- Process tick applies modifiers, glitches, signal extensions, range shifting and floor/ceiling handling before sending the control value. The process stops at scheduled end or when the envelope calculator finishes.
- This variant sends the note-derived pitch at trigger start separately from the evolving ADSR stream. It does not synthesize audio or itself establish a physical voltage calibration.

## Further validation

- Pitch value connector is declared, but its exact per-trigger delivery is not established by the reviewed method; do not assume the same behavior as the module output. Verify duplicate forward-trigger calls, loop completion and CV calibration in running build.

Verified musical patch examples remain pending.
