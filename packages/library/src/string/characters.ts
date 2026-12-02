export function characters() {
  return (text: string): ReadonlyArray<string> => {
    return text.split("").filter(character => character.length > 0);
  }
}
