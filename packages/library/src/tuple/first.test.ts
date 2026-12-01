import { first } from "./first";
import { expect, test } from "vitest";

test("It should return the first element of a tuple", () => {
  const tuple =  [1, 2] as [number, number];

  expect(first(tuple)).toEqual(1);
});
