import { take } from "./take";
import { expect, test } from "vitest";

test("It should take N values from an array", () => {
  expect(take(3)([1, 2, 3, 4, 5])).toStrictEqual([1, 2, 3]);
});
