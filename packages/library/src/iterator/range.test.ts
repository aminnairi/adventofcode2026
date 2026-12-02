import { range } from "./range";
import { test, expect } from "vitest";

test("It should return a range of values", () => {
  expect(range(1, 9).toArray()).toStrictEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
});
