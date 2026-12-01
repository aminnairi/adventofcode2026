export function sort<A>(compare?: (first: A, second: A) => number) {
  return (items: ReadonlyArray<A>) => items.toSorted(compare);
}
