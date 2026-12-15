# Interaction contracts

Stock Correction distinguishes selected, candidate and recorded record data. Read `records` for copied data and `selectedId` for a stable key; setting those through the documented API is a host action and not a user commit. A pointer scrub adjusts only a draft. Selecting Record accepts the edit and emits `kelp-commit`. Pressing Escape or discarding returns to the last accepted count without a commit event. An invalid count is not recorded; zero is valid.

Reorder Threshold retains copied input data from the last valid edit. Its accepted edit event is `kelp-threshold`. Reading `inputs`, then assigning a valid change with an `onHand` field, lets a host set the reviewing premise without simulating a user event. It is still a review line, not a purchase order. The stock note recomputes from the recorded count rather than from speculative on-hand input.

Other instruments define their own inputs and events. Read the component's README before relying on a payload. Hover, focus, optional motion and an intermediate graphical frame are not commit signals. See [Integration](INTEGRATION.md) and [stock model](STOCK-MATH.md).
