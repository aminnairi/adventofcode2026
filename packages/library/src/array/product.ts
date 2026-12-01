export function product(items: ReadonlyArray<number>) {
  return items.reduce((total, value) => total * value, 1);
}
