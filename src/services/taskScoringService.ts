import { Task } from "../models/types";

/**
 * Linear O(n) scoring. One loop, cyclomatic complexity well under 15 (lizard gate).
 */
export function backlogRisk(tasks: Task[]): number {
  if (!tasks || tasks.length === 0) {
    return 0;
  }
  let openPoints = 0;
  let blocked = 0;
  let highPriority = 0;
  for (let i = 0; i < tasks.length; i += 1) {
    const task = tasks[i];
    if (task.status === "OPEN" || task.status === "IN_PROGRESS") {
      openPoints += task.storyPoints;
    }
    if (task.status === "BLOCKED") {
      blocked += 1;
    }
    if (task.priority <= 2) {
      highPriority += 1;
    }
  }
  const risk = openPoints + blocked * 5 + highPriority * 2;
  if (risk > 100) {
    return 100;
  }
  return Math.max(risk, 0);
}

export function slaBand(risk: number, criticalProject: boolean, executiveSponsor: boolean): string {
  if (risk >= 80 && criticalProject) {
    return "P1";
  }
  if (risk >= 50 || executiveSponsor) {
    return "P2";
  }
  if (risk >= 20) {
    return "P3";
  }
  return "P4";
}
