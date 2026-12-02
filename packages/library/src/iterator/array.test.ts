import { array } from "./array";
import { test, expect } from "vitest";

function* items(): Readonly<Generator<number>> {
  yield 1
  yield 2
  yield 3
}

test("It should turn an iterator into an array", () => {
  expect(array(items())).toStrictEqual([1, 2, 3]);
});
