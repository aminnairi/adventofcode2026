import { readFile } from "node:fs/promises";
import { Numeric, Text, Tuple } from "@adventofcode/library";

const buffer = await readFile("data/input.txt");
const text = Text.from(buffer.toString());

const lines = text.lines.update(line => {
  return line.splitAtIndex(1).updateSecond(second => {
    return second.toNumericOr(Numeric.from(0));
  });
}).transform(Tuple.from(Numeric.from(0), Numeric.from(0)), (accumulator, movement) => {
  if (movement.first.equals(Text.from("L"))) {
    const rotation = accumulator.first.subtract(movement.second);

    if (rotation.negative) {
      return Tuple.from(
        rotation,
        accumulator.second.increment(),
      );
    }

    return Tuple.from(
      rotation,
      accumulator.second,
    );
  }

  const rotation = accumulator.first.add(movement.second);

  if (rotation.greaterThan(Numeric.from(99))) {
    return Tuple.from(
      rotation,
      accumulator.second.increment(),
    );
  }

  return Tuple.from(
    rotation,
    accumulator.second,
  );
});

console.log(lines.second.unwrap());
