export type PomodoroMode = 'work' | 'break'

export type PomodoroState = {
  workMinutes: number
  breakMinutes: number
  mode: PomodoroMode
  secondsLeft: number
  running: boolean
  /** Absolute timestamp when the current phase ends. Shared across tabs. */
  endAt: number | null
}

export const POMODORO_DEFAULTS = { workMinutes: 25, breakMinutes: 5 }
export const POMODORO_KEY = 'locus.pomodoro'

export const formatPomodoro = (seconds: number) =>
  `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`

/** Rebuild the timer from its wall-clock deadline, including phases elapsed while this tab was closed. */
export function resolvePomodoro(timer: PomodoroState, now = Date.now()): PomodoroState {
  if (!timer.running || timer.endAt == null) return timer
  if (timer.endAt > now) {
    return { ...timer, secondsLeft: Math.max(1, Math.ceil((timer.endAt - now) / 1000)) }
  }

  const workMs = timer.workMinutes * 60_000
  const breakMs = timer.breakMinutes * 60_000
  const cycleMs = workMs + breakMs
  if (cycleMs <= 0) return { ...timer, secondsLeft: 0, running: false, endAt: null }

  const elapsed = (now - timer.endAt) % cycleMs
  const flipped: PomodoroMode = timer.mode === 'work' ? 'break' : 'work'
  const flippedLen = flipped === 'work' ? workMs : breakMs

  const mode = elapsed < flippedLen ? flipped : timer.mode
  const endAt = now + (elapsed < flippedLen ? flippedLen - elapsed : cycleMs - elapsed)

  return {
    ...timer,
    mode,
    endAt,
    secondsLeft: Math.max(1, Math.ceil((endAt - now) / 1000)),
  }
}
