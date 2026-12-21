# IMPULSE — component knowledge

Generate decaying, excitable control gestures from impacts, useful for responsive parameter movement.

Source-derived user-facing model and view review, 2026-12-21; verified original model .h/.m pairs from comprehensive private snapshot 2026-12-21_01, with selected dependencies. Not runtime/hardware validation.

## Initial state

![IMPULSE — DARK_MODE as added](../../KLANG_IMAGES/WXUTimeLineImpulseProcessView/01.png)

- Dark cellular display; second mode selector highlighted
- ×1 selected; exact numeric property defaults not displayed

### Source-derived defaults

- Process constructor: tension, damping and pressure 0.25; range −1 to +1, rate 1, transpose 0, sustain off. Excitor initialization differs before master play.

## Controls and properties

- Simulation/plot view selector; membrane and energy-field alternatives where supported
- Range 1, Range 2 and Range Transpose sliders
- Duration stretch ×1–×8
- Tension, Damping and Pressure each 0–1; Inspector includes range, duration and fire-rate settings.

[Common Timeline interface](../../KLANG_FAMILIES/TIMELINE_COMMON_INTERFACE.md).

## Inputs

- Visible inputs: Range 1, Range 2, Range Transpose, Range Ceiling, Range Floor, Tension, Damping, Pressure
- Duration stretch input when exposed

## Outputs

- One generated value output (nominal bipolar −1 to +1), one default module-event destination and forward trigger.

## Behaviour

- Trigger-driven start, active-state and every-N-trigger gating; duration stretch, optional custom duration and trigger extensions can alter the process scheduling.
- Parametrix is triggered at process start; a scheduler tick generates the value stream. Output values are passed through component-specific shaping and routing.
- Each accepted trigger adds an impact with position and scheduled duration. Impacts may accumulate rather than resetting the existing excitation.
- The excitation model has faster edge and slower body responses. Tension increases response speed; damping increases decay rate; pressure weights impact strength. Energy decays toward zero when impacts cease.
- The raw excitation is nonnegative, converted to bipolar, then shaped by range, glitches, signal extensions, transpose and limits. Completion is determined by the excitation model rather than simply ending at the incoming duration.

## Further validation

- The normalized output range is a declared interface, not a guarantee that accumulated raw excitation never exceeds unity. Visual display mode does not change the model; live timing and external mappings require QA.

Verified musical patch examples remain pending.
