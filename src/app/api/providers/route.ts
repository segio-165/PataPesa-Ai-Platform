import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { providers, users } from "@/db/schema";
import { eq, and, ilike, or, desc, asc, sql } from "drizzle-orm";
import { logAudit } from "@/lib/audit";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const userId = parseInt(req.headers.get("x-user-id") || "0");

    if (!userId) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    // Verify user is a provider
    const user = await db
      .select()
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);

    if (!user.length || user[0].role !== "provider") {
      return NextResponse.json(
        { error: "Only providers can create profiles" },
        { status: 403 },
      );
    }

    const {
      businessName,
      category,
      subCategory,
      description,
      location,
      county,
      services,
      licenseNumber,
      licenseAuthority,
      licenseExpiry,
      pricing,
      website,
      phone,
      email,
    } = body;

    // Check if provider already has a profile
    const existing = await db
      .select()
      .from(providers)
      .where(eq(providers.userId, userId))
      .limit(1);

    if (existing.length > 0) {
      return NextResponse.json(
        { error: "Provider profile already exists. Use PUT to update." },
        { status: 409 },
      );
    }

    const [provider] = await db
      .insert(providers)
      .values({
        userId,
        businessName,
        category,
        subCategory: subCategory || null,
        description: description || null,
        location,
        county,
        services: services || [],
        licenseNumber: licenseNumber || null,
        licenseAuthority: licenseAuthority || null,
        licenseExpiry: licenseExpiry ? new Date(licenseExpiry) : null,
        pricing: pricing || null,
        website: website || null,
        phone: phone || null,
        email: email || null,
        verificationStatus: "pending",
        trustScore: 0,
      })
      .returning();

    await logAudit(userId, "PROVIDER_CREATED", "provider", String(provider.id));

    return NextResponse.json({ provider }, { status: 201 });
  } catch (error: any) {
    console.error("Create provider error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const userId = parseInt(req.headers.get("x-user-id") || "0");

    if (!userId) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const existing = await db
      .select()
      .from(providers)
      .where(eq(providers.userId, userId))
      .limit(1);

    if (!existing.length) {
      return NextResponse.json(
        { error: "No provider profile found" },
        { status: 404 },
      );
    }

    const [provider] = await db
      .update(providers)
      .set({
        ...body,
        updatedAt: new Date(),
      })
      .where(eq(providers.userId, userId))
      .returning();

    await logAudit(
      userId,
      "PROVIDER_UPDATED",
      "provider",
      String(provider.id),
    );

    return NextResponse.json({ provider });
  } catch (error: any) {
    console.error("Update provider error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
