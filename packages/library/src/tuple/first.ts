export function first<A>(tuple: readonly [A, unknown]): A {
  return tuple[0];
}
