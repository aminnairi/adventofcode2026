export function drop<A>(count: number) {
  return function*(items: Readonly<Generator<A>>) {
    for (const item of items) {
      if (count <= 0) {
        yield item;
        continue;
      }

      count--;
    }
  };
}
