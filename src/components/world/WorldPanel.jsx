import React, { useEffect, useRef } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import ProfileSection from '../ProfileSection';
import HistorySection from '../HistorySection';
import { CertificationsSection, PrinciplesSection } from '../CredentialsSection';
import PaddockLounge from '../PaddockLounge';

export const PANEL_EXIT_MS = 350; // --duration-medium in motion.css

const HEADS = {
  profile: { code: 'DRIVER #77', ko: '프로필', en: 'Profile' },
  career: { code: 'PIT BUILDING', ko: '경력 · 연구', en: 'Career & Research' },
  certs: { code: 'PODIUM', ko: '자격증', en: 'Certifications' },
  principles: { code: 'TEAM RADIO', ko: '일하는 방식', en: 'How I Work' },
  paddock: { code: 'PADDOCK', ko: '패독 라운지', en: 'Paddock Lounge' }
};

/** A sheet over the circuit that shows one part of the old overview page, unchanged. */
export default function WorldPanel({ kind, closing, onClose, onOpenPanel, onOpenProject, onShowProjects }) {
  const { t } = useLanguage();
  const closeRef = useRef(null);
  const scrollRef = useRef(null);
  const returnFocus = useRef(null);

  // Focus moves into the sheet and goes back to where it came from on close
  useEffect(() => {
    returnFocus.current = document.activeElement;
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      const el = returnFocus.current;
      if (el && document.contains(el)) el.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [kind]);

  const head = HEADS[kind];
  let body = null;
  if (kind === 'profile') {
    body = <ProfileSection onNavigateToProjects={onShowProjects} onNavigateToHistory={() => onOpenPanel('career')} />;
  } else if (kind === 'career') {
    body = <HistorySection onNavigateToProject={onOpenProject} />;
  } else if (kind === 'certs') {
    body = <CertificationsSection />;
  } else if (kind === 'principles') {
    body = <PrinciplesSection />;
  } else if (kind === 'paddock') {
    body = (
      <div className="ui-section ui-lounge">
        <PaddockLounge />
      </div>
    );
  }

  return (
    <div className={`cw-panel-root${closing ? ' is-closing' : ''}`}>
      <div className="cw-panel-backdrop" onClick={onClose} aria-hidden="true" />
      <div className="cw-panel" role="dialog" aria-modal="true" aria-label={t(head.ko, head.en)}>
        <div className="cw-panel-head">
          <span className="cw-panel-code">{head.code}</span>
          <span className="cw-panel-title">{t(head.ko, head.en)}</span>
          <button type="button" className="cw-panel-close" ref={closeRef} onClick={onClose} aria-label={t('닫기', 'Close')}>
            <i className="fas fa-xmark" aria-hidden="true"></i>
          </button>
        </div>
        <div className="cw-panel-scroll" ref={scrollRef}>
          <div className="cw-panel-body">{body}</div>
        </div>
      </div>
    </div>
  );
}
