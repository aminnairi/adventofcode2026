export function occurrences(items: string[]): Record<string, number> {
  return items.reduce((occurrences, item) => {
    return {
      ...occurrences,
      [item]: (occurrences[item] ?? 0) + 1
    };
  }, {} as Record<string, number>);
}
