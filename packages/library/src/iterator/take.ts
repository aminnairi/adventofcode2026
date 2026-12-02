export function take<A>(count: number) {
  return function*(items: Readonly<Generator<A>>): Readonly<Generator<A>> {
    for (const item of items) {
      if (count <= 0) {
        return;
      }

      yield item;
      count--;
    }
  }
}
