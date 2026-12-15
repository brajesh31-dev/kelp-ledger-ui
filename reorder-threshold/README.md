# Reorder Threshold
Import `reorder-threshold.js` and add `<kelp-reorder-threshold>`. The review line is `ceil(sum(daily counts) × lead days / number of daily counts) + buffer`. Include zero days to avoid inflating the average. Up to the last 24 values are drawn, but all supplied days are used.
- Partial `inputs` setter: `history` is 1–90 whole daily counts, `leadDays` 0–90, `safety` buffer units and `onHand` current units. Counts are 0–999999.
- `result`: number of days, average daily use, threshold, signed gap (on hand minus threshold), `atOrBelow`. Exact equality is a review signal.
- Valid native input dispatches composed `kelp-threshold`. No orders or notifications are issued. This is an arithmetic aid, not a forecast.
