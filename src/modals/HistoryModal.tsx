import { isExtension } from '../chrome/env'
import { clearHistory } from '../chrome/history'
import { Box } from '../components/Box'
import { Favicon } from '../components/Favicon'
import { css } from '../lib/css'
import { open } from '../lib/nav'
import type { HistoryRow } from '../types'

interface Props {
  mode: 'histpage' | 'clearhistory'
  history: HistoryRow[]
  onOpenClear: () => void
  onBack: () => void
  onCleared: () => void
}

export default function HistoryModal({ mode, history, onOpenClear, onBack, onCleared }: Props) {
  if (mode === 'clearhistory') {
    return (
      <div style={css('display:flex; flex-direction:column; gap:18px;')}>
        <div style={css('font-size:13px; color:rgba(255,255,255,.72); line-height:1.65;')}>
          This removes your browsing history for this profile. It cannot be undone.
        </div>
        <div style={css('display:flex; justify-content:flex-end; gap:8px;')}>
          <div onClick={onBack} style={css('padding:10px 16px; font-size:12.5px; font-weight:600; color:rgba(255,255,255,.55); cursor:pointer;')}>
            Cancel
          </div>
          <div
            onClick={async () => {
              await clearHistory()
              onCleared()
            }}
            style={css('border-radius:11px; padding:10px 20px; font-size:12.5px; font-weight:600; cursor:pointer; color:#fff; background:rgba(239,80,72,.9);')}
          >
            Clear history
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={css('display:flex; flex-direction:column; gap:12px;')}>
      <div style={css('display:flex; align-items:center; gap:10px;')}>
        <div style={css('font-size:11.5px; color:rgba(255,255,255,.45); flex:1;')}>
          {isExtension ? 'Recent activity from this browser profile:' : 'History is only available when running as an extension.'}
        </div>
        {isExtension && (
          <div
            onClick={onOpenClear}
            style={css('font-size:11.5px; font-weight:600; color:rgba(255,138,128,.95); cursor:pointer; white-space:nowrap;')}
          >
            Clear history
          </div>
        )}
      </div>
      <div style={css('max-height:46vh; overflow-y:auto; display:flex; flex-direction:column; gap:2px;')}>
        {history.map((h) => (
          <Box
            key={h.url}
            onClick={() => open(h.url)}
            sx="display:flex; align-items:center; gap:12px; padding:10px 12px; border-radius:11px; background:rgba(255,255,255,.04); cursor:pointer;"
            hover="background:rgba(255,255,255,.09)"
          >
            <Favicon
              url={h.url}
              title={h.host}
              sx="width:26px;height:26px;border-radius:8px;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:rgba(255,255,255,.85);background:rgba(96,141,255,.32);"
            />
            <div style={css('flex:1; min-width:0;')}>
              <div style={css('font-size:13px; font-weight:500; color:rgba(255,255,255,.9); overflow:hidden; text-overflow:ellipsis; white-space:nowrap;')}>{h.title}</div>
              <div style={css('font-size:10.5px; color:rgba(255,255,255,.38); margin-top:3px;')}>{h.host}</div>
            </div>
            <div style={css('font-size:10.5px; color:rgba(255,255,255,.35); flex-shrink:0;')}>{h.time}</div>
          </Box>
        ))}
        {history.length === 0 && isExtension && (
          <div style={css('padding:22px; text-align:center; font-size:12.5px; color:rgba(255,255,255,.35);')}>No history yet.</div>
        )}
      </div>
    </div>
  )
}
