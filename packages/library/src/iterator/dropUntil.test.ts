import { dropUntil } from "./dropUntil";
import { test, expect } from "vitest";

function* items(): Readonly<Generator<number>> {
  yield 0;
  yield 1;
  yield 2;
  yield 3;
  yield 4;
  yield 5;
  yield 6;
  yield 7;
  yield 8;
  yield 9;
}

test("It should remove all value until a condition is met", () => {
  expect(dropUntil(item => item === 4)(items()).toArray()).toStrictEqual([4, 5, 6, 7, 8, 9]);
});
