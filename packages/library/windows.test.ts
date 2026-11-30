import { windows } from "./windows";
import { test, expect } from "vitest";

test("It should turn an array into a series of windows of N size", () => {
  expect(windows([1, 2, 3, 4, 5, 6, 7, 8, 9], 2)).toStrictEqual([
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 6],
    [6, 7],
    [7, 8],
    [8, 9],
  ]);
});
