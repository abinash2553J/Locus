import { css } from '../lib/css'
import type { Board, State } from '../types'

type Setter = (x: Partial<State> | ((s: State) => Partial<State>)) => void

interface Props {
  mode: 'board' | 'bookmark'
  s: State
  set: Setter
  orderedBoards: Board[]
  editingBoardId: string | null
  onClearEditingBoard: () => void
  onAddBoard: (name: string) => Promise<string>
  onRenameBoard: (id: string, name: string) => Promise<void>
  onAddBookmark: (boardId: string, title: string, url: string) => Promise<void>
  onSaveBookmark: (id: string, fromBoard: string, toBoard: string, title: string, url: string) => Promise<void>
  onClose: () => void
}

const normalizeUrl = (raw: string) => {
  const v = raw.trim()
  return /^(https?:|chrome:|edge:|file:|about:)/i.test(v) ? v : 'https://' + v
}

export default function BoardModals({
  mode,
  s,
  set,
  orderedBoards,
  editingBoardId,
  onClearEditingBoard,
  onAddBoard,
  onRenameBoard,
  onAddBookmark,
  onSaveBookmark,
  onClose,
}: Props) {
  if (mode === 'board') {
    return (
      <div style={css('display:flex; flex-direction:column; gap:16px;')}>
        <div style={css('display:flex; flex-direction:column; gap:6px;')}>
          <label style={css('font-size:10px; font-weight:600; letter-spacing:.14em; color:rgba(255,255,255,.45);')}>BOARD NAME</label>
          <input
            autoFocus
            value={s.dBoardName}
            onChange={(e) => set({ dBoardName: e.target.value })}
            onKeyDown={(e) => {
              if (e.key === 'Enter') document.getElementById('jv-create-board')?.click()
            }}
            placeholder="Mathematics"
            style={css('padding:11px 13px; font-size:13.5px;')}
          />
        </div>
        {s.bmReturn && s.dBmName.trim() && s.dBmUrl.trim() && (
          <div style={css('font-size:11px; color:rgba(255,255,255,.4); line-height:1.5;')}>
            "{s.dBmName.trim()}" will be added to this board.
          </div>
        )}
        <div style={css('display:flex; justify-content:flex-end; gap:8px;')}>
          <div
            onClick={() => (s.bmReturn ? set({ modal: 'bookmark', bmReturn: false }) : onClose())}
            style={css('padding:10px 16px; font-size:12.5px; font-weight:600; color:rgba(255,255,255,.55); cursor:pointer;')}
          >
            {s.bmReturn ? 'Back' : 'Cancel'}
          </div>
          <div
            id="jv-create-board"
            onClick={async () => {
              if (!s.dBoardName.trim()) return
              if (editingBoardId) {
                await onRenameBoard(editingBoardId, s.dBoardName)
                onClearEditingBoard()
                onClose()
                return
              }
              const id = await onAddBoard(s.dBoardName.trim())
              if (s.bmReturn && s.dBmName.trim() && s.dBmUrl.trim()) {
                await onAddBookmark(id, s.dBmName.trim(), normalizeUrl(s.dBmUrl))
                set({ modal: null, dBoardName: '', bmReturn: false, dBmName: '', dBmUrl: '' })
              } else if (s.bmReturn) {
                set({ modal: 'bookmark', dBmBoard: id, dBoardName: '', bmReturn: false })
              } else {
                set({ modal: null, dBoardName: '' })
              }
            }}
            style={css('background:rgba(76,141,255,.95); border-radius:11px; padding:10px 20px; font-size:12.5px; font-weight:600; cursor:pointer;')}
          >
            {editingBoardId ? 'Save name' : 'Create board'}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={css('display:flex; flex-direction:column; gap:14px;')}>
      <div style={css('display:flex; flex-direction:column; gap:6px;')}>
        <label style={css('font-size:10px; font-weight:600; letter-spacing:.14em; color:rgba(255,255,255,.45);')}>NAME</label>
        <input value={s.dBmName} onChange={(e) => set({ dBmName: e.target.value })} placeholder="GitHub" style={css('padding:11px 13px; font-size:13.5px;')} />
      </div>
      <div style={css('display:flex; flex-direction:column; gap:6px;')}>
        <label style={css('font-size:10px; font-weight:600; letter-spacing:.14em; color:rgba(255,255,255,.45);')}>URL</label>
        <input value={s.dBmUrl} onChange={(e) => set({ dBmUrl: e.target.value })} placeholder="https://github.com" style={css('padding:11px 13px; font-size:13.5px;')} />
      </div>
      <div style={css('display:flex; flex-direction:column; gap:6px;')}>
        <div style={css('display:flex; align-items:center; justify-content:space-between;')}>
          <label style={css('font-size:10px; font-weight:600; letter-spacing:.14em; color:rgba(255,255,255,.45);')}>BOARD</label>
          <div
            onClick={() => set({ modal: 'board', dBoardName: '', bmReturn: true })}
            style={css('font-size:11px; font-weight:600; color:rgba(130,175,255,.98); cursor:pointer;')}
          >
            + New board
          </div>
        </div>
        {orderedBoards.length > 0 ? (
          <select value={s.dBmBoard} onChange={(e) => set({ dBmBoard: e.target.value })} style={css('padding:11px 13px; font-size:13px;')}>
            {orderedBoards.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        ) : (
          <div style={css('font-size:12px; color:rgba(255,255,255,.4); padding:4px 2px;')}>
            No boards yet — tap "+ New board".
          </div>
        )}
      </div>
      <div style={css('display:flex; justify-content:flex-end; gap:8px;')}>
        <div onClick={onClose} style={css('padding:10px 16px; font-size:12.5px; font-weight:600; color:rgba(255,255,255,.55); cursor:pointer;')}>
          Cancel
        </div>
        <div
          onClick={async () => {
            if (!s.dBmName.trim() || !s.dBmUrl.trim()) return
            const board = s.dBmBoard || orderedBoards[0]?.id
            if (!board) return
            const url = normalizeUrl(s.dBmUrl)
            if (s.dBmId) await onSaveBookmark(s.dBmId, s.dBmOrigBoard, board, s.dBmName.trim(), url)
            else await onAddBookmark(board, s.dBmName.trim(), url)
            set({ modal: null, dBmId: '', dBmOrigBoard: '' })
          }}
          style={css('background:rgba(76,141,255,.95); border-radius:11px; padding:10px 20px; font-size:12.5px; font-weight:600; cursor:pointer;')}
        >
          {s.dBmId ? 'Save' : 'Add'}
        </div>
      </div>
    </div>
  )
}
