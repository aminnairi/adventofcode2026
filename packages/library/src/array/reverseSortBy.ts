export function reverseSortBy<A>(extractor: (item: A) => number) {
  return (items: A[]): A[] => {
    return items.sort((first, second) => {
      return extractor(second) - extractor(first);
    });
  };
}
