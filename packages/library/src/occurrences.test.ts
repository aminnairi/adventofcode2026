import { occurrences } from "./occurrences";
import { test, expect } from "vitest";

test("Should compute the occurrences of an array correctly", () => {
  expect(occurrences(["52", "72", "72", "52", "37", "72"])).toStrictEqual({
    52: 2,
    72: 3,
    37: 1,
  });
});
