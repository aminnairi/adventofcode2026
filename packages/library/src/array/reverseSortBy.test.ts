import { reverseSortBy } from "./reverseSortBy";
import { expect, test } from "vitest";

test("It should sort an array in reverse order based on a condition", () => {
  expect(reverseSortBy<readonly [number, number]>(x => x[0])([[35, 7], [7, 14], [120, 116]])).toStrictEqual([
    [120, 116],
    [35, 7],
    [7, 14],
  ])
});
