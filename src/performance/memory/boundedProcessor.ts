export function streamRows(payload: string, maxRows: number): string[] {
  const rows: string[] = [];
  const lines = String(payload).split(/\r?\n/);
  for (let i = 0; i < lines.length && rows.length < maxRows; i += 1) {
    const line = lines[i].replace(/^\s+|\s+$/g, "");
    if (line) {
      rows.push(line);
    }
  }
  return rows;
}

export function boundedMap<T, R>(input: T[], max: number, mapper: (item: T) => R): R[] {
  const limit = Math.min(input.length, max);
  const out: R[] = [];
  for (let i = 0; i < limit; i += 1) {
    out.push(mapper(input[i]));
  }
  return out;
}
