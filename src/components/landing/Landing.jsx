import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../../context/LanguageContext';
import LandingHero from './LandingHero';
import ProjectShowcase from './ProjectShowcase';
import LeadSection from './LeadSection';

gsap.registerPlugin(ScrollTrigger);

/**
 * The home page, in three parts: the garage seen from the pit lane, opening up as the reader scrolls;
 * the projects, each with its own working screen; and how to get in touch.
 */
export default function Landing({ canEnterGarage, onEnterGarage, onOpenProject, onOpenRecord }) {
  const { lang } = useLanguage();

  // The page goes dark behind the home page, and the scroll positions are measured again once the
  // web font and the pictures have arrived, since they change how tall each part is.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('ld-page');
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);
    return () => {
      root.classList.remove('ld-page');
      window.removeEventListener('load', refresh);
    };
  }, []);

  // the other language sets longer or shorter lines, which moves every section below the hero
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [lang]);

  // The 3D garage's code is large: fetch it once the page is idle on a computer, so entering is quick.
  useEffect(() => {
    if (!canEnterGarage) return undefined;
    const slow = navigator.connection && (navigator.connection.saveData || /2g/.test(navigator.connection.effectiveType || ''));
    if (slow || !window.matchMedia('(pointer: fine)').matches) return undefined;
    const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1));
    const timer = setTimeout(() => idle(() => import('../world/garageEngine')), 3500);
    return () => clearTimeout(timer);
  }, [canEnterGarage]);

  return (
    <div className="ld">
      <LandingHero canEnterGarage={canEnterGarage} onEnterGarage={onEnterGarage} onOpenRecord={onOpenRecord} />
      <ProjectShowcase onOpenProject={onOpenProject} />
      <LeadSection onOpenRecord={onOpenRecord} />
    </div>
  );
}
