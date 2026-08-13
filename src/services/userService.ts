import { Role, User } from "../models/types";
import { UserRepository } from "../repositories/userRepository";
import { hashPassword } from "../security/passwordHasher";

export class UserService {
  constructor(private readonly users: UserRepository) {}

  register(username: string, passwordHash: string, role: Role): User {
    return this.users.add({
      username,
      passwordHash: passwordHash || hashPassword("unused"),
      role: role || "MEMBER",
      active: true
    });
  }
}
