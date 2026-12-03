const test = require("node:test");
const assert = require("node:assert/strict");
const { add, subtract, multiply } = require("./calculator");

test("addition works correctly", () => {
  assert.equal(add(2, 3), 5);
});

test("subtraction works correctly", () => {
  assert.equal(subtract(5, 3), 2);
});

test("multiplication works correctly", () => {
  assert.equal(multiply(2, 3), 6);
});
