import { Role, User } from "./types";

export class UserModel implements User {
  readonly id: number;
  username: string;
  passwordHash: string;
  role: Role;
  active: boolean;

  constructor(fields: User) {
    this.id = fields.id;
    this.username = fields.username;
    this.passwordHash = fields.passwordHash;
    this.role = fields.role;
    this.active = fields.active;
  }
}
