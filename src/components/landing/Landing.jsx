import React, { useCallback, useEffect } from 'react';
import Walk from './walk/Walk';
import LeadSection from './LeadSection';

/** The stop the visitor was last at, so that the way back from a project ends where it began. */
let lastStop = 0;

/**
 * The home page: a walk through an analysis room beside the garage, where each project is a thing that
 * works (see walk/Walk), and then how to get in touch.
 */
export default function Landing({ canEnterGarage, resume, onEnterGarage, onCallCar, onOpenProject, onOpenRecord }) {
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

  const onStop = useCallback((i) => {
    lastStop = i;
  }, []);

  return (
    <div className="ld">
      <Walk
        startAt={resume ? lastStop : 0}
        canEnterGarage={canEnterGarage}
        onEnterGarage={onEnterGarage}
        onCallCar={onCallCar}
        onOpenProject={onOpenProject}
        onOpenRecord={onOpenRecord}
        onStop={onStop}
      />
      <LeadSection onOpenProject={onOpenProject} onOpenRecord={onOpenRecord} />
    </div>
  );
}
