import { pipe, string, array } from "@adventofcode/library";

export const solve = (input: string) => {
  return pipe(
    input,
    string.lines,
    array.occurrences,
    array.sort((first, second) => second[1] - first[1]),
    array.take(3),
    array.map(([text]) => Number(text)),
    array.product,
  );
};
