import { useCallback, useEffect, useRef, useState } from 'react'
import { Box } from './Box'
import { css } from '../lib/css'
import { store } from '../lib/storage'
import {
  POMODORO_DEFAULTS,
  POMODORO_KEY,
  formatPomodoro,
  resolvePomodoro,
  type PomodoroState,
} from '../lib/pomodoro'

export function PomodoroCard() {
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [drafts, setDrafts] = useState({
    workMinutes: String(POMODORO_DEFAULTS.workMinutes),
    breakMinutes: String(POMODORO_DEFAULTS.breakMinutes),
  })
  const [pomodoro, setPomodoro] = useState<PomodoroState>({
    ...POMODORO_DEFAULTS,
    mode: 'work',
    secondsLeft: POMODORO_DEFAULTS.workMinutes * 60,
    running: false,
    endAt: null,
  })
  const hydrated = useRef(false)

  useEffect(() => {
    let alive = true
    const hydrate = async () => {
      const saved = await store.get<Partial<PomodoroState>>(POMODORO_KEY)
      if (!alive) return
      if (saved) {
        const workMinutes = Number.isInteger(Number(saved.workMinutes))
          ? Math.max(0, Math.min(1440, Number(saved.workMinutes)))
          : POMODORO_DEFAULTS.workMinutes
        const breakMinutes = Number.isInteger(Number(saved.breakMinutes))
          ? Math.max(0, Math.min(1440, Number(saved.breakMinutes)))
          : POMODORO_DEFAULTS.breakMinutes
        const restored: PomodoroState = {
          workMinutes,
          breakMinutes,
          mode: saved.mode === 'break' ? 'break' : 'work',
          secondsLeft: Math.max(0, Number.isFinite(Number(saved.secondsLeft)) ? Number(saved.secondsLeft) : workMinutes * 60),
          running: saved.running === true,
          endAt: Number.isFinite(Number(saved.endAt)) ? Number(saved.endAt) : null,
        }
        setPomodoro(resolvePomodoro(restored))
        setDrafts({ workMinutes: String(workMinutes), breakMinutes: String(breakMinutes) })
      }
      hydrated.current = true
    }

    void hydrate()
    const onVis = () => {
      if (document.visibilityState === 'visible') void hydrate()
    }
    document.addEventListener('visibilitychange', onVis)
    return () => {
      alive = false
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  const { workMinutes, breakMinutes, mode, running, endAt, secondsLeft } = pomodoro
  useEffect(() => {
    if (!hydrated.current) return
    void store.set(POMODORO_KEY, { workMinutes, breakMinutes, mode, secondsLeft, running, endAt })
  }, [workMinutes, breakMinutes, mode, running, endAt]) // eslint-disable-line react-hooks/exhaustive-deps -- persist transitions only, not 1s ticks

  useEffect(() => {
    if (!running) return
    const timer = window.setInterval(() => {
      setPomodoro((current) => resolvePomodoro(current))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [running])

  const reset = useCallback(() => {
    setPomodoro((current) => ({ ...current, mode: 'work', secondsLeft: current.workMinutes * 60, running: false, endAt: null }))
  }, [])

  const updateDuration = useCallback((key: 'workMinutes' | 'breakMinutes', value: number) => {
    const minutes = Math.max(0, Math.min(1440, Math.trunc(value)))
    setPomodoro((current) => ({
      ...current,
      [key]: minutes,
      secondsLeft: current.mode === (key === 'workMinutes' ? 'work' : 'break') ? minutes * 60 : current.secondsLeft,
      running: false,
      endAt: null,
    }))
  }, [])

  const phaseSeconds = (mode === 'work' ? workMinutes : breakMinutes) * 60
  const pct = phaseSeconds > 0 ? Math.max(0, Math.min(100, (secondsLeft / phaseSeconds) * 100)) : 0

  return (
    <div
      aria-label="Pomodoro timer"
      style={css(
        'flex:1 1 0; min-height:175px; background:rgba(9,13,20,.34); backdrop-filter:blur(8px); border:1px solid rgba(255,255,255,.16); border-radius:18px; box-shadow:0 8px 32px rgba(0,0,0,.3); padding:clamp(12px,1.5vh,16px); display:flex; flex-direction:column; gap:12px;',
      )}
    >
      <div style={css('display:flex; align-items:center; gap:8px; flex-shrink:0;')}>
        <span style={css("font-family:'Material Symbols Rounded'; line-height:1; font-size:17px; color:rgba(255,255,255,.5);")}>timer</span>
        <span style={css('font-size:clamp(12px,1.6vh,14px); font-weight:600;')}>Pomodoro</span>
        <span
          style={css(
            'margin-left:auto; font-size:10px; font-weight:700; letter-spacing:.08em; text-transform:uppercase; color:' +
              (mode === 'work' ? 'rgba(130,175,255,.95)' : 'rgba(93,202,165,.95)') +
              ';',
          )}
        >
          {mode}
        </span>
        <Box
          onClick={() => {
            setDrafts({ workMinutes: String(workMinutes), breakMinutes: String(breakMinutes) })
            setSettingsOpen((open) => !open)
          }}
          aria-label="Pomodoro settings"
          title="Pomodoro settings"
          sx="width:22px; height:22px; border-radius:7px; display:flex; align-items:center; justify-content:center; font-family:'Material Symbols Rounded'; line-height:1; font-size:15px; color:rgba(255,255,255,.4); cursor:pointer;"
          hover="background:rgba(255,255,255,.1); color:#fff"
        >
          tune
        </Box>
      </div>

      <div style={css('display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px; flex:1; min-height:0;')}>
        <div style={css('font-size:clamp(30px,4.6vh,46px); font-weight:700; font-variant-numeric:tabular-nums; letter-spacing:.04em; color:rgba(255,255,255,.94);')}>
          {formatPomodoro(secondsLeft)}
        </div>
        <div style={css('width:100%; height:5px; border-radius:999px; overflow:hidden; background:rgba(255,255,255,.09);')}>
          <div
            style={{
              width: `${pct}%`,
              height: '100%',
              borderRadius: 999,
              background: mode === 'work' ? '#4c8dff' : '#5dcaA5',
              transition: 'width .2s linear',
            }}
          />
        </div>
      </div>

      {settingsOpen && (
        <div style={css('display:grid; grid-template-columns:1fr 1fr; gap:8px; flex-shrink:0;')}>
          {(['workMinutes', 'breakMinutes'] as const).map((key) => (
            <label key={key} style={css('display:flex; flex-direction:column; gap:5px; font-size:9.5px; font-weight:600; color:rgba(255,255,255,.45); text-transform:uppercase; letter-spacing:.08em;')}>
              {key === 'workMinutes' ? 'Work' : 'Break'}
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                min="0"
                max="1440"
                value={drafts[key]}
                aria-label={`${key === 'workMinutes' ? 'Work' : 'Break'} minutes`}
                onFocus={() => setDrafts((d) => ({ ...d, [key]: String(pomodoro[key]) }))}
                onChange={(event) => {
                  const value = event.target.value
                  if (/^\d*$/.test(value)) setDrafts((d) => ({ ...d, [key]: value }))
                }}
                onBlur={() => {
                  const raw = drafts[key]
                  const value = Number(raw)
                  if (!raw || !Number.isFinite(value)) {
                    setDrafts((d) => ({ ...d, [key]: String(pomodoro[key]) }))
                    return
                  }
                  const minutes = Math.max(0, Math.min(1440, Math.trunc(value)))
                  updateDuration(key, minutes)
                  setDrafts((d) => ({ ...d, [key]: String(minutes) }))
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') event.currentTarget.blur()
                }}
                style={css('width:100%; padding:7px 8px; font-size:12px; font-weight:600; color:rgba(255,255,255,.85);')}
              />
            </label>
          ))}
        </div>
      )}

      <div style={css('display:flex; align-items:center; gap:8px; flex-shrink:0;')}>
        <Box
          onClick={reset}
          aria-label="Reset Pomodoro"
          title="Reset timer"
          sx="width:34px; height:34px; border-radius:10px; display:flex; align-items:center; justify-content:center; font-family:'Material Symbols Rounded'; line-height:1; font-size:18px; color:rgba(255,255,255,.55); cursor:pointer; border:1px solid rgba(255,255,255,.12);"
          hover="background:rgba(255,255,255,.1); color:#fff"
        >
          restart_alt
        </Box>
        <Box
          onClick={() =>
            setPomodoro((current) => {
              if (current.running) {
                const resolved = resolvePomodoro(current)
                return { ...resolved, running: false, endAt: null }
              }
              return { ...current, running: true, endAt: Date.now() + Math.max(1, current.secondsLeft) * 1000 }
            })
          }
          sx="flex:1; border-radius:10px; padding:9px 12px; text-align:center; font-size:12px; font-weight:700; color:#fff; cursor:pointer; background:rgba(76,141,255,.95);"
          hover="background:rgba(96,157,255,1)"
        >
          {running ? 'Pause' : 'Start'}
        </Box>
      </div>
    </div>
  )
}
