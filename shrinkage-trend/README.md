# Shrinkage Trend

Compare signed counts across periods and see the weighted loss percentage.

Import `shrinkage-trend.js` and add `<kelp-shrinkage-trend>`.

## Inputs

`periods` is newline-separated `name | expected | actual` with positive expected values, nonnegative actual and unique names. Negative loss means overage. Overall percentage is net loss / total expected, not the arithmetic mean of period percentages. Keep observed periods in chronological input order.

## Integration

The `inputs` getter gives a snapshot; set it with a partial input object. `result` returns a copy of the last valid calculation. Accepted native edits emit the composed `kelp-shrinkage` event with that result in `detail`. Invalid drafts show an explanation and retain the previous calculation; programmatic invalid input throws without applying. The plate is decorative and the table is the full text equivalent.
