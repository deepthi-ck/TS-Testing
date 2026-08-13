import { DomainError } from "../security/accessGuard";

export function validateTitle(title: string): void {
  if (!title || title.trim() === "" || title.length > 200) {
    throw new DomainError("invalid title", 400);
  }
}

export function validatePriority(priority: number): void {
  if (priority < 1 || priority > 5) {
    throw new DomainError("priority out of range", 400);
  }
}

export function sanitizeText(raw: string | null | undefined): string {
  if (raw === null || raw === undefined) {
    throw new DomainError("missing text", 400);
  }
  const trimmed = String(raw).trim();
  if (trimmed.length === 0 || trimmed.length > 500 || trimmed.indexOf("<") !== -1 || trimmed.indexOf(">") !== -1) {
    throw new DomainError("invalid text", 400);
  }
  return trimmed;
}
