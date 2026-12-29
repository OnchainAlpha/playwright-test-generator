const test = require("node:test");
const assert = require("node:assert/strict");
const { build, actions } = require("./model.js");
test("one statement per action plus a final assertion", () => {
  const testCase = build(["print", "frame", "print"]);
  assert.equal(testCase.total, "$32.00");
  assert.equal(testCase.lines.length, 4);
  assert.ok(testCase.lines[1].includes(actions.frame.label));
  assert.ok(testCase.lines[3].includes(testCase.total));
});
test("removing a print changes the total while preserving the original actions", () => {
  const run = build(["print", "frame", "removePrint"]);
  assert.equal(run.total, "$8.00");
  assert.equal(run.prints, 0);
  assert.equal(run.lines.length, 4);
  assert.equal(build([]).lines.length, 1);
});
test("no arbitrary code, oversize sequences or negative baskets", () => {
  for (const invalid of [["constructor"], ["unknown"], ["removeFrame"], Array(9).fill("print")])
    assert.throws(() => build(invalid));
});
