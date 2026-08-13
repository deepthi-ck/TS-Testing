export class DomainError extends Error {
  readonly statusCode: number;
  readonly name = "DomainError";

  constructor(message: string, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
  }
}

export function requireActive(user: { active: boolean } | null): void {
  if (!user || !user.active) {
    throw new DomainError("inactive user", 403);
  }
}

export function canManageProject(
  user: { id: number; role: string; active: boolean } | null,
  ownerId: number
): boolean {
  requireActive(user);
  if (!user) {
    return false;
  }
  if (user.role === "ADMIN") {
    return true;
  }
  return user.role === "MANAGER" && user.id === ownerId;
}

export function assertCanManageProject(
  user: { id: number; role: string; active: boolean } | null,
  ownerId: number
): void {
  if (!canManageProject(user, ownerId)) {
    throw new DomainError("not allowed to manage this project", 403);
  }
}
