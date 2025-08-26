import "next-auth";
import { UserRole } from "@prisma/client";

declare module "next-auth" {
  interface User {
    id: string;
    email: string;
    role: UserRole;
  }

  interface Session {
    user: User;
  }
}
