![Kelp Ledger, Coastal Stock Book and original tide-pool illustration](docs/kelp-banner.svg)

# Kelp Ledger UI
Ten offline browser instruments for stockkeeping, from re-counting and expiry to transfers and supplier range checks. Original artwork includes the tide-pool plate, carved press slips, and a series of indigo coastal catalogue stamps. The demonstration trays and counts are invented.

[![Live gallery](https://img.shields.io/badge/GitHub%20Pages-coastal%20stock%20book-405A4F)](https://brajesh31-dev.github.io/kelp-ledger-ui/) [![Release](https://img.shields.io/github/v/release/brajesh31-dev/kelp-ledger-ui)](https://github.com/brajesh31-dev/kelp-ledger-ui/releases) [![MIT](https://img.shields.io/badge/license-MIT-977047)](LICENSE)

[Live gallery](https://brajesh31-dev.github.io/kelp-ledger-ui/) · [Versioned downloads](https://github.com/brajesh31-dev/kelp-ledger-ui/releases)

## Contents
- [Try the controls](#try-the-controls)
- [Try a stock note](#try-a-stock-note)
- [Integrate](#integrate)
- [Verify and build](#verify-and-build)
- [Guides](#guides)

## Try the controls
Serve this directory (for example `python3 -m http.server 4173`). Open the root gallery to use all ten controls directly. Use a standalone route to load exactly one instrument. In Stock Correction choose a tray, enter a different quantity, and watch the tide trace lift without changing the committed table. Apply or discard the draft. Each page holds its own in-memory stock data.

## Try a stock note

🌿 [Open the live stock note](https://brajesh31-dev.github.io/kelp-ledger-ui/examples/stock-note/). Recount a sample tray, preview a correction, then record it and see how its quantity compares with the review line. A preview doesn't alter the note, and a hypothetical on-hand value entered in the reviewing tool doesn't overwrite the recorded tray. See [Stock math](docs/STOCK-MATH.md) for the 17-unit / 21-unit example and [Integration](docs/INTEGRATION.md) for its event wiring.

## Integrate
Copy a standalone browser module or import the umbrella. For the existing version on GitHub Packages, authenticate with GitHub and set the `@brajesh31-dev` scope to `https://npm.pkg.github.com`. Install the umbrella `@brajesh31-dev/kelp-ledger-ui@1.0.0` or pick one package from the table. Keep registry credentials outside the checkout.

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
[Docs index](docs/README.md) · [Quickstart](QUICKSTART.md) · [Interaction](docs/INTERACTION.md) · [Architecture](docs/ARCHITECTURE.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [Asset Notice](NOTICE.md) · [MIT](LICENSE).

Use [Support](SUPPORT.md) to report a problem with fictional test data. [Privacy](PRIVACY.md), [Compatibility](COMPATIBILITY.md), and [Limits of use](DISCLAIMER.md) distinguish the local calculations from real operational decisions. The [release guide](RELEASE.md) lists the verified distribution channels; Pages is not a registry.
