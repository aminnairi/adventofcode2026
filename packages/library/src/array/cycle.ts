export function* cycle<A>(items: ReadonlyArray<A>): Readonly<Iterable<A>> {
  while (true) {
    for (const item of items) {
      yield item;
    }
  }
}
