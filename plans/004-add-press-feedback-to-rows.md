# 004 — Answer a press on list rows and menu buttons

- **Status**: DONE
- **Commit**: 33109be
- **Severity**: MEDIUM
- **Category**: Physicality (press feedback)
- **Estimated scope**: 2 files, about 45 lines of CSS

## Problem

The site's buttons (`.ui-btn`, `.ld-btn`, `.cw-btn`) shrink a little while they are pressed. The things people press most on the overview and project pages do not answer at all: project rows, the side menu, search results, the certificate row, the deep-dive headings, and previous/next. None of them has an `:active` rule. On a phone, where there is no hover either, nothing shows that the tap was taken until the sheet or the page appears.

```css
/* src/styles/ui.css:576 — current, end of .ix-btn */
    transition: background-color var(--press-hover-out) ease, color var(--press-hover-out) ease;

/* src/styles/ui.css:811 — current, end of .pk-row */
    transition: background-color var(--press-hover-out) ease;

/* src/styles/project-page.css:1016 — current, end of .pj-pager-btn */
    transition: background-color var(--press-hover-out) ease;

/* .fd-hit (ui.css:1087), .aw-head (ui.css:1223) and .cx-dd-toggle (project-page.css:479)
   have no transition at all */
```

## Target

Two kinds of answer:

- **Things that stand on their own** (`.ix-btn`, `.pj-pager-btn`) shrink to `scale: 0.98` in 80 ms and come back in 150 ms.
- **Rows across a wide column** (`.pk-row`, `.fd-hit`, `.aw-head`, `.cx-dd-toggle`) change their background while pressed, without moving. A 600–760 px row that shrinks would pull its text sideways, and the chosen project row would come loose from the panel it is joined to.

## Repo conventions to follow

- Exemplar: `.ui-btn` and `.ui-btn:active`, `src/styles/ui.css:222` and `:249`. It uses the `scale` property, not `transform`, and these tokens: `--press-dur` 80ms, `--press-release` 150ms, `--press-ease` `cubic-bezier(0.22, 1, 0.36, 1)`, `--press-hover-in` 120ms, `--press-hover-out` 200ms, `--scale-small` 0.98.
- The contents button on phones (`.cx-toc-fab`) needs nothing: it carries the class `t-press`, which already answers a press.
- With reduced motion a press does not scale: `src/styles/ui.css:312`.
- Four spaces. Keep each file's own line endings.

## Steps

1. `src/styles/ui.css`, `.ix-btn`: replace the `transition` line with

   ```css
    transition:
        scale var(--press-release) var(--press-ease),
        background-color var(--press-hover-out) ease,
        color var(--press-hover-out) ease;
   ```

   In `.ix-btn:hover` replace the `transition-duration` line with `transition-duration: var(--press-release), var(--press-hover-in), var(--press-hover-in);`. After that rule add:

   ```css
.ix-btn:active {
    scale: var(--scale-small);
    transition-duration: var(--press-dur), var(--press-hover-in), var(--press-hover-in);
}
   ```

2. `src/styles/ui.css`, after `.pk-row[aria-current] { … }` (line 828) add:

   ```css
/* a whole row does not shrink: it is joined to the panel beside it */
.pk-row:active {
    background: var(--ui-fill);
    transition-duration: var(--press-dur);
}
   ```

3. `src/styles/ui.css`, after the `.fd-hit:hover, .fd-hit:focus-visible` rule add `.fd-hit:active { background: var(--ui-fill); }`. It is a step back from the hover colour, which is the strongest fill there is; `--ui-line` looks the same as the hover.

4. `src/styles/ui.css`, after `.aw-head:hover` (line 1239) add `.aw-head:active { background: var(--ui-fill); }`.

5. `src/styles/project-page.css`, after `.cx-dd-toggle:hover` (line 493) add:

   ```css
.cx-dd-toggle:active { background: linear-gradient(90deg, transparent, var(--ui-fill) 12%, var(--ui-fill) 88%, transparent); }
   ```

6. `src/styles/project-page.css`, `.pj-pager-btn`: replace the `transition` line with `transition: scale var(--press-release) var(--press-ease), background-color var(--press-hover-out) ease;`. In `.pj-pager-btn:hover` (line 1026) change the duration to `transition-duration: var(--press-release), var(--press-hover-in);`. After it add:

   ```css
.pj-pager-btn:active { scale: var(--scale-small); transition-duration: var(--press-dur), var(--press-hover-in); }
   ```

7. Reduced motion. In `src/styles/ui.css:312` add `.ix-btn:active` to the selector list of `.ui-btn:active { scale: none; }`. The block comes before the new `.ix-btn:active` rule, so write `scale: none !important;`. After the new `.pj-pager-btn:active` rule add:

   ```css
@media (prefers-reduced-motion: reduce) {
    .pj-pager-btn:active { scale: none; }
}
   ```

## Boundaries

- Do NOT add hover movement, shadows or lifts.
- Do NOT touch `src/styles/motion.css`, any JSX, or the buttons that already answer a press.
- Do NOT add `transition: all`.
- If a step does not match the code you find, STOP and report instead of improvising.

## Verification

- **Mechanical**: `npm run build` finishes without errors.
- **Feel check**, in the black and in the white version:
  - Hold the mouse button on a project row: its background goes one step further than on hover, the text does not move, and the row stays joined to the open panel. In the white version the step is small (236 → 230). Do not go darker there: the coloured figure at the right has a contrast of 4.7 to 1 on `--ui-fill` and would fall below 4.5.
  - Hold a side menu entry and previous/next: each shrinks slightly around its own middle.
  - The text on a pressed row stays readable, the coloured figure at its right included.
  - Click a row quickly several times: folding and opening work as before.
  - `prefers-reduced-motion: reduce`: nothing shrinks, the backgrounds still answer.
- **Done when**: all six kinds of elements answer a press in both versions.
