export function dropWhile<A>(condition: (item: A) => boolean) {
  return (items: ReadonlyArray<A>): ReadonlyArray<A> => {
    return items.slice(items.findIndex((value) => {
      return condition(value);
    }));
  };
}
