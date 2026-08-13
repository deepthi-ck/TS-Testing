import { WorkQueue } from "../performance/concurrency/workQueue";

export class NotificationService {
  constructor(private readonly queue: WorkQueue) {}

  submit(message: string): void {
    this.queue.submitSync(message);
  }

  drain(max: number): string[] {
    return this.queue.drainSync(max);
  }
}
