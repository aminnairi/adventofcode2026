export function take(count: number) {
  return <A>(items: A[]) => {
    return items.slice(0, count);
  }
}
