<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

<!-- BEGIN:banglaauto-hard-rules -->

## বাংলা অটো (banglaauto) — মূল নিয়মাবলি

1. **নিরাপত্তা সবার আগে (Security First):** সব ডেটাবেস অ্যাক্সেসে Supabase RLS ও সার্ভার-সাইড সেশন/রোল যাচাই (`auth.getUser()`) বাধ্যতামূলক। সব API-তে ইনপুট ভ্যালিডেশন ও রেট-লিমিট রাখতে হবে, আর কোনো সিক্রেট কী কখনোই ক্লায়েন্ট বা কোডে এক্সপোজ করা যাবে না।
2. **স্বচ্ছ সিকিউরিটি রিপোর্ট:** প্রতিটি কাজ শেষে স্পষ্টভাবে জানাতে হবে নিরাপত্তার জন্য কী কী করা হয়েছে এবং কী কী এখনো বাকি আছে।
3. **সহজ, বাস্তব ও ফাস্ট কোড:** অকারণ ওভার-ইঞ্জিনিয়ারিং, ফেক/ডেড UI বা অপ্রয়োজনীয় npm প্যাকেজ যোগ করা যাবে না। শুধু যেটা আসলেই কাজ করে সেটাই রাখতে হবে।
4. **ক্লিন ও মডুলার স্ট্রাকচার:** বড় ফাইল ও রিইউজেবল লজিক `lib/` ও `components/` ফোল্ডারে পরিষ্কারভাবে ভাগ করে রাখতে হবে, সহজ ও মানুষের মতো নামকরণে।
5. **UI ও ব্র্যান্ড নিয়ম:** ফন্ট হিসেবে `Instrument Sans` (ইংরেজি) ও `Hind Siliguri` (বাংলা) ব্যবহার করতে হবে (কোনো `font-mono`/Monospace নয়), কোনো `Sparkles`/`✦` আইকন নয়, এবং সব অ্যাকশন বাটনে `ButtonLoader` + `disabled` স্টেট থাকতে হবে।
6. **সহজ বাংলা কমেন্ট:** সিকিউরিটি ও গুরুত্বপূর্ণ লজিকের কমেন্ট সহজ বাংলায় লিখতে হবে।

<!-- END:banglaauto-hard-rules -->
