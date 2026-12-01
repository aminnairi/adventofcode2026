export function sort<A>(compare?: (first: A, second: A) => number) {
  return (items: A[]) => {
    return items.sort(compare);
  };
}
