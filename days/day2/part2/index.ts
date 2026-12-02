import { array, pipe, string, iterator, tuple, number } from "@adventofcode/library";
import { sort } from "./library/sort";

export const solve = (program: string) => {
  const initialWaypoints = "roygbv";
  const waypoints = pipe(initialWaypoints, string.characters(), array.cycle);

  return pipe(
    sort(program),
    array.accumulate(tuple.from(0, waypoints), ([distance, previousWaypoints], instruction) => {
      return tuple.from(
        pipe(
          previousWaypoints,
          iterator.drop(1),
          iterator.findIndex(string.equals(instruction)),
          number.add(1),
          number.add(distance),
        ),
        pipe(
          initialWaypoints,
          string.characters(),
          array.cycle,
          iterator.drop(1),
          iterator.dropUntil(string.equals(instruction)),
        ),
      );
    }),
    tuple.first,
  );
};
