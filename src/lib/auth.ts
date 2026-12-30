/**
 * Accounts: Neon's managed Better Auth, called from the server only. The
 * browser talks to /api/auth/*, and the session lives in an httpOnly cookie of
 * this site. (Neon's own SDK needs Next 16; this app is on 15.)
 */
import { cookies } from "next/headers";
import { db } from "./db";

const COOKIE = "apex_session";
const UPSTREAM_COOKIE = "__Secure-neon-auth.session_token";

export interface Account {
  id: string;
  email: string;
}

function baseUrl() {
  if (process.env.NEON_AUTH_BASE_URL) return process.env.NEON_AUTH_BASE_URL.replace(/\/$/, "");
  // Same project as the database: the address follows from the connection string.
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  const { hostname, pathname } = new URL(url);
  const [endpoint, ...rest] = hostname.split(".");
  return `https://${endpoint.replace(/-pooler$/, "")}.neonauth.${rest.join(".")}${pathname}/auth`;
}

/**
 * Calls the account service with this visitor's session. The service limits
 * attempts per address and only ever sees this server's, so all students share
 * one limit of a few tries per ten seconds: a refused call is tried once more.
 */
export async function callAuth(path: string, req: Request, body?: unknown): Promise<Response> {
  const session = (await cookies()).get(COOKIE)?.value;
  const send = () =>
    fetch(baseUrl() + path, {
      method: body === undefined ? "GET" : "POST",
      headers: {
        origin: new URL(req.url).origin,
        ...(body === undefined ? {} : { "content-type": "application/json" }),
        ...(session ? { cookie: `${UPSTREAM_COOKIE}=${encodeURIComponent(session)}` } : {}),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });
  const res = await send();
  if (res.status !== 429 || body === undefined) return res;
  await new Promise((r) => setTimeout(r, 3000));
  return send();
}

/** Copies the session the service sets, renews or clears into this site's cookie. */
export async function keepSession(res: Response) {
  const line = res.headers.getSetCookie().find((c) => c.startsWith(`${UPSTREAM_COOKIE}=`));
  if (!line) return;
  const value = line.slice(UPSTREAM_COOKIE.length + 1).split(";")[0];
  const maxAge = Number(/max-age=(\d+)/i.exec(line)?.[1] ?? 0);
  if (value && maxAge > 0) {
    (await cookies()).set(COOKIE, decodeURIComponent(value), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge,
    });
  } else {
    await dropSession();
  }
}

export async function dropSession() {
  (await cookies()).delete(COOKIE);
}

/**
 * Who is signed in, read straight from the database: one short query, with no
 * attempt limits in the way. Null without a live session.
 */
export async function currentAccount(): Promise<Account | null> {
  const raw = (await cookies()).get(COOKIE)?.value;
  if (!raw) return null;
  // the cookie is "token.signature"
  const token = raw.split(".")[0];
  const rows = await db()`
    SELECT u.id, u.email FROM neon_auth.session s JOIN neon_auth."user" u ON u.id = s."userId"
    WHERE s.token = ${token} AND s."expiresAt" > now() AND u.banned IS NOT TRUE`;
  return (rows[0] as Account | undefined) ?? null;
}

/** Accounts with admin mode (challenges open regardless of progress). */
export function isAdminEmail(email: string | undefined) {
  if (!email) return false;
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .includes(email.toLowerCase());
}
