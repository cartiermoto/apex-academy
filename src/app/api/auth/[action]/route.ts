import { NextResponse } from "next/server";
import { callAuth, dropSession, keepSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

const fail = (code: string, status: number) => NextResponse.json({ ok: false, code }, { status });

/** sign-in, sign-up, sign-out, forgot and reset, for the site's own pages. */
export async function POST(req: Request, { params }: { params: Promise<{ action: string }> }) {
  // Only this site's pages: another site must not sign a visitor in or out.
  if (req.headers.get("origin") !== new URL(req.url).origin) return fail("BAD_ORIGIN", 403);

  const { action } = await params;
  const body = ((await req.json().catch(() => null)) ?? {}) as Record<string, unknown>;
  const text = (k: string) => (typeof body[k] === "string" ? (body[k] as string) : "");
  const email = text("email").trim().toLowerCase();

  try {
    let res: Response;
    switch (action) {
      case "sign-in":
        res = await callAuth("/sign-in/email", req, { email, password: text("password") });
        break;
      case "sign-up":
        // the service requires a name; the course never asks for one
        res = await callAuth("/sign-up/email", req, { email, password: text("password"), name: email.split("@")[0] });
        break;
      case "sign-out":
        // Signed out here whatever the service answers.
        await callAuth("/sign-out", req, {}).catch((err) => console.error("sign-out failed", err));
        await dropSession();
        return NextResponse.json({ ok: true });
      case "forgot":
        res = await callAuth("/request-password-reset", req, {
          email,
          redirectTo: `${new URL(req.url).origin}/login/nueva-clave`,
        });
        break;
      case "reset":
        res = await callAuth("/reset-password", req, { newPassword: text("password"), token: text("token") });
        break;
      default:
        return fail("UNKNOWN_ACTION", 404);
    }

    if (!res.ok) {
      const data = (await res.json().catch(() => null)) as { code?: string } | null;
      const code = res.status === 429 ? "TOO_MANY_TRIES" : (data?.code ?? "UNKNOWN");
      if (res.status !== 401) console.error("auth", action, res.status, code);
      return fail(code, res.status);
    }
    await keepSession(res);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("auth", action, err);
    return fail("UNAVAILABLE", 503);
  }
}
