/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - GoogleAuthButton.tsx):
 * ১. Supabase OAuth (PKCE) দিয়ে Google সাইন-ইন শুরু করে।
 * ২. ডাবল ক্লিক আটকাতে লোডিং অবস্থায় বাটন disabled থাকে।
 * ============================================================
 */

"use client";

import { useState } from "react";
import { ButtonLoader } from "@/components/ui/ButtonLoader";
import { loginWithGoogle } from "@/lib/auth/client-actions";

export function GoogleAuthButton({
  label,
  onError,
}: {
  label: string;
  onError: (message: string) => void;
}) {
  const [loading, setLoading] = useState(false);

  async function handleGoogle() {
    setLoading(true);
    const { error } = await loginWithGoogle();
    if (error) {
      onError(error.message);
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      disabled={loading}
      onClick={handleGoogle}
      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-[10px] border border-[var(--border-faint)] bg-[var(--surface-card)] px-4 text-[14px] font-medium text-[var(--ink-solid)] shadow-[var(--shadow-card)] transition hover:border-[var(--border-loud)] disabled:opacity-50 cursor-pointer"
    >
      {loading ? (
        <ButtonLoader />
      ) : (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.5 5.5 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8Z" />
          <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-3l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.2 0-5.8-2.1-6.8-5H1.2v3.1A12 12 0 0 0 12 24Z" />
          <path fill="#FBBC05" d="M5.2 14.2a7.2 7.2 0 0 1 0-4.4V6.7H1.2a12 12 0 0 0 0 10.6l4-3.1Z" />
          <path fill="#EA4335" d="M12 4.8c1.8 0 3.4.6 4.6 1.8l3.5-3.5C18 1.1 15.2 0 12 0A12 12 0 0 0 1.2 6.7l4 3.1c1-2.9 3.6-5 6.8-5Z" />
        </svg>
      )}
      <span>{label}</span>
    </button>
  );
}
