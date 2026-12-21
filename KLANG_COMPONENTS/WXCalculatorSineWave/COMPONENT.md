# SINE — component knowledge

Generate a smooth, degree-defined sine control curve across a Timeline morpher interval.

Source-derived user-facing model and view review, 2026-12-21; verified original model .h/.m pairs from comprehensive private snapshot 2026-12-21_01, with selected dependencies. Not runtime/hardware validation.

## Initial state

![SINE — DARK_MODE as added](../../KLANG_IMAGES/WXUTimeLineProcessMorphBaseView/02.png)

- One sine cycle displayed in MASTER; ×1 selected
- No numeric parameter defaults asserted

### Source-derived defaults

- Degree 1 = 0°, Degree 2 = 360° (one full cycle over a calculator loop). Range, timing and other defaults inherited; the MASTER shows ×1.

## Controls and properties

- Sine waveform preview
- Calculator selector where exposed by generic morpher view
- Duration stretch ×1–×8; range and cycle properties through input section
- Module-event/FH-2 connection controls when exposed
- Degree 1: 0–360°; Degree 2: 0–720°; both adjustable in 1° steps, Parametrix and randomisation enabled. Cycles and timing are inherited.

[Common Timeline interface](../../KLANG_FAMILIES/TIMELINE_COMMON_INTERFACE.md).

## Inputs

- Visible inputs: Cycles, Degree 1, Degree 2, Range 1, Range 2, Range Transpose, Range Ceiling, Range Floor, Lo Fi Level

## Outputs

- One inherited value output and module-event routing through the morpher base; value emission depends on active/process mode. Forward trigger and physical hardware mapping remain configuration-dependent.

## Behaviour

- The calculator maps its position across Degree 1 to Degree 2, evaluates the sine and maps the result from −1 to +1 into Range 1 to Range 2. Degree endpoints therefore select a portion of a cycle or multiple cycles.
- The base morpher schedules the calculation, then applies glitches, signal extensions, shifting, quantisation and optional 1V/oct mode before delivering values; Lo Fi Level can quantize the result when shaping is enabled.
- Changing phase endpoints changes the traversed curve without the need to redraw material.

## Further validation

- Duration, inherited cycle speed, quantisation behavior and physical mapping depend on configured mode; no live timing or patch verification.

Verified musical patch examples remain pending.
