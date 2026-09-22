import { createHmac, timingSafeEqual } from "node:crypto";

export const SESSION_COOKIE_NAME = "reviu_session";

const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export const SESSION_MAX_AGE_SECONDS = SESSION_TTL_MS / 1000;

type SessionPayload = {
  role: "admin";
  expiresAt: number;
};

export function isAuthConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD && process.env.SESSION_SECRET);
}

function sign(value: string): string {
  const secret = process.env.SESSION_SECRET;

  if (!secret) {
    throw new Error("SESSION_SECRET is not set. Add it to your .env.local file (see .env.example).");
  }

  return createHmac("sha256", secret).update(value).digest("base64url");
}

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);

  return left.length === right.length && timingSafeEqual(left, right);
}

export function createSessionToken(now = Date.now()): string {
  const payload: SessionPayload = { role: "admin", expiresAt: now + SESSION_TTL_MS };
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");

  return `${encoded}.${sign(encoded)}`;
}

/**
 * Verifies the signature and expiry of a session token. Fails closed: any
 * malformed token or missing secret returns `false` instead of throwing, so it
 * is safe to call from Proxy before a request is rendered.
 */
export function verifySessionToken(token: string | undefined, now = Date.now()): boolean {
  if (!token) {
    return false;
  }

  try {
    const [encoded, signature] = token.split(".");

    if (!encoded || !signature || !safeEqual(signature, sign(encoded))) {
      return false;
    }

    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString()) as Partial<SessionPayload>;

    return payload.role === "admin" && typeof payload.expiresAt === "number" && payload.expiresAt > now;
  } catch {
    return false;
  }
}

export function verifyAdminPassword(input: string): boolean {
  const expected = process.env.ADMIN_PASSWORD;

  if (!expected) {
    return false;
  }

  return safeEqual(sign(input), sign(expected));
}
