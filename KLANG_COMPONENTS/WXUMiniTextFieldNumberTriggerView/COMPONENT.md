# Number Sequencer — first-pass component knowledge

Editable text list of numbers as a clocked value sequence.

First-pass user-facing source and authentic DARK_MODE MASTER review, 2026-12-21. Source-derived and screenshot-observed knowledge; not runtime QA or release certification.

## Initial state

![Number Sequencer — DARK_MODE as added](../../KLANG_IMAGES/WXUMiniTextFieldNumberTriggerView/04.png)

- 127,0,127,0

## Controls and properties

- Numeric text field
- Font and Clear controls
- Length/current range and output-value inspection
- Common sequence timing controls

See [common Surface controls](../../KLANG_FAMILIES/SURFACE_COMMON_INTERFACE.md) for shared features; not every Surface exposes every control.

## Inputs

- Sequence clock/start controls where enabled
- Numeric list text

## Outputs

- One primary trigger
- Three value outputs: Direct, Mapped, Mapped Zero
- Loop trigger function

## Behaviour

- Each step advances the parsed number sequence, publishes the current value in direct and mapped forms and can use it for event pitch/velocity.
- Mapped output uses list minimum/maximum; Mapped Zero uses zero to list maximum with bipolar mapping.

## Further validation

- Exact accepted numeric syntax beyond comma-separated values and edge cases such as all-identical values need parser review.

Musical patch examples and runtime verification remain pending. Do not infer unsupported defaults, routing, connector meanings or other display modes.
