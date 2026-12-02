import { drop } from "./drop";
import { test, expect } from "vitest";

test("It should remove a number of elements at the start of an array", () => {
  expect(drop(3)([1, 2, 3, 4, 5, 6, 7, 8, 9])).toStrictEqual([4, 5, 6, 7, 8, 9]);
});
