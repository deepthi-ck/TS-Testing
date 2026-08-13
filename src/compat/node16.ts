/** Node.js 16 — AbortController / timers. */
export const testableVersion = "Node.js 16";
export const node = "16";
export function withTimeout(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}
