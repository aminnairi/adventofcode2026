import { from } from "./from";
import { test, expect } from "vitest";

test("It should return a tupe from a list of two values", () => {
  expect(from(1, 2)).toStrictEqual([1, 2]);
});
