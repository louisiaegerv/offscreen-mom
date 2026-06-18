import { db } from "../index";
import { users, userRoles } from "../schema";
import { eq, sql } from "drizzle-orm";

export async function getUsersWithRoles(): Promise<
  {
    id: number;
    clerkId: string;
    email: string | null;
    firstName: string | null;
    lastName: string | null;
    imageUrl: string | null;
    createdAt: Date | null;
    role: string | null;
  }[]
> {
  return db
    .select({
      id: users.id,
      clerkId: users.clerkId,
      email: users.email,
      firstName: users.firstName,
      lastName: users.lastName,
      imageUrl: users.imageUrl,
      createdAt: users.createdAt,
      role: sql<string>`COALESCE(${userRoles.role}, 'user')`.as("role"),
    })
    .from(users)
    .leftJoin(userRoles, eq(users.clerkId, userRoles.userId))
    .orderBy(users.createdAt);
}
