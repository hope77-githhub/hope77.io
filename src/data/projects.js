import { CASE_STUDIES_DATA } from './caseStudiesData';
import { MILESTONES_DATA } from './milestonesData';
import f1Cover from '../assets/images/f1/demo_poster_shanghai.webp';
import boostLabCover from '../assets/images/boostlab/boostlab-icon.png';
import traitCover from '../assets/images/fco-trait/01_icon_heel_impact.png';

/**
 * Projects in order of importance — the single source for every list on the
 * site (overview cards, project tabs, previous / next links).
 *
 *   1. F125 Tool          — flagship: real-time system, shipped as a v1.0 app
 *   2. BoostLab           — 5-tab fan service, load-tested, launch-ready
 *   3. Data Quality Guard — the tool behind current work (test automation)
 *   4. RTS (LoL) research — peer-visible result: arXiv paper (2nd author)
 *   5. New trait proposal — own game-design idea, submitted to Nexon
 *   6. NEIS counter       — small, finished utility
 */
export const PROJECT_ORDER = [
  'log-entry-f1',
  'log-entry-fco-liveboost',
  'entry-data-quality-guard',
  'log-entry-com-study',
  'log-entry-fco-trait',
  'log-entry-neis'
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
    statValue: '1',
    statUnitKo: '클릭',
    statUnitEn: 'click',
    statLabelKo: '경기 한 판 수백 개 값의 품질 검사',
    statLabelEn: 'to quality-check hundreds of values in one match'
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
    statLabelKo: '직접 낸 아이디어 · 넥슨 공모전 제출',
    statLabelEn: 'my own idea · submitted to Nexon'
  },
  'log-entry-neis': {
    cover: { type: 'icon', icon: 'fas fa-file-lines', tone: 'green' },
    statValue: '2',
    statUnitKo: '초',
    statUnitEn: 's',
    statLabelKo: '수백 행 엑셀 중복 문장 확인 (이전 1시간+)',
    statLabelEn: 'to check a large sheet for duplicates (was 1 h+)'
  }
};

const rankOf = (id) => {
  const idx = PROJECT_ORDER.indexOf(id);
  return idx === -1 ? PROJECT_ORDER.length : idx;
};

/** Case studies sorted by importance. */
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
    ...CARD_EXTRAS[cs.id]
  };
});

export const DEFAULT_PROJECT_ID = PROJECT_ORDER[0];
