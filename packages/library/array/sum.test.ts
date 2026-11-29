import { test, expect } from "vitest";
import { sum } from "./sum";

test("Should compute the sum of numbers", () => {
  expect(sum([1, 2, 3, 4, 5])).toStrictEqual(15);
});
