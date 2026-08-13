export interface ProjectDto {
  id: number;
  name: string;
  status: string;
  ownerId: number;
}

export interface TaskDto {
  id: number;
  projectId: number;
  title: string;
  status: string;
  storyPoints: number;
  priority: number;
}
