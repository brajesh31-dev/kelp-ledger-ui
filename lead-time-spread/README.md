# Lead-Time Spread

Summarize observed lead times with a nearest-rank percentile, median and count over target.

Import `lead-time-spread.js` and add `<kelp-lead-time-spread>`.

## Inputs

`observations` is 1–90 whole lead times from 0–365 days; `percentile` 1–100; `target` 0–365 days. Nearest rank is `ceil(n × percentile / 100)`; the median averages the two central observations for an even sample. Equal to target is not over. This reports history, not a promise or forecast.

## Integration

The `inputs` getter gives a snapshot; set it with a partial input object. `result` returns a copy of the last valid calculation. Accepted native edits emit the composed `kelp-lead-time` event with that result in `detail`. Invalid drafts show an explanation and retain the previous calculation; programmatic invalid input throws without applying. The plate is decorative and the table is the full text equivalent.
