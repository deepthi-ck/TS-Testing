import { createHash, timingSafeEqual } from "crypto";

export function hashPassword(value: string): string {
  return createHash("sha256").update(String(value), "utf8").digest("hex");
}

export function equalsFixedTime(left: string, right: string): boolean {
  const a = Buffer.from(String(left), "utf8");
  const b = Buffer.from(String(right), "utf8");
  if (a.length !== b.length) {
    return false;
  }
  return timingSafeEqual(a, b);
}
