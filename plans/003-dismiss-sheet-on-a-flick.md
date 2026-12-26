# 003 — Put the phone sheet away with a normal flick

- **Status**: DONE
- **Commit**: 33109be
- **Severity**: MEDIUM
- **Category**: Interruptibility (gestures)
- **Estimated scope**: 1 file, about 10 lines

## Problem

On phones a project summary and the contents of a project page come up as a sheet from the bottom. Pulling its bar down puts it away if it was pulled 30% of its height, or if the pull was faster than 0.6 px per millisecond. That speed is far above a normal flick, so the sheet springs back when the visitor meant to close it.

Measured with touch input in Chrome at 390×844, the sheet stayed open every time:

| Pull | Time | Speed |
| --- | --- | --- |
| 40 px | 153 ms | 0.26 px/ms |
| 60 px | 194 ms | 0.31 px/ms |
| 90 px | 243 ms | 0.37 px/ms |
| 90 px | 312 ms | 0.29 px/ms |

A second finger also restarts the pull from its own place, because `onPointerDown` does not look whether one is under way.

```jsx
// src/components/ui/Sheet.jsx:51 — current
  const onPointerDown = (e) => {
    if (!open || e.target.closest('button')) return;
    drag.current = { start: e.clientY, at: performance.now(), by: 0 };
    e.currentTarget.setPointerCapture?.(e.pointerId);
    panelRef.current.classList.add('is-dragging');
  };
  const onPointerMove = (e) => {
    if (!drag.current) return;
    let by = e.clientY - drag.current.start;
    if (by < 0) by *= 0.2; // pulled the wrong way: it gives a little
    drag.current.by = by;
    panelRef.current.style.translate = `0 ${by}px`;
  };
  const onPointerEnd = () => {
    if (!drag.current) return;
    const { by, at } = drag.current;
    const panel = panelRef.current;
    const speed = by / Math.max(1, performance.now() - at);
    drag.current = null;
    panel.classList.remove('is-dragging');
    panel.style.translate = '';
    if (by > (panel.offsetHeight * CLOSE_AT) / 100 || speed > 0.6) closeRef.current();
  };
```

## Target

- A pull closes the sheet when its speed is above **0.11 px/ms**, or when it went past 30% of the height as now.
- A pull shorter than **10 px** never counts as a flick, so a tap that slips does not close anything.
- Only the finger that began the pull moves the sheet.

The two numbers were tried in Chrome: pulls between 0.14 and 0.30 px/ms close the sheet, 60 px in 1.2 s and a 4 px slip do not.

## Repo conventions to follow

- Fixed numbers stand at the top of the file as named constants with a short comment, like `CLOSE_AT` on line 5.
- Comments are short English sentences that say why.
- The way the sheet moves (400 ms in, 250 ms out, in `src/styles/motion.css:297`) stays as it is.

## Steps

All in `src/components/ui/Sheet.jsx`.

1. Under `CLOSE_AT` add:

   ```jsx
const FLICK = 0.11; // px per ms: a pull this fast puts the sheet away, however short
const SLIP = 10; // px: under this it was a tap, not a flick
   ```

2. Replace the first two lines of `onPointerDown` with:

   ```jsx
    if (!open || drag.current || e.target.closest('button')) return;
    drag.current = { finger: e.pointerId, start: e.clientY, at: performance.now(), by: 0 };
   ```

3. In `onPointerMove` replace the first line with `if (drag.current?.finger !== e.pointerId) return;`.

4. In `onPointerEnd` take the event, `const onPointerEnd = (e) => {`, and replace its first line with `if (drag.current?.finger !== e.pointerId) return;`.

5. Replace the last line of `onPointerEnd` with:

   ```jsx
    if (by > (panel.offsetHeight * CLOSE_AT) / 100 || (by > SLIP && speed > FLICK)) closeRef.current();
   ```

## Boundaries

- Do NOT change `src/styles/motion.css` or the sheet's durations.
- Do NOT make the content of the sheet draggable. It scrolls; only the bar pulls.
- Do NOT add dependencies.
- If a step does not match the code you find, STOP and report instead of improvising.

## Verification

- **Mechanical**: `npm run build` finishes without errors.
- **Feel check** at 390×844 with touch emulation, on `#/list`, after tapping a project:
  - A short, quick flick on the bar (about 40 px) closes the sheet.
  - A slow pull of about 60 px over more than a second, then letting go, brings it back up.
  - A tap on the bar leaves it open.
  - Pulling down, then back up and letting go, leaves it open.
  - It leaves from where the finger let go; it does not jump up first.
  - The same on a project page, with the contents button at the bottom.
  - On a real phone: a second finger on the bar during a pull does not move the sheet.
- **Done when**: the four pulls of the table close the sheet, and the slow pull and the tap do not.
