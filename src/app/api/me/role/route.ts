import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getUserRole } from "@/lib/db/queries/userRoles";

export async function GET() {
  const session = await auth();
  if (!session.userId) {
    return NextResponse.json({ role: null }, { status: 401 });
  }

  const role = await getUserRole(session.userId);
  return NextResponse.json({ role: role ?? null });
}
