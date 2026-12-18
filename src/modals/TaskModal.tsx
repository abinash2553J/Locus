import { isExtension } from '../chrome/env'
import { css } from '../lib/css'
import { nid } from '../lib/id'
import type { State } from '../types'

type Setter = (x: Partial<State> | ((s: State) => Partial<State>)) => void

interface Props {
  s: State
  set: Setter
  todayIso: string
  onClose: () => void
}

export default function TaskModal({ s, set, todayIso, onClose }: Props) {
  return (
    <div style={css('display:flex; flex-direction:column; gap:14px;')}>
      <div style={css('display:flex; flex-direction:column; gap:6px;')}>
        <label style={css('font-size:10px; font-weight:600; letter-spacing:.14em; color:rgba(255,255,255,.45);')}>TASK</label>
        <input value={s.dTitle} onChange={(e) => set({ dTitle: e.target.value })} placeholder="Study multiplicity of eigenvalues" style={css('padding:11px 13px; font-size:13.5px;')} />
      </div>
      <div style={css('display:grid; grid-template-columns:1fr 1fr; gap:12px;')}>
        <div style={css('display:flex; flex-direction:column; gap:6px;')}>
          <label style={css('font-size:10px; font-weight:600; letter-spacing:.14em; color:rgba(255,255,255,.45);')}>DUE</label>
          <input type="date" value={s.dDue} onChange={(e) => set({ dDue: e.target.value })} style={css('padding:11px 13px; font-size:13px;')} />
        </div>
        <div style={css('display:flex; flex-direction:column; gap:6px;')}>
          <label style={css('font-size:10px; font-weight:600; letter-spacing:.14em; color:rgba(255,255,255,.45);')}>TIME</label>
          <input type="time" value={s.dTime} onChange={(e) => set({ dTime: e.target.value })} style={css('padding:11px 13px; font-size:13px;')} />
        </div>
      </div>
      <div style={css('display:flex; flex-direction:column; gap:7px;')}>
        <label style={css('font-size:10px; font-weight:600; letter-spacing:.14em; color:rgba(255,255,255,.45);')}>PRIORITY</label>
        <div style={css('display:flex; gap:8px;')}>
          {(['easy', 'medium', 'hard'] as const).map((p) => (
            <div
              key={p}
              onClick={() => set({ dPrio: p })}
              style={{
                flex: 1,
                textAlign: 'center',
                fontSize: 12,
                fontWeight: 600,
                padding: 10,
                borderRadius: 10,
                cursor: 'pointer',
                border: '1px solid ' + (s.dPrio === p ? 'rgba(76,141,255,.8)' : 'rgba(255,255,255,.12)'),
                background: s.dPrio === p ? 'rgba(76,141,255,.22)' : 'rgba(255,255,255,.04)',
                color: s.dPrio === p ? '#fff' : 'rgba(255,255,255,.55)',
              }}
            >
              {p[0].toUpperCase() + p.slice(1)}
            </div>
          ))}
        </div>
      </div>
      <div style={css('display:flex; flex-direction:column; gap:6px;')}>
        <label style={css('font-size:10px; font-weight:600; letter-spacing:.14em; color:rgba(255,255,255,.45);')}>REMINDER</label>
        <select value={s.dRemind} onChange={(e) => set({ dRemind: e.target.value })} style={css('padding:11px 13px; font-size:13px;')}>
          <option value="none">No reminder</option>
          <option value="at">At task time</option>
          <option value="5">5 minutes before</option>
          <option value="15">15 minutes before</option>
          <option value="60">1 hour before</option>
          <option value="1440">1 day before</option>
        </select>
        {s.dRemind !== 'none' && (
          <div style={css('font-size:10.5px; color:rgba(255,255,255,.38); line-height:1.6;')}>
            {isExtension
              ? 'A desktop notification fires then, even if no Locus tab is open. Tasks with no time are treated as 9:00 am.'
              : 'Notifications only fire in the packaged extension, not in the dev preview.'}
          </div>
        )}
      </div>
      <div style={css('display:flex; justify-content:flex-end; gap:8px; margin-top:2px;')}>
        <div onClick={onClose} style={css('padding:10px 16px; font-size:12.5px; font-weight:600; color:rgba(255,255,255,.55); cursor:pointer;')}>
          Cancel
        </div>
        <div
          onClick={() => {
            if (!s.dTitle.trim()) return
            set((st) => {
              const due = st.dDue || todayIso
              if (st.dTaskId != null) {
                return {
                  tasks: st.tasks.map((t) =>
                    t.id === st.dTaskId
                      ? { ...t, title: st.dTitle.trim(), due, time: st.dTime, priority: st.dPrio, remind: st.dRemind }
                      : t,
                  ),
                  modal: null,
                }
              }
              return {
                tasks: [
                  ...st.tasks,
                  {
                    id: nid(),
                    title: st.dTitle.trim(),
                    due,
                    time: st.dTime,
                    priority: st.dPrio,
                    completed: false,
                    remind: st.dRemind,
                    subs: [],
                  },
                ],
                modal: null,
                filter: due > todayIso ? 'upcoming' : 'today',
              }
            })
          }}
          style={css('background:rgba(76,141,255,.95); border-radius:11px; padding:10px 20px; font-size:12.5px; font-weight:600; cursor:pointer;')}
        >
          {s.dTaskId != null ? 'Save changes' : 'Add task'}
        </div>
      </div>
    </div>
  )
}
