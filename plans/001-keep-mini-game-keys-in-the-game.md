# 001 — Give the keyboard back to the page while the mini game is not in use

- **Status**: DONE
- **Commit**: 33109be
- **Severity**: HIGH
- **Category**: Purpose & frequency (keyboard) / Performance
- **Estimated scope**: 2 files, about 40 lines

## Problem

`PaddockLounge` is the 2D mini game at the very bottom of the overview page (`#/list`) and in a panel of the 3D garage (`#/overview`). It listens to the keyboard on `window` and calls `preventDefault()` on the arrow keys and on W, A, S and D wherever the focus is, even while the game is far below the window. It also runs a `requestAnimationFrame` loop all the time.

Measured in Chrome at 1440×900 on `#/list`, scrolled to the top, with the game 2,191 px below the window:

- ArrowDown pressed three times scrolls the page 0 px.
- Ctrl+A, Ctrl+S and Ctrl+D are blocked too, because only the letter is looked at. Nothing gets selected with Ctrl+A.
- The loop asks for 144 frames a second (once per frame of a 144 Hz display) with nothing to move.

Scrolling and selecting by keyboard are things people do many times a day. An animated toy must not take them.

```jsx
// src/components/PaddockLounge.jsx:419 — current
  // Keyboard navigation & Spacebar listener (Continuous 60fps Game Loop)
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Don't intercept if user is typing in chat input
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      const key = e.key.toLowerCase();
      if (
        key === 'arrowup' ||
        // …
      ) {
        e.preventDefault();
        keysDownRef.current.add(key);
      } else if (e.code === 'Space' || e.key === ' ') {
        // A focused button or link elsewhere on the page keeps its own Space key
        const pressed = e.target.closest?.('button, a, summary, [role="button"]');
        if (pressed && !pressed.closest('#paddock-lounge')) return;
        e.preventDefault();
        handleSpacebarAction();
      }
    };
```

```jsx
// src/components/PaddockLounge.jsx:468 — current
  // Continuous 60fps Movement Loop via requestAnimationFrame
  useEffect(() => {
    let animId = null;
    let lastTime = performance.now();
    const loop = (currentTime) => { /* … */ animId = requestAnimationFrame(loop); };
    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [visitorNum]);
```

```jsx
// src/components/PaddockLounge.jsx:680 — current
            <div
              className="paddock-arena-canvas"
              ref={arenaRef}
              title="WASD 및 방향키로 캐릭터를 조작하세요"
            >
```

## Target

1. The game takes keys only while the focus is inside `#paddock-lounge`. The playing field can take the focus (`tabIndex={0}`), so one click on it, or Tab, starts the game. A key together with Ctrl, Alt or Cmd always belongs to the browser.
2. The loop runs only while the playing field is in the window.
3. The field shows a ring while it has the keys, after a click as well as after Tab.
4. The instructions say that the field has to be pressed first.

Steps 1 and 5 were tried in Chrome: three times ArrowDown then scrolls 120 px, the driver stands still until the field is pressed, and afterwards it moves without moving the page.

## Repo conventions to follow

- Copy is written for both languages through `t('한국어', 'English')`. Korean sentences end in 합니다체, one fact per sentence.
- Comments are short English sentences that say why.
- `src/components/landing/walk/walkEngine.js:366` already does what step 3 asks for: its loop runs only while an `IntersectionObserver` says that the stage is visible.
- Focus rings use the tokens `--focus-ring-width` and `--focus-ring-color` (see `src/styles/ui.css:162`).
- Line endings in the working copy differ from file to file. Keep each file's own.

## Steps

1. `src/components/PaddockLounge.jsx`, in `handleKeyDown`: put these lines first, before the `INPUT` check.

   ```jsx
      // The keys are the game's only while the focus is in it. Elsewhere they scroll the page,
      // and Ctrl+A, Ctrl+S and the like always stay the browser's
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (!e.target.closest?.('#paddock-lounge')) return;
   ```

2. Same function, Space branch. Replace the comment and the two lines after it with the following, so that a focused button inside the game keeps its own Space key as well:

   ```jsx
        // A focused button keeps its own Space key
        if (e.target.closest('button, a, summary, [role="button"]')) return;
   ```

3. Next to the other `useState` calls at the top of the component add `const [inView, setInView] = useState(false);`. After the effect that measures the arena (it ends at line 48) add:

   ```jsx
  // The game stands still while its field is outside the window
  useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
      if (!entry.isIntersecting) {
        keysDownRef.current.clear();
        setIsMoving(false);
      }
    });
    seen.observe(arenaRef.current);
    return () => seen.disconnect();
  }, []);
   ```

   `keysDownRef` and `setIsMoving` must be declared above this effect. If they are not, move the effect below them.

4. In the movement loop effect add `if (!inView) return undefined;` as its first line, and change its dependencies to `[visitorNum, inView]`.

5. On the arena `<div>`: replace the `title` line with these.

   ```jsx
              tabIndex={0}
              role="application"
              aria-label={t('미니게임 경기장. WASD 또는 방향키로 움직이고 스페이스바로 액션을 실행합니다.', 'Mini game field. Move with WASD or the arrow keys, and press Space for an action.')}
              title={isTouch ? undefined : t('누르면 키보드로 움직일 수 있습니다', 'Click to use the keyboard')}
   ```

6. In `.paddock-desc` replace the two strings of the non-touch branch (lines 636 and 637) with `'경기장을 누르면 키보드로 움직일 수 있습니다. WASD 또는 방향키로 이동하고, 구역에서 스페이스바를 누르면 액션이 실행됩니다.'` and `'Click the field to use the keyboard. Move with WASD or the arrow keys, and press Space in a zone for its action.'`.

7. `src/styles/paddock-lounge.css`, after the `.paddock-arena-canvas` rule (line 151):

   ```css
/* It has the keys now: shown after a click too, not only after Tab */
.paddock-arena-canvas:focus {
    outline: var(--focus-ring-width) solid var(--focus-ring-color);
    outline-offset: -2px;
}
   ```

## As built

- The ring is a fixed `#8dbbff` and not `--focus-ring-color`: the field is dark in both versions of the site, and the token turns dark blue in the white one.
- The ring after a click shows only where there is a mouse. On touch screens a tap on the field does not mean that a keyboard is there.

## Boundaries

- Do NOT change the zones, the chat, the log, the touch pad, the speeds or the characters.
- Do NOT move the character out of React state. While walking the loop costs about 1 ms per frame, which is fine.
- Do NOT add dependencies.
- If a step does not match the code you find, STOP and report instead of improvising.

## Verification

- **Mechanical**: `npm run build` finishes without errors.
- **Feel check** on `#/list` at 1440×900:
  - Freshly loaded, ArrowDown scrolls the page. Ctrl+A selects the text.
  - Scrolling down with ArrowDown alone passes the game and reaches the end of the page. It never gets stuck there.
  - A click on the field shows the ring; WASD and the arrow keys move the driver at once, and Space runs the action of a zone.
  - Tab out of the game: the arrow keys scroll the page again.
  - Typing "wasd" into the chat box types the letters.
  - In the garage (`#/overview`, 패독 라운지) the same works inside the panel.
  - With touch emulation the on-screen pad still moves the driver without tapping the field first.
- **Done when**: every line above holds, and with the game out of the window this prints 0 or close to it: `(async()=>{let n=0;const r=requestAnimationFrame;window.requestAnimationFrame=f=>{n++;return r(f)};await new Promise(d=>setTimeout(d,1000));console.log(n)})()`
