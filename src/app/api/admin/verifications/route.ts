import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { verifications } from "@/db/schema";
import { providers, scamReports, reviews, disputes, users } from "@/db/schema";
import { eq, desc, and } from "drizzle-orm";
import { logAudit } from "@/lib/audit";

// Get all pending verifications
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type") || "";

    let verificationsList = await db
      .select()
      .from(verifications)
      .orderBy(desc(verifications.submittedAt));

    if (type) {
      verificationsList = verificationsList.filter((v) => v.verificationType === type);
    }

    return NextResponse.json({ verifications: verificationsList });
  } catch (error: any) {
    console.error("Get verifications error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// Approve/reject a verification
export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, status, notes } = body;
    const adminId = parseInt(req.headers.get("x-user-id") || "0");

    if (!id || !adminId) {
      return NextResponse.json({ error: "Verification ID and admin auth required" }, { status: 400 });
    }

    const [verification] = await db
      .update(verifications)
      .set({
        status,
        notes,
        reviewedBy: adminId,
        reviewedAt: new Date(),
      })
      .where(eq(verifications.id, id))
      .returning();

    // If all verifications for a provider are approved, mark provider as verified
    if (status === "approved") {
      const providerId = verification.providerId;
      const allApproved = await db
        .select()
        .from(verifications)
        .where(
          and(
            eq(verifications.providerId, providerId),
            eq(verifications.status, "pending"),
          ),
        );

      if (allApproved.length === 0) {
        await db
          .update(providers)
          .set({ verificationStatus: "verified", updatedAt: new Date() })
          .where(eq(providers.id, providerId));
      }
    }

    await logAudit(adminId, "VERIFICATION_UPDATED", "verification", String(id), {
      status,
    });

    return NextResponse.json({ verification });
  } catch (error: any) {
    console.error("Update verification error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
