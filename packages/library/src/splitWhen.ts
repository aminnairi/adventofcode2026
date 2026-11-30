export function splitWhen<A>(items: A[], condition: (item: A) => boolean): A[][] {
  return items.reduce((chunks, item, index) => {
    const remainingChunks = chunks.slice(0, -1);
    const lastChunk = chunks.at(-1);

    if (lastChunk) {
      if (condition(item)) {
        if (index !== items.length - 1) {
          return [...remainingChunks, [...lastChunk, item], []];
        }
      }

      return [...remainingChunks, [...lastChunk, item]];
    }

    return [...remainingChunks, [item]];
  }, [] as A[][]);
}
