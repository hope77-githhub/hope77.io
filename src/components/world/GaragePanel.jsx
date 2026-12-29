import React, { useEffect, useRef } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { HISTORY_DATA } from '../../data/historyData';
import { PRINCIPLES } from '../../data/profileData';
import ProfileHead from '../overview/ProfileHead';
import HistoryRows from '../overview/HistoryRows';
import CertRows from '../overview/CertRows';
import MiniGame from './MiniGame';
import PitStop from './PitStop';

/** The things in the garage that open something, by the name they go under on the floor plan as well. `wide`: needs the room for a picture. */
export const STATIONS = [
  { id: 'profile', ko: '소개', en: 'About' },
  { id: 'career', ko: '경력', en: 'Career' },
  { id: 'certs', ko: '자격증', en: 'Certificates' },
  { id: 'principles', ko: '일하는 방식', en: 'How I work' },
  { id: 'paddock', ko: '미니 게임', en: 'Mini game', wide: true },
  { id: 'pitwall', ko: '피트스톱', en: 'Pit stop', wide: true }
];

function Body({ id, onOpenProject }) {
  const { t } = useLanguage();
  if (id === 'profile') return <ProfileHead as="h3" />;
  if (id === 'career')
    return (
      <>
        <HistoryRows items={HISTORY_DATA.career} onOpenProject={onOpenProject} />
        <h3 className="cw-panel-part">{t('연구', 'Research')}</h3>
        <HistoryRows items={HISTORY_DATA.research} onOpenProject={onOpenProject} />
      </>
    );
  if (id === 'certs') return <CertRows />;
  if (id === 'principles')
    return PRINCIPLES.map((p) => (
      <article className="ls-row" key={p.titleEn}>
        <h3 className="ls-name">{t(p.titleKo, p.titleEn)}</h3>
        <p className="ls-line">{t(p.descKo, p.descEn)}</p>
      </article>
    ));
  if (id === 'paddock') return <MiniGame />;
  return <PitStop />;
}

/** What one thing in the garage holds, beside it (under it on a phone). `onCover` hears how much of the view it takes. */
export default function GaragePanel({ id, leaving, onClose, onOpenProject, onCover }) {
  const { t } = useLanguage();
  const ref = useRef(null);
  const station = STATIONS.find((s) => s.id === id);

  useEffect(() => {
    const el = ref.current;
    (el.querySelector('[data-start]:not(:disabled)') || el).focus({ preventScroll: true });
    const measure = () => {
      const under = el.offsetWidth > window.innerWidth * 0.8; // a sheet at the bottom, not a panel at the side
      onCover(under ? { top: document.querySelector('.cw-seg')?.getBoundingClientRect().bottom, bottom: el.offsetHeight } : { right: window.innerWidth - el.offsetLeft });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
      onCover({});
    };
  }, [id, onCover]);

  return (
    <section ref={ref} className={`cw-panel${station.wide ? ' is-wide' : ''}${leaving ? ' is-leaving' : ''}`} aria-labelledby="cw-panel-title" tabIndex={-1}>
      <header>
        <h2 id="cw-panel-title">{t(station.ko, station.en)}</h2>
        <button type="button" className="ui-icon-btn t-press t-press--icon" onClick={onClose} aria-label={t('닫기', 'Close')}>
          <i className="fas fa-xmark" aria-hidden="true"></i>
        </button>
      </header>
      <div className="cw-panel-body">
        <Body id={id} onOpenProject={onOpenProject} />
      </div>
    </section>
  );
}
