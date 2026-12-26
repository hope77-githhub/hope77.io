# 005 — Bring the garage's project list in as one piece

- **Status**: DONE
- **Commit**: 33109be
- **Severity**: MEDIUM
- **Category**: Cohesion (stagger) / Duration
- **Estimated scope**: 2 files, about 10 lines, all removals

## Problem

Pressing 프로젝트 화면 in the 3D garage brings up a list of the projects. The box rises in 260 ms, and inside it every row rises once more, each 40 ms after the one before it. That is two entrances for one press. Measured in Chrome with seven projects, the last row is fully there after 535 ms. Every new project adds another 40 ms. UI entrances should stay under 300 ms, and a list that people come here to press must not make them wait for its last row.

```css
/* src/styles/world.css:1508 — current */
.cw-dock {
    width: 100%;
    padding: 12px 14px 14px;
    animation: cw-rise 260ms var(--cw-ease);
}

/* src/styles/world.css:1555 — current */
.cw-dock-list li {
    --tone-ink: var(--tone); /* the project's own colour, as words */
    animation: cw-rise 320ms var(--cw-ease) both;
    animation-delay: calc(var(--i) * var(--duration-stagger) + 60ms);
}
```

## Target

The box rises in 260 ms with its rows already in it. The rows have no animation of their own. Tried in Chrome: the last row is fully there after 181 ms, and that no longer depends on how many projects there are.

## Repo conventions to follow

- Exemplar: the search results of the overview page. `.t-dropdown` moves, its rows (`.fd-hit`) do not.
- Four spaces. Keep each file's own line endings.

## Steps

1. `src/styles/world.css:1555`: delete the lines `animation: cw-rise 320ms …` and `animation-delay: …` from `.cw-dock-list li`. Keep `--tone-ink`.
2. `src/styles/world.css:2078`, inside `@media (prefers-reduced-motion: reduce)`: delete the line `.cw-dock-list li,`. Keep `.cw-dock,` and `.cw-dive-body`.
3. `src/components/world/GarageWorld.jsx:583`: search `src` for `--i`. If nothing else reads it for `.cw-dock-list`, change the row to `<li key={p.id} style={{ '--tone': toneOf(p.id) }}>` and drop `, i` from `PROJECT_CARDS.map((p, i) => (` when `i` is not used any more.

## Boundaries

- Do NOT remove `@keyframes cw-rise`. `.cw-dock` and `.cw-dive-body` still use it.
- Do NOT change the hover and press styles of `.cw-dock-item`.
- Do NOT touch the camera's movement.
- If a step does not match the code you find, STOP and report instead of improvising.

## Verification

- **Mechanical**: `npm run build` finishes without errors.
- **Feel check** on `#/overview`: press 프로젝트 화면. The box comes up with all rows in it, as one thing. Any row can be pressed as soon as it can be seen. Press 개러지로 and open the list again, several times quickly: it never comes in piece by piece.
- `prefers-reduced-motion: reduce`: the list is simply there.
- **Done when**: every row is fully visible within 300 ms of the press.
