import { pipe, string, array, number, tuple } from "@adventofcode/library";

export const solve = (input: string) => {
  const waypoints = pipe("roygbv", string.characters());

  return pipe(
    input,
    string.characters(),
    array.accumulate(tuple.from(0, waypoints), ([distance, previousWaypoints], character) => {
      return tuple.from(
        pipe(
          previousWaypoints,
          array.drop(1),
          array.findIndex(string.equals(character)),
          number.add(distance),
          number.add(1),
        ),
        pipe(previousWaypoints, array.dropWhile(string.equals(character)), array.merge(waypoints)),
      );
    }),
    tuple.first,
  );
};
