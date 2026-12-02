import { merge } from "./merge";
import { test, expect } from "vitest";

test("It should return an array with a new element added at the end", () => {
  expect(merge([4, 5, 6])([1, 2, 3])).toStrictEqual([1, 2, 3, 4, 5, 6]);
});
