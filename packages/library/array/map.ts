export type Update<A, B> = (input: A) => B

export function map<A, B>(update: Update<A, B>): (items: ReadonlyArray<A>) => ReadonlyArray<B>;
export function map<A, B>(update: Update<A, B>, items: ReadonlyArray<A>): ReadonlyArray<B>
export function map<A, B>(update: Update<A, B>, items?: ReadonlyArray<A>): ReadonlyArray<B> | ((items: ReadonlyArray<A>) => ReadonlyArray<B>)  {
  const compute = (items: ReadonlyArray<A>) => {
    return items.map(value => update(value));
  }

  if (items === undefined) {
    return function(items: ReadonlyArray<A>) {
      return compute(items);
    }
  }

  return compute(items);
}
