export function findIndex<A>(condition: (item: A) => boolean) {
  return (items: Readonly<Generator<A>>): number => {
    let index = 0;

    for (const item of items) {
      if (condition(item)) {
        break;
      }

      index++;
    }

    return index;
  };
}
