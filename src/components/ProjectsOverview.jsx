import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PROJECT_CARDS } from '../data/projects';
import SectionHead from './SectionHead';

// The first 3 projects get full cards (1 wide, 2 side by side); the rest get compact cards.
const FULL_CARD_COUNT = 3;

// A card without a real picture uses its cover for the key number instead
// of a decorative icon, so the biggest thing on the card is information.
const hasImageCover = (card) => (card.cover || {}).type === 'image';

function ProjectCover({ card }) {
  const { lang } = useLanguage();
  const cover = card.cover || {};

  if (cover.type === 'image') {
    return (
      <div
        className={`ui-project-cover ${cover.fit === 'contain' ? 'is-contain' : ''} ${cover.small ? 'is-small' : ''} ${cover.tone ? `tone-${cover.tone}` : ''}`}
      >
        <img src={cover.src} alt="" loading="lazy" />
      </div>
    );
  }

  const unit = lang === 'en' ? card.statUnitEn : card.statUnitKo;
  return (
    <div className={`ui-project-cover is-stat tone-${cover.tone || 'blue'}`}>
      <span className="ui-project-cover-icon" aria-hidden="true">
        <i className={cover.icon || 'fas fa-folder'}></i>
      </span>
      {card.statValue && (
        <>
          <span className="ui-project-cover-value">
            {card.statValue}
            {unit && <small>{unit}</small>}
          </span>
          <span className="ui-project-cover-label">{lang === 'en' ? card.statLabelEn : card.statLabelKo}</span>
        </>
      )}
    </div>
  );
}

function ProjectStat({ card }) {
  const { lang } = useLanguage();
  if (!card.statValue) return null;
  const unit = lang === 'en' ? card.statUnitEn : card.statUnitKo;
  return (
    <div className="ui-project-stat">
      <span className="ui-project-stat-value">
        {card.statValue}
        {unit && <small>{unit}</small>}
      </span>
      <span className="ui-project-stat-label">{lang === 'en' ? card.statLabelEn : card.statLabelKo}</span>
    </div>
  );
}

function ProjectMeta({ card }) {
  const { lang } = useLanguage();
  const spot = card.spotlight;
  return (
    <div className="ui-project-meta">
      {spot && (
        <span className={`ui-chip ui-chip--spot is-${spot.kind || 'award'}`}>
          <i className={spot.icon || 'fas fa-star'} aria-hidden="true"></i>
          {lang === 'en' ? spot.labelEn : spot.labelKo}
        </span>
      )}
      <span className={`ui-chip ui-chip--dot ${card.statusType === 'active' ? 'ui-chip--blue' : 'ui-chip--green'}`}>
        {lang === 'en' ? card.statusEn : card.statusKo}
      </span>
      <span className="ui-project-period">{lang === 'en' ? card.periodEn : card.periodKo}</span>
    </div>
  );
}

function FullCard({ card, wide, onOpen }) {
  const { t, lang } = useLanguage();
  return (
    <a
      href={`#/projects?id=${card.id}`}
      className={`ui-project-card ${wide ? 'is-wide' : ''}`}
      onClick={(e) => {
        e.preventDefault();
        onOpen(card.id);
      }}
    >
      <ProjectCover card={card} />

      <div className="ui-project-body">
        <ProjectMeta card={card} />
        <h3 className="ui-project-title">{lang === 'en' ? card.titleEn : card.titleKo}</h3>
        <p className="ui-project-summary">{lang === 'en' ? card.summaryEn : card.summaryKo}</p>
        {hasImageCover(card) && <ProjectStat card={card} />}
        <span className="ui-project-go">
          <span>{t('자세히 보기', 'Read the case study')}</span>
          <i className="fas fa-arrow-right"></i>
        </span>
      </div>
    </a>
  );
}

function MiniCard({ card, onOpen }) {
  const { lang } = useLanguage();
  const cover = card.cover || {};
  const unit = lang === 'en' ? card.statUnitEn : card.statUnitKo;
  return (
    <a
      href={`#/projects?id=${card.id}`}
      className="ui-project-mini"
      onClick={(e) => {
        e.preventDefault();
        onOpen(card.id);
      }}
    >
      <div className="ui-project-mini-head">
        <span className={`ui-tile ui-tile--${cover.tone || 'blue'} ui-project-mini-tile`} aria-hidden="true">
          {cover.type === 'image' ? <img src={cover.src} alt="" loading="lazy" /> : <i className={cover.icon}></i>}
        </span>
        <i className="fas fa-arrow-right ui-project-mini-go" aria-hidden="true"></i>
      </div>
      <h3 className="ui-project-mini-title">{lang === 'en' ? card.titleEn : card.titleKo}</h3>
      <p className="ui-project-mini-summary">{lang === 'en' ? card.summaryEn : card.summaryKo}</p>
      {card.statValue && (
        <p className="ui-project-mini-stat">
          <strong>
            {card.statValue}
            {unit && <small>{unit}</small>}
          </strong>
          <span>{lang === 'en' ? card.statLabelEn : card.statLabelKo}</span>
        </p>
      )}
      <ProjectMeta card={card} />
    </a>
  );
}

export default function ProjectsOverview({ onOpenProject }) {
  const { t } = useLanguage();
  const [featured, ...others] = PROJECT_CARDS;
  const major = others.slice(0, FULL_CARD_COUNT - 1);
  const minor = others.slice(FULL_CARD_COUNT - 1);

  return (
    <section className="ui-section" id="projects-overview">
      <SectionHead
        eyebrow={t('프로젝트', 'Projects')}
        title={t('나의 프로젝트', 'My Projects')}
        sub={t(
          '카드마다 핵심 결과 하나를 먼저 보여 줍니다. 누르면 문제부터 배운 점까지 정리한 상세 페이지로 이동합니다.',
          'Each card leads with one key result. Open it for the full story, from the problem to the lessons.'
        )}
        action={
          <button type="button" className="ui-btn ui-btn--soft ui-btn--sm" onClick={() => onOpenProject()}>
            <span>{t('전체 케이스 스터디', 'All case studies')}</span>
            <i className="fas fa-arrow-right"></i>
          </button>
        }
      />

      {featured && <FullCard card={featured} wide onOpen={onOpenProject} />}

      {major.length > 0 && (
        <div className="ui-project-grid">
          {major.map((card) => (
            <FullCard key={card.id} card={card} onOpen={onOpenProject} />
          ))}
        </div>
      )}

      {minor.length > 0 && (
        <>
          <h3 className="ui-project-more-title">{t('그 밖의 프로젝트', 'More projects')}</h3>
          <div className="ui-project-minis">
            {minor.map((card) => (
              <MiniCard key={card.id} card={card} onOpen={onOpenProject} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
