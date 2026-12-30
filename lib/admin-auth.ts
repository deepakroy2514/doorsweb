import crypto from "crypto";
import { cookies } from "next/headers";

const DEV_FALLBACK_PASSWORD = "Password@123";
const DEV_FALLBACK_SECRET = "dorprime-secure-local-vault-key-7f9a2c";
const EPHEMERAL_PROD_SECRET = crypto.randomBytes(32).toString("hex");

const COOKIE_NAME = "dorprime_admin_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

if (process.env.NODE_ENV === "production" && !process.env.ADMIN_PASSWORD) {
  console.warn("⚠️ SECURITY WARNING: ADMIN_PASSWORD environment variable is not configured. Admin authentication will be locked in production.");
}
if (process.env.NODE_ENV === "production" && !process.env.ADMIN_SECRET) {
  console.warn("⚠️ SECURITY WARNING: ADMIN_SECRET environment variable is not configured. An ephemeral secret is generated for this process instance.");
}

function getActiveSecret(): string {
  if (process.env.ADMIN_SECRET) {
    return process.env.ADMIN_SECRET;
  }
  if (process.env.NODE_ENV === "production") {
    return EPHEMERAL_PROD_SECRET;
  }
  return DEV_FALLBACK_SECRET;
}

/**
 * Constant-time comparison to prevent timing attacks
 */
export function verifyAdminPassword(input: string): boolean {
  if (typeof input !== "string" || !input) return false;

  const configuredPassword = process.env.ADMIN_PASSWORD;

  // In production, require ADMIN_PASSWORD to be explicitly configured
  if (process.env.NODE_ENV === "production") {
    if (!configuredPassword) {
      console.error("ADMIN_PASSWORD environment variable is missing in production. Access denied.");
      return false;
    }
    const bufferA = Buffer.from(input);
    const bufferB = Buffer.from(configuredPassword);
    if (bufferA.length !== bufferB.length) {
      crypto.timingSafeEqual(bufferA, bufferA);
      return false;
    }
    return crypto.timingSafeEqual(bufferA, bufferB);
  }

  // Development environment fallback
  const activePassword = configuredPassword || DEV_FALLBACK_PASSWORD;
  const bufferA = Buffer.from(input);
  const bufferB = Buffer.from(activePassword);

  if (bufferA.length !== bufferB.length) {
    crypto.timingSafeEqual(bufferA, bufferA);
    return false;
  }

  return crypto.timingSafeEqual(bufferA, bufferB);
}

/**
 * Generate a cryptographically signed session token
 */
export function createSessionToken(): string {
  const timestamp = Date.now().toString();
  const secret = getActiveSecret();
  const signature = crypto
    .createHmac("sha256", secret)
    .update(`admin:${timestamp}`)
    .digest("hex");

  return `${timestamp}.${signature}`;
}

/**
 * Validate session token
 */
export function isValidSessionToken(token: string | undefined | null): boolean {
  if (!token || typeof token !== "string") return false;

  const parts = token.split(".");
  if (parts.length !== 2) return false;

  const [timestampStr, signature] = parts;
  const timestamp = parseInt(timestampStr, 10);
  if (isNaN(timestamp)) return false;

  // Check expiration (7 days)
  const age = (Date.now() - timestamp) / 1000;
  if (age < 0 || age > SESSION_MAX_AGE_SECONDS) {
    return false;
  }

  const secret = getActiveSecret();
  const expectedSignature = crypto
    .createHmac("sha256", secret)
    .update(`admin:${timestampStr}`)
    .digest("hex");

  const sigBuffer = Buffer.from(signature);
  const expBuffer = Buffer.from(expectedSignature);

  if (sigBuffer.length !== expBuffer.length) {
    return false;
  }

  return crypto.timingSafeEqual(sigBuffer, expBuffer);
}

/**
 * Helper to check current admin session from incoming cookies
 */
export async function isAuthenticatedAdmin(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  return isValidSessionToken(token);
}

export { COOKIE_NAME, SESSION_MAX_AGE_SECONDS };
