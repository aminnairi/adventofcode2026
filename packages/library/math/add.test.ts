import { test, expect } from "vitest";
import { add } from "./add";

test("Should add two numbers correctly", () => {
  expect(add(1, 2)).toEqual(3);
});

test("Should add two numbers using a partial applied function correctly", () => {
  const increment = add(1);
  expect(increment(2)).toEqual(3);
});
