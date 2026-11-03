import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth-store";
import {
  getAllJobUpdates,
  createJobUpdate,
  updateJobUpdate,
  deleteJobUpdate,
  jobTemplates,
} from "@/lib/job-updates-store";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== "admin") {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 403 });
    }

    const jobs = await getAllJobUpdates();
    return NextResponse.json({ success: true, jobs, templates: jobTemplates });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to load jobs" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== "admin") {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 403 });
    }

    const body = await req.json();
    if (!body.title || !body.organization || !body.postName || !body.eligibilitySummary) {
      return NextResponse.json(
        { success: false, error: "Title, organization, post name, and eligibility are required." },
        { status: 400 }
      );
    }

    const newJob = await createJobUpdate({
      title: body.title,
      slug: body.slug,
      shortTitle: body.shortTitle,
      organization: body.organization,
      postName: body.postName,
      category: body.category || "Teaching",
      status: body.status || "Apply Online",
      badgeText: body.badgeText,
      startDate: body.startDate || "",
      lastDate: body.lastDate || "",
      lastDateFee: body.lastDateFee,
      examDate: body.examDate,
      admitCardDate: body.admitCardDate,
      eligibilitySummary: body.eligibilitySummary,
      totalVacancies: body.totalVacancies || "See Notification",
      ageLimit: body.ageLimit,
      applicationFee: body.applicationFee,
      imageUrl: body.imageUrl,
      applyOnlineUrl: body.applyOnlineUrl,
      notificationPdfUrl: body.notificationPdfUrl,
      officialWebsiteUrl: body.officialWebsiteUrl,
      mockTestUrl: body.mockTestUrl,
      fullDetails: body.fullDetails || "",
      isFeatured: Boolean(body.isFeatured),
      published: body.published !== undefined ? Boolean(body.published) : true,
    });

    return NextResponse.json({ success: true, job: newJob });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to create job update" },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== "admin") {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 403 });
    }

    const body = await req.json();
    if (!body.id) {
      return NextResponse.json({ success: false, error: "Job ID is required" }, { status: 400 });
    }

    const updated = await updateJobUpdate(body.id, body);
    if (!updated) {
      return NextResponse.json({ success: false, error: "Job update not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, job: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update job" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== "admin") {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ success: false, error: "Job ID is required" }, { status: 400 });
    }

    await deleteJobUpdate(id);
    return NextResponse.json({ success: true, message: "Job deleted successfully" });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to delete job" },
      { status: 500 }
    );
  }
}

