import assert from 'node:assert/strict'
import test from 'node:test'
import { normalizeLocal } from '../src/lib/normalize.ts'
import { reminderAt } from '../src/lib/reminders.ts'
import { resolvePomodoro, type PomodoroState } from '../src/lib/pomodoro.ts'
import { locusAdapter } from '../src/import/adapters/locus.ts'
import { boardmarksAdapter } from '../src/import/adapters/boardmarks.ts'
import { chromeJsonAdapter } from '../src/import/adapters/chromeJson.ts'
import { genericAdapter } from '../src/import/adapters/generic.ts'
import { buildApplyPlan } from '../src/import/index.ts'
import { inBucket, iso, makeInitialState } from '../src/state.ts'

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

test('inBucket filters tasks into today, backlog, upcoming, done, and all', () => {
  const base = { id: 1, title: 'T', time: '', priority: 'medium' as const, remind: 'none', subs: [] }
  const today = { ...base, due: '2026-12-18', completed: false }
  const past = { ...base, due: '2026-12-17', completed: false }
  const future = { ...base, due: '2026-12-19', completed: false }
  const done = { ...base, due: '2026-12-18', completed: true }

  assert.equal(inBucket(today, 'today', '2026-12-18'), true)
  assert.equal(inBucket(past, 'backlog', '2026-12-18'), true)
  assert.equal(inBucket(future, 'upcoming', '2026-12-18'), true)
  assert.equal(inBucket(done, 'done', '2026-12-18'), true)
  assert.equal(inBucket(done, 'today', '2026-12-18'), false)
  assert.equal(inBucket(past, 'all', '2026-12-18'), true)
})

test('boardmarks, chromeJson, and generic adapters parse valid inputs', () => {
  const bm = boardmarksAdapter.parse({
    filename: 'bm.json',
    text: '',
    doc: null,
    json: {
      boards: [{ id: 1, title: 'Dev' }],
      bookmarks: [{ boardId: 1, title: 'GitHub', url: 'https://github.com' }, { boardId: 99, title: 'Bad', url: 'javascript:alert(1)' }],
      todoTasks: [{ id: 1, title: 'Ship', priority: 'high', done: false }],
      calendarNotes: [{ date: '2026-12-18', title: 'Log', description: 'Done', category: 'work' }],
      habits: [{ title: 'Read' }, { title: 'read' }],
      notes: 'Quick memo',
      settings: { clockFormat24h: true, searchEngine: 'ddg' },
    },
  })
  assert.equal(bm.boards[0].bookmarks.length, 1)
  assert.equal(bm.tasks[0].priority, 'hard')
  assert.equal(bm.habits.length, 1)
  assert.equal(bm.settings.engine, 'DuckDuckGo')

  const cj = chromeJsonAdapter.parse({
    filename: 'Bookmarks',
    text: '',
    doc: null,
    json: {
      roots: {
        bookmark_bar: {
          children: [
            { type: 'url', name: 'MDN', url: 'https://developer.mozilla.org' },
            { type: 'folder', name: 'Docs', children: [{ type: 'url', name: 'React', url: 'https://react.dev' }] },
          ],
        },
      },
    },
  })
  assert.equal(cj.boards.length, 2)
  assert.equal(cj.boards[0].name, 'Bookmarks Bar')

  const gen = genericAdapter.parse({
    filename: 'export.json',
    text: '',
    doc: null,
    json: {
      folder: 'Reading',
      items: [{ title: 'Example', href: 'https://example.com' }, { title: 'Deleted', href: 'https://x.com', deleted: true }],
    },
  })
  assert.equal(gen.boards[0].bookmarks.length, 1)
  assert.equal(gen.boards[0].bookmarks[0].url, 'https://example.com')
})
