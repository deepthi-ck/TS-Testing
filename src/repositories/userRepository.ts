import { Role, Store, User } from "../models/types";
import { UserModel } from "../models/userModel";

export class UserRepository {
  constructor(private readonly store: Store) {}

  findByUsername(username: string): User | null {
    for (let i = 0; i < this.store.users.length; i += 1) {
      if (this.store.users[i].username === username) {
        return this.store.users[i];
      }
    }
    return null;
  }

  add(fields: { username: string; passwordHash: string; role: Role; active: boolean }): User {
    const user = new UserModel({
      id: this.store.nextUserId,
      username: fields.username,
      passwordHash: fields.passwordHash,
      role: fields.role,
      active: fields.active
    });
    this.store.nextUserId += 1;
    this.store.users.push(user);
    return user;
  }
}
