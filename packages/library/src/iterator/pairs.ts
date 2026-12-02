export function* pairs<A>(items: ReadonlyArray<A>): Readonly<Generator<[A, A]>> {
  for (let firstIndex = 0; firstIndex < items.length; firstIndex++) {
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    const first = items[firstIndex] as A;

    for (let secondIndex = firstIndex + 1; secondIndex < items.length; secondIndex++) {
      // oxlint-disable-next-line typescript/no-unsafe-type-assertion
      const second = items[secondIndex] as A;
      yield [first, second];
    }
  }
}
