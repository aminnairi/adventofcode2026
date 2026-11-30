export function windows<A>(items: A[], size: number): A[][] {
  return items.reduce((previousWindows, _, index) => {
    const lastIndex = index + size;

    if (lastIndex > items.length) {
      return previousWindows;
    }

    return [
      ...previousWindows,
      items.slice(index, lastIndex),
    ];
  }, [] as A[][]);
}
