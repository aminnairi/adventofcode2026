import { except } from "./except";
import { expect, test } from "vitest";

test("It should remvoe any value that match a function", () => {
  expect(except<number>(x => x % 2 === 0)([1, 2, 3, 4, 5])).toStrictEqual([1, 3, 5]);
});
