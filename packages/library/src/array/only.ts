export function only<A>(condition: (item: A) => boolean) {
  return (items: A[]): A[] => {
    return items.filter((value) => {
      return condition(value);
    });
  };
}
