export function equals(comparison: string) {
  return (text: string): boolean => {
    return text === comparison;
  }
}
