import { equals } from "./equals";
import { test, expect } from "vitest";

test("It should check that two strings are equal", () => {
  expect(equals("string")("string")).toEqual(true);
});
