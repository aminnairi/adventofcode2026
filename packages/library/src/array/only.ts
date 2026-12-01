export function only<A>(condition: (item: A) => boolean) {
  return (items: ReadonlyArray<A>): ReadonlyArray<A> => 
    items.filter((value) => {
      return condition(value);
    })
  ;
}
