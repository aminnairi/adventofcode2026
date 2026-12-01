export function sortBy<A>(extractor: (item: A) => number) {
  return (items: A[]): A[] => {
    return items.sort((first, second) => {
      return extractor(first) - extractor(second);
    });
  };
}
