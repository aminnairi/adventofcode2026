export function* range(start: number, end: number, step: number = 1): Readonly<Generator<number>> {
  for (let item = start; item <= end; item += step) {
    yield item;
  }
}
