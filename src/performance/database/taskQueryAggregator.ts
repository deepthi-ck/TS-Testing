import { Task } from "../../models/types";

export function pointsByStatus(loaded: Task[]): Record<string, number> {
  const totals: Record<string, number> = {};
  for (let i = 0; i < loaded.length; i += 1) {
    const task = loaded[i];
    if (!totals[task.status]) {
      totals[task.status] = 0;
    }
    totals[task.status] += task.storyPoints;
  }
  return totals;
}
