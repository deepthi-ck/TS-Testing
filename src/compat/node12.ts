/** Node.js 12 — matrix verbatim. TypeScript emit target ES2018. */
export const testableVersion = "Node.js 12";
export const node = "12";
export function score(openPoints: number, blocked: number): number {
  const risk = openPoints + blocked * 5;
  if (risk > 100) {
    return 100;
  }
  return risk < 0 ? 0 : risk;
}
