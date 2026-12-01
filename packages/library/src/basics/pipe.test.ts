import { pipe } from "./pipe";
import { expect, test } from "vitest";

function increment(value: number): number {
  return value + 1;
}

function double(value: number): number {
  return value * 2;
}

test("It should pipe many functions for a given value", () => {
  expect(pipe(5, increment, double)).toEqual(12);
});
