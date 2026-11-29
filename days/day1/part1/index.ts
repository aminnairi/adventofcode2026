import { readFile } from "node:fs/promises";
import { Numeric, Text, Tuple } from "@adventofcode/library";

const buffer = await readFile("data/input.txt");
const text = Text.from(buffer.toString());

const lines = text.lines.update(line => {
  return line.splitAtIndex(1).updateSecond(second => {
    return second.toNumericOr(Numeric.from(0));
  });
}).transform(Tuple.from(Numeric.from(50), Numeric.from(0)), (accumulator, movement) => {
  if (movement.first.equals(Text.from("L"))) {
    const rotation = accumulator.first.subtract(movement.second);

    if (rotation.negative) {
      const newRotation = Numeric.from(100).add(rotation);

      if (newRotation.equals(Numeric.from(0))) {
        return Tuple.from(
          newRotation,
          accumulator.second.increment(),
        );
      }

      return Tuple.from(
        newRotation,
        accumulator.second,
      );
    }

    return Tuple.from(
      rotation,
      accumulator.second,
    );
  }

  const rotation = accumulator.first.add(movement.second);

  if (rotation.greaterThan(Numeric.from(99))) {
    const newRotation = rotation.subtract(Numeric.from(100));

    if (newRotation.equals(Numeric.from(0))) {
      return Tuple.from(
        newRotation,
        accumulator.second.increment(),
      );
    }

    return Tuple.from(
      newRotation,
      accumulator.second,
    );
  }

  return Tuple.from(
    rotation,
    accumulator.second,
  );
});

console.log(lines.second.unwrap());
