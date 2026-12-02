export function array<A>(generator: Generator<A>): ReadonlyArray<A> {
  return [...generator];
}
