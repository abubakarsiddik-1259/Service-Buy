import { UserRole } from "../../../prisma/generated/prisma/enums";

export interface RegisterUserPayload {
  name: string;
  email: string;
  password: string;
  profilePhoto?: string;
  role?: UserRole;
}
