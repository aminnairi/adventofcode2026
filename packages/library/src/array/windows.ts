export function windows<A>(size: number): (items: ReadonlyArray<A>) => ReadonlyArray<ReadonlyArray<A>>
export function windows<A>(size: number, items: ReadonlyArray<A>): ReadonlyArray<ReadonlyArray<A>>
export function windows<A>(size: number, items?: ReadonlyArray<A>): ReadonlyArray<ReadonlyArray<A>> | ((items: ReadonlyArray<A>) => ReadonlyArray<ReadonlyArray<A>>) {
  function compute(size: number, items: ReadonlyArray<A>): ReadonlyArray<ReadonlyArray<A>> {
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

  if (items) {
    return compute(size, items);
  }

  return function(items: ReadonlyArray<A>) {
    return compute(size, items);
  }
}
