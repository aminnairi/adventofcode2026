export function take(count: number) {
  return function*(generator: Generator<string>) {
    yield* generator.take(count);
  }
}
