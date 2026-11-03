import { NextRequest, NextResponse } from "next/server";
import { getPublishedJobUpdates } from "@/lib/job-updates-store";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category") || undefined;
    const status = searchParams.get("status") || undefined;
    const query = searchParams.get("q") || undefined;

    const jobs = await getPublishedJobUpdates({ category, status, query });
    return NextResponse.json({ success: true, jobs });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to load job updates" },
      { status: 500 }
    );
  }
}

