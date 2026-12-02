export function merge<A>(nextItems: ReadonlyArray<A>) {
  return (items: ReadonlyArray<A>): ReadonlyArray<A> => {
    return [...items, ...nextItems];
  };
}
