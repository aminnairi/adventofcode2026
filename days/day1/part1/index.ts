import { readLines } from "@adventofcode/library/filesystem/readLines";
import { compose } from "@adventofcode/library/functions/compose";
import { add } from "@adventofcode/library/math/add";
import { stringToNumber } from "@adventofcode/library/transformations/stringToNumber";
import { map } from "@adventofcode/library/array/map";
import { sum } from "@adventofcode/library/array/sum";

const lines = await readLines("data/input.txt");

const solve = compose(
  map(stringToNumber),
  map(add(1)),
  sum,
);

const solution = solve(lines);

console.log(solution);
