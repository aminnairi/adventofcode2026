import { chunks } from "./chunks";
import { expect, test } from "vitest";

test("It should create chunks of N size from an array of items correctly", () => {
  expect(chunks(2)([1, 2, 3, 4, 5, 6, 7, 8])).toStrictEqual([
    [1, 2],
    [3, 4],
    [5, 6],
    [7, 8],
  ]);
});
