import { product } from "./product";
import { test, expect } from "vitest";

test("It should multiply all values of an array", () => {
  expect(product([1, 2, 3, 4, 5])).toEqual(120);
});
