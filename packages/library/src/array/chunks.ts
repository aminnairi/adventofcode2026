export function chunks<A>(size: number) {
  return function innerChunks(items: ReadonlyArray<A>): ReadonlyArray<ReadonlyArray<A>> {
    if (items.length === 0) {
      return [];
    }

    const chunk = items.slice(0, size);
    const remainingItems = items.slice(size);

    return [chunk, ...innerChunks(remainingItems)];
  };
}
