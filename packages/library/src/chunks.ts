export function chunks<A>(items: ReadonlyArray<A>, size: number): ReadonlyArray<ReadonlyArray<A>> {
  if (items.length === 0) {
    return [];
  }

  const chunk = items.slice(0, size),
   remainingItems = items.slice(size);

  return [chunk, ...chunks(remainingItems, size)];
}
