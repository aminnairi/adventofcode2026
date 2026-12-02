import { test, expect } from "vitest";
import { sort } from "./sort";

test("It should sort the input correctly", () => {
  expect(sort("vrvbvg")).toStrictEqual(["r", "v", "v", "v", "b", "g"]);
  expect(sort("rybryb")).toStrictEqual(["r", "r", "b", "b", "y", "y"]);
});
