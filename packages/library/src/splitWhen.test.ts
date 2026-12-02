import { splitWhen } from "./splitWhen";
import { expect, test } from "vitest";

test("It should split the array into chunks correctly", () => {
  expect(splitWhen(item => item % 3 === 0, [1, 2, 3, 4, 5, 6, 7, 8, 9])).toStrictEqual([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ]);
});

test("It should split the array into chunks correctly using a partially applied function", () => {
  expect(splitWhen<number>(item => item % 3 === 0)([1, 2, 3, 4, 5, 6, 7, 8, 9])).toStrictEqual([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ]);
});
