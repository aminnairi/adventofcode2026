import { array, pipe, string, iterator, tuple } from "@adventofcode/library";
import { sort } from "./library/sort";

export const solve = (program: string) => {
  const initialWaypoints = "roygbv";
  const waypoints = pipe(initialWaypoints, string.characters(), array.cycle);

  return pipe(
    sort(program),
    array.accumulate(tuple.from(0, waypoints), ([distance, previousWaypoints], instruction) => {
      const travel = pipe(
        previousWaypoints,
        iterator.drop(1),
        iterator.findIndex(string.equals(instruction)),
      );

      const nextWaypoints = pipe(
        initialWaypoints,
        string.characters(),
        array.cycle,
        iterator.drop(1),
        iterator.dropUntil(string.equals(instruction)),
      );

      return tuple.from(distance + travel + 1, nextWaypoints);
    }),
    tuple.first,
  );
};
