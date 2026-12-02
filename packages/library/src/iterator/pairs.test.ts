import { pairs } from "./pairs";
import { test, expect } from "vitest";

test("It should generate all pairs from an array", () => {
  expect(pairs([1, 2, 3]).toArray()).toStrictEqual([
    [1, 2],
    [1, 3],
    [2, 3],
  ]);
});
