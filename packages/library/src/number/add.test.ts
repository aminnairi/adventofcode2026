import { add } from "./add";
import { test, expect } from "vitest";

test("It should add two numbers correctly", () => {
  expect(add(1)(2)).toEqual(3);
});
