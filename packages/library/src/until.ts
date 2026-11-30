export function* until(upperbound: number): Generator<number> {
  for (let index = 0; index < upperbound; index++) {
    yield index;
  }
}
