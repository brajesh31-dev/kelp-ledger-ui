# Transfer Planner

Preview an inventory transfer limited by both a source reserve and the destination’s available space.

Import `transfer-planner.js` and add `<kelp-transfer-planner>`.

## Inputs

`source`, `reserve`, `destination`, `capacity`, and `request` are whole units. The accepted quantity is capped by request, source above reserve, and room at destination. The result conserves source plus destination and is a plan only; no movement is recorded.

## Integration

The `inputs` getter gives a snapshot; set it with a partial input object. `result` returns a copy of the last valid calculation. Accepted native edits emit the composed `kelp-transfer` event with that result in `detail`. Invalid drafts show an explanation and retain the previous calculation; programmatic invalid input throws without applying. The plate is decorative and the table is the full text equivalent.
