# 002 — Let the garage panel turn round while it is still opening

- **Status**: DONE
- **Commit**: 33109be
- **Severity**: HIGH
- **Category**: Interruptibility
- **Estimated scope**: 1 file (`src/styles/world.css`), about 50 lines

## Problem

The panels of the 3D garage (프로필, 경력, 자격증, 일하는 방식, 패독 라운지) open and close with two different `@keyframes`. Keyframes always start from their own first frame. When a visitor closes the panel before it has finished opening, it first jumps to its fully open place and only then leaves.

Measured in Chrome, closed 70 ms after opening began:

- Phone (390×844): the sheet has come up to `translateY(332px)`, jumps up to `68px`, then goes down. The biggest step in a single frame is 298 px.
- Desktop (1440×900): opacity jumps from 0.57 to 0.75 and the panel moves 13.7 px in one frame.

```css
/* src/styles/world.css:1118 — current (shortened to the lines that matter) */
.cw-panel-backdrop { animation: cw-fade var(--duration-slow) ease-out; }
.cw-panel { animation: cw-panel-in var(--duration-slow) var(--cw-ease); }

/* src/styles/world.css:1199 — current */
.cw-panel-root.is-closing .cw-panel-backdrop {
    animation: cw-fade-out var(--duration-medium) ease-out forwards;
}

.cw-panel-root.is-closing .cw-panel {
    animation: cw-panel-out var(--duration-medium) var(--cw-ease) forwards;
}
```

```css
/* src/styles/world.css:1387 — current, inside @media (max-width: 760px) */
    .cw-panel { /* … */ animation-name: cw-sheet-in; }
    .cw-panel-root.is-closing .cw-panel { animation-name: cw-sheet-out; }
```

```css
/* src/styles/world.css:1412 — current */
@media (prefers-reduced-motion: reduce) {
    .cw-panel,
    .cw-panel-root.is-closing .cw-panel {
        animation-name: cw-fade !important;
        animation-duration: 200ms !important;
    }

    .cw-panel-root.is-closing {
        visibility: hidden;
    }
}
```

## Target

Transitions instead of keyframes, with `@starting-style` for the entrance. A transition always goes on from where the panel is. These exact values were tried in Chrome: closed after 70 ms, the phone sheet turns round at 369 px and goes straight down, with no jump.

Durations stay as they are: 400 ms in (`--duration-slow`), 350 ms out (`--duration-medium`), curve `var(--cw-ease)`, which is `cubic-bezier(0.22, 1, 0.36, 1)`.

## Repo conventions to follow

- Exemplar: `.t-sheet-panel` in `src/styles/motion.css:319`. The phone sheet of the overview page is a transition between two states and can be turned round at any moment. Do not edit that file; it holds recipes copied as they are.
- Curves and durations come from tokens: `--cw-ease`, `--duration-slow`, `--duration-medium`.
- `world.css` uses four spaces. Keep the file's own line endings.

## Steps

All in `src/styles/world.css`.

1. In `.cw-panel-backdrop` replace the `animation` line with `transition: opacity var(--duration-slow) var(--cw-ease);`.

2. In `.cw-panel` replace the `animation` line with:

   ```css
    transition: transform var(--duration-slow) var(--cw-ease), opacity var(--duration-slow) var(--cw-ease);
   ```

   Directly after the `.cw-panel` rule add:

   ```css
/* Transitions, so a panel closed while it still opens turns round where it is */
@starting-style {
    .cw-panel-backdrop { opacity: 0; }

    .cw-panel {
        opacity: 0;
        transform: translateX(32px);
    }
}
   ```

3. Replace the two `.cw-panel-root.is-closing …` rules at line 1199 with:

   ```css
.cw-panel-root.is-closing .cw-panel-backdrop {
    opacity: 0;
    transition-duration: var(--duration-medium);
}

.cw-panel-root.is-closing .cw-panel {
    opacity: 0;
    transform: translateX(24px);
    transition-duration: var(--duration-medium);
}
   ```

4. Inside `@media (max-width: 760px)`: delete the line `animation-name: cw-sheet-in;` from `.cw-panel`, replace the `.cw-panel-root.is-closing .cw-panel` rule, and add the starting state after it:

   ```css
    .cw-panel-root.is-closing .cw-panel {
        opacity: 1;
        transform: translateY(100%);
    }

    @starting-style {
        .cw-panel {
            opacity: 1;
            transform: translateY(100%);
        }
    }
   ```

5. Replace the whole reduced motion block at line 1412 with:

   ```css
/* Less motion: it fades in its place, both ways */
@media (prefers-reduced-motion: reduce) {
    .cw-panel,
    .cw-panel-root.is-closing .cw-panel {
        transform: none !important;
        transition: opacity 200ms ease !important;
    }

    .cw-panel-root.is-closing .cw-panel {
        opacity: 0;
    }

    @starting-style {
        .cw-panel { opacity: 0; }
    }
}
   ```

6. Delete the keyframes that nothing uses any more: `cw-fade-out`, `cw-panel-in`, `cw-panel-out`, `cw-sheet-in`, `cw-sheet-out`. Search `src` for each name first. **Keep `cw-fade`**: `.cw-pit.is-call .cw-pit-picture` at line 964 uses it.

## Boundaries

- Do NOT touch `WorldPanel.jsx` or `GarageWorld.jsx`. The panel is taken out of the page 350 ms after closing begins (`PANEL_EXIT_MS`), which still matches.
- Do NOT touch `src/styles/motion.css`.
- Do NOT add dependencies.
- If a step does not match the code you find, STOP and report instead of improvising.

## Verification

- **Mechanical**: `npm run build` finishes without errors. Searching `src` for the five deleted names finds nothing.
- **Feel check** on `#/overview`:
  - Open 프로필 and close it at once with Escape or the X, several times: the panel turns round where it is and never flashes fully open.
  - The same at 390×844, where it comes from below.
  - Left alone, opening and closing look the same as before.
  - DevTools, Animations panel at 10%: panel and backdrop start together, and there is no jump at the moment of closing.
  - Rendering panel, `prefers-reduced-motion: reduce`: the panel fades and does not move.
- **Done when**: all of the above holds at 1440×900 and at 390×844.
- Browsers without `@starting-style` (before Chrome 117, Safari 17.5, Firefox 129) show the panel at once, without an entrance. That is fine.
