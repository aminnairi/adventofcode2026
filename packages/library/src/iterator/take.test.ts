import { take } from "./take";
import { test, expect } from "vitest";

function* infinite(): Readonly<Generator<number>> {
  let item = 0;

  while (true) {
    yield item++;
  }
}

test("It should take an arbitrary number of elements from an iterator", () => {
  expect(take(3)(infinite()).toArray()).toStrictEqual([0, 1, 2]);
});
