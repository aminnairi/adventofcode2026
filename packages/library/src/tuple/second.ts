export function second<B>(tuple: readonly [unknown, B]): B {
  return tuple[1];
}
