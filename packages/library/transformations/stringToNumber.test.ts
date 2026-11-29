import { test, expect } from "vitest";
import { stringToNumber } from "./stringToNumber";

test("Should parse a number from a string correctly", () => {
  expect(stringToNumber("123.456")).toEqual(123.456);
});

test("Should return zero when the string does not contain a number", () => {
  expect(stringToNumber("abc")).toEqual(0);
});
