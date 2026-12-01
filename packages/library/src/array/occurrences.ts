export function occurrences<A>(items: A[]): [A, number][] {
  return items.reduce((occurrences, item) => {
    const occurrence = occurrences.find(([value]) => {
      return value === item;
    });

    if (occurrence) {
      return occurrences.map(([value, occurrence]) => {
        if (value === item) {
          return [value, occurrence + 1];
        }

        return [value, occurrence];
      });
    }

    return [
      ...occurrences,
      [item, 1]
    ];
  }, [] as [A, number][]);
}
