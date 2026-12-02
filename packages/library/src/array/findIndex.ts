export function findIndex<A>(condition: (item: A) => boolean) {
  return (items: ReadonlyArray<A>): number => {
    return items.findIndex(item => condition(item));
  };
}
