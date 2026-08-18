import {
  pgTable,
  serial,
  varchar,
  text,
  timestamp,
  boolean,
  integer,
  decimal,
  jsonb,
  uniqueIndex,
  index,
} from "drizzle-orm/pg-core";

// ─── ENUMS (via check constraints) ───
const USER_ROLES = ["user", "provider", "admin", "moderator"] as const;
const VERIFICATION_STATUS = [
  "pending",
  "verified",
  "rejected",
  "suspended",
] as const;
const REPORT_STATUS = [
  "open",
  "investigating",
  "resolved",
  "dismissed",
] as const;
const REPORT_TYPE = [
  "scam",
  "fraud",
  "impersonation",
  "fake_reviews",
  "unlicensed",
  "unsafe_practices",
  "other",
] as const;
const PROVIDER_CATEGORY = [
  "sacco",
  "bank",
  "auctioneer",
  "auditor",
  "loan_provider",
  "financial_consultant",
  "insurance",
  "investment_advisor",
  "tax_consultant",
  "other",
] as const;

// ─── USERS TABLE ───
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  passwordHash: varchar("password_hash", { length: 255 }).notNull(),
  role: varchar("role", { enum: USER_ROLES }).default("user").notNull(),
  firstName: varchar("first_name", { length: 100 }).notNull(),
  lastName: varchar("last_name", { length: 100 }).notNull(),
  phone: varchar("phone", { length: 20 }),
  location: varchar("location", { length: 255 }),
  county: varchar("county", { length: 100 }), // Kenyan counties
  kycStatus: varchar("kyc_status", {
    enum: ["not_started", "submitted", "verified", "rejected"],
  }).default("not_started"),
  mfaEnabled: boolean("mfa_enabled").default(false),
  mfaSecret: varchar("mfa_secret", { length: 255 }),
  isActive: boolean("is_active").default(true),
  lastLoginAt: timestamp("last_login_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ─── PROVIDERS TABLE ───
export const providers = pgTable(
  "providers",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    businessName: varchar("business_name", { length: 255 }).notNull(),
    category: varchar("category", { enum: PROVIDER_CATEGORY }).notNull(),
    subCategory: varchar("sub_category", { length: 100 }),
    description: text("description"),
    location: varchar("location", { length: 255 }).notNull(),
    county: varchar("county", { length: 100 }).notNull(),
    services: jsonb("services").default([]), // Array of services offered
    licenseNumber: varchar("license_number", { length: 100 }),
    licenseAuthority: varchar("license_authority", { length: 255 }), // e.g., CBK, SASRA
    licenseExpiry: timestamp("license_expiry"),
    krapRegistration: varchar("krap_registration", { length: 100 }), // KRAP registration
    pricing: jsonb("pricing"), // Pricing details
    availability: jsonb("availability"), // Working hours/availability
    website: varchar("website", { length: 500 }),
    phone: varchar("phone", { length: 20 }),
    email: varchar("email", { length: 255 }),
    rating: decimal("rating", { precision: 3, scale: 2 }).default("0.00"),
    reviewCount: integer("review_count").default(0),
    trustScore: integer("trust_score").default(0), // 0-100
    verificationStatus: varchar("verification_status", {
      enum: VERIFICATION_STATUS,
    }).default("pending"),
    documents: jsonb("documents"), // Uploaded document references
    socialMedia: jsonb("social_media"),
    isFeatured: boolean("is_featured").default(false),
    isActive: boolean("is_active").default(true),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => ({
    userIdx: uniqueIndex("unique_provider_user").on(table.userId),
    licenseIdx: index("idx_provider_license").on(table.licenseNumber),
    categoryIdx: index("idx_provider_category").on(table.category),
    countyIdx: index("idx_provider_county").on(table.county),
    statusIdx: index("idx_provider_status").on(table.verificationStatus),
    trustIdx: index("idx_provider_trust").on(table.trustScore),
  }),
);

// ─── REVIEWS TABLE ───
export const reviews = pgTable(
  "reviews",
  {
    id: serial("id").primaryKey(),
    providerId: integer("provider_id")
      .notNull()
      .references(() => providers.id, { onDelete: "cascade" }),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    rating: integer("rating").notNull(), // 1-5
    title: varchar("title", { length: 255 }),
    comment: text("comment"),
    isVerifiedInteraction: boolean("is_verified_interaction").default(false),
    isFlagged: boolean("is_flagged").default(false),
    flagReason: text("flag_reason"),
    moderatedStatus: varchar("moderated_status", {
      enum: ["pending", "approved", "rejected"],
    }).default("pending"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => ({
    providerReviewIdx: index("idx_review_provider").on(table.providerId),
    uniqueReview: uniqueIndex("unique_user_provider_review").on(
      table.userId,
      table.providerId,
    ),
  }),
);

// ─── SCAM REPORTS TABLE ───
export const scamReports = pgTable(
  "scam_reports",
  {
    id: serial("id").primaryKey(),
    providerId: integer("provider_id").references(() => providers.id, {
      onDelete: "set null",
    }),
    reporterId: integer("reporter_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    reportType: varchar("report_type", { enum: REPORT_TYPE }).notNull(),
    description: text("description").notNull(),
    evidence: jsonb("evidence"), // Evidence file references
    status: varchar("status", { enum: REPORT_STATUS }).default("open"),
    resolvedBy: integer("resolved_by").references(() => users.id, {
      onDelete: "set null",
    }),
    resolutionNotes: text("resolution_notes"),
    resolvedAt: timestamp("resolved_at"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => ({
    statusIdx: index("idx_report_status").on(table.status),
    providerIdx: index("idx_report_provider").on(table.providerId),
    typeIdx: index("idx_report_type").on(table.reportType),
  }),
);

// ─── VERIFICATION REQUESTS TABLE ───
export const verifications = pgTable(
  "verifications",
  {
    id: serial("id").primaryKey(),
    providerId: integer("provider_id")
      .notNull()
      .references(() => providers.id, { onDelete: "cascade" }),
    verificationType: varchar("verification_type", {
      enum: ["identity", "license", "document", "address", "background"],
    }).notNull(),
    status: varchar("status", {
      enum: ["pending", "approved", "rejected", "expired"],
    }).default("pending"),
    documentUrl: varchar("document_url", { length: 1000 }),
    notes: text("notes"),
    reviewedBy: integer("reviewed_by").references(() => users.id, {
      onDelete: "set null",
    }),
    reviewedAt: timestamp("reviewed_at"),
    submittedAt: timestamp("submitted_at").defaultNow().notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => ({
    providerTypeIdx: index("idx_verification_provider_type").on(
      table.providerId,
      table.verificationType,
    ),
  }),
);

// ─── AUDIT LOGS TABLE ───
export const auditLogs = pgTable("audit_logs", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id, {
    onDelete: "set null",
  }),
  action: varchar("action", { length: 100 }).notNull(),
  entityType: varchar("entity_type", { length: 50 }).notNull(),
  entityId: varchar("entity_id", { length: 100 }),
  details: jsonb("details"),
  ipAddress: varchar("ip_address", { length: 45 }),
  userAgent: varchar("user_agent", { length: 500 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ─── AI CHAT SESSIONS TABLE ───
export const chatSessions = pgTable("chat_sessions", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id, {
    onDelete: "cascade",
  }),
  title: varchar("title", { length: 255 }).default("New Chat"),
  isArchived: boolean("is_archived").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ─── AI CHAT MESSAGES TABLE ───
export const chatMessages = pgTable(
  "chat_messages",
  {
    id: serial("id").primaryKey(),
    sessionId: integer("session_id")
      .notNull()
      .references(() => chatSessions.id, { onDelete: "cascade" }),
    role: varchar("role", { enum: ["user", "assistant", "system"] }).notNull(),
    content: text("content").notNull(),
    metadata: jsonb("metadata"), // Context, source refs, etc.
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => ({
    sessionIdx: index("idx_message_session").on(table.sessionId),
  }),
);

// ─── DISPUTES TABLE ───
export const disputes = pgTable(
  "disputes",
  {
    id: serial("id").primaryKey(),
    reporterId: integer("reporter_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    providerId: integer("provider_id")
      .notNull()
      .references(() => providers.id, { onDelete: "cascade" }),
    reportId: integer("report_id").references(() => scamReports.id, {
      onDelete: "set null",
    }),
    title: varchar("title", { length: 255 }).notNull(),
    description: text("description").notNull(),
    status: varchar("status", {
      enum: ["open", "under_review", "resolved", "dismissed", "escalated"],
    }).default("open"),
    assignedTo: integer("assigned_to").references(() => users.id, {
      onDelete: "set null",
    }),
    resolution: text("resolution"),
    resolvedAt: timestamp("resolved_at"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => ({
    statusIdx: index("idx_dispute_status").on(table.status),
  }),
);

// ─── NOTIFICATIONS TABLE ───
export const notifications = pgTable("notifications", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  type: varchar("type", { length: 50 }).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  message: text("message").notNull(),
  isRead: boolean("is_read").default(false),
  link: varchar("link", { length: 500 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ─── KENYAN COUNTIES REFERENCE TABLE ───
export const kenyanCounties = pgTable("kenyan_counties", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull().unique(),
  region: varchar("region", { length: 50 }),
});

// ─── RATE LIMITING TABLE ───
export const rateLimits = pgTable("rate_limits", {
  id: serial("id").primaryKey(),
  identifier: varchar("identifier", { length: 100 }).notNull(),
  endpoint: varchar("endpoint", { length: 200 }).notNull(),
    requestCount: integer("request_count").default(0),
  windowStart: timestamp("window_start").defaultNow().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ─── TYPE EXPORTS ───
export type User = typeof users.$inferSelect;
export type Provider = typeof providers.$inferSelect;
export type Review = typeof reviews.$inferSelect;
export type ScamReport = typeof scamReports.$inferSelect;
export type Verification = typeof verifications.$inferSelect;
export type AuditLog = typeof auditLogs.$inferSelect;
export type ChatSession = typeof chatSessions.$inferSelect;
export type ChatMessage = typeof chatMessages.$inferSelect;
export type Dispute = typeof disputes.$inferSelect;
export type Notification = typeof notifications.$inferSelect;
