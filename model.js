const actions = {
  print: { label: "Add print", item: "prints", change: 1 },
  frame: { label: "Add frame", item: "frames", change: 1 },
  removePrint: { label: "Remove print", item: "prints", change: -1 },
  removeFrame: { label: "Remove frame", item: "frames", change: -1 },
};
function build(steps) {
  if (!Array.isArray(steps) || steps.length > 8)
    throw new RangeError("Choose up to eight actions.");
  const basket = { prints: 0, frames: 0 };
  const lines = [];
  for (const id of steps) {
    if (typeof id !== "string" || !Object.hasOwn(actions, id))
      throw new Error("Unknown basket action.");
    const action = actions[id];
    basket[action.item] += action.change;
    if (basket[action.item] < 0) throw new Error("Cannot remove an absent item.");
    lines.push(
      'await page.getByRole("button", { name: ' +
        JSON.stringify(action.label) +
        ", exact: true }).click();",
    );
  }
  const total = "$" + (12 * basket.prints + 8 * basket.frames).toFixed(2);
  lines.push('await expect(page.getByTestId("total")).toHaveText(' + JSON.stringify(total) + ");");
  return { ...basket, total, lines };
}
if (typeof module !== "undefined") module.exports = { build, actions };
