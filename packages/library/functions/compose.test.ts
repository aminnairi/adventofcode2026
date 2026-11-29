import { test, expect } from "vitest";
import { compose } from "./compose";

function increment(value: number): number {
  return value + 1;
}

test("Should compose two functions correctly", () => {
  const doubleIncrement = compose(increment, increment);
  expect(doubleIncrement(1)).toEqual(3);
});

test("Should compose three functions correctly", () => {
  const doubleIncrement = compose(increment, increment, increment);
  expect(doubleIncrement(1)).toEqual(4);
});
