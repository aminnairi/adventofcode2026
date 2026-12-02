function compute <A>( condition: (item: A) => boolean, items: ReadonlyArray<A>): ReadonlyArray<ReadonlyArray<A>> {
  return items.reduce((chunks, item, index) => {
    const remainingChunks = chunks.slice(0, -1);
    const lastChunk = chunks.at(-1);

    if (lastChunk) {
      if (condition(item) && index !== items.length - 1) {
        return [...remainingChunks, [...lastChunk, item], []];
      }

      return [...remainingChunks, [...lastChunk, item]];
    }

    return [...remainingChunks, [item]];
  }, [] as ReadonlyArray<ReadonlyArray<A>>);
};

export function splitWhen<A>(condition: (item: A) => boolean): (items: ReadonlyArray<A>) => ReadonlyArray<ReadonlyArray<A>>
export function splitWhen<A>(condition: (item: A) => boolean, items: ReadonlyArray<A>): ReadonlyArray<ReadonlyArray<A>>
export function splitWhen<A>(condition: (item: A) => boolean, items?: ReadonlyArray<A>): ReadonlyArray<ReadonlyArray<A>> | ((items: ReadonlyArray<A>) => ReadonlyArray<ReadonlyArray<A>>) {
  if (items) {
    return compute(condition, items);
  }

  return (items: ReadonlyArray<A>): ReadonlyArray<ReadonlyArray<A>> => {
    return compute(condition, items);
  }
}
