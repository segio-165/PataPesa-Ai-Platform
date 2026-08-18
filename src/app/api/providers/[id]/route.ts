import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { providers } from "@/db/schema";
import { eq } from "drizzle-orm";
import { logAudit } from "@/lib/audit";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "Provider ID required" },
        { status: 400 },
      );
    }

    const result = await db
      .select()
      .from(providers)
      .where(eq(providers.id, parseInt(id)))
      .limit(1);

    if (result.length === 0) {
      return NextResponse.json(
        { error: "Provider not found" },
        { status: 404 },
      );
    }

    return NextResponse.json({ provider: result[0] });
  } catch (error: any) {
    console.error("Get provider error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, verificationStatus, trustScore, isFeatured } = body;
    const adminId = parseInt(req.headers.get("x-user-id") || "0");

    if (!id || !adminId) {
      return NextResponse.json(
        { error: "Provider ID and admin auth required" },
        { status: 400 },
      );
    }

    const updateData: any = {};
    if (verificationStatus) updateData.verificationStatus = verificationStatus;
    if (trustScore !== undefined) updateData.trustScore = trustScore;
    if (isFeatured !== undefined) updateData.isFeatured = isFeatured;

    const [provider] = await db
      .update(providers)
      .set({ ...updateData, updatedAt: new Date() })
      .where(eq(providers.id, id))
      .returning();

    await logAudit(
      adminId,
      "PROVIDER_VERIFICATION_UPDATED",
      "provider",
      String(id),
      { verificationStatus, trustScore },
    );

    return NextResponse.json({ provider });
  } catch (error: any) {
    console.error("Update provider verification error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
