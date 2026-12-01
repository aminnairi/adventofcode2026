import { pipe, string, array, combine, tuple } from "@adventofcode/library";

export const solve = (input: string) => {
  return pipe(
    input,
    string.lines,
    array.occurrences,
    array.sortBy(tuple.second),
    array.take(3),
    array.map(combine(tuple.first, string.toNumber)),
    array.product,
  );
};
