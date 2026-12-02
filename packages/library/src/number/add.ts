export function add(second: number) {
  return (first: number): number => {
    return first + second;
  };
}
