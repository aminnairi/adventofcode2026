import { test, expect } from "vitest";
import { map } from "./map";

test("It should double the number correctly", () => {
  expect(map((x) => x + 1, [1, 2, 3])).toStrictEqual([2, 3, 4]);
});

test("It should work with the partial applied function", () => {
  const mapDouble = map<number, number>(x => x + 1);
  expect(mapDouble([1, 2, 3])).toStrictEqual([2, 3, 4]);
});
