import { useState } from 'react'
import { Bookmark, CalendarDays, CheckSquare, Compass, Lock, Timer } from 'lucide-react'

const ZONES = [
  {
    id: 'boards',
    label: 'Bookmark Boards',
    icon: Bookmark,
    area: 'Center column · Multi-page',
    summary:
      'Organize links into visual boards across separate life/work pages. Every add, rename, move, or 7-second UNDO syncs two-way with native Chrome bookmark folders.',
  },
  {
    id: 'compass',
    label: 'Daily Compass',
    icon: Compass,
    area: 'Top greeting & brief',
    summary:
      'Begins your morning in editorial Newsreader type with yesterday’s completion recap, a grounded daily reflection, and what still needs attention today.',
  },
  {
    id: 'tasks',
    label: 'Tasks & Reminders',
    icon: CheckSquare,
    area: 'Right column · Top',
    summary:
      'Sort work into Today, Backlog, and Upcoming buckets with Easy/Medium/Hard difficulty tags, subtasks, and native Chrome notifications that fire offline.',
  },
  {
    id: 'habits',
    label: 'Notes, Habits & Journal',
    icon: CalendarDays,
    area: 'Left column · Full stack',
    summary:
      'Auto-saved quick notes sit above a weekly habit grid and a unified monthly calendar marking every day’s habits, due tasks, and categorized journal entries.',
  },
  {
    id: 'pomodoro',
    label: 'Wall-Clock Pomodoro',
    icon: Timer,
    area: 'Right column · Bottom',
    summary:
      'Timestamp-anchored focus and break intervals that never drift when background tabs sleep, complete with custom cycle lengths.',
  },
] as const

export function WorkspaceShowcase() {
  const [activeId, setActiveId] = useState<string>(ZONES[0].id)
  const active = ZONES.find((z) => z.id === activeId) ?? ZONES[0]
  const ActiveIcon = active.icon

  return (
    <section id="preview" className="relative px-4 pt-10 pb-24 sm:px-6 lg:px-8 bg-[#fbfaf7]">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center mb-10">
          <p className="font-mono-code text-[11px] uppercase tracking-[0.18em] text-[#787774] mb-3">
            Inside the new tab
          </p>
          <h2 className="font-editorial text-4xl sm:text-5xl tracking-[-0.035em] leading-[1.06] text-[#141414]">
            Your scattered tabs, gathered into{' '}
            <span className="italic font-normal">one calm room.</span>
          </h2>
        </div>

        {/* Browser Frame */}
        <div className="rounded-[26px] bg-[#0e1116] p-2.5 sm:p-4 shadow-[0_32px_80px_-28px_rgba(15,18,24,0.55),0_0_0_1px_rgba(20,20,20,0.08)]">
          <div className="flex items-center justify-between gap-3 px-3 pb-3 pt-1 text-xs text-white/55">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            </div>
            <div className="flex items-center gap-2 rounded-full bg-white/[0.06] px-3.5 py-1 text-[11.5px] text-white/75 ring-1 ring-white/10">
              <Lock className="h-3 w-3 text-emerald-400" />
              <span className="font-mono-code">chrome://newtab</span>
              <span className="text-white/35">— Locus Workspace</span>
            </div>
            <div className="hidden sm:block font-mono-code text-[10.5px] uppercase tracking-wider text-white/40">
              Local · MV3
            </div>
          </div>

          <div className="overflow-hidden rounded-[18px] ring-1 ring-white/10 bg-[#12161f]">
            <img
              src="/screenshot.png"
              alt="Locus new-tab dashboard showing bookmark boards, quick notes, habits, calendar journal, tasks, and Pomodoro timer"
              className="w-full h-auto block"
              loading="eager"
            />
          </div>
        </div>

        {/* Interactive Zone Spotlight */}
        <div className="mt-7 flex flex-col items-center">
          <div
            className="flex flex-wrap justify-center gap-2"
            role="tablist"
            aria-label="Workspace modules"
          >
            {ZONES.map((zone) => {
              const Icon = zone.icon
              const isOn = zone.id === active.id
              return (
                <button
                  key={zone.id}
                  type="button"
                  role="tab"
                  aria-selected={isOn}
                  onClick={() => setActiveId(zone.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13.5px] font-medium transition-all cursor-pointer ${
                    isOn
                      ? 'bg-[#141414] text-white shadow-[0_8px_20px_-8px_rgba(0,0,0,0.45)]'
                      : 'bg-white text-[#3b3a37] ring-1 ring-[#e7e4dd] hover:bg-[#f3f1ec]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {zone.label}
                </button>
              )
            })}
          </div>

          <div className="mt-4 w-full max-w-2xl rounded-2xl bg-white px-5 py-4 ring-1 ring-[#e8e5de] shadow-[0_8px_24px_-16px_rgba(20,20,20,0.14)] flex items-start gap-3.5">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f4f2ed] text-[#141414]">
              <ActiveIcon className="h-4 w-4" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-[14.5px] font-semibold text-[#141414]">{active.label}</h3>
                <span className="font-mono-code text-[10.5px] uppercase tracking-wider text-[#85837e]">
                  {active.area}
                </span>
              </div>
              <p className="mt-1 text-[13.5px] leading-relaxed text-[#5e5d59]">{active.summary}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
