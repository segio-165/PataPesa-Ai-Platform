import { hash, compare } from "bcryptjs";
import { z } from "zod";

export async function hashPassword(password: string): Promise<string> {
  return hash(password, 12);
}

export async function verifyPassword(
  password: string,
  hash: string,
): Promise<boolean> {
  return compare(password, hash);
}

export const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(100),
  firstName: z.string().min(1).max(100),
  lastName: z.string().min(1).max(100),
  phone: z.string().max(20).optional(),
  county: z.string().optional(),
  role: z.enum(["user", "provider"]).default("user"),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export const providerSchema = z.object({
  businessName: z.string().min(2).max(255),
  category: z.string(),
  subCategory: z.string().max(100).optional(),
  description: z.string().max(5000).optional(),
  location: z.string().min(2).max(255),
  county: z.string().min(1).max(100),
  services: z.array(z.string()),
  licenseNumber: z.string().max(100).optional(),
  licenseAuthority: z.string().max(255).optional(),
  licenseExpiry: z.string().optional(),
  pricing: z.record(z.string(), z.string()).optional(),
  website: z.string().url().max(500).optional().or(z.literal("")),
  phone: z.string().max(20).optional(),
  email: z.string().email().optional().or(z.literal("")),
});

export const reviewSchema = z.object({
  providerId: z.number().positive(),
  rating: z.number().min(1).max(5),
  title: z.string().max(255).optional(),
  comment: z.string().max(2000).optional(),
});

export const scamReportSchema = z.object({
  providerId: z.number().optional(),
  reportType: z.string(),
  description: z.string().min(10).max(5000),
});

export const disputeSchema = z.object({
  providerId: z.number().positive(),
  reportId: z.number().optional(),
  title: z.string().min(5).max(255),
  description: z.string().min(10).max(5000),
});

export const chatMessageSchema = z.object({
  content: z.string().min(1).max(4000),
});
