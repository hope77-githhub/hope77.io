// What is said beside each project in the analysis room. What it is and its story come from the project itself,
// in the same words as in the list and on its own page. Here is only what belongs to the thing it is shown on:
// `label`, its name in the room's menu and on the thing, and `here`, what each step shows there or lets one do.
import { projectCard } from '../../../data/projects';
import { briefSteps } from '../../../data/storySteps';

const ROOM = {
  'log-entry-f1': {
    here: [
      null,
      ['그래프를 문지르면 그 지점의 판단이 나옵니다.', 'Rub along the graph to see what is judged where.'],
      null
    ]
  },
  'log-entry-fco-trait': {
    here: [
      null,
      ['빨강 8, 9, 10번을 옮기면 판정이 바뀝니다.', 'Move red 8, 9 or 10 to test it.'],
      ['보드에서는 힐패스 한 번이 슈팅으로 이어집니다.', 'The heel pass sets up the shot.']
    ]
  },
  'log-entry-fco-liveboost': {
    here: [
      ['보드에는 16강 발표 전 리버풀의 능력치가 있습니다.', 'On the board: Liverpool before the round of 16.'],
      null,
      ['보드의 선발은 10명 중 7명입니다.', 'Of the ten in this line-up, 7 did.']
    ]
  },
  'entry-data-quality-guard': {
    here: [
      ['보드의 기록은 예시로 만든 코너킥 헤더 골입니다.', 'On the board: an example goal.'],
      null,
      null
    ]
  },
  'log-entry-com-study': {
    label: ['Team Communication', 'Team Communication'],
    name: ['Team Communication 연구', 'Team Communication study'],
    here: [
      ['그래서 84경기의 선수 음성과 게임 기록을 모았습니다.', 'So I gathered the voices and game logs of 84 matches.'],
      null,
      null
    ]
  },
  'log-entry-neis': {
    label: ['생기부 도구', 'School record tool'],
    here: [
      ['노트북의 문장은 바로 고쳐 볼 수 있습니다.', 'You can edit the sentence on the laptop.'],
      null,
      null
    ]
  },
  'log-entry-skill-collection': {
    here: [
      null,
      ['저장소 하나가 은하 하나입니다.', 'Each repository is a galaxy.'],
      ['노트북에 직접 적어 보세요.', 'Try it on the laptop, in Korean.']
    ]
  }
};

/** Everything the room needs to know about a project. */
export const show = (id) => {
  const card = projectCard(id);
  const { label, name, here } = ROOM[id];
  const title = [card.titleKo, card.titleEn];
  return {
    id,
    label: label || title,
    name: name || title,
    text: [card.summaryKo, card.summaryEn],
    steps: briefSteps(card.study).map((step, i) => ({ ...step, here: here[i] }))
  };
};
