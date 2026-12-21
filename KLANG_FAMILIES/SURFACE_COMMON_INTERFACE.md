# Common Surface interface — first pass

User-facing shared knowledge reviewed 21 December 2026 against the common Surface controller and the 16 component captures. Applies only where a specific Surface exposes the feature; overridden, hidden or disabled controls take precedence. This is not a complete specification or live runtime test.

## Event and timing controls

- Clocked Surfaces can use the shared timing selectors and duration controls. In the inspected initial-state sequence panels the selected division is 16, custom duration field reads 0ms and multiplication selector shows ×1. These are observations of the captures, not universal defaults for every Surface.
- For supported sequencers, clock-derived event duration or a custom duration in milliseconds can be selected; the duration multiplier changes the calculated duration.
- Loop Trigger Sequences and Send Trigger Off Messages are available where supported. A loop trigger reports a sequence-cycle boundary; a sequence-ticked trigger supports chained activity at steps. Meta triggers can carry additional event information when enabled by the component.
- Fixed pitch and volume can be set; Use Value for Pitch and Use Value for Volume allow generated values to drive event parameters when supported. The base controller initializes generated pitch on and generated volume off; subclasses may override this.
- Supported input properties can receive wired control values. Trigger/event connectors and numeric value connectors are distinct. Exact port counts, labels and compatibility must be obtained from the component-specific interface rather than assumed from the shared base.
- Event visualisers and event processors are not ordinary clocked value sequencers; their component-specific pages describe their connections.

## Evidence boundary

The current DARK_MODE MASTER images are owner-declared as-added references, not proof of all factory defaults or runtime behaviour. Detailed meaning of all timing divisions, input modulation ranges, transformation controls, compact/other presentation modes and hardware patch examples is pending. No source bodies or private source references are included.
