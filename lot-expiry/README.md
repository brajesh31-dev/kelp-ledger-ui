# Lot Expiry Queue

Sort tracked lots by entered expiry dates, reveal a watch window, and identify the earliest eligible lot.

Import `lot-expiry.js` and add `<kelp-lot-expiry>`.

## Inputs

`lots` is a multiline string of unique keys, ISO expiry dates and quantities, separated by pipes. `asOf` is a real ISO date; `watchDays` is 0–365 days. Past dates are separately named, not eligible; the current day remains eligible. Ties preserve the input order.

## Integration

The `inputs` getter gives a snapshot; set it with a partial input object. `result` returns a copy of the last valid calculation. Accepted native edits emit the composed `kelp-expiry` event with that result in `detail`. Invalid drafts show an explanation and retain the previous calculation; programmatic invalid input throws without applying. The plate is decorative and the table is the full text equivalent.
