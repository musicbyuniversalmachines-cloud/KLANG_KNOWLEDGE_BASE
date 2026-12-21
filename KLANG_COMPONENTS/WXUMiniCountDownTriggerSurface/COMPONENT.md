# COUNT — first-pass component knowledge

Cycles between an inactive countdown and a trigger-enabled period using incoming trigger counts.

First-pass user-facing class source and authentic DARK_MODE MASTER review, 2026-12-21. Source-derived and screenshot-observed knowledge, not live runtime QA.

## Initial state

![COUNT — DARK_MODE as added](../../KLANG_IMAGES/WXUMiniCountDownTriggerSurface/01.png)

- DOWN 16; UP 16
- Both live counters displayed as 0 before playback
- ×1 selected; 0ms displayed

## Controls and properties

- DOWN and UP editable counts with steppers (1–64)
- Two live counter displays
- Shared duration field and ×1–×8 selection

See [common Surface controls](../../KLANG_FAMILIES/SURFACE_COMMON_INTERFACE.md) for shared features; specific component controls take precedence.

## Inputs

- Incoming KLANG trigger events advance the counters
- DOWN/UP thresholds through the inspector

## Outputs

- One primary trigger output; no declared numeric value outputs

## Behaviour

- Playback start loads both configured counters and begins in the inactive countdown phase.
- Incoming triggers decrement DOWN; reaching zero enables the active period. During this period the second remaining-count value is decremented and the sequence step may emit trigger events. When it reaches zero the counts reload and the inactive phase resumes.

## Further validation

- The UP label denotes the active phase; its displayed remaining count decreases in this revision. Exact boundary/off-by-one playback timing and clock-source interactions are not runtime-tested.

Musical patch examples and runtime verification remain pending. Do not infer unsupported defaults, routing, connector meanings or other display modes.
