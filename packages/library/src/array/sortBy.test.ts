import { sortBy } from "./sortBy";
import { test, expect } from "vitest";

test("It should sort an array in ascending order for a specific key", () => {
  expect(sortBy<[number, number]>(item => item[1])([[5, 6], [3, 4], [1, 2]])).toStrictEqual([
    [1, 2],
    [3, 4],
    [5, 6],
  ]);
});
