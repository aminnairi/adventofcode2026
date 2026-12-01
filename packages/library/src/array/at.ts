export function at<A>(index: number, fallback: A) {
  return (items: A[]): A => {
    return items.at(index) ?? fallback;
  }
}
