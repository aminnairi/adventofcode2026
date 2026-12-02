import { findIndex } from "./findIndex";
import { test, expect } from "vitest";

test("It should return the index for a given value", () => {
  expect(findIndex(item => item === 4)([1, 2, 3, 4, 5, 6, 7, 8, 9])).toEqual(3);
});
