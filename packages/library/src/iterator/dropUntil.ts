export function dropUntil<A>(condition: (item: A) => boolean) {
  return function*(items: Generator<A>): Generator<A> {
    let dropping = true;

    for (const item of items) {
      if (!dropping) {
        yield item;
        continue
      }

      if (condition(item)) {
        dropping = false;
        yield item;
        continue;
      }
    }
  };
}
