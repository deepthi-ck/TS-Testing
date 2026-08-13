import { User } from "../models/types";
import { UserRepository } from "../repositories/userRepository";
import { equalsFixedTime, hashPassword } from "../security/passwordHasher";

export function parseBasicAuth(header: string | undefined): { username: string; password: string } | null {
  if (!header || header.indexOf("Basic ") !== 0) {
    return null;
  }
  const encoded = header.slice(6);
  const decoded = Buffer.from(encoded, "base64").toString("utf8");
  const idx = decoded.indexOf(":");
  if (idx === -1) {
    return null;
  }
  return { username: decoded.slice(0, idx), password: decoded.slice(idx + 1) };
}

export function authenticate(users: UserRepository, header: string | undefined): User | null {
  const parsed = parseBasicAuth(header);
  if (!parsed) {
    return null;
  }
  const user = users.findByUsername(parsed.username);
  if (!user || !user.active) {
    return null;
  }
  const expected = hashPassword(parsed.password);
  if (!equalsFixedTime(expected, user.passwordHash)) {
    return null;
  }
  return user;
}
