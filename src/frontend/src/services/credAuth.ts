import { createActor } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";

// Role type matching backend contract
export type CredRole =
  | { Teacher: null }
  | { Parent: null }
  | { Employee: null }
  | { Admin: null };

export type RoleKey = "Teacher" | "Parent" | "Employee" | "Admin";

export interface UserProfile {
  id: bigint;
  username: string;
  email: string;
  phone: string;
  role: CredRole;
  createdAt: bigint;
}

export interface AuthResult {
  Ok?: { token: string; role: CredRole };
  Err?: string;
}

export interface ResetResult {
  Ok?: string;
  Err?: string;
}

// Storage keys
export const CRED_TOKEN_KEY = "credToken";
export const CRED_ROLE_KEY = "credRole";
export const CRED_USERNAME_KEY = "credUsername";

export function getRoleLabel(role: CredRole): string {
  if ("Teacher" in role) return "শিক্ষক";
  if ("Parent" in role) return "অভিভাবক";
  if ("Employee" in role) return "কর্মচারী";
  if ("Admin" in role) return "অ্যাডমিন";
  return "অজানা";
}

export function getRoleLabelEn(role: CredRole): string {
  if ("Teacher" in role) return "Teacher";
  if ("Parent" in role) return "Parent";
  if ("Employee" in role) return "Employee";
  if ("Admin" in role) return "Admin";
  return "Unknown";
}

export function getRoleKey(role: CredRole): RoleKey {
  if ("Teacher" in role) return "Teacher";
  if ("Parent" in role) return "Parent";
  if ("Employee" in role) return "Employee";
  return "Admin";
}

// Actor getter hook — re-exported for use in pages
export { useActor, createActor };
