![Kelp Ledger, Coastal Stock Book and original tide-pool illustration](docs/kelp-banner.svg)

# Kelp Ledger UI
Ten offline browser instruments for stockkeeping, from re-counting and expiry to transfers and supplier range checks. Original artwork includes the tide-pool plate, carved press slips, and a series of indigo coastal catalogue stamps. The demonstration trays and counts are invented.

[Live gallery](https://brajesh31-dev.github.io/kelp-ledger-ui/) · [Versioned downloads](https://github.com/brajesh31-dev/kelp-ledger-ui/releases)

## Contents
- [Try the controls](#try-the-controls)
- [Integrate](#integrate)
- [Verify and build](#verify-and-build)
- [Guides](#guides)

## Try the controls
Serve this directory (for example `python3 -m http.server 4173`). Open the root gallery to use all ten controls directly. Use a standalone route to load exactly one instrument. In Stock Correction choose a tray, enter a different quantity, and watch the tide trace lift without changing the committed table. Apply or discard the draft. Each page holds its own in-memory stock data.

## Integrate
Copy a standalone browser module or import the umbrella. When the candidate is available through GitHub Packages, authenticate with GitHub and set the `@brajesh31-dev` scope to `https://npm.pkg.github.com`. Install the umbrella `@brajesh31-dev/kelp-ledger-ui@1.0.0` or pick one package from the table. Keep registry credentials outside the checkout.

| Control | API | Local package |
| --- | --- | --- |
| [Stock Correction](stock-correction/) | [Records, draft and commit](stock-correction/README.md) | `@brajesh31-dev/kelp-ledger-ui-stock-correction` |
| [Reorder Threshold](reorder-threshold/) | [History and review line](reorder-threshold/README.md) | `@brajesh31-dev/kelp-ledger-ui-reorder-threshold` |
| [Dated Reconciliation](dated-reconcile/) | [Date and delta rules](dated-reconcile/README.md) | `@brajesh31-dev/kelp-ledger-ui-dated-reconcile` |
| [Lot Expiry Queue](lot-expiry/) | [Inputs and event](lot-expiry/README.md) | `@brajesh31-dev/kelp-ledger-ui-lot-expiry` |
| [Shelf Capacity](shelf-capacity/) | [Inputs and event](shelf-capacity/README.md) | `@brajesh31-dev/kelp-ledger-ui-shelf-capacity` |
| [Receipt Inspection](receipt-inspection/) | [Inputs and event](receipt-inspection/README.md) | `@brajesh31-dev/kelp-ledger-ui-receipt-inspection` |
| [Cycle Count Sampler](cycle-count/) | [Inputs and event](cycle-count/README.md) | `@brajesh31-dev/kelp-ledger-ui-cycle-count` |
| [Transfer Planner](transfer-planner/) | [Inputs and event](transfer-planner/README.md) | `@brajesh31-dev/kelp-ledger-ui-transfer-planner` |
| [Shrinkage Trend](shrinkage-trend/) | [Inputs and event](shrinkage-trend/README.md) | `@brajesh31-dev/kelp-ledger-ui-shrinkage-trend` |
| [Lead-Time Spread](lead-time-spread/) | [Inputs and event](lead-time-spread/README.md) | `@brajesh31-dev/kelp-ledger-ui-lead-time-spread` |

```html
<kelp-stock-correction id="ledger"></kelp-stock-correction>
<script type="module">
  import './stock-correction/stock-correction.js';
  const ledger = document.querySelector('#ledger');
  ledger.records = [{ id: 'garden-01', label: 'Garden tray 01', quantity: 28 }];
  ledger.addEventListener('kelp-commit', event => console.log(event.detail));
</script>
```

## Verify and build
Use `npm test` for contracts and pure data functions. `npm run test:packages` packs one umbrella and all standalone packages and installs them offline. Use `CHROME_PATH=/path/to/chromium npm run test:browser` for actual desktop keyboard and 390px touch/reduced motion. `npm run build` stamps a static `dist/` at the exact source revision; repeat the browser suite with `SITE_ROOT=dist`.

## Guides
[Architecture](docs/ARCHITECTURE.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [Asset Notice](NOTICE.md) · [MIT](LICENSE).
