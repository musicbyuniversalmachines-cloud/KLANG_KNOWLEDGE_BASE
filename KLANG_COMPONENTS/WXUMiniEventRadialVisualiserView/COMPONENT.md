# Event Radial Trend Score — first-pass component knowledge

Monitoring surface summarising recent event activity in radial form.

First-pass user-facing source and authentic DARK_MODE MASTER review, 2026-12-21. Source-derived and screenshot-observed knowledge; not runtime QA or release certification.

## Initial state

![Event Radial Trend Score — DARK_MODE as added](../../KLANG_IMAGES/WXUMiniEventRadialVisualiserView/01.png)

- Trend values unavailable (--) without source activity in MASTER
- Inherited visualisation window 8 seconds; timeline duration inspector range 1–32 seconds

## Controls and properties

- Pause/resume display
- Note Density, Avg Velocity and Avg Pitch readouts
- Inherited Timeline Duration and Inverse Duration controls

See [common Surface controls](../../KLANG_FAMILIES/SURFACE_COMMON_INTERFACE.md) for shared features; not every Surface exposes every control.

## Inputs

- Visualiser source connection by dragging compatible source connector onto panel
- Visualisation-window controls

## Outputs

- No primary trigger or numeric outputs; monitoring only

## Behaviour

- Uses the shared event history to render a radial field and trend metrics.
- Metrics are monitoring displays rather than numeric control outputs.

## Further validation

- Exact density units and averaging formula not yet reviewed; do not assign numerical definitions.

Musical patch examples and runtime verification remain pending. Do not infer unsupported defaults, routing, connector meanings or other display modes.
