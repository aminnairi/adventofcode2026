import { cartesian } from "./cartesian";
import { test, expect } from "vitest";

test("It should return the cartesian product of two arrays", () => {
  expect(cartesian([1, 2], [3, 4]).toArray()).toStrictEqual([
    [1, 3],
    [1, 4],
    [2, 3],
    [2, 4],
  ]);
});
