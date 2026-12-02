export function* cycle(text: string): Readonly<Generator<string>> {
  while (true) {
    for (const character of text) {
      yield character;
    }
  }
}
