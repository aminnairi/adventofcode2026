export function accumulate<A, B>(initialValue: B, transformer: (accumulation: B, item: A) => B) {
  return (items: ReadonlyArray<A>): B => {
    return items.reduce((accumulation, item) => transformer(accumulation, item), initialValue);
  };
}
