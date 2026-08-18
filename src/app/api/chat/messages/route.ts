import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { chatMessages } from "@/db/schema";
import { eq, asc } from "drizzle-orm";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const sessionId = searchParams.get("sessionId");

    if (!sessionId) {
      return NextResponse.json({ error: "Session ID required" }, { status: 400 });
    }

    const messages = await db
      .select()
      .from(chatMessages)
      .where(eq(chatMessages.sessionId, parseInt(sessionId)))
      .orderBy(asc(chatMessages.createdAt))
      .limit(100);

    // Strip metadata from returned messages for security
    const safeMessages = messages.map(({ metadata, ...msg }) => msg);

    return NextResponse.json({ messages: safeMessages });
  } catch (error: any) {
    console.error("Get chat messages error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
