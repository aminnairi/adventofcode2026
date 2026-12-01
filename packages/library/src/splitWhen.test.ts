import { splitWhen } from "./splitWhen";
import { expect, test } from "vitest";

test("It should split the array into chunks correctly", () => {
  expect(splitWhen([1, 2, 3, 4, 5, 6, 7, 8, 9], (item) => item % 3 === 0)).toStrictEqual([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ]);
});
