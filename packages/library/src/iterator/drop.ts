export function drop<A>(count: number) {
  return function*(generator: Generator<A>) {
    yield* generator.drop(count);
  };
}
