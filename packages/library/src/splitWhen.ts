export function splitWhen<A>(items: ReadonlyArray<A>, condition: (item: A) => boolean): ReadonlyArray<ReadonlyArray<A>> {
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
}
