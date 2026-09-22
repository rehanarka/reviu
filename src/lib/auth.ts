import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";

import {
  SESSION_COOKIE_NAME,
  SESSION_MAX_AGE_SECONDS,
  createSessionToken,
  verifySessionToken,
} from "@/lib/session";

export async function startAdminSession(): Promise<void> {
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE_NAME, createSessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
}

export async function endAdminSession(): Promise<void> {
  const cookieStore = await cookies();

  cookieStore.delete(SESSION_COOKIE_NAME);
}

/**
 * Data Access Layer guard. Reads and verifies the admin session on the server.
 * Memoized per render pass so repeated calls do not re-read cookies.
 */
export const getAdminSession = cache(async (): Promise<boolean> => {
  const cookieStore = await cookies();

  return verifySessionToken(cookieStore.get(SESSION_COOKIE_NAME)?.value);
});

/** Redirects to the login page when there is no valid admin session. */
export async function requireAdmin(): Promise<void> {
  if (!(await getAdminSession())) {
    redirect("/login");
  }
}
