import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { disputes } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { logAudit } from "@/lib/audit";

// Create a dispute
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

    const { providerId, reportId, title, description } = body;

    if (!providerId || !title || !description) {
      return NextResponse.json(
        { error: "Provider ID, title, and description required" },
        { status: 400 },
      );
    }

    const [dispute] = await db
      .insert(disputes)
      .values({
        reporterId: userId,
        providerId,
        reportId: reportId || null,
        title,
        description,
        status: "open",
      })
      .returning();

    await logAudit(userId, "DISPUTE_CREATED", "dispute", String(dispute.id), {
      providerId,
      title,
    });

    return NextResponse.json(
      {
        dispute,
        message: "Dispute submitted. A moderator will review within 2 business days.",
      },
      { status: 201 },
    );
  } catch (error: any) {
    console.error("Create dispute error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

// Get disputes
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status") || "";

    const rows = await db
      .select()
      .from(disputes)
      .orderBy(desc(disputes.createdAt))
      .limit(100);

    return NextResponse.json({ disputes: rows });
  } catch (error: any) {
    console.error("Get disputes error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

// Resolve dispute (admin/moderator)
export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, status, resolution } = body;
    const adminId = parseInt(req.headers.get("x-user-id") || "0");

    if (!id || !adminId) {
      return NextResponse.json(
        { error: "Dispute ID and admin auth required" },
        { status: 400 },
      );
    }

    const updateData: any = { status };
    if (resolution) updateData.resolution = resolution;
    if (status === "resolved" || status === "dismissed") {
      updateData.resolvedAt = new Date();
    }

    const [dispute] = await db
      .update(disputes)
      .set({ ...updateData, updatedAt: new Date() })
      .where(eq(disputes.id, id))
      .returning();

    await logAudit(
      adminId,
      "DISPUTE_UPDATED",
      "dispute",
      String(id),
      { status, resolution },
    );

    return NextResponse.json({ dispute });
  } catch (error: any) {
    console.error("Update dispute error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
