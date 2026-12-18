import { css } from '../lib/css'
import type { Note } from '../types'

interface Props {
  note: Note
  onChange: (patch: Partial<Note>) => void
  onDelete: () => void
  onClose: () => void
}

export default function NoteModal({ note, onChange, onDelete, onClose }: Props) {
  return (
    <div style={css('display:flex; flex-direction:column; gap:14px;')}>
      <input
        value={note.title}
        onChange={(e) => onChange({ title: e.target.value })}
        placeholder="Note title"
        style={css('border:0; border-bottom:1px solid rgba(255,255,255,.14); border-radius:0; background:transparent; padding:8px 2px; font-size:17px; font-weight:600;')}
      />
      <textarea
        value={note.text}
        onChange={(e) => onChange({ text: e.target.value })}
        placeholder="Start writing — saves as you type."
        style={css('padding:14px; min-height:44vh; resize:vertical; font-size:13.5px; line-height:1.75; font-weight:400;')}
      />
      <div style={css('display:flex; align-items:center; justify-content:space-between;')}>
        <div onClick={onDelete} style={css('font-size:12px; font-weight:600; color:rgba(255,138,128,.9); cursor:pointer;')}>
          Delete note
        </div>
        <div onClick={onClose} style={css('background:rgba(76,141,255,.95); border-radius:11px; padding:10px 22px; font-size:12.5px; font-weight:600; cursor:pointer;')}>
          Done
        </div>
      </div>
    </div>
  )
}
