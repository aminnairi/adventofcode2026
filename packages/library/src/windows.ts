export function windows<A>(items: ReadonlyArray<A>, size: number): ReadonlyArray<ReadonlyArray<A>> {
  return items.reduce((previousWindows, _, index) => {
    const lastIndex = index + size;

    if (lastIndex > items.length) {
      return previousWindows;
    }

    return [
      ...previousWindows,
      items.slice(index, lastIndex),
    ];
  }, [] as ReadonlyArray<ReadonlyArray<A>>);
}
