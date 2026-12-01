import { toNumber } from "./toNumber";
import { test, expect } from "vitest";

test("It should parse a number correctly", () => {
  expect(toNumber("123")).toEqual(123);
  expect(toNumber("123.456")).toEqual(123.456);
  expect(toNumber("Amin")).toEqual(0);
});
