export function array<A>(generator: Readonly<Iterable<A>>): ReadonlyArray<A> {
  return [...generator];
}
