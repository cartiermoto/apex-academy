"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AuthScene } from "@/components/auth-scene";
import { useSettings } from "@/components/providers";
import { t, ui } from "@/lib/i18n";
import { authAction } from "@/lib/auth-client";

/** The reset link from the email lands here with a one-time token (or an error). */
function NewPasswordForm() {
  const { lang } = useSettings();
  const token = useSearchParams().get("token") ?? "";
  const [expired, setExpired] = useState(false);
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (password.length < 8) {
      setError(t(ui.passwordTooShort, lang));
      return;
    }
    setBusy(true);
    setError(null);
    const result = await authAction("reset", { token, password });
    if (result.ok) {
      window.location.assign("/login?changed=1");
      return;
    }
    if (result.code === "INVALID_TOKEN") setExpired(true);
    else setError(t(result.code === "TOO_MANY_TRIES" ? ui.tooManyTries : ui.authUnavailable, lang));
    setBusy(false);
  }

  if (!token || expired) {
    return (
      <AuthScene title={t(ui.newPassword, lang)} say={t(ui.linkProblem, lang)}>
        <Link href="/login" className="auth-submit grid place-items-center no-underline">
          {t(ui.askNewLink, lang)}
        </Link>
      </AuthScene>
    );
  }

  return (
    <AuthScene title={t(ui.newPassword, lang)} say={t(ui.authSayNewPassword, lang)}>
      <form onSubmit={submit} className="flex flex-col gap-3">
        <label className="flex flex-col gap-1.5 text-[14px] font-medium">
          {t(ui.password, lang)}
          <input
            type="password"
            required
            autoFocus
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={t(ui.passwordRule, lang)}
            autoComplete="new-password"
            className="auth-input"
          />
        </label>
        {error && (
          <p role="alert" className="m-0 text-[15px] text-[var(--c-danger)]">
            {error}
          </p>
        )}
        <button type="submit" disabled={busy} className="auth-submit">
          {busy ? t(ui.checking, lang) : t(ui.savePassword, lang)}
        </button>
      </form>
    </AuthScene>
  );
}

export default function NewPasswordPage() {
  return (
    <Suspense>
      <NewPasswordForm />
    </Suspense>
  );
}
