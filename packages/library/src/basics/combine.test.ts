import { combine } from "./combine";
import { expect, test } from "vitest";

function increment(value: number): number {
  return value + 1;
}

function double(value: number): number {
  return value * 2;
}

test("It should combine two function correctly", () => {
  const incrementDouble = combine(increment, double);

  expect(incrementDouble(5)).toEqual(12);
});
