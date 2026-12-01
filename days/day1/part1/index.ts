import { pipe, combine, tuple, string, array } from "@adventofcode/library";

export const solve = (input: string) => {
  return pipe(
    input,
    string.lines,
    array.occurrences,
    array.reverseSortBy(tuple.second),
    array.take(3),
    array.map(combine(tuple.first, string.toNumber)),
    array.product,
  );
};
