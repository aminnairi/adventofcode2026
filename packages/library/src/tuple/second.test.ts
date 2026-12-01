import { second } from "./second";
import { test, expect } from "vitest";

test("It should return the second element of a tuple", () => {
  const tuple = [1, 2] as [number, number];

  expect(second(tuple)).toEqual(2);
});
