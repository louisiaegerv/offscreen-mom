import { NextRequest, NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "crypto";
import { upsertUser, deleteUserByClerkId, ClerkUserPayload } from "@/lib/db/queries/users";

function verifyClerkWebhook(body: string, signature: string, secret: string): boolean {
  const [timestampPart, signaturePart] = signature.split(" ");
  const timestamp = timestampPart?.replace("t=", "");
  const sig = signaturePart?.replace("v1=", "");
  if (!timestamp || !sig || !secret) return false;

  const signedContent = `${timestamp}.${body}`;
  const expected = createHmac("sha256", secret).update(signedContent).digest("hex");

  if (expected.length !== sig.length) return false;
  return timingSafeEqual(Buffer.from(expected), Buffer.from(sig));
}

export async function POST(req: NextRequest) {
  const secret = process.env.CLERK_WEBHOOK_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "Webhook secret not configured" }, { status: 500 });
  }

  const signature = req.headers.get("svix-signature") || "";
  const body = await req.text();

  if (!verifyClerkWebhook(body, signature, secret)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  const payload = JSON.parse(body);
  const eventType = payload.type as string;

  try {
    if (eventType === "user.created" || eventType === "user.updated") {
      await upsertUser(payload.data as ClerkUserPayload);
    } else if (eventType === "user.deleted") {
      await deleteUserByClerkId(payload.data.id as string);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Clerk webhook error:", error);
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}
