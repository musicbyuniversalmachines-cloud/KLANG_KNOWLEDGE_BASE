# Drum Pattern — first-pass component knowledge

Multi-track step pattern for rhythmic triggering.

First-pass user-facing source and authentic DARK_MODE MASTER review, 2026-12-21. Source-derived and screenshot-observed knowledge; not runtime QA or release certification.

## Initial state

![Drum Pattern — DARK_MODE as added](../../KLANG_IMAGES/WXUMiniDrumPatternView/05.png)

- 16 steps
- 6 tracks
- Empty pattern

## Controls and properties

- Step grid and track enable controls
- Step/track count fields
- Clear button
- Hit palette for different drum-hit states
- Common timing controls

See [common Surface controls](../../KLANG_FAMILIES/SURFACE_COMMON_INTERFACE.md) for shared features; not every Surface exposes every control.

## Inputs

- Sequence clock/start controls where enabled
- Hit/track editing; compatible pattern modification triggers

## Outputs

- One primary trigger per track
- One velocity value output
- Loop, sequence tick and drum-pattern meta trigger functions

## Behaviour

- A programmed hit emits its track trigger with hit velocity; blank cells are rests.
- Pattern start/end can bound playback; Clear removes programmed hits.

## Further validation

- Exact palette levels, bank workflow and hardware renderer integration need further validation.

Musical patch examples and runtime verification remain pending. Do not infer unsupported defaults, routing, connector meanings or other display modes.
