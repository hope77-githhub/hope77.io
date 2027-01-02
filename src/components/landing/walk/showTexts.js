// What is said in each project's room. What it is and its story come from the project itself, in the same words
// as in the list and on its own page. Here is only what belongs to the room: `label`, the project's short name
// for its door, `colour`, that of the door, `kind`, in a word or two what it is, `thing`, the name of what works in there, and `here`, what is on it at each step, where that
// has to be said. A project that is not in here has the colour that is next in MORE, and its room shows its own pictures.
import { PROJECT_ORDER, projectCard } from '../../../data/projects';
import { briefSteps } from '../../../data/storySteps';

const ROOM = {
  'log-entry-f1': {
    kind: ['AI 레이스 엔지니어', 'AI race engineer'],
    colour: '#e23a2c',
    thing: ['텔레메트리 화면', 'Telemetry screens']
  },
  'log-entry-fco-trait': {
    kind: ['공모전 당첨 기획', 'Contest winner'],
    colour: '#e6aa2e',
    thing: ['특성 전술 보드', 'Trait board']
  },
  'log-entry-fco-liveboost': {
    kind: ['선수 카드 예측', 'Card prediction'],
    colour: '#23935c',
    thing: ['부스트 예측 보드', 'Prediction board'],
    here: [
      ['보드에는 16강 발표 전 리버풀의 능력치가 있습니다.', 'On the board: Liverpool before the round of 16.'],
      null,
      ['보드의 선발은 10명 중 7명입니다.', 'Of the ten in this line-up, 7 did.']
    ]
  },
  'entry-data-quality-guard': {
    kind: ['경기 기록 검사', 'Match data checks'],
    colour: '#3b7de6',
    thing: ['기록 검증 보드', 'Validation board'],
    here: [
      ['보드의 기록은 예시로 만든 코너킥 헤더 골입니다.', 'On the board: an example goal.'],
      null,
      null
    ]
  },
  'log-entry-com-study': {
    kind: ['선수 음성 연구', 'Voice research'],
    colour: '#7f60d8',
    thing: ['음성 분석 화면', 'Voice screen'],
    label: ['Team Communication', 'Team Communication'],
    name: ['Team Communication 연구', 'Team Communication study'],
    here: [
      ['그래서 84경기의 선수 음성과 게임 기록을 모았습니다.', 'So I gathered the voices and game logs of 84 matches.'],
      null,
      null
    ]
  },
  'log-entry-neis': {
    kind: ['교사용 문장 검사', 'For teachers'],
    colour: '#df79a5',
    thing: ['바이트 계산 노트북', 'Byte counter'],
    label: ['NEIS 계산기', 'NEIS Counter']
  },
  'log-entry-skill-collection': {
    kind: ['AI 스킬 검색', 'AI skill finder'],
    colour: '#24a0ae',
    thing: ['지금 모습: 게임기', 'Now: a game console']
  }
};

/** The colours of the projects that come after these, in turn. */
const MORE = ['#c8743c', '#6f7f3a', '#4b62b8', '#a04e7c', '#2f8f86', '#b0892f'];
const plain = (id) => ({ colour: MORE[Math.max(0, PROJECT_ORDER.filter((p) => !ROOM[p]).indexOf(id)) % MORE.length], thing: ['프로젝트 화면', 'The project on screen'] });

/** So many of the first projects are the ones to begin with. */
export const CHOSEN = 3;

/** Everything the home and the room need to know about a project. */
export const show = (id) => {
  const card = projectCard(id);
  const { label, name, kind, colour, thing, here } = { ...plain(id), ...ROOM[id] };
  const title = [card.titleKo, card.titleEn];
  return {
    id,
    card,
    colour,
    thing,
    kind,
    label: label || title,
    name: name || title,
    text: [card.summaryKo, card.summaryEn],
    steps: briefSteps(card.study).map((step, i) => ({ ...step, here: here?.[i] }))
  };
};
