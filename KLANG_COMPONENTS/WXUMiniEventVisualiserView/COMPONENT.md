# Event Energy Field — first-pass component knowledge

Monitoring surface visualising the activity of recent KLANG events.

First-pass user-facing source and authentic DARK_MODE MASTER review, 2026-12-21. Source-derived and screenshot-observed knowledge; not runtime QA or release certification.

## Initial state

![Event Energy Field — DARK_MODE as added](../../KLANG_IMAGES/WXUMiniEventVisualiserView/01.png)

- Empty field without sources in MASTER
- Visualisation window 8 seconds; duration inspector 1–32 seconds

## Controls and properties

- Pause/resume display
- Energy field and horizontal time ruler
- Timeline Duration and Inverse Duration controls

See [common Surface controls](../../KLANG_FAMILIES/SURFACE_COMMON_INTERFACE.md) for shared features; not every Surface exposes every control.

## Inputs

- Visualiser source connection by dragging compatible source connector onto panel
- Visualisation-window controls

## Outputs

- No primary trigger or numeric outputs; monitoring only

## Behaviour

- Displays recent source events in an energy-field representation with a time ruler.
- Visualisation is event-based, not audio waveform or internal DSP analysis.

## Further validation

- Exact graphic encoding of pitch, velocity and density requires additional renderer review.

Musical patch examples and runtime verification remain pending. Do not infer unsupported defaults, routing, connector meanings or other display modes.
