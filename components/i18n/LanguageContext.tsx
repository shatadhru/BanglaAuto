/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - LanguageContext.tsx):
 * ১. localStorage থেকে পড়া ভাষা শুধু "bn" অথবা "en" কি না যাচাই
 *    করা হয় (allow-list check), যাতে অজানা মান ইনজেক্ট না হয়।
 * ২. কোনো গোপন তথ্য localStorage-এ রাখা হয় না।
 * ৩. স্টোরেজ ব্লক থাকলেও try/catch থাকায় অ্যাপ ক্র্যাশ করবে না।
 * ============================================================
 */

"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  languageMessages,
  type AppLanguage,
  type MessageText,
} from "@/lib/i18n/messages";

const languageStorageKey = "banglaauto-lang";
const languageEventName = "banglaauto-lang-change";

type LanguageContextValue = {
  language: AppLanguage;
  text: MessageText;
  setLanguage: (nextLanguage: AppLanguage) => void;
};

const LanguageContext = createContext<LanguageContextValue>({
  language: "bn",
  text: languageMessages["bn"],
  setLanguage: () => {},
});

// ব্রাউজারে সেভ করা ভাষা নিরাপদে পড়ে
function readSavedLanguage(): AppLanguage {
  try {
    const storedLanguage = window.localStorage.getItem(languageStorageKey);
    return storedLanguage === "en" ? "en" : "bn";
  } catch {
    return "bn";
  }
}

// ভাষা বদলালে সব কম্পোনেন্টে জানায়
function subscribeLanguageChange(onLanguageChange: () => void) {
  window.addEventListener(languageEventName, onLanguageChange);
  window.addEventListener("storage", onLanguageChange);
  return () => {
    window.removeEventListener(languageEventName, onLanguageChange);
    window.removeEventListener("storage", onLanguageChange);
  };
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore<AppLanguage>(
    subscribeLanguageChange,
    readSavedLanguage,
    () => "bn"
  );

  // HTML lang এবং পেজ টাইটেল বর্তমান ভাষার সাথে সিঙ্ক রাখে
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = languageMessages[language].pageTitle;
  }, [language]);

  function setLanguage(nextLanguage: AppLanguage) {
    const safeLanguage: AppLanguage = nextLanguage === "en" ? "en" : "bn";
    document.documentElement.lang = safeLanguage;
    try {
      window.localStorage.setItem(languageStorageKey, safeLanguage);
    } catch {
      // স্টোরেজ বন্ধ থাকলে শুধু এই সেশনে ভাষা বদলাবে
    }
    window.dispatchEvent(new Event(languageEventName));
  }

  return (
    <LanguageContext.Provider
      value={{ language, text: languageMessages[language], setLanguage }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

// যেকোনো Client Component থেকে ভাষা ও অনুবাদ পড়ার সহজ হুক
export function useLanguage() {
  return useContext(LanguageContext);
}
