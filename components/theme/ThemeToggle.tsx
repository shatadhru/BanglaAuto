/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - ThemeToggle.tsx):
 * ১. localStorage থেকে পড়া মান সরাসরি DOM-এ বসানোর আগে শুধু "light"
 *    অথবা "dark" কি না যাচাই করা হয় (allow-list check)।
 * ২. localStorage বন্ধ থাকলেও (যেমন প্রাইভেট ব্রাউজিং) try/catch
 *    থাকায় অ্যাপ ক্র্যাশ করবে না।
 * ৩. কোনো সংবেদনশীল ডেটা (টোকেন/কী) localStorage-এ রাখা হয় না।
 * ============================================================
 */

"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useLanguage } from "@/components/i18n/LanguageContext";

type ThemeMode = "light" | "dark";
const themeEventName = "banglaauto-theme-change";

// ব্রাউজারে সেভ করা থিম নিরাপদে পড়ে নেয়
function readClientTheme(): ThemeMode {
  try {
    const savedTheme = window.localStorage.getItem("banglaauto-theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      return savedTheme;
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  } catch {
    return "light";
  }
}

// থিম বদলালে সব কম্পোনেন্টে খবর দেয়
function subscribeThemeChange(onThemeChange: () => void) {
  window.addEventListener(themeEventName, onThemeChange);
  window.addEventListener("storage", onThemeChange);
  return () => {
    window.removeEventListener(themeEventName, onThemeChange);
    window.removeEventListener("storage", onThemeChange);
  };
}

export function ThemeToggle() {
  const { text } = useLanguage();
  const currentTheme = useSyncExternalStore(
    subscribeThemeChange,
    readClientTheme,
    () => "light"
  );

  // DOM-এর data-theme এবং shadcn .dark ক্লাস সিঙ্ক রাখে
  useEffect(() => {
    document.documentElement.dataset.theme = currentTheme;
    document.documentElement.classList.toggle("dark", currentTheme === "dark");
  }, [currentTheme]);

  // লাইট ও ডার্ক মোড অদলবদল করে
  function handleToggleTheme() {
    const nextTheme: ThemeMode = currentTheme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = nextTheme;
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    try {
      window.localStorage.setItem("banglaauto-theme", nextTheme);
    } catch {
      // স্টোরেজ না থাকলে শুধু এই সেশনে থিম কাজ করবে
    }
    window.dispatchEvent(new Event(themeEventName));
  }

  return (
    <button
      type="button"
      onClick={handleToggleTheme}
      aria-label={text.switchThemeAria}
      title={text.switchThemeAria}
      className="inline-flex min-h-[38px] items-center gap-2 rounded-[10px] border border-[var(--border-faint)] bg-[var(--surface-soft)] px-3 py-1.5 text-[13px] font-medium text-[var(--ink-solid)] transition duration-150 hover:border-[var(--border-loud)] cursor-pointer"
    >
      <span>{currentTheme === "light" ? "☀" : "☾"}</span>
      <span className="hidden sm:inline">
        {currentTheme === "light" ? text.themeLight : text.themeDark}
      </span>
    </button>
  );
}
