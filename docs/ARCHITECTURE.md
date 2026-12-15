# Architecture
Each independent custom element couples a pure calculation with labelled native inputs and an original SVG plate. Shadow DOM isolates the artwork. No shared runtime, clock-based forecast, database, synchronization, or external fetches. Each instance owns its state and the root bundle only re-exports modules.

```mermaid
flowchart LR
    A[Select stock by stable ID] --> B[Editable candidate count]
    B --> C[Validated patch and tide preview]
    C -->|Record| D[Replace quantity by ID]
    C -->|Discard or Escape| E[Restore original quantity]
    D --> F[Update native committed table and emit copied patch]
    G[Historical usage + lead time] --> H[Review threshold]
    I[Dated opening/count inputs] --> J[Validate calendar range and arithmetic]
    J --> K[Signed reconciliation]
```

Record writes swap the new array only after validation. Quantity zero is a valid counted result. Threshold averages all entered days, not just displayed bars. Reconciliation uses UTC date-only timestamps so daylight-saving changes do not alter day counts.

The seven additional plates calculate independently from native-field inputs. Their last valid input is replaced only after validation; tables and visuals share the same calculation result. Lot order uses a stable date sort; the cycle sampler makes a reproducible shuffled copy with no reliance on given display order. Transfer computes source and destination quantities together so their sum remains invariant. Shrinkage aggregates counts before dividing, while lead-time spread sorts observed values and computes nearest-rank statistics. No animation callback can commit a quantity or affect any calculation.

Stock Correction's optional SVG rail takes pointer-captured input in the plate viewBox, routes it through the existing draft, and restores the previous draft on cancellation. The stored count remains unchanged until explicit commit. A finite scene transition wraps presentation only; wet lines use a bounded set of positions per retained record ID. The seven secondary plates map their graphics to real model values: review days place date flags, rotated grid cells reflect actual capacity, receipt compartments fill with ordered dispositions, sampled physical IDs are highlighted in sorted bin order, the channel has conserved source/destination levels, signed loss moves about the baseline, and tied lead-time observations are grouped on the ranked line.

## Host example boundary

The [stock note](../examples/stock-note/index.html) has one small public-data link: on a `kelp-commit`, it copies the newly accepted quantity into the reorder review's inputs. The summary independently reads the recorded stock by stable ID. Editing the review's on-hand assumption changes its visualization, not the committed tray count. The report line is a prompt to review stock, not a network or procurement operation.

During preview, the host doesn't use the moving tide geometry as data. This keeps keyboard and/or reduced-motion modes equivalent: the visual representation can settle differently, but the committed event and the host's accepted number stay the same. See [Integration](INTEGRATION.md), [Interaction](INTERACTION.md) and [Stock math](STOCK-MATH.md).
