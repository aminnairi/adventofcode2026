export function* cartesian<A, B>(first: ReadonlyArray<A>, second: ReadonlyArray<B>): Readonly<Generator<[A, B]>> {
  for (const left of first) {
    for (const right of second) {
      yield [left, right];
    }
  }
}
