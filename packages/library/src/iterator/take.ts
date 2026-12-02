export function take<A>(count: number) {
  return function*(items: Readonly<Iterable<A>>): Readonly<Iterable<A>> {
    for (const item of items) {
      if (count <= 0) {
        return;
      }

      yield item;
      count--;
    }
  }
}
