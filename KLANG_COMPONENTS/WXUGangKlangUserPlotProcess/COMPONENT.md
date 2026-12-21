# WAVE TABLE PROCESS — component knowledge

Play and transform drawn or stored control curves, including a sustained region for expressive gestures.

Source-derived user-facing model and view review, 2026-12-21; verified original model .h/.m pairs from comprehensive private snapshot 2026-12-21_01, with selected dependencies. Not runtime/hardware validation.

## Initial state

![WAVE TABLE PROCESS — DARK_MODE as added](../../KLANG_IMAGES/WXUTimeLineUserPlotProcessView/01.png)

- Flat horizontal curve in MASTER
- ×1 selected; shape tabs present; numeric parameter defaults not shown

### Source-derived defaults

- Constructor: sustain off, sustain rate 1, phase/ranges inherited; duration 100%, delay 0%, duration stretch 1; initial process plot count set to 256 then reconciled with mapper size.

## Controls and properties

- Edit button; plot editor
- Shape tabs Draw, Soft, Line, Exp, Log, Smt, Inc, Dec
- Phase and Transpose sliders; Range 1 and Range 2
- Sustain toggle and wavefold button
- Duration stretch ×1–×8
- Phase −1 to +1 (wraparound sample offset); sustain start/end 0–100, constrained in order; sustain rate 0.1–4; editable wavetable size, curve tabs and wavefold.

[Common Timeline interface](../../KLANG_FAMILIES/TIMELINE_COMMON_INTERFACE.md).

## Inputs

- Visible inputs: Cycles, Range 1, Range 2, Range Transpose, Range Ceiling, Range Floor, Phase, Sustain Start, Sustain End, Sustain Rate
- Duration stretch input when exposed

## Outputs

- One process-value output (nominal bipolar −1 to +1), one default module-event destination and forward trigger.

## Behaviour

- Trigger-driven start, active-state and every-N-trigger gating; duration stretch, optional custom duration and trigger extensions can alter the process scheduling.
- Parametrix is triggered at process start; a scheduler tick generates the value stream. Output values are passed through component-specific shaping and routing.
- On trigger, a pending curve can be installed; the process reads the curve by index with a wrapped phase offset, remaps values into the configured range, then applies transpose, glitches, extensions, wavefold and limits.
- Without sustain the curve advances over the scheduled interval. With sustain, the position travels back and forth between the selected start/end at sustain rate; identical boundaries hold a point. Trigger-off resumes forward motion toward the end, with an early-release limiter where applicable.
- Material commands can transform or rearrange the table and apply or reset stored transformations. Pending material changes can take effect at the next trigger.

## Further validation

- The trigger path resets computed delay and later reassigns duration; precise delay and duration-glitch effects need runtime QA. No verified patch or device mappings.

Verified musical patch examples remain pending.
