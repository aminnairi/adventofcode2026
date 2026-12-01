import { sortBy } from "./sortBy";
import { expect, test } from "vitest";

test("It should sort an array in ascending order for a specific key", () => {
  expect(sortBy<readonly [number, number]>(item => item[1])([[5, 6], [3, 4], [1, 2]])).toStrictEqual([
    [1, 2],
    [3, 4],
    [5, 6],
  ]);
});
