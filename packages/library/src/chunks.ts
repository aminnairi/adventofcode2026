export function chunks<A>(items: A[], size: number): A[][] {
  if (items.length === 0) {
    return [];
  }

  const chunk = items.slice(0, size);
  const remainingItems = items.slice(size);

  return [chunk, ...chunks(remainingItems, size)];
}
