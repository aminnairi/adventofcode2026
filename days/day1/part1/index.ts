export const solve = (input: string) => {
  const solution = Object.entries(
    input
      .split("\n")
      .filter((line) => line.trim().length !== 0)
      .map((line) => Number(line) || 0)
      .reduce(
        (occurrences, number) => {
          return {
            ...occurrences,
            [number]: (occurrences[number] ?? 0) + 1,
          };
        },
        {} as Record<number, number>,
      ),
  ).toSorted((first, second) => {
    return second[1] - first[1];
  }).slice(0, 3).reduce((total, [id]) => {
    return (Number(id) || 0) * total;
  }, 1);

  return solution;
};
