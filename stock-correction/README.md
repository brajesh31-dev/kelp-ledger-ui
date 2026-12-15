# Stock Correction
Import `stock-correction.js` and add `<kelp-stock-correction>`. Record selection is keyed by stable ID, not display order. Editing opens a draft: the tide line rises on positive correction and recedes on negative correction. The committed table stays intact until Record correction; Escape or Discard returns the retained value. Selecting a different record discards draft.
- `records` accepts 1–48 records with distinct nonempty IDs, nonempty labels and whole quantities (0–999999). Copies are used for input, output, and calculations; changing records holds the selection if the same ID remains.
- `selectedId` selects by ID; `selected` copies the record; `preview` reports `{id,prior,quantity,delta}` or null.
- `kelp-preview`, `kelp-commit`, `kelp-cancel` bubble through the shadow boundary. The commit payload is the patch, not a persisted transaction. Save entries yourself if needed.

## Physical preview
Drag the inlaid marker horizontally on the porcelain plate to add or remove up to 14 units per gesture. This is the same draft as the labelled quantity field; use the field for precise or larger changes. Let go to keep editing the draft, or cancel the gesture to restore the prior draft. Record correction commits it and leaves a finite capillary sweep and a retained wet line. Those marks are per stable stock ID and persist while the component lives; at most twelve distinct positions are retained. Replacing a record's quantity programmatically resets its visual datum and marks. The count and ledger text remain authoritative.
