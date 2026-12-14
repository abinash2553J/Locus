import assert from 'node:assert/strict'
import test from 'node:test'
import { normalizeLocal } from '../src/lib/normalize.ts'
import { reminderAt } from '../src/lib/reminders.ts'
import { resolvePomodoro, type PomodoroState } from '../src/lib/pomodoro.ts'
import { locusAdapter } from '../src/import/adapters/locus.ts'
import { buildApplyPlan } from '../src/import/index.ts'
import { iso, makeInitialState } from '../src/state.ts'

test('normalizeLocal preserves backlog filter and prioFilter', () => {
  const out = normalizeLocal({ filter: 'backlog', prioFilter: 'hard' })
  assert.equal(out.filter, 'backlog')
  assert.equal(out.prioFilter, 'hard')

  const bad = normalizeLocal({ filter: 'invalid', prioFilter: 'extreme' })
  assert.equal(bad.filter, undefined)
  assert.equal(bad.prioFilter, undefined)
})

test('normalizeLocal falls back to local date for missing task due date', () => {
  const out = normalizeLocal({ tasks: [{ id: 1, title: 'Test', due: 'bad' }] })
  assert.equal(out.tasks?.[0].due, iso(new Date()))
})

test('locusAdapter merges multi-page pageData on restore', () => {
  const backup = {
    notes: [{ id: 1, title: 'Active page note', text: 'A' }],
    tasks: [{ id: 2, title: 'Active task', due: '2026-12-06', time: '', priority: 'easy', completed: false, remind: 'none', subs: [] }],
    habits: [{ id: 3, name: 'Run', done: ['2026-12-05'] }],
    dateNotes: {},
    pageData: {
      '1': {
        notes: [{ id: 10, title: 'Home note', text: 'B' }],
        tasks: [{ id: 11, title: 'Home task', due: '2026-12-06', time: '', priority: 'hard', completed: false, remind: 'none', subs: [] }],
        habits: [{ id: 12, name: 'Run', done: ['2026-12-06'] }],
        dateNotes: { '2026-12-06': [{ id: 13, title: 'Journal', desc: 'Hello', category: 'Personal', created: 1, updated: 1 }] },
      },
    },
  }

  const parsed = locusAdapter.parse({ filename: 'locus-backup.json', text: '', json: backup, doc: null })
  const plan = buildApplyPlan(parsed, makeInitialState())

  assert.equal(plan.patch.notes?.some((n) => n.title === 'Active page note'), true)
  assert.equal(plan.patch.notes?.some((n) => n.title === 'Home note'), true)
  assert.equal(plan.patch.tasks?.some((t) => t.title === 'Home task'), true)
  assert.deepEqual(plan.patch.habits?.find((h) => h.name === 'Run')?.done, ['2026-12-05', '2026-12-06'])
  assert.equal(plan.patch.dateNotes?.['2026-12-06']?.length, 1)
})

test('reminderAt computes local timestamp and skips completed tasks', () => {
  const base = { id: 1, title: 'Call', due: '2026-12-06', time: '10:30', priority: 'medium' as const, completed: false, remind: '15', subs: [] }
  const expected = new Date(2026, 11, 6, 10, 15, 0, 0).getTime()
  assert.equal(reminderAt(base), expected)
  assert.equal(reminderAt({ ...base, completed: true }), null)
  assert.equal(reminderAt({ ...base, remind: 'none' }), null)
})

test('resolvePomodoro handles multi-day elapsed cycles in O(1)', () => {
  const start = Date.UTC(2026, 11, 1, 10, 0, 0)
  const timer: PomodoroState = {
    workMinutes: 25,
    breakMinutes: 5,
    mode: 'work',
    secondsLeft: 1500,
    running: true,
    endAt: start,
  }
  // 3 days + 2 minutes after work ended -> 2 minutes into a 5-minute break (3m left)
  const threeDaysLater = start + 3 * 24 * 60 * 60_000 + 2 * 60_000
  const resolved = resolvePomodoro(timer, threeDaysLater)
  assert.equal(resolved.mode, 'break')
  assert.equal(resolved.secondsLeft, 180)
  assert.equal(resolved.endAt, threeDaysLater + 180_000)
})
