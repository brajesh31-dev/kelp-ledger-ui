# Verification

Use Node 22+ and an installed Chromium. The existing Pages workflow uses a separate browser driver from the runtime published files.

~~~sh
npm test
npm run test:packages
npm run build
SITE_ROOT=dist CHROME_PATH=/path/to/chromium npm run test:browser
~~~

Verify the original gallery, all ten standalone imports and their package registration boundaries. Verify the built stock note at desktop and 390px: its sample count is 17, threshold 21; editing or discarding a draft leaves the note unchanged, while Record changes the accepted count. Updating the review threshold does not write a new record via the ledger.

Native CodeQL, secret scanning, malware and Dependabot findings need separate inspection. Record exact hosted Actions, live revision marker, and the open branch, issue and PR counts. The release artifact checks verify existing bytes; local packaging and Pages do not overwrite versioned downloads.
