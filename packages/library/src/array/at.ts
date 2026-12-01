export function at<A>(index: number, fallback: A) {
  return (items: ReadonlyArray<A>): A => 
    items.at(index) ?? fallback
  
}
