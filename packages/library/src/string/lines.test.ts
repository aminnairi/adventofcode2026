import { lines } from "./lines";
import { test, expect } from "vitest";

test("It should turn a string into lines without starting or ending blank spaces", () => {
  expect(lines("   \nFirst\nSecond\nThird\n    ")).toStrictEqual([
    "First",
    "Second",
    "Third",
  ]);
});
