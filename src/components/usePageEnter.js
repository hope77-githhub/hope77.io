import { useState } from 'react';

// Set once the app has painted its first screen (see App.jsx).
let firstRenderDone = false;

export const markFirstRenderDone = () => {
  firstRenderDone = true;
};

/**
 * Class for content that replaces other content (a page or project switch), so it rises in
 * rather than popping in. Decided once per mount: content of the very first screen shows at
 * once, and a re-render never restarts the animation.
 */
export default function usePageEnter() {
  const [animate] = useState(() => firstRenderDone);
  return animate ? ' ui-enter' : '';
}
