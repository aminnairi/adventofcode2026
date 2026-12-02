import { characters } from "./characters";
import { test, expect } from "vitest";

test("It should return all characters from a given string", () => {
  expect(characters()("string")).toStrictEqual(["s", "t", "r", "i", "n", "g"]);
});
