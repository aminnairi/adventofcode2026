export function drop<A>(count: number) {
  return (items: ReadonlyArray<A>): ReadonlyArray<A> => {
    return items.slice(count);
  };
}
