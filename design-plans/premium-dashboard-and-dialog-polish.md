# Premium polish for the Locus dashboard and dialogs

Written against: unavailable (the workspace is not a Git repository)

## Evidence chain

- Surface: Locus's Chrome new-tab dashboard and its overlays: onboarding, Daily Compass, settings, import/export, habits, notes, tasks, bookmarks, history, recycle bin, and shortcuts.
- Problem: At 390 px wide, the page selector, search field, and toolbar overlap. At 420 px tall, the app shell is 560 px tall while the document hides overflow, so lower dashboard content is cut off.
- Design evidence: The shared rendered dashboard showed the narrow-width overlap. `src/App.tsx` sets the shell's `min-height:560px`, `src/styles/global.css` hides page overflow, and its existing `max-width:720px` breakpoint only reflows the dashboard grid. The overlay shell and overlay content sizes are set in `src/App.tsx` and the modal components.
- Owner: Dashboard and modal composition in `src/App.tsx`; global responsive layout in `src/styles/global.css`; dialog contents in `src/modals/` and `src/components/`.
- Scope and affected surfaces: The dashboard at wide, narrow, and short viewports, its toolbar popovers, and the onboarding, Daily Compass, and modal states listed above.
- Uncertainty: The exact 390 px top-bar overlap and 420 px height crop were observed. Verify the dialog variants and the full responsive range during implementation.

## Design decision

Keep Locus's existing dark-glass identity and feature set. Refine the dashboard and dialogs as one finished interface: give top-bar groups distinct space on narrow screens, let the page fit and scroll at short heights, and align spacing, type hierarchy, and control presentation across the dashboard and overlay surfaces. Use the existing palette, Manrope font, Material Symbols, translucent panels, and responsive layout owner; do not add a new visual theme or change product behavior.

## Reuse

- Existing dashboard panel treatment in `src/App.tsx`: translucent dark surfaces, 18 px corners, 8 px backdrop blur, and the existing border and shadow.
- Existing Manrope and Material Symbols assets loaded by `index.html`.
- Existing `max-width:720px` dashboard breakpoint in `src/styles/global.css`.
- Exemplar: The one-column `.dashboard-grid` layout in `src/styles/global.css`.
- Existing `Box` component for interactive surface styling; keep its consumers' current actions intact.

Do not add a design-token framework or a new shared component solely for this polish. If shared styling is needed, keep it in the current CSS owner and reuse only where the existing rendered surfaces actually share a decision.

## Changes

1. `src/App.tsx` and `src/styles/global.css`
   - Change: Reflow the page selector, search, and toolbar into distinct areas at narrow widths. Remove the fixed-height crop on short viewports and provide a reachable vertical scroll path for the complete dashboard.
   - Preserve: Desktop composition, navigation and toolbar actions, current page order, and each panel's independent scroll where it is useful.
   - Verify: No top-bar overlap at 320, 390, and 720 px; the existing desktop arrangement remains at 721 and 1365 px; at 420 px tall, every dashboard section can be reached by scrolling.

2. `src/App.tsx`, `src/modals/`, and `src/components/`
   - Change: Review the rendered dialog and overlay variants against the retained dark-glass style. Align their spacing, heading/body hierarchy, and control treatment so the settings, import/export, habits, task/note/bookmark, history/recycle, shortcuts, onboarding, and Daily Compass surfaces read as one product.
   - Preserve: Each existing variant's content, actions, active/selected state, and current wide/compact intent. Do not remove or hide controls to make a layout fit.
   - Verify: Exercise empty and populated states, long lists, import preview, settings with the app catalogue expanded, onboarding, and Daily Compass. Confirm the full dialog content remains reachable at narrow and short viewports.

## Scope

- Inherit: All Locus dashboard pages and the listed overlays.
- Verify: One and multiple page tabs, empty and populated panels, toolbar popovers, long settings/import content, and short-window scrolling.
- Exclude: Data handling, imports/exports, browser permissions, search behavior, keyboard or screen-reader semantics, and feature changes. Those are not visual redesign tasks.

## Validation

- Product: Confirm every dashboard and dialog action still works after the visual changes.
- Interface: Inspect widths 320, 390, 720, 721, and 1365 px; heights 420 and 768 px. Check both empty and populated content, including multiple pages and expanded settings.
- System: Reuse the existing dark panel treatment, fonts, icons, and 720 px responsive owner. Avoid a parallel theme or one-off style system.
- Repository: No automated UI test command is configured; verify the listed states in the browser and run the existing build and lint commands.

## Stop conditions

- Stop if preserving the current dark-glass identity conflicts with a proposed visual change; return for a new design decision rather than replacing the theme.
- Stop if a layout cannot fit without changing or hiding product controls; ask for a product decision.
- Stop if a requested change requires altering behavior or data handling; split that work into a separate engineering task.

## Design documentation

- After acceptance and validation: No current design documentation governs this surface; document a new visual rule only if the accepted implementation introduces one that must govern future UI.
