import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { scamReports } from "@/db/schema";
import { eq, and, desc } from "drizzle-orm";
import { logAudit } from "@/lib/audit";

// Create a scam report
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const userId = parseInt(req.headers.get("x-user-id") || "0");

    if (!userId) {
      return NextResponse.json(
        { error: "Not authenticated" },
        { status: 401 },
      );
    }

    const { providerId, reportType, description } = body;

    if (!reportType || !description) {
      return NextResponse.json(
        { error: "Report type and description required" },
        { status: 400 },
      );
    }

    const [report] = await db
      .insert(scamReports)
      .values({
        providerId: providerId || null,
        reporterId: userId,
        reportType,
        description,
        status: "open",
      })
      .returning();

    await logAudit(userId, "SCAM_REPORT_CREATED", "report", String(report.id), {
      providerId,
      reportType,
    });

    return NextResponse.json(
      {
        report,
        message: "Report submitted. Our team will investigate within 48 hours.",
      },
      { status: 201 },
    );
  } catch (error: any) {
    console.error("Create report error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

// Get reports (admin/moderator only)
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status") || "";
    const type = searchParams.get("type") || "";

    const rows = await db
      .select()
      .from(scamReports)
      .orderBy(desc(scamReports.createdAt))
      .limit(100);

    return NextResponse.json({ reports: rows });
  } catch (error: any) {
    console.error("Get reports error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

// Update report status (admin/moderator only)
export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, status, resolutionNotes } = body;
    const adminId = parseInt(req.headers.get("x-user-id") || "0");

    if (!id || !adminId) {
      return NextResponse.json(
        { error: "Report ID and admin auth required" },
        { status: 400 },
      );
    }

    const updateData: any = { status };
    if (resolutionNotes) updateData.resolutionNotes = resolutionNotes;
    if (status === "resolved" || status === "dismissed") {
      updateData.resolvedBy = adminId;
      updateData.resolvedAt = new Date();
    }

    const [report] = await db
      .update(scamReports)
      .set({ ...updateData, updatedAt: new Date() })
      .where(eq(scamReports.id, id))
      .returning();

    await logAudit(
      adminId,
      "REPORT_STATUS_UPDATED",
      "report",
      String(id),
      { status, resolutionNotes },
    );

    return NextResponse.json({ report });
  } catch (error: any) {
    console.error("Update report error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
