# Cycle Count Sampler

Draw a repeatable sample without replacement from a list of bin IDs.

Import `cycle-count.js` and add `<kelp-cycle-count>`.

## Inputs

`bins` is text separated by spaces or commas (up to 80 unique IDs); `seed` is a nonempty string; `size` cannot exceed the bin population. The deterministic shuffle uses a sorted ID set, so changing display order does not change the draw. Choose a fresh seed for an independent review; not for cryptographic selection.

## Integration

The `inputs` getter gives a snapshot; set it with a partial input object. `result` returns a copy of the last valid calculation. Accepted native edits emit the composed `kelp-cycle-count` event with that result in `detail`. Invalid drafts show an explanation and retain the previous calculation; programmatic invalid input throws without applying. The plate is decorative and the table is the full text equivalent.
