// What is said in each project's room. What it is and its story come from the project itself, in the same words
// as in the list and on its own page. Here is only what belongs to the room: `label`, the project's short name
// for its door, `colour`, that of the door, `thing`, the name of what works in there, and `here`, what each step shows on it or lets one do.
import { projectCard } from '../../../data/projects';
import { briefSteps } from '../../../data/storySteps';

const ROOM = {
  'log-entry-f1': {
    colour: '#e23a2c',
    thing: ['텔레메트리 화면', 'Telemetry screens'],
    here: [
      null,
      ['그래프를 문지르면 그 지점의 판단이 나옵니다.', 'Rub along the graph to see what is judged where.'],
      null
    ]
  },
  'log-entry-fco-trait': {
    colour: '#e6aa2e',
    thing: ['특성 전술 보드', 'Trait board'],
    here: [
      null,
      ['빨강 8, 9, 10번을 옮기면 판정이 바뀝니다.', 'Move red 8, 9 or 10 to test it.'],
      ['보드에서는 힐패스 한 번이 슈팅으로 이어집니다.', 'The heel pass sets up the shot.']
    ]
  },
  'log-entry-fco-liveboost': {
    colour: '#23935c',
    thing: ['부스트 예측 보드', 'Prediction board'],
    here: [
      ['보드에는 16강 발표 전 리버풀의 능력치가 있습니다.', 'On the board: Liverpool before the round of 16.'],
      null,
      ['보드의 선발은 10명 중 7명입니다.', 'Of the ten in this line-up, 7 did.']
    ]
  },
  'entry-data-quality-guard': {
    colour: '#3b7de6',
    thing: ['기록 검증 보드', 'Validation board'],
    here: [
      ['보드의 기록은 예시로 만든 코너킥 헤더 골입니다.', 'On the board: an example goal.'],
      null,
      null
    ]
  },
  'log-entry-com-study': {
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
    colour: '#df79a5',
    thing: ['바이트 계산 노트북', 'Byte counter'],
    label: ['생기부 도구', 'School record tool'],
    here: [
      ['노트북의 문장은 바로 고쳐 볼 수 있습니다.', 'You can edit the sentence on the laptop.'],
      null,
      null
    ]
  },
  'log-entry-skill-collection': {
    colour: '#24a0ae',
    thing: ['스킬 찾기 화면', 'Skill finder'],
    here: [
      null,
      ['저장소 하나가 은하 하나입니다.', 'Each repository is a galaxy.'],
      ['화면에 직접 적어 보세요.', 'Try it on the screen, in Korean.']
    ]
  }
};

/** Everything the home and the room need to know about a project. */
export const show = (id) => {
  const card = projectCard(id);
  const { label, name, colour, thing, here } = ROOM[id];
  const title = [card.titleKo, card.titleEn];
  return {
    id,
    card,
    colour,
    thing,
    label: label || title,
    name: name || title,
    text: [card.summaryKo, card.summaryEn],
    steps: briefSteps(card.study).map((step, i) => ({ ...step, here: here[i] }))
  };
};
