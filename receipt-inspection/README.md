# Receipt Inspection

Separate received stock by disposition and see how much remains to inspect.

Import `receipt-inspection.js` and add `<kelp-receipt-inspection>`.

## Inputs

`received`, `checked`, `held`, `rejected` are whole units. Accepted is checked minus held and rejected; unchecked is received minus checked. Invalid counts retain the last valid partition.

## Integration

The `inputs` getter gives a snapshot; set it with a partial input object. `result` returns a copy of the last valid calculation. Accepted native edits emit the composed `kelp-receipt` event with that result in `detail`. Invalid drafts show an explanation and retain the previous calculation; programmatic invalid input throws without applying. The plate is decorative and the table is the full text equivalent.
