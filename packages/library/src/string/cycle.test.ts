import { cycle } from "./cycle";
import { test, expect } from "vitest";

test("It should return a cycle of all characters", () => {
  expect(cycle("abc").take(9).toArray()).toStrictEqual(["a", "b", "c", "a", "b", "c", "a", "b", "c"]);
});
