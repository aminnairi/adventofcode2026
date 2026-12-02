export function* cycle(text: string) {
  while (true) {
    for (const character of text) {
      yield character;
    }
  }
}
