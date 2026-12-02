import { cycle } from "./cycle";
import { test, expect } from "vitest";

test("It should cycle infinitely through the elements of an array", () => {
  expect(cycle([1, 2, 3]).take(9).toArray()).toStrictEqual([1, 2, 3, 1, 2, 3, 1, 2, 3]);
});
