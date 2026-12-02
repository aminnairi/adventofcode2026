import { accumulate } from "./accumulate";
import { test, expect } from "vitest";

test("It should return an accumulation of an array", () => {
  expect(accumulate<number, number>(0, (total, item) => total + item)([1, 2, 3, 4, 5])).toEqual(15);
});
