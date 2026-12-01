import { at } from "./at";
import { expect, test } from "vitest";

test("It should return the correct element at an index", () => {
  expect(at(0, 0)([1, 2, 3])).toEqual(1);
});

test("It should return the fallback value", () => {
  expect(at(100, 0)([1, 2, 3])).toEqual(0);
});
