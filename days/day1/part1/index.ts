import { Numeric, Text, Tuple } from "@adventofcode/library";

export const solve = (input: Text) => {
  const output = input.lines
    .update((line) => {
      return line.splitAtIndex(1).updateSecond((second) => {
        return second.toNumericOr(Numeric.from(0));
      });
    })
    .transform(Tuple.from(Numeric.from(50), Numeric.from(0)), (accumulator, movement) => {
      const dial = accumulator.first;
      const clicks = accumulator.second;
      const direction = movement.first;
      const rotation = movement.second;

      const updatedDial = direction.when(
        (previousDirection) => previousDirection.equals(Text.from("R")),
        () =>
          dial
            .add(rotation)
            .modulo(Numeric.from(100))
            .when(
              (previousDial) => previousDial.greaterThan(Numeric.from(99)),
              (previousDial) => previousDial.subtract(Numeric.from(100)),
              (previousDial) => previousDial,
            ),
        () =>
          dial
            .subtract(rotation)
            .modulo(Numeric.from(100))
            .when(
              (previousDial) => previousDial.negative,
              (previousDial) => previousDial.add(Numeric.from(100)),
              (previousDial) => previousDial,
            ),
      );

      const updatedClicks = updatedDial.when(
        (previousDial) => previousDial.equals(Numeric.from(0)),
        () => clicks.increment(),
        () => clicks,
      );

      return Tuple.from(updatedDial, updatedClicks);
    });

  const clicks = output.second.unwrap();

  return clicks;
};
