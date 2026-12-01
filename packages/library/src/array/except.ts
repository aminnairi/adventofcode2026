export function except<A>(condition: (item: A) => boolean) {
  return (items: A[]): A[] => {
    return items.filter(item => {
      return !condition(item);
    });
  }
}
