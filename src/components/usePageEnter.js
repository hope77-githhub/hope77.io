import { useState } from 'react';

// Set once the app has painted its first screen (see App.jsx).
let firstRenderDone = false;
// 1 when the reader goes deeper (overview to project, project to the next), -1 on the way back.
let direction = 1;

export const markFirstRenderDone = () => {
  firstRenderDone = true;
};

export const isFirstRender = () => !firstRenderDone;

export const setPageDirection = (dir) => {
  direction = dir < 0 ? -1 : 1;
};

/**
 * Class for content that replaces other content (a page or project switch), so it slides in from the
 * side it lies on rather than popping in. Decided once per mount: content of the very first screen
 * shows at once, and a re-render never restarts the animation.
 */
export default function usePageEnter() {
  const [cls] = useState(() => (firstRenderDone ? ` ui-enter${direction < 0 ? ' is-back' : ''}` : ''));
  return cls;
}
