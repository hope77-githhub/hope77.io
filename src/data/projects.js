import { CASE_STUDIES_DATA } from './caseStudiesData';
import { MILESTONES_DATA } from './milestonesData';
import f1Cover from '../assets/images/f1/demo_poster_shanghai.webp';
import boostLabCover from '../assets/images/boostlab/boostlab-icon.png';
import traitCover from '../assets/images/fco-trait/01_icon_heel_impact.png';
import skillsCover from '../assets/images/skills/cover.webp';

/**
 * Project order (set by Jahoon) — the single source for every list on the
 * site (overview cards, project tabs, previous / next links).
 *
 *   1. RTS (LoL) research — arXiv paper (2nd author)
 *   2. Data Validation Tool — from recording a match to validating its data, full-stack tool
 *   3. F125 Tool          — real-time system, shipped as a v1.0 app
 *   4. BoostLab           — 5-tab fan service, load-tested, launch-ready
 *   5. New trait proposal — own game-design idea, Nexon contest winner
 *   6. NEIS counter       — small, finished utility
 *   7. Skill Collection   — local 3D site for the installed Claude skills (the newest, added at the end)
 */
export const PROJECT_ORDER = [
  'log-entry-com-study',
  'entry-data-quality-guard',
  'log-entry-f1',
  'log-entry-fco-liveboost',
  'log-entry-fco-trait',
  'log-entry-neis',
  'log-entry-skill-collection'
];

// Card-level extras for the overview (one headline number + a cover)
const CARD_EXTRAS = {
  'log-entry-f1': {
    cover: { type: 'image', src: f1Cover, fit: 'cover' },
    statValue: '73',
    statUnitKo: '가지 상황',
    statUnitEn: 'situations',
    statLabelKo: '게임 데이터로 판단해 무전하는 레이스 상황',
    statLabelEn: 'race situations judged from live game data'
  },
  'entry-data-quality-guard': {
    cover: { type: 'icon', icon: 'fas fa-shield-halved', tone: 'blue' },
    statValue: '20+',
    statUnitKo: '개 규칙',
    statUnitEn: 'rules',
    statLabelKo: '데이터 간의 연관성을 로직으로 만들어 검증',
    statLabelEn: 'built from how the values relate, to validate match data'
  },
  'log-entry-fco-liveboost': {
    cover: { type: 'image', src: boostLabCover, fit: 'contain', tone: 'blue', small: true },
    statValue: '500',
    statUnitKo: '건/초',
    statUnitEn: 'req/s',
    statLabelKo: '동시 40명 요청을 오류 0건으로 처리 (이전 18건/초)',
    statLabelEn: '40 concurrent users, zero errors (was 18 req/s)'
  },
  'log-entry-com-study': {
    cover: { type: 'icon', icon: 'fas fa-comments', tone: 'violet' },
    statValue: '45,660',
    statUnitKo: '개 발화',
    statUnitEn: 'utterances',
    statLabelKo: '게임 기록과 맞춰 분석 · arXiv 논문 2저자',
    statLabelEn: 'aligned with game logs · arXiv paper, 2nd author'
  },
  'log-entry-fco-trait': {
    cover: { type: 'image', src: traitCover, fit: 'contain', tone: 'gold' },
    statValue: '17',
    statUnitKo: '종 전수 조사',
    statUnitEn: 'traits audited',
    statLabelKo: '직접 낸 아이디어 · 넥슨 공모전 당첨',
    statLabelEn: 'my own idea · Nexon contest winner'
  },
  'log-entry-neis': {
    cover: { type: 'icon', icon: 'fas fa-file-lines', tone: 'green' },
    statValue: '2',
    statUnitKo: '초',
    statUnitEn: 's',
    statLabelKo: '수백 행 엑셀 중복 문장 확인 (이전 1시간+)',
    statLabelEn: 'to check a large sheet for duplicates (was 1 h+)'
  },
  'log-entry-skill-collection': {
    cover: { type: 'image', src: skillsCover, fit: 'cover', tone: 'violet' },
    statValue: '74',
    statUnitKo: '개 스킬',
    statUnitEn: 'skills',
    statLabelKo: '한국어 설명과 함께 한곳에 정리',
    statLabelEn: 'described in one place, found by a sentence'
  }
};

// Each project keeps one colour everywhere: menu, list, preview and its own page. The black and the white
// version of the site each have their own shade of it (ui.css).
const COLORS = {
  'log-entry-com-study': 'var(--p-research)',
  'entry-data-quality-guard': 'var(--p-quality)',
  'log-entry-f1': 'var(--p-f125)',
  'log-entry-fco-liveboost': 'var(--p-boost)',
  'log-entry-fco-trait': 'var(--p-trait)',
  'log-entry-neis': 'var(--p-neis)',
  'log-entry-skill-collection': 'var(--p-skills)'
};

export const projectColor = (id) => COLORS[id] || 'var(--ui-primary)';

const shotOf = (cs) => {
  for (const section of cs.sections || []) {
    if (section.video) return section.video.poster;
    if (section.screenshots) return section.screenshots[0].src;
  }
  return null;
};

const rankOf = (id) => {
  const idx = PROJECT_ORDER.indexOf(id);
  return idx === -1 ? PROJECT_ORDER.length : idx;
};

/** Case studies in PROJECT_ORDER. */
export const ORDERED_CASE_STUDIES = [...CASE_STUDIES_DATA].sort(
  (a, b) => rankOf(a.id) - rankOf(b.id)
);

/** Overview cards: case study + milestone summary + card extras. */
export const PROJECT_CARDS = ORDERED_CASE_STUDIES.map((cs, idx) => {
  const milestone = MILESTONES_DATA.find((m) => m.projectId === cs.id) || {};
  return {
    id: cs.id,
    rank: idx + 1,
    category: cs.category,
    titleKo: cs.tabLabelKo || milestone.shortTitleKo || cs.titleKo,
    titleEn: cs.tabLabelEn || milestone.shortTitleEn || cs.titleEn,
    summaryKo: milestone.summaryKo || cs.oneLinerKo,
    summaryEn: milestone.summaryEn || cs.oneLinerEn,
    periodKo: milestone.periodKo || cs.period,
    periodEn: milestone.periodEn || cs.periodEn || cs.period,
    statusKo: milestone.statusKo || cs.badgeTextKo,
    statusEn: milestone.statusEn || cs.badgeTextEn,
    statusType: milestone.chipType === 'info' ? 'active' : 'done',
    spotlight: cs.spotlight,
    color: projectColor(cs.id),
    shot: shotOf(cs),
    study: cs,
    ...CARD_EXTRAS[cs.id]
  };
});

/**
 * The home page shows the projects by subject rather than by rank: what comes from racing, what comes
 * from football, and the research and tools beside them.
 */
export const PROJECT_WORLDS = {
  race: ['log-entry-f1'],
  football: ['log-entry-fco-liveboost', 'log-entry-fco-trait', 'entry-data-quality-guard'],
  tools: ['log-entry-com-study', 'log-entry-neis', 'log-entry-skill-collection']
};

export const projectCard = (id) => PROJECT_CARDS.find((p) => p.id === id);

export const DEFAULT_PROJECT_ID = PROJECT_ORDER[0];
