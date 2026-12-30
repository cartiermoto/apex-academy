/** The account actions, from the browser's side: always answers, never throws. */
export async function authAction(
  action: "sign-in" | "sign-up" | "sign-out" | "forgot" | "reset",
  body: Record<string, string> = {},
): Promise<{ ok: true } | { ok: false; code: string }> {
  try {
    const res = await fetch(`/api/auth/${action}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    if (res.ok) return { ok: true };
    const data = (await res.json().catch(() => null)) as { code?: string } | null;
    return { ok: false, code: data?.code ?? String(res.status) };
  } catch {
    return { ok: false, code: "OFFLINE" };
  }
}
