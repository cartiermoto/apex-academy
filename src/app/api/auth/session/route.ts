import { NextResponse } from "next/server";
import { callAuth, currentAccount, isAdminEmail, keepSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

/** Tells the client who is signed in, and whether that account has admin mode. */
export async function GET(req: Request) {
  try {
    const account = await currentAccount();
    if (account) {
      // Lets the service extend a session in use; if it cannot, nothing is lost.
      await callAuth("/get-session", req)
        .then((res) => (res.ok ? keepSession(res) : undefined))
        .catch((err) => console.error("session refresh failed", err));
    }
    return NextResponse.json({
      authenticated: Boolean(account),
      admin: isAdminEmail(account?.email),
      email: account?.email ?? null,
    });
  } catch (err) {
    console.error("session GET failed", err);
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }
}
