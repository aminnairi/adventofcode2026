export function add(second: number): (first: number) => number
export function add(first: number, second: number): number
export function add(first: number, second?: number | undefined): number | ((second: number) => number) {
  if (second === undefined) {
    return function(second: number) {
      return first + second;
    }
  }

  return first + second;
}
