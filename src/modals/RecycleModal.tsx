import { Box } from '../components/Box'
import { css } from '../lib/css'
import type { DeletedPage } from '../types'

interface Props {
  deletedPages: DeletedPage[]
  onRestore: (id: number) => void
  onPermanentDelete: (id: number) => void
}

export default function RecycleModal({ deletedPages, onRestore, onPermanentDelete }: Props) {
  return (
    <div style={css('display:flex; flex-direction:column; gap:12px;')}>
      <div style={css('font-size:11.5px; line-height:1.55; color:rgba(255,255,255,.46);')}>
        Deleted pages keep their notes, tasks, habits, journal entries, and board assignments here until you restore them.
      </div>
      {deletedPages.length === 0 ? (
        <div style={css('padding:24px 12px; text-align:center; border:1px dashed rgba(255,255,255,.14); border-radius:12px; font-size:12px; color:rgba(255,255,255,.38);')}>
          The recycle bin is empty.
        </div>
      ) : (
        <div style={css('display:flex; flex-direction:column; gap:7px; max-height:52vh; overflow-y:auto;')}>
          {deletedPages
            .slice()
            .sort((a, b) => b.deletedAt - a.deletedAt)
            .map((entry) => (
              <div key={entry.page.id} style={css('display:flex; align-items:center; gap:10px; padding:10px 11px; border-radius:11px; background:rgba(255,255,255,.04); border:1px solid rgba(255,255,255,.07);')}>
                <span style={css("font-family:'Material Symbols Rounded'; font-size:18px; line-height:1; color:rgba(255,255,255,.4); flex-shrink:0;")}>description</span>
                <div style={css('flex:1; min-width:0;')}>
                  <div style={css('font-size:12.5px; font-weight:600; color:rgba(255,255,255,.82); overflow:hidden; text-overflow:ellipsis; white-space:nowrap;')}>{entry.page.name}</div>
                  <div style={css('margin-top:3px; font-size:10px; color:rgba(255,255,255,.34);')}>Deleted {new Date(entry.deletedAt).toLocaleDateString()}</div>
                </div>
                <div style={css('display:flex; align-items:center; gap:5px; flex-shrink:0;')}>
                  <Box
                    onClick={() => onRestore(entry.page.id)}
                    sx="border:1px solid rgba(130,175,255,.28); border-radius:8px; padding:6px 9px; font-size:10.5px; font-weight:600; color:rgba(160,195,255,.9); cursor:pointer; white-space:nowrap;"
                    hover="background:rgba(76,141,255,.16); color:#fff"
                  >
                    Restore
                  </Box>
                  <Box
                    onClick={() => onPermanentDelete(entry.page.id)}
                    aria-label={`Permanently delete ${entry.page.name}`}
                    title="Permanently delete"
                    sx="width:26px; height:26px; border-radius:8px; display:flex; align-items:center; justify-content:center; font-family:'Material Symbols Rounded'; line-height:1; font-size:15px; color:rgba(255,150,140,.65); cursor:pointer;"
                    hover="background:rgba(248,113,113,.14); color:rgba(255,175,165,.98)"
                  >
                    delete
                  </Box>
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  )
}
