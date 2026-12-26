import React, { useCallback, useEffect, useState } from 'react';
import { keptPlace } from '../../utils/keepPlace';
import { isFirstRender } from '../usePageEnter';
import Walk from './walk/Walk';
import LeadSection from './LeadSection';

/** How far down the page the visitor was last, in screens, so that the way back from a project ends where it began. */
let lastPlace = 0;

/**
 * The home page: one room beside the garage with every project in it, each a thing that works (see walk/Walk),
 * and then how to get in touch.
 */
export default function Landing({ canEnterGarage, resume, onEnterGarage, onCallCar, onOpenProject, onOpenList }) {
  // Loaded again, the page shows the place the reader was at from its first picture on, and not the whole room.
  const [openAt] = useState(() => (resume ? lastPlace : isFirstRender() ? keptPlace() / window.innerHeight : 0));

  // The page goes dark behind the home page.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('ld-page');
    return () => root.classList.remove('ld-page');
  }, []);

  // The 3D garage's code is large: fetch it once the page is idle on a computer, so entering is quick.
  useEffect(() => {
    if (!canEnterGarage) return undefined;
    const slow = navigator.connection && (navigator.connection.saveData || /2g/.test(navigator.connection.effectiveType || ''));
    if (slow || !window.matchMedia('(pointer: fine)').matches) return undefined;
    const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1));
    const timer = setTimeout(() => idle(() => import('../world/garageEngine')), 6000);
    return () => clearTimeout(timer);
  }, [canEnterGarage]);

  const onPlace = useCallback((screens) => {
    lastPlace = screens;
  }, []);

  return (
    <div className="ld">
      <Walk
        startAt={openAt}
        canEnterGarage={canEnterGarage}
        onEnterGarage={onEnterGarage}
        onCallCar={onCallCar}
        onOpenProject={onOpenProject}
        onOpenList={onOpenList}
        onPlace={onPlace}
      />
      <LeadSection onOpenList={onOpenList} />
    </div>
  );
}
