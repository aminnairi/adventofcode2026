import { pipe, string, array } from "@adventofcode/library";

export const sort = (input: string): ReadonlyArray<string> => {
  const weights: Record<string, number> = {
    r: 6,
    v: 4,
    b: 3,
    g: 2,
    y: 1,
    o: 0,
  };

  return pipe(
    input,
    string.characters(),
    array.sort((first, second) => {
      return (weights[second] ?? 0) - (weights[first] ?? 0);
    }),
  );
};
