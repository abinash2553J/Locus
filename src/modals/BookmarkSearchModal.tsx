import type { RefObject } from 'react'
import { Box } from '../components/Box'
import { Favicon } from '../components/Favicon'
import { css } from '../lib/css'
import { open } from '../lib/nav'
import type { Bookmark } from '../types'

interface Props {
  query: string
  results: { name: string; dot: string; items: Bookmark[] }[]
  inputRef: RefObject<HTMLInputElement | null>
  onQueryChange: (q: string) => void
}

export default function BookmarkSearchModal({ query, results, inputRef, onQueryChange }: Props) {
  return (
    <div style={css('display:flex; flex-direction:column; gap:14px;')}>
      <input
        ref={inputRef}
        autoFocus
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder="Search bookmarks, URLs, boards..."
        style={css('padding:12px 14px; font-size:13.5px;')}
      />
      <div style={css('max-height:46vh; overflow-y:auto; display:flex; flex-direction:column; gap:16px;')}>
        {results.map((g) => (
          <div key={g.name} style={css('display:flex; flex-direction:column; gap:5px;')}>
            <div style={css('display:flex; align-items:center; gap:8px; padding:0 2px 3px;')}>
              <div style={{ width: 7, height: 7, borderRadius: '50%', background: g.dot }} />
              <div style={css('font-size:10px; font-weight:600; letter-spacing:.16em; color:rgba(255,255,255,.42); text-transform:uppercase;')}>{g.name}</div>
            </div>
            {g.items.map((bm) => (
              <Box
                key={bm.id}
                onClick={() => open(bm.url)}
                sx="display:flex; align-items:center; gap:11px; padding:8px 10px; border-radius:10px; cursor:pointer;"
                hover="background:rgba(255,255,255,.08)"
              >
                <Favicon
                  url={bm.url}
                  title={bm.title}
                  sx="width:19px;height:19px;border-radius:6px;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:9.5px;font-weight:700;background:rgba(255,255,255,.14);color:rgba(255,255,255,.85);"
                />
                <div style={css('min-width:0; flex:1;')}>
                  <div style={css('font-size:12.5px; font-weight:500; color:rgba(255,255,255,.88);')}>{bm.title}</div>
                  <div style={css('font-size:10px; color:rgba(255,255,255,.35); overflow:hidden; text-overflow:ellipsis; white-space:nowrap;')}>{bm.url}</div>
                </div>
              </Box>
            ))}
          </div>
        ))}
        {results.length === 0 && (
          <div style={css('padding:22px; text-align:center; font-size:12.5px; color:rgba(255,255,255,.35);')}>No bookmarks match that.</div>
        )}
      </div>
    </div>
  )
}
