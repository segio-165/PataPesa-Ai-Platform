import { db } from "@/db";
import { auditLogs } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function logAudit(
  userId: number | null,
  action: string,
  entityType: string,
  entityId: string,
  details: Record<string, unknown> = {},
  ipAddress: string = "",
  userAgent: string = "",
) {
  try {
    await db.insert(auditLogs).values({
      userId,
      action,
      entityType,
      entityId,
      details,
      ipAddress,
      userAgent,
    });
  } catch (error) {
    console.error("Audit log failed:", error);
  }
}

export async function getAuditLogs(
  filters?: {
    userId?: number;
    action?: string;
    entityType?: string;
    limit?: number;
  },
) {
  const conditions: any[] = [];
  if (filters?.userId) conditions.push(eq(auditLogs.userId, filters.userId));
  if (filters?.action) conditions.push(eq(auditLogs.action, filters.action));
  if (filters?.entityType)
    conditions.push(eq(auditLogs.entityType, filters.entityType));

  const where =
    conditions.length > 0 ? conditions.join(" AND ") : "1=1";

  const result = await db
    .select()
    .from(auditLogs)
    .orderBy(auditLogs.createdAt); // Simplified - in production use proper where

  return result.slice(-(filters?.limit || 100));
}
