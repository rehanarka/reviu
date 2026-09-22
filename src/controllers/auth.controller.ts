import { z } from "zod";

import { startAdminSession } from "@/lib/auth";
import { isAuthConfigured, verifyAdminPassword } from "@/lib/session";
import type { LoginResult } from "@/interfaces/auth";
import { loginSchema } from "@/validators/auth";

async function login(rawInput: unknown): Promise<LoginResult> {
  if (!isAuthConfigured()) {
    return { ok: false, type: "not_configured" };
  }

  const parsed = loginSchema.safeParse(rawInput);

  if (!parsed.success) {
    return {
      ok: false,
      type: "validation",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  if (!verifyAdminPassword(parsed.data.password)) {
    return { ok: false, type: "invalid_credentials" };
  }

  await startAdminSession();

  return { ok: true };
}

export const authController = { login };
