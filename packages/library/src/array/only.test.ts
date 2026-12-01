import { only } from "./only";
import { expect, test } from "vitest";

test("It should remove all value that do not match a condition", () => {
  expect(only<number>(x => x % 2 === 0)([1, 2, 3, 4, 5])).toStrictEqual([2, 4]);
});
