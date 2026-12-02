export function array<A>(generator: Readonly<Generator<A>>): ReadonlyArray<A> {
  return [...generator];
}
