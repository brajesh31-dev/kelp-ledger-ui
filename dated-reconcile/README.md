# Dated Reconciliation
Import `dated-reconcile.js` and add `<kelp-dated-reconcile>`. Compare `opening + received - used` with the counted quantity. The slips move as the gap changes, and the seal distinguishes shortage, match and overage.
- Partial `inputs` setter: `earlier` and `later` must be real ISO calendar dates, with the latter strictly later, plus `opening`, `received`, `used` and `counted` integer quantities 0–999999. Invalid dates, negative expected stock or invalid counts do not update data.
- `result`: both dates, elapsed calendar days, expected, counted, signed delta (`counted − expected`), and classification.
- Valid native edits dispatch composed `kelp-reconcile`. Dates bound the values you enter; the control does not fetch transactions or infer replenishment needs.
