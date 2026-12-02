import { effect } from "./effect";
import { test, expect, vi } from "vitest";

test("It should trigger an effect function", () => {
  const callback = vi.fn();

  effect((value) => {
    callback(value);
  })(123);

  expect(callback).toHaveBeenCalled();
});
