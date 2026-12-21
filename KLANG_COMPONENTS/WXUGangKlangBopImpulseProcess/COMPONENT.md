# TURBULENT IMPULSE — component knowledge

Generate impact-driven control gestures whose character becomes more irregular with excitation activity.

Source-derived user-facing model and view review, 2026-12-21; verified original model .h/.m pairs from comprehensive private snapshot 2026-12-21_01, with selected dependencies. Not runtime/hardware validation.

## Initial state

![TURBULENT IMPULSE — DARK_MODE as added](../../KLANG_IMAGES/WXUTimeLineBopImpulseProcessView/01.png)

- Plot area with crossed axes; third display selector highlighted
- ×1 selected; exact numeric property defaults not displayed

### Source-derived defaults

- Process constructor: all five impulse parameters 0.25; rate 1, range −1 to +1, transpose 0; sustain off. Excitor’s own initial defaults differ.

## Controls and properties

- Simulation/plot view selector (membrane, energy field, and Lorenz where supported)
- Range 1, Range 2 and Range Transpose sliders
- Duration stretch ×1–×8
- Tension, Damping, Pressure, Radial and Turbulence each 0–1.

[Common Timeline interface](../../KLANG_FAMILIES/TIMELINE_COMMON_INTERFACE.md).

## Inputs

- Visible inputs: Range 1, Range 2, Range Transpose, Range Ceiling, Range Floor, Tension, Damping, Pressure, Radial, Turbulence
- Duration stretch input when exposed

## Outputs

- One generated value output (nominal bipolar −1 to +1), one default module-event destination and forward trigger.

## Behaviour

- Trigger-driven start, active-state and every-N-trigger gating; duration stretch, optional custom duration and trigger extensions can alter the process scheduling.
- Parametrix is triggered at process start; a scheduler tick generates the value stream. Output values are passed through component-specific shaping and routing.
- Each accepted trigger adds an impact with position and scheduled duration. Impacts may accumulate rather than resetting the existing excitation.
- The excitation model has faster edge and slower body responses. Tension increases response speed; damping increases decay rate; pressure weights impact strength. Energy decays toward zero when impacts cease.
- The raw excitation is nonnegative, converted to bipolar, then shaped by range, glitches, signal extensions, transpose and limits. Completion is determined by the excitation model rather than simply ending at the incoming duration.
- The chaotic excitor layers activity-dependent variation over the body/edge response. Turbulence controls the intensity of variation; activity accumulates on impacts and decays between them. Radial position selects the body/edge mixture and the apparent strike location is perturbed.
- Unlike a fixed noise source, the variation diminishes when the excitation dies away. Lorenz display should not be taken as a direct signal-output description.

## Further validation

- Exact dynamics depend on impact history, settings and scheduling; no live measurement or hardware patch verification.

Verified musical patch examples remain pending.
