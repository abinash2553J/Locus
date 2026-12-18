import { useState } from 'react'
import {
  ArrowUpRight,
  BellRing,
  CalendarCheck2,
  Check,
  Compass,
  Copy,
  Download,
  FileText,
  FolderSync,
  HardDriveDownload,
  LockKeyhole,
  ShieldCheck,
  Timer,
} from 'lucide-react'
import { LINKS } from '@/config'

const FEATURES = [
  {
    icon: FolderSync,
    tag: 'Two-Way Sync',
    title: 'Native Chrome Bookmark Boards',
    body: 'Split work, research, and personal links across dedicated pages. Changes mirror straight to Chrome’s native bookmark tree with 7-second UNDO protection.',
    span: 'md:col-span-2',
  },
  {
    icon: Compass,
    tag: 'Morning Brief',
    title: 'Private Daily Compass',
    body: 'Start with context instead of noise: yesterday’s finished count, overdue nudges, and today’s clear next step.',
    span: 'md:col-span-1',
  },
  {
    icon: BellRing,
    tag: 'Execution',
    title: 'Tasks, Subtasks & Alarms',
    body: 'Filter by Today, Backlog, or Upcoming and Easy/Medium/Hard effort. Reminders run on native browser alarms across all pages.',
    span: 'md:col-span-1',
  },
  {
    icon: CalendarCheck2,
    tag: 'Consistency',
    title: 'Habits & Calendar Journal',
    body: 'Check off weekly habits and click any date on the calendar to read or write categorized daily journal entries alongside due tasks.',
    span: 'md:col-span-2',
  },
  {
    icon: FileText,
    tag: 'Capture',
    title: 'Quick Notes & Safe Recycle Bin',
    body: 'Jot thoughts the second a tab opens. Deleted notes and tasks rest safely in the Recycle Bin until you restore or empty them.',
    span: 'md:col-span-1',
  },
  {
    icon: Timer,
    tag: 'Deep Work',
    title: 'Drift-Free Pomodoro',
    body: 'Wall-clock anchored focus and break sessions stay accurate to the second even after closing or suspending tabs.',
    span: 'md:col-span-2',
  },
] as const

export function FeaturesAndInstall() {
  const [copied, setCopied] = useState(false)

  const copyExtUrl = async () => {
    try {
      await navigator.clipboard.writeText('chrome://extensions')
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="bg-[#fbfaf7]">
      {/* Features Bento */}
      <section id="features" className="px-4 py-20 sm:px-6 lg:px-8 border-t border-[#ece9e1]">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl mb-12">
            <p className="font-mono-code text-[11px] uppercase tracking-[0.18em] text-[#787774] mb-3">
              Built for daily momentum
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl tracking-[-0.035em] leading-[1.06] text-[#141414]">
              Replaces five noisy extensions{' '}
              <span className="italic font-normal">without a single login.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {FEATURES.map((f) => {
              const Icon = f.icon
              return (
                <article
                  key={f.title}
                  className={`${f.span} group rounded-3xl bg-white p-7 ring-1 ring-[#e8e5de] shadow-[0_12px_32px_-22px_rgba(20,20,20,0.18)] transition-transform duration-200 hover:-translate-y-0.5`}
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#f5f3ee] text-[#141414] ring-1 ring-[#eae7e0]">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <span className="font-mono-code text-[10.5px] uppercase tracking-[0.14em] text-[#84827c] bg-[#f8f7f3] px-2.5 py-1 rounded-full ring-1 ring-[#eceae3]">
                      {f.tag}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#141414] mb-2">
                    {f.title}
                  </h3>
                  <p className="text-[14.5px] leading-relaxed text-[#62615d]">{f.body}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 30-Second Install Guide */}
      <section id="install" className="px-4 py-20 sm:px-6 lg:px-8 border-t border-[#ece9e1]">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <p className="font-mono-code text-[11px] uppercase tracking-[0.18em] text-[#787774] mb-3">
                Install in 30 seconds
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl tracking-[-0.035em] leading-[1.06] text-[#141414]">
                Direct from GitHub Releases.{' '}
                <span className="italic font-normal">Yours forever.</span>
              </h2>
            </div>
            <a
              href={LINKS.release}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#141414] px-6 py-3.5 text-[14.5px] font-medium text-white shadow-[0_12px_28px_-12px_rgba(0,0,0,0.55)] hover:bg-[#262626] active:scale-[0.98] transition-all self-start md:self-auto"
            >
              <Download className="h-4 w-4" />
              Download Latest Release (.zip)
              <ArrowUpRight className="h-4 w-4 opacity-75" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-3xl bg-white p-7 ring-1 ring-[#e8e5de]">
              <span className="font-mono-code text-xs font-medium text-[#787774]">STEP 01</span>
              <h3 className="mt-3 text-lg font-semibold tracking-[-0.02em] text-[#141414]">
                Download &amp; unzip
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#62615d]">
                Grab the latest{' '}
                <a
                  href={LINKS.release}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#141414] underline underline-offset-3"
                >
                  Locus release zip
                </a>{' '}
                from GitHub and extract it into a permanent folder on your computer.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-7 ring-1 ring-[#e8e5de]">
              <span className="font-mono-code text-xs font-medium text-[#787774]">STEP 02</span>
              <h3 className="mt-3 text-lg font-semibold tracking-[-0.02em] text-[#141414]">
                Enable Developer mode
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#62615d]">
                Paste this address in Chrome, Edge, Brave, or Arc and toggle{' '}
                <strong className="font-medium text-[#141414]">Developer mode</strong> in the top-right corner:
              </p>
              <button
                type="button"
                onClick={copyExtUrl}
                className="mt-4 inline-flex w-full items-center justify-between rounded-xl bg-[#f5f3ee] px-3.5 py-2.5 font-mono-code text-xs text-[#141414] ring-1 ring-[#e5e2da] hover:bg-[#ece9e1] transition-colors cursor-pointer"
              >
                <span>chrome://extensions</span>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#575652]">
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </span>
              </button>
            </div>

            <div className="rounded-3xl bg-white p-7 ring-1 ring-[#e8e5de]">
              <span className="font-mono-code text-xs font-medium text-[#787774]">STEP 03</span>
              <h3 className="mt-3 text-lg font-semibold tracking-[-0.02em] text-[#141414]">
                Load unpacked &amp; keep
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#62615d]">
                Click <strong className="font-medium text-[#141414]">Load unpacked</strong>, select your unzipped folder, open a new tab, and click{' '}
                <strong className="font-medium text-[#141414]">Keep it</strong> when Chrome confirms.
              </p>
            </div>
          </div>

          {/* Privacy Guarantee Strip */}
          <div
            id="privacy"
            className="mt-8 rounded-3xl bg-[#14161a] text-white p-7 sm:p-9 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-emerald-300">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-[15px] font-semibold">100% Local-First Storage</h3>
                <p className="mt-1 text-[13.5px] leading-relaxed text-white/65">
                  Notes, tasks, habits, and journal entries never leave your browser’s local extension storage.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-sky-300">
                <LockKeyhole className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-[15px] font-semibold">Zero Accounts or Telemetry</h3>
                <p className="mt-1 text-[13.5px] leading-relaxed text-white/65">
                  No sign-up wall, no analytics scripts, and bundled editorial fonts that render offline immediately.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-amber-300">
                <HardDriveDownload className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-[15px] font-semibold">Portable JSON Backups</h3>
                <p className="mt-1 text-[13.5px] leading-relaxed text-white/65">
                  Export or restore full multi-page backups anytime, or import existing Chrome &amp; Boardmarks files.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
