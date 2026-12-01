export function map<A, B>(update: (value: A) => B) {
  return (items: A[]): B[] => {
    return items.map(value => update(value));
  }
}
