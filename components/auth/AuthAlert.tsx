/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - AuthAlert.tsx):
 * ১. শুধু প্লেইন টেক্সট এরর বা সফলতার বার্তা দেখায় (XSS সুরক্ষিত)।
 * ২. স্ক্রিন-রিডারের জন্য role="alert" বা aria-live="polite" আছে।
 * ============================================================
 */

export function AuthAlert({
  tone,
  message,
}: {
  tone: "error" | "success";
  message: string;
}) {
  if (!message) return null;
  const isError = tone === "error";

  return (
    <div
      role={isError ? "alert" : "status"}
      aria-live={isError ? "assertive" : "polite"}
      className={`rounded-[10px] border px-3.5 py-2.5 text-[13px] font-medium ${
        isError
          ? "border-[color-mix(in_srgb,var(--accent-crimson)_35%,transparent)] bg-[color-mix(in_srgb,var(--accent-crimson)_10%,transparent)] text-[var(--crimson-ink)]"
          : "border-[color-mix(in_srgb,var(--accent-forest)_35%,transparent)] bg-[color-mix(in_srgb,var(--accent-forest)_12%,transparent)] text-[var(--forest-ink)]"
      }`}
    >
      {message}
    </div>
  );
}
