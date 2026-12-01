import { sort } from "./sort";
import { expect, test } from "vitest";

test("It should sort an array without mutation", () => {
  expect(sort<number>((first, second) => second - first)([1, 2, 3, 4, 5])).toStrictEqual([5, 4, 3, 2, 1]);
});
