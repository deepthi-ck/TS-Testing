import { Mutex } from "./mutex";

export class WorkQueue {
  private pending: string[] = [];
  processed = 0;
  private readonly mutex = new Mutex();

  submit(message: string): Promise<void> {
    return this.mutex.acquire().then(() => {
      this.pending.push(message);
      this.mutex.release();
    });
  }

  drain(max: number): Promise<string[]> {
    return this.mutex.acquire().then(() => {
      const take = Math.max(max, 0);
      const out = this.pending.splice(0, take);
      this.processed += out.length;
      this.mutex.release();
      return out;
    });
  }

  submitSync(message: string): void {
    this.pending.push(message);
  }

  drainSync(max: number): string[] {
    const take = Math.max(max, 0);
    const out = this.pending.splice(0, take);
    this.processed += out.length;
    return out;
  }
}
