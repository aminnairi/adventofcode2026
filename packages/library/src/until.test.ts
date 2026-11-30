import { until } from "./until";
import { expect, test } from "vitest";

test("It should range over a value correctly", () => {
  expect(Array.from(until(10))).toHaveLength(10);
});
