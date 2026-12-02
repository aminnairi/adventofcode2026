export function* cycle<A>(items: ReadonlyArray<A>): Readonly<Generator<A>> {
  while (true) {
    for (const item of items) {
      yield item;
    }
  }
}
