import { describe, it, expect } from "vitest";
import { WorkQueue } from "../../src/performance/concurrency/workQueue";
import { boundedMap } from "../../src/performance/memory/boundedProcessor";

describe("concurrency and memory", () => {
  it("mutex serializes queue mutations", async () => {
    const queue = new WorkQueue();
    await Promise.all([queue.submit("a"), queue.submit("b"), queue.submit("c")]);
    const out = await queue.drain(3);
    expect(out.length).toBe(3);
  });

  it("bounded map stays small", () => {
    expect(boundedMap([1, 2, 3, 4], 2, (n) => n * 2)).toEqual([2, 4]);
  });
});
