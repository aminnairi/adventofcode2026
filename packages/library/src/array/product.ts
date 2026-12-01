export function product(items: number[]) {
  return items.reduce((total, value) => total * value, 1);
}
