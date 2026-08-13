export function filterAndSort(titles: string[], query: string): string[] {
  const needle = query ? String(query).toLowerCase() : "";
  const matches: string[] = [];
  for (let i = 0; i < titles.length; i += 1) {
    const title = titles[i];
    if (title && title.toLowerCase().indexOf(needle) !== -1) {
      matches.push(title);
    }
  }
  matches.sort();
  return matches;
}
