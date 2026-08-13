import { Store } from "../models/types";

export function createStore(): Store {
  return {
    users: [],
    projects: [],
    tasks: [],
    nextUserId: 1,
    nextProjectId: 1,
    nextTaskId: 1
  };
}
