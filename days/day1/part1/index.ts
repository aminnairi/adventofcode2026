import { until } from "@adventofcode/library/until";

export const solve = (input: string) => {
  const [resets] = input
    .split("\n")
    .filter((line) => line.trim().length !== 0)
    .reduce(
      ([resets, dial], line) => {
        const direction = line.slice(0, 1);
        const clicks = Number(line.slice(1) || 0);

        const nextDial = until(clicks).reduce((dial) => {
          const nextDial = direction === "R" ? dial + 1 : dial - 1;

          if (nextDial > 99) {
            return 0;
          }

          if (nextDial > 99) {
            return 0;
          }

          if (nextDial < 0) {
            return 99;
          }

          return nextDial;
        }, dial);

        if (nextDial === 0) {
          return [resets + 1, nextDial];
        }

        return [resets, nextDial];
      },
      [0, 50] as [number, number],
    );

  return resets;
};
