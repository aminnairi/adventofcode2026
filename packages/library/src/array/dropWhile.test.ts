import { dropWhile } from "./dropWhile";
import { test, expect } from "vitest";

test("It should return an array without the first values that match a condition", () => {
  expect(dropWhile<number>(item => item === 4)([1, 2, 3, 4, 5, 6, 7, 8, 9])).toStrictEqual([4, 5, 6, 7, 8, 9]);
});
