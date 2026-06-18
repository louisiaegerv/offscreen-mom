import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { isAdmin } from "@/lib/auth/admin";
import { setUserRole } from "@/lib/db/queries/userRoles";
import { z } from "zod";

const schema = z.object({
  userId: z.string().min(1),
  role: z.enum(["admin", "user"]),
});

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session.userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const admin = await isAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = schema.parse(await req.json());
  await setUserRole(body.userId, body.role);
  return NextResponse.json({ success: true });
}
