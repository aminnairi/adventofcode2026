export function except<A>(condition: (item: A) => boolean) {
  return (items: ReadonlyArray<A>): ReadonlyArray<A> => 
    items.filter(item => {
      return !condition(item);
    })
  
}
