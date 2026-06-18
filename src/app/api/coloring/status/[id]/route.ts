import { NextRequest, NextResponse } from "next/server";
import { getColoringJobById } from "@/lib/db/queries/coloringJobs";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const jobId = parseInt(id, 10);
  if (Number.isNaN(jobId)) {
    return NextResponse.json({ error: "Invalid job id." }, { status: 400 });
  }

  const job = await getColoringJobById(jobId);
  if (!job) {
    return NextResponse.json({ error: "Job not found." }, { status: 404 });
  }

  return NextResponse.json({
    status: job.status,
    imageUrl: job.imageUrl,
    error: job.error,
  });
}
