# Pattern Sequencer — first-pass component knowledge

Multi-track rhythmic pattern generator.

First-pass user-facing source and authentic DARK_MODE MASTER review, 2026-12-21. Source-derived and screenshot-observed knowledge; not runtime QA or release certification.

## Initial state

![Pattern Sequencer — DARK_MODE as added](../../KLANG_IMAGES/WXUMiniMultiTriggerPatternTriggerView/05.png)

- 8 steps
- 4 tracks
- Empty grid
- Per-track channel, pitch, velocity and duration overrides off initially

## Controls and properties

- Grid: tracks × steps; click cells to edit patterns
- Track enable/activation controls
- Track channel, pitch, velocity and duration multiplier settings
- Common sequence timing controls

See [common Surface controls](../../KLANG_FAMILIES/SURFACE_COMMON_INTERFACE.md) for shared features; not every Surface exposes every control.

## Inputs

- Sequence clock/start controls where enabled
- Per-track parameters through inspector

## Outputs

- One primary trigger per track
- One velocity value output
- Loop, sequence tick and meta trigger functions

## Behaviour

- Steps run across the pattern; enabled tracks with active hits emit trigger events.
- Optional per-track settings override shared channel, pitch, velocity and duration.

## Further validation

- Exact hit-state vocabulary and maximum editable dimensions not exhaustively reviewed.

Musical patch examples and runtime verification remain pending. Do not infer unsupported defaults, routing, connector meanings or other display modes.
