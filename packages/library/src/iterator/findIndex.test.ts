import { findIndex } from "./findIndex";
import { test, expect } from "vitest";

function* infinite(): Readonly<Generator<number>> {
  let item = 0;

  while (true) {
    yield item;
    item++;
  }
}

test("It should return the index of a value inside a generator", () => {
  expect(findIndex(item => item === 4)(infinite())).toEqual(4);
});
