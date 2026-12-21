# Tracker — first-pass component knowledge

Row-based five-column event/value sequencer.

First-pass user-facing source and authentic DARK_MODE MASTER review, 2026-12-21. Source-derived and screenshot-observed knowledge; not runtime QA or release certification.

## Initial state

![Tracker — DARK_MODE as added](../../KLANG_IMAGES/WXUMiniTrackerSequencerView/01.png)

- 32 rows visible in MASTER
- View constructor initializes 16 rows; effective as-added row count not yet reconciled
- Five blank columns; displayed values zero
- Snap to Start on; scroll output and gesture continuation off

## Controls and properties

- Tracker row count
- Five editable numeric columns
- Snap to Start
- Send Triggers and Values on Scroll
- Maintain Gesture Motion
- Reset position to start
- Per-column transpose and optional pitch/volume mapping

See [common Surface controls](../../KLANG_FAMILIES/SURFACE_COMMON_INTERFACE.md) for shared features; not every Surface exposes every control.

## Inputs

- Clock/start and scroll/scratch interaction
- Numeric row contents; independent byte transpose settings

## Outputs

- One primary trigger
- Five value outputs: Byte 1–5
- Loop trigger function

## Behaviour

- Triggerable rows dispatch event information and non-empty byte values, with per-column offsets.
- Byte 1 can supply pitch and Byte 2 can supply velocity when enabled.

## Further validation

- Effective model initialization and blank-row semantics require tracker model review; screenshot and local constructor row counts differ.

Musical patch examples and runtime verification remain pending. Do not infer unsupported defaults, routing, connector meanings or other display modes.
