import { map } from "./map";
import { test, expect } from "vitest";

test("It should update all values of an array", () => {
  expect(map<number, number>(x => x + 1)([1, 2, 3])).toStrictEqual([2, 3, 4]);
});
