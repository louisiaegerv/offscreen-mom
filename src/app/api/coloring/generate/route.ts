import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { buildPrompt, isValidColoringForm, ColoringFormData } from "@/lib/ai/promptBuilder";
import { isSafePrompt } from "@/lib/ai/safety";
import { generateOpenRouterImage } from "@/lib/ai/openrouter";
import { checkRateLimit } from "@/lib/utils/rateLimit";
import { createColoringJob, updateColoringJob } from "@/lib/db/queries/coloringJobs";
import { isAdmin } from "@/lib/auth/admin";
import { after } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ColoringFormData;
    const ip = req.headers.get("x-forwarded-for") || "unknown";
    const session = await auth();
    const userId = session.userId || undefined;
    const key = userId || ip;

    if (!isValidColoringForm(body)) {
      return NextResponse.json({ error: "Invalid form data." }, { status: 400 });
    }

    const prompt = buildPrompt(body);
    if (!isSafePrompt(prompt)) {
      return NextResponse.json(
        { error: "Prompt failed safety checks. Please try different options." },
        { status: 400 }
      );
    }

    const admin = await isAdmin();
    let remaining: number | undefined;
    if (!admin) {
      const rate = await checkRateLimit(key, { maxRequests: 3, windowMs: 24 * 60 * 60 * 1000 });
      if (!rate.allowed) {
        return NextResponse.json(
          { error: "Daily free limit reached. Upgrade for unlimited generations." },
          { status: 429 }
        );
      }
      remaining = rate.remaining;
    }

    const job = await createColoringJob({ userId, ip, prompt });

    after(async () => {
      try {
        const imageUrl = await generateOpenRouterImage(prompt);
        await updateColoringJob(job.id, { status: "complete", imageUrl });
      } catch (err) {
        console.error("OpenRouter generation error:", err);
        await updateColoringJob(job.id, {
          status: "failed",
          error: err instanceof Error ? err.message : "Unknown error",
        });
      }
    });

    return NextResponse.json({ jobId: job.id, remaining });
  } catch {
    return NextResponse.json({ error: "Server error." }, { status: 500 });
  }
}
