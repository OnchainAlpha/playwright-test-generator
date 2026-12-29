# Playwright test generator for a local interaction sequence

**[Try the live demo →](https://onchainalpha.github.io/playwright-test-generator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Build a small print order in a fictional shop. Each local action adds a Playwright line and updates the final total assertion. Undo a step to see both change.

![The empty basket starts at zero with a generated assertion for the initial total.](preview.png)

## Try it in your browser

Choose **Load sample**. Two prints and one frame total $32. The preview contains three button clicks followed by a check for the displayed total.

Select **Undo last**. The second print disappears from both the basket and the generated sequence, leaving $20. Compare that with **Remove print**, which appends another interaction to the test.

The generator refuses unknown actions, negative item counts and more than eight clicks. **Start over** clears the basket. Generated lines always assume an empty starting basket.

This offline generator maps only four built-in basket actions to text. It never evaluates generated code, records another page or places an order. No Playwright process is running in this demo.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { build, actions } = require("./model.js");
const sample = build(["print", "frame", "print"]);
console.log(actions.frame.label, sample.total, sample.lines.length); // Add frame $32.00 4
```

[Download the demo](https://github.com/OnchainAlpha/playwright-test-generator/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The demo and model tests run offline with no package installation.

## Playwright Test example

This optional example uses the local demo as its fixture. In an existing Playwright Test project, save it as `demo.spec.mjs` beside `index.html`. See the [Playwright documentation](https://playwright.dev/docs/test-assertions) for the API behind this exercise.

```js
import { test, expect } from "@playwright/test";

test("playwright-test-generator", async ({ page }) => {
  await page.goto(new URL("./index.html", import.meta.url).href);
  await page.getByRole("button", { name: "Add print", exact: true }).click();
  await page.getByRole("button", { name: "Add frame", exact: true }).click();
  await page.getByRole("button", { name: "Add print", exact: true }).click();
  await expect(page.getByTestId("total")).toHaveText("$32.00");
});
```

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20playwright-test-generator) to request access. Mention `playwright-test-generator` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
