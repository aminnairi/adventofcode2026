import { chunks } from "./chunks";
import { test, expect } from "vitest";

test("It should create chunks of N size from an array of items correctly", () => {
  expect(chunks([1, 2, 3, 4, 5, 6, 7, 8], 2)).toStrictEqual([
    [1, 2],
    [3, 4],
    [5, 6],
    [7, 8],
  ]);
});
