// What is said beside each project in the analysis room: its name, what it does, and one or two sentences for
// each of the three steps. `label` is its name in the room's menu and on the thing itself.
import { projectCard } from '../../../data/projects';

const SAID = {
  'log-entry-f1': {
    ko: 'F1 게임이 보내는 값을 읽고, AI 엔지니어 목소리로 무전하는 앱입니다.',
    en: 'Reads the values an F1 game sends, and talks to the driver in an AI engineer’s voice.',
    steps: [
      ['게임은 속도, 순위, 깃발 값을 1초에 60번 내보냅니다.', 'The game sends speed, position and flags 60 times a second.'],
      ['규칙으로 73가지 상황을 판단합니다. 그래프를 문지르면 그 지점의 판단이 나옵니다.', 'Rules judge 73 situations. Rub along the graph to see what is judged where.'],
      ['지금 필요한 말만 AI 엔지니어가 무전으로 알려 줍니다.', 'The AI engineer says on the radio only what the driver needs now.']
    ]
  },
  'log-entry-fco-trait': {
    ko: '골문을 등진 공격수의 원터치 힐패스를 살리는 FC온라인 특성 기획안입니다.',
    en: 'A proposed FC Online trait for a striker who heels the ball on with his back to goal.',
    steps: [
      ['신규 특성 17종을 모두 조사했습니다. 패스 계열은 1종뿐이었습니다.', 'I went through all 17 new traits. Only one of them was about passing.'],
      ['등진 채 등 뒤로 보내는 원터치 패스에만 발동하게 했습니다. 빨강 8, 9, 10번을 옮기면 판정이 바뀝니다.', 'It fires only on a first-time pass behind his back. Move red 8, 9 or 10 and the verdict changes.'],
      ['힐패스 한 번이 슈팅으로 이어집니다. 이 기획안은 넥슨 공모전에 당첨됐습니다.', 'One heel pass sets up the shot. The proposal won a place in Nexon’s contest.']
    ]
  },
  'log-entry-fco-liveboost': {
    ko: 'FC온라인 챔스 카드의 라이브 부스트 예측과 구단 운영을 돕는 웹 서비스입니다.',
    en: 'A web service that predicts Live Boosts for FC Online’s Champions League cards and helps run a club.',
    steps: [
      ['챔스 카드의 능력치는 라운드마다 바뀝니다. 보드에는 16강 리버풀 선발의 발표 전 능력치가 있습니다.', 'These cards change every round. On the board are Liverpool’s ratings before the round of 16 announcement.'],
      ['다음 라운드에 오를 폭과 확률을 선수마다 예측합니다.', 'It predicts how far each player will rise, and how likely that is.'],
      ['발표가 나오면 적중 여부를 보여 줍니다. 선발은 10명 중 7명, 라운드 전체로는 13명 중 10명이 예측 범위에 들었습니다.', 'After the announcement it shows which predictions held: 7 of 10 in this eleven, 10 of 13 over the round.']
    ]
  },
  'entry-data-quality-guard': {
    ko: '경기 녹화부터 데이터 검증까지 한 프로그램에서 진행하는 도구입니다.',
    en: 'One program that takes a match from recording to validated data.',
    steps: [
      ['코너킥에서 헤더로 넣은 골이 기록된 모습입니다. 예시로 만든 기록입니다.', 'A header from a corner, as it was recorded. The record is an example.'],
      ['완전성, 유효성, 정합성, 일관성 순서로 데이터 간의 연관성을 검사합니다.', 'It checks how the values relate: complete, valid, matching, consistent.'],
      ['', '']
    ]
  },
  'log-entry-com-study': {
    labelKo: 'Team Communication',
    labelEn: 'Team Communication',
    nameKo: 'Team Communication 연구',
    nameEn: 'Team Communication study',
    ko: 'LoL 팀이 결정적 순간에 어떻게 대화하는지 음성과 게임 기록으로 밝힌 논문입니다.',
    en: 'A paper on how League of Legends teams talk at decisive moments, from their voices and the game logs.',
    steps: [
      ['84경기의 선수 음성과 게임 기록을 모아, 시각을 50ms 미만 오차로 맞췄습니다.', 'Voices and game logs from 84 matches, lined up to within 50 ms.'],
      ['언어 모델이 45,660개 발화를 정보 공유, 지시, 수락으로 나눴습니다.', 'A language model sorted 45,660 utterances into information, instruction and acceptance.'],
      ['결정적 순간에는 대화가 정보 공유에서 지시와 수락 중심으로 바뀌었습니다.', 'At decisive moments the talk moved from information to instruction and acceptance.']
    ]
  },
  'log-entry-neis': {
    labelKo: '생기부 도구',
    labelEn: 'School record tool',
    ko: '생활기록부 글자 수를 NEIS 규격대로 세고, 엑셀 속 중복 문장을 찾는 도구입니다.',
    en: 'Counts school records by the NEIS rules, and finds duplicate sentences in Excel.',
    steps: [
      ['선생님이 쓰는 생활기록부 문장입니다. 노트북에서 바로 고쳐 볼 수 있습니다.', 'A sentence from a school record. You can edit it right on the laptop.'],
      ['글자마다 NEIS 규격의 바이트로 바꿔 셉니다. 길이 초과를 입력 전에 알 수 있습니다.', 'Every character is counted in bytes by the NEIS rules, so a text too long is caught before it is entered.'],
      ['겹치는 문장을 행 번호로 알려 줍니다. 1시간 넘던 확인이 2초로 줄었습니다.', 'Duplicates are listed by row number. A check that took over an hour now takes 2 seconds.']
    ]
  },
  'log-entry-skill-collection': {
    ko: '설치한 Claude 스킬을 한곳에 모아 보여 주고, 하고 싶은 일로 찾아 주는 사이트입니다.',
    en: 'A site that gathers the Claude skills on a computer, and finds one by what you want to do.',
    steps: [
      ['컴퓨터 곳곳에 설치된 스킬 74개의 이름과 설치 기록을 읽습니다.', 'It reads the names and install records of 74 skills spread over a computer.'],
      ['짐작하지 않고 설치 기록에 적힌 저장소별로 묶습니다. 저장소 하나가 은하 하나입니다.', 'It groups them by the repository on record, without guessing. Each repository is a galaxy.'],
      ['하고 싶은 일을 적으면 맞는 스킬을 찾습니다. 노트북에 직접 적어 보세요.', 'Write what you want to do and it finds the skill. Try it on the laptop, in Korean.']
    ]
  }
};

/** Everything the room needs to know about a project. */
export const show = (id) => {
  const card = projectCard(id);
  const said = SAID[id];
  return {
    id,
    label: [said.labelKo || card.titleKo, said.labelEn || card.titleEn],
    name: [said.nameKo || card.titleKo, said.nameEn || card.titleEn],
    text: [said.ko, said.en],
    steps: said.steps
  };
};
