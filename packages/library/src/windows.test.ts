import { windows } from "./windows";
import { expect, test } from "vitest";

test("It should turn an array into a series of windows of N size", () => {
  expect(windows(2, [1, 2, 3, 4, 5, 6, 7, 8, 9])).toStrictEqual([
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

test("It should work as a partially applied function", () => {
  expect(windows(2)([1, 2, 3, 4, 5, 6, 7, 8, 9])).toStrictEqual([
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
