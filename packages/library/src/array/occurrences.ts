export function occurrences<A>(items: ReadonlyArray<A>): ReadonlyArray<readonly [A, number]> {
  return items.reduce((previousOccurrences, item) => {
    const foundOccurrence = previousOccurrences.find(([value]) => 
      value === item
    );

    if (foundOccurrence) {
      return previousOccurrences.map(([value, occurrence]) => {
        if (value === item) {
          return [value, occurrence + 1];
        }

        return [value, occurrence];
      });
    }

    return [
      ...previousOccurrences,
      [item, 1]
    ];
  }, [] as ReadonlyArray<readonly [A, number]>);
}
