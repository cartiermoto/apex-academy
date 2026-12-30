import { NextResponse } from "next/server";
import { currentAccount } from "@/lib/auth";
import { getAnswerHistory } from "@/lib/db";

export const dynamic = "force-dynamic";

/**
 * The signed-in user's answer history, for the daily review. Times stay in
 * ISO (UTC): the browser turns them into its own local days.
 */
export async function GET() {
  try {
    const account = await currentAccount();
    if (!account) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    return NextResponse.json({ items: await getAnswerHistory({ userId: account.id }) });
  } catch (err) {
    console.error("memory GET failed", err);
    return NextResponse.json({ error: "unavailable" }, { status: 500 });
  }
}
