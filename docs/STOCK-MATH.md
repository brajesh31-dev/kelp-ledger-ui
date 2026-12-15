# Stockkeeping model 🧾

## What the pressing plate records

Stock Correction edits a draft quantity for a stable record ID. The original quantity stays unchanged until Record is accepted. A zero reading is legitimate, and neither discarding the draft nor leaving a partial entry should turn it into a write. A host receives a copied patch; that does not save to a server.

## What the review line represents

Average all valid entered daily usage counts, including zero days. Multiply that demand rate by the whole lead-day count, round this demand up, then add the buffer. The default sample totals 21 over seven days, so the average is 3. Five lead days plus a six-unit buffer give a 21-unit threshold. A recorded count of 17 is four below that threshold. A zero lead time leaves only the buffer; at the line still calls for a review. The visualization may show a shorter recent series than the input history, but the model uses all entered days.

Use the [stock note](../examples/stock-note/index.html) to observe the exact point at which the committed count changes. Setting a hypothetical on-hand number in the embedded review does not revise the recorded count printed on the host note.

## Other calculations

Dated Reconciliation works with UTC civil dates. Cycle Count makes a reproducible sample without altering the displayed bin order. Transfer requires a conserved sum across the two stock locations. Lead-Time Spread groups equal values and uses nearest-rank statistics on observed values, not a supplier forecast. Lot Expiry surfaces ordered dates; it cannot determine food safety or authoritative product compliance. See [Architecture](ARCHITECTURE.md) and the original control guides for input limits.
