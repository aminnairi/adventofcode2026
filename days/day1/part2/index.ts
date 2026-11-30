import { until } from "@adventofcode/library/until";

export const solve = (input: string) => {
  const initialValue = [50, 0] as [number, number];

  const [, resets] = input
    .split("\n")
    .filter((line) => line.trim().length !== 0)
    .reduce(([dial, resets], line) => {
      const direction = line.slice(0, 1);
      const clicks = Number(line.slice(1) || 0);

      if (direction === "R") {
        return until(clicks).reduce(
          ([dial, resets]) => {
            const nextDial = dial + 1;

            if (nextDial > 99) {
              return [0, resets + 1];
            }

            return [nextDial, resets];
          },
          [dial, resets] as [number, number],
        );
      }

      return until(clicks).reduce(
        ([dial, resets]) => {
          const nextDial = dial - 1;

          if (nextDial === 0) {
            return [nextDial, resets + 1];
          }

          if (nextDial < 0) {
            return [99, resets];
          }

          return [nextDial, resets];
        },
        [dial, resets] as [number, number],
      );
    }, initialValue);

  return resets;
};
