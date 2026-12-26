/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - layout.tsx):
 * ১. কোনো inline <script> বা dangerouslySetInnerHTML ব্যবহার করা হয়নি,
 *    ফলে XSS (Cross-Site Scripting) ঝুঁকি নেই।
 * ২. ফন্টগুলো Next.js next/font/google দিয়ে লোকালি সেল্ফ-হোস্ট হয়ে লোড হয়।
 * ৩. ব্রাউজারের হাইড্রেশন ওয়ার্নিং এড়াতে শুধু নিরাপদ suppressHydrationWarning
 *    রাখা হয়েছে, কারণ থিম টগল ক্লায়েন্টে data-theme বদলাতে পারে।
 * ============================================================
 */

import type { Metadata } from "next";
import { Hind_Siliguri, Instrument_Sans } from "next/font/google";
import { LanguageProvider } from "@/components/i18n/LanguageContext";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

// ইংরেজির জন্য পরিষ্কার ও প্রফেশনাল গ্রোটেস্ক ফন্ট
const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
});

// বাংলা অক্ষরের জন্য পরিষ্কার ও আধুনিক ফন্ট
const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Scalvio AI — বাংলা AI সেলস চ্যাটবট প্ল্যাটফর্ম",
  description: "বাংলাদেশি অনলাইন শপের জন্য Scalvio AI ক্রেডিট-ভিত্তিক বাংলা চ্যাটবট প্ল্যাটফর্ম।",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="bn"
      suppressHydrationWarning
      className={`${instrumentSans.variable} ${hindSiliguri.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <TooltipProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </TooltipProvider>
      </body>
    </html>
  );
}
