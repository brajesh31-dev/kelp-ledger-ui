# Embed a stockkeeping plate

Serve a leaf module unchanged and use its custom element directly. The umbrella registers all ten, so prefer the leaf if only one load is necessary.

~~~html
<script type="module" src="./stock-correction/stock-correction.js"></script>
<kelp-stock-correction></kelp-stock-correction>
~~~

In the [stock note](../examples/stock-note/index.html), only a `kelp-commit` writes the new quantity into the reusable review control. The note reads a copied accepted record by stable ID; neither pointer motion nor an input buffer replaces it. Reorder settings update the review line. A hypothetical on-hand edit to that instrument does not change the recorded quantity. If planning outside the same browser session, the host must choose its own persistence and access rules; the components do not supply them.

Use [Interaction contracts](INTERACTION.md) to identify commit events and copied public inputs. Under reduced motion, readouts and accepted events stay consistent. Treat input and payloads as untrusted values when integrating into a real application, and never expose private inventory through a public demo.
