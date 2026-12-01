export function sortBy<A>(extractor: (item: A) => number) {
  return (items: ReadonlyArray<A>): ReadonlyArray<A> => 
    items.toSorted((first, second) => {
      return extractor(first) - extractor(second);
    })
  ;
}
