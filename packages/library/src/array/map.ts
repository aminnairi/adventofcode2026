export function map<A, B>(update: (value: A) => B) {
  return (items: ReadonlyArray<A>): ReadonlyArray<B> => 
    items.map(value => update(value))
  
}
