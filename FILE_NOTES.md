# ফাইল নোটস (FILE_NOTES.md)

কোন ফাইলে কী কাজ করা আছে এবং নিরাপত্তা ব্যবস্থা কী আছে তার সহজ তালিকা।
নতুন কোনো ফাইল যোগ হলে বা বড় ফাইল ভাগ করলে এই তালিকা অবশ্যই আপডেট করতে হবে।

---

## রুট ফাইলসমূহ
- `AGENTS.md` — প্রজেক্টের নিয়মকানুন (Next.js রুলস + আমাদের ১০টি হার্ড কোডিং ও সিকিউরিটি রুলস)।
- `FILE_NOTES.md` — এই ফাইল। কোন ফাইলে কী আছে তার নোট।
- `components.json` — `shadcn/ui` কনফিগারেশন (Tailwind v4, `lucide` আইকন, `@/` alias)।
- `.env.example` — প্রয়োজনীয় Environment Variable-এর ফাঁকা টেমপ্লেট (কোনো আসল সিক্রেট নেই)।
- `proxy.ts` — Next.js 16 রুট প্রক্সি। প্রতি রিকোয়েস্টে Supabase সেশন টোকেন নিরাপদে রিফ্রেশ করে।

## সাধারণ হেল্পার (`lib/`)
- `lib/utils.ts` — `cn()` ফাংশন; `clsx` + `tailwind-merge` দিয়ে নিরাপদে Tailwind ক্লাস একত্র করে।
- `lib/canvas/heat-matrix-engine.ts` — Firecrawl/Magic UI স্টাইলের 2D Canvas ফ্লিকারিং ডট ও মাউস হিট-ট্রেইল ইঞ্জিন।
- `lib/i18n/messages.ts` — বাংলা (`bn`) ও ইংরেজি (`en`) অনুবাদের মূল স্ট্যাটিক ডিকশনারি।
- `lib/i18n/hero-messages.ts` — Scalvio AI হিরো সেকশনের বাংলা ও ইংরেজি টেক্সট।
- `lib/i18n/landing-sections.ts` — ইন্টারেক্টিভ সক্ষমতা, ক্রেডিট প্রাইসিং, ফাইনাল CTA ও ফুটারের সম্পূর্ণ বাংলা-ইংরেজি টেক্সট।
- `lib/i18n/omnichannel-data.ts` — ৯টি অমনিচ্যানেল ইন্টিগ্রেশন নোডের অফিশিয়াল লোগো পাথ, সৎ স্ট্যাটাস ও বাংলা-ইংরেজি বিবরণ।
- `lib/realtime/chat-types.ts` — Supabase Realtime চ্যাটের টাইপ, নিরাপদ চ্যানেল নাম তৈরি ও মেসেজ দৈর্ঘ্য যাচাই।
- `lib/realtime/chat-channel.ts` — Supabase Realtime Broadcast চ্যানেল খোলা, সাবস্ক্রাইব ও বন্ধ করার হেল্পার।

## কাস্টম হুক (`hooks/`)
- `hooks/useRealtimeChat.ts` — Supabase Free টিয়ারের Realtime Broadcast হুক (লাইভ মেসেজ ও টাইপিং ইন্ডিকেটর)।

## Supabase হেল্পার (`lib/supabase/`)
- `lib/supabase/env-config.ts` — `.env.local` থেকে পাবলিক Supabase URL ও Anon Key নিরাপদে পড়ে ও চেক করে।
- `lib/supabase/browser-client.ts` — Client Component (ব্রাউজার)-এ ব্যবহারের জন্য Supabase ক্লায়েন্ট বানায়।
- `lib/supabase/server-client.ts` — Server Component, Route Handler ও Server Action-এর কুকি-ভিত্তিক Supabase ক্লায়েন্ট।
- `lib/supabase/admin-client.ts` — শুধু সার্ভারের অ্যাডমিন কাজের জন্য Service Role ক্লায়েন্ট।
- `lib/supabase/session-proxy.ts` — `proxy.ts` থেকে কল হয়; `auth.getUser()` দিয়ে সার্ভারে টোকেন যাচাই করে।

## ডিজাইন সিস্টেম ও স্টাইল (`styles/`, `app/`)
- `styles/tokens-light.css` — `DESIGN (1).md` থেকে নেওয়া আসল Light Mode Display-P3 CSS টোকেন।
- `styles/tokens-dark.css` — `DESIGNDarkmood.md` থেকে নেওয়া আসল Dark Mode Display-P3 CSS টোকেন।
- `app/globals.css` — Tailwind v4, স্ট্যান্ডার্ড shadcn থিম টোকেন, `content-visibility` ও reduced-motion সাপোর্ট রাখে।
- `app/layout.tsx` — `Instrument Sans` ও বাংলা ফন্ট `Hind_Siliguri` লোড করে (কোনো Monospace ফন্ট নেই)।
- `app/page.tsx` — হোমপেজ রুট।
- `app/design-system/page.tsx` — ডিজাইন সিস্টেম শোকেস পেজ।
- `public/logos/` — Claude, ChatGPT/OpenAI, Gemini, Cursor PNG এবং অফিশিয়াল WhatsApp, Messenger, Instagram, Telegram, Facebook SVG লোগো।
- `components/omnichannel/` — `OmnichannelSection`, `DesktopConstellation`, `MobileHubFlow`, `IntegrationDetailPanel`, `IntegrationLogo` (লাইভ অ্যানিমেটেড অমনিচ্যানেল ইন্টিগ্রেশন শোকেস)।

## হিরো, ফিচার ও UI কম্পোনেন্ট (`components/`)
- `components/home/HomeContent.tsx` — Scalvio AI হিরো ও আর্কিটেকচারাল ফিচার সেকশনের মূল কনটেইনার।
- `components/hero/HeroNavbar.tsx` — স্টিকি টপ নেভবার।
- `components/hero/HeatMatrixCanvas.tsx` — আসল HTML5 2D `<canvas>` ফ্লিকারিং ডট ও মাউস হিট-স্পার্ক ব্যাকগ্রাউন্ড (`IntersectionObserver` অটো-পজসহ)।
- `components/hero/HeroGridBackdrop.tsx` — ৯৬px আর্কিটেকচারাল গ্রিড ও `<HeatMatrixCanvas />`।
- `components/hero/GridCrosshair.tsx` — Firecrawl স্টাইলের আর্কিটেকচারাল `+` গ্রিড ইন্টারসেকশন মার্কার।
- `components/hero/HeroSetupSteps.tsx` — ৮ মিনিটের ৩-ধাপ এডিটোরিয়াল সেটআপ লাইন (`01 / 02 / 03`)।
- `components/hero/HeroHeadline.tsx` — মূল হেডলাইন (প্রাইমারি কালার + অ্যানিমেটেড আন্ডারলাইন), স্পষ্ট উদ্দেশ্যের প্যারাগ্রাফ, CTA ও চলমান আইকন স্ট্রিপ।
- `components/hero/HeroRunningStrip.tsx` — হিরোতে অবিরাম চলমান AI লোগো ও ফিচার আইকন স্ট্রিপ (হোভারে পজ হয়)।
- `components/hero/AiAgentData.ts` — Claude, ChatGPT, Gemini, Cursor-এর লোগো পাথ ও ডেমো প্রম্পট ডেটা।
- `components/hero/AiAgentDropdown.tsx` — নেটিভ Popover API দিয়ে তৈরি AI এজেন্ট প্রম্পট কপি ড্রপডাউন।
- `components/hero/WorkspaceScenarios.ts` — হিরো লাইভ ওয়ার্কস্পেসের ৩টি ইন্টারেক্টিভ সিনারিও ডেটা।
- `components/hero/WorkspaceBeam.tsx` — `motion/react` দিয়ে তৈরি অ্যানিমেটেড SVG রাউটিং পালস বিম।
- `components/hero/HeroPreviewPeek.tsx` — ইন্টারেক্টিভ ২-কলাম ফ্লাশ লাইভ ওয়ার্কস্পেস (`motion` ট্যাব সুইচারসহ)।
- `components/hero/FloatingWidgetDemo.tsx` — ডান নিচে ভাসমান চ্যাট উইজেট প্রিভিউ বাটন।
- `components/features/CapabilityPanels.tsx` — ৪টি ইন্টারেক্টিভ প্রোডাক্ট প্যানেল (ক্যাটালগ ম্যাচ, ফ্রি লাইভ চ্যাট হ্যান্ডওভার, মোবাইল অর্ডার ইনবক্স ও ১-লাইন এমবেড কপি)।
- `components/features/FeaturesSection.tsx` — অ্যাক্সেসিবল ট্যাব রেলসহ ইন্টারেক্টিভ প্রোডাক্ট সক্ষমতা শোকেস (`#features`)।
- `components/landing/PricingSection.tsx` — ডার্ক কনট্রাস্ট আর্কিটেকচারাল ক্রেডিট ক্যালকুলেটর, Fast/Smart/Pro টিয়ার, BYOK ও বিকাশ রিনিউয়াল সেকশন (`#pricing`)।
- `components/landing/LandingFooter.tsx` — ফাইনাল CTA ব্যান্ড ও ক্লিন আর্কিটেকচারাল ফুটার।
- `components/i18n/LanguageContext.tsx` ও `LanguageToggle.tsx` — বাংলা ও ইংরেজি ভাষা সুইচার।
- `components/theme/ThemeToggle.tsx` — লাইট ও ডার্ক থিম সুইচার।
- `components/ui/` — `AppButton`, `ButtonLoader` (সব বাটনের অ্যানিমেটেড লোডার), `SurfaceCard`, `StatusBadge`, `TextField`, `CreditMeter`, `AnimatedServiceIcons`, `AnimatedDividerLine`।
- `components/design-system/` — `/design-system` পেজের শোকেস সেকশনসমূহ।

## মডার্ন অথেনটিকেশন ও রোল-বেসড ড্যাশবোর্ড (`lib/auth/`, `lib/security/`, `components/auth/`, `components/security/`, `app/(auth)/`)
- `supabase/migrations/20261226_auth_security_rbac.sql` — `profiles` (RBAC `user`/`admin`), `user_passkeys`, `login_audit_logs`, `trusted_devices`, `backup_codes` টেবিল ও RLS পলিসি।
- `lib/auth/role-guard.ts` — সার্ভার-সাইড ইউজার রোল (`user`/`admin`) ও অ্যাকাউন্ট স্ট্যাটাস যাচাই।
- `lib/auth/dashboard-data.ts` — ড্যাশবোর্ডের আসল সিকিউরিটি ডেটা (Passkey, Backup Codes, MFA, ও সাম্প্রতিক লগইন লগ) লোড করে।
- `lib/security/crypto-utils.ts` ও `lib/security/rate-limiter.ts` — SHA-256 হ্যাশিং, WebAuthn চ্যালেঞ্জ ও API রেট-লিমিটার।
- `app/api/auth/passkey/challenge/route.ts` ও `register/route.ts` — রেট-লিমিটেড WebAuthn Passkey সার্ভার API।
- `app/api/security/backup-codes/route.ts` ও `audit-log/route.ts` — হ্যাশড ব্যাকআপ কোড ও সিকিউরিটি অডিট লগ API।
- `components/app-shell.tsx`, `app-sidebar.tsx`, `app-shared.tsx`, `app-header.tsx`, `nav-user.tsx` — আসল ইউজার প্রোফাইল ও কাজের সাইন-আউটসহ রোল-বেসড সাইডবার ড্যাশবোর্ড।
- `components/dashboard/` — `DashboardShell` (সার্ভার RBAC গার্ড), `PageHeading`, `DashboardOverview` (আসল ক্রেডিট ও সিকিউরিটি স্ট্যাটাস), ও `AdminUsersTable`।
- `app/dashboard/page.tsx` ও `app/admin/page.tsx` — Shop Owner ও Super Admin রোল-বেসড ড্যাশবোর্ড।
- `styles/shadcn-theme.css` — shadcn ও সাইডবার টোকেন Scalvio AI থিমে ম্যাপিং।
- `lib/auth/auth-helpers.ts` — Open Redirect প্রতিরোধ (`getSafeRedirectPath`), পাসওয়ার্ড শক্তি স্কোর ও নিরাপদ এরর ম্যাপার।
- `lib/auth/client-actions.ts` — Supabase Auth লগইন, রেজিস্টার, Google OAuth, Magic Link, OTP, পাসওয়ার্ড রিসেট ও Global Sign Out।
- `components/auth/` — `AuthShell`, `PasswordInput`, `GoogleAuthButton`, `AuthAlert`, `AuthStatusPage`।
- `components/security/` — `PasswordAndSessionsCard`, `MfaManagerCard`, `BackupCodesCard`, `DevicesAndRecoveryCard`।
- `app/(auth)/auth/callback/route.ts` ও `app/(auth)/auth/confirm/route.ts` — সার্ভার-সাইড PKCE কোড এক্সচেঞ্জ ও OTP ভেরিফিকেশন।
- কোর পেজসমূহ (`app/(auth)/`): `/login`, `/register`, `/verify-email`, `/forgot-password`, `/reset-password`, `/verify-identity`।
- অ্যাডভান্সড ও সিকিউরিটি পেজ: `/magic-link`, `/passkey/setup`, `/passkey/login`, `/account/recovery`, `/account/recovery/verify`, `/invite/accept`, `/settings/security`।
- এরর ও স্ট্যাটাস পেজ (`app/(auth)/`): `/session-expired`, `/access-denied`, `/account/suspended`, `/account/locked`, `/auth/expired`, `/auth/rate-limited`, `/auth/error`, `/maintenance`।
