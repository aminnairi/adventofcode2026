export function take(count: number) {
  return <A>(items: ReadonlyArray<A>) => 
    items.slice(0, count)
  
}
