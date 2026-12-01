import { pipe, string, array } from "@adventofcode/library";

export const solve = (input: string) => {
  return pipe(
    input,
    string.lines,
    array.occurrences,
    array.sort((first, second) => first[1] - second[1]),
    array.take(3),
    array.map(([text]) => Number(text)),
    array.product,
  );
};
