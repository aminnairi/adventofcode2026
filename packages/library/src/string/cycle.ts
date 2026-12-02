export function* cycle(text: string): Readonly<Iterable<string>> {
  while (true) {
    for (const character of text) {
      yield character;
    }
  }
}
