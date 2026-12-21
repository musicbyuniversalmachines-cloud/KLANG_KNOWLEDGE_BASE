# Event Linear Score — first-pass component knowledge

Monitoring surface that displays event activity in a time-versus-pitch score.

First-pass user-facing source and authentic DARK_MODE MASTER review, 2026-12-21. Source-derived and screenshot-observed knowledge; not runtime QA or release certification.

## Initial state

![Event Linear Score — DARK_MODE as added](../../KLANG_IMAGES/WXUMiniEventLinearVisualiserView/01.png)

- No sources; events 0000 in MASTER
- Inherited visualisation window 8 seconds; timeline duration inspector range 1–32 seconds

## Controls and properties

- Pause/resume display
- Sources list
- Time ruler, plot and status strip
- Inherited Timeline Duration and Inverse Duration controls

See [common Surface controls](../../KLANG_FAMILIES/SURFACE_COMMON_INTERFACE.md) for shared features; not every Surface exposes every control.

## Inputs

- Visualiser source connections by dragging compatible source connector onto panel
- Visualisation-window controls

## Outputs

- No primary trigger or numeric outputs; monitoring only

## Behaviour

- Plots recent source events against time and pitch.
- Sources list and status strip report connected sources and event history; paused display can be resumed.

## Further validation

- Source compatibility by specific component and exact event retention behaviour need further testing.

Musical patch examples and runtime verification remain pending. Do not infer unsupported defaults, routing, connector meanings or other display modes.
