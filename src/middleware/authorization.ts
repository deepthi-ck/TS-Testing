import { Role, User } from "../models/types";

export function requireRole(user: User | null, role: Role): boolean {
  return !!user && user.role === role;
}
