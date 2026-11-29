import { test, expect } from "vitest";
import { readLines } from "./readLines";

test("should return the correct lines", async () => {
  const lines = await readLines("data/input.txt");

  expect(lines).toStrictEqual([
    "some",
    "lines",
    "here",
  ]);
});
