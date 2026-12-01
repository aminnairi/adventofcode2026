export function reverseSortBy<A>(extractor: (item: A) => number) {
  return (items: ReadonlyArray<A>): ReadonlyArray<A> =>
    items.toSorted((first, second) => {
      return extractor(second) - extractor(first);
    });
}
