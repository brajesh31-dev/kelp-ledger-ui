# Shelf Capacity

Compare uniform squared-off shelf layouts with or without rotating the bins.

Import `shelf-capacity.js` and add `<kelp-shelf-capacity>`.

## Inputs

`bayWidth`, `bayDepth`, `boxWidth`, `boxDepth` are whole millimetres 1–3200. `reserved` is the occupied slot count. Set `rotation` to `standard`, `rotated`, or `choose`. The maximum compares those two single-orientation grids; it is not mixed-bin packing.

## Integration

The `inputs` getter gives a snapshot; set it with a partial input object. `result` returns a copy of the last valid calculation. Accepted native edits emit the composed `kelp-capacity` event with that result in `detail`. Invalid drafts show an explanation and retain the previous calculation; programmatic invalid input throws without applying. The plate is decorative and the table is the full text equivalent.
