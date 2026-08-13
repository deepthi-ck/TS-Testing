/** Node.js 14 — optional chaining / nullish coalescing in TypeScript source. */
export const testableVersion = "Node.js 14";
export const node = "14";
export function label(task: { title?: string } | null): string {
  return task?.title ?? "untitled";
}
