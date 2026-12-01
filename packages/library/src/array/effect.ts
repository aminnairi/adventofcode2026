export function effect<A>(callback: (item: A) => void) {
  return (items: A[]): void => {
    items.forEach(item => {
      callback(item);
    });
  }
}
