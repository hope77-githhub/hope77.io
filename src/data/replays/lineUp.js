// BoostLab's predictions for one line-up, over eleven players made in 3D who stand in their places: what was
// said before the announcement, and what came of it (see render-src/replay/lineup.py).
import high from '../../assets/video/replay/lineup-high.mp4';
import poster from '../../assets/video/replay/lineup-poster.webp';
import scene from './lineUp.json';
import { BOOSTS, BOOST_ROUND } from './boosts';
import { project } from './replayDrawing';

const signed = (n) => (n > 0 ? `+${n}` : `${n}`);
/** A number with the particle its last syllable takes: 113으로, 114로. */
const toward = (n) => `${n}${[0, 3, 6].includes(n % 10) ? '으로' : '로'}`;
const all = Object.values(BOOSTS).filter(Boolean);
const rising = all.filter((b) => b.up > 0).length;
const held = all.filter((b) => b.hit).length;
const nameKo = (man) => (man === 1 ? '골키퍼 1번' : `${man}번`);
const nameEn = (man) => (man === 1 ? 'Goalkeeper 1' : `Number ${man}`);

/** One label over every player's head. */
const over = (moment, told) => {
  const at = project(scene.view.high[moment]);
  return {
    shapes: [],
    tags: Object.entries(scene.men).map(([n, spot]) => {
      const b = BOOSTS[n];
      const man = Number(n);
      const [x, y] = at(spot);
      const none = { ko: '없음', en: 'None' };
      const value = !b ? none : told ? { ko: signed(b.got), en: signed(b.got) } : { ko: signed(b.up), en: signed(b.up) };
      return {
        kind: 'man',
        key: `man${n}`,
        man,
        tone: !b ? 'none' : told ? (b.hit ? 'hit' : 'miss') : b.up > 0 ? 'up' : 'flat',
        ...value,
        moreKo: !b ? '' : told ? (b.hit ? '적중' : '빗나감') : `${b.odds}%`,
        moreEn: !b ? '' : told ? (b.hit ? 'hit' : 'miss') : `${b.odds}%`,
        at: [x, y],
        lead: ''
      };
    })
  };
};
const [said, came] = [over('touch', false), over('shot', true)];

export const lineUp = {
  id: 'line-up',
  projectId: 'log-entry-fco-liveboost',
  tabKo: '부스트랩',
  tabEn: 'BoostLab',
  titleKo: '발표 전에 예측한 능력치 변화',
  titleEn: 'Rating changes, predicted before the announcement',
  textKo: '라운드마다 바뀌는 FC온라인 챔스 카드의 능력치를 예측하는 서비스입니다. 화면은 16강 리버풀 선발의 예측입니다.',
  textEn: 'Predicts how FC Online’s Champions League cards change every round. On the screen: Liverpool’s eleven in the round of 16.',
  altKo: '빨강 유니폼을 입은 선수 11명이 야간 경기장에 4-2-3-1 대형으로 서 있습니다.',
  altEn: 'Eleven players in red stand on a floodlit pitch in a 4-2-3-1.',
  noteKo: '3D로 연출한 장면',
  noteEn: 'A scene made in 3D',
  fps: 25,
  frames: scene.shot + 1,
  poster,
  cams: [{ id: 'high', ko: '전체', en: 'All', src: high }],
  marks: [
    {
      frame: scene.touch,
      hold: true,
      ko: '예측',
      en: 'Prediction',
      sayKo: '선수를 누르면 그 선수의 예측이 나옵니다.',
      sayEn: 'Press a player to read his prediction.',
      score: { n: rising, of: all.length, ko: '오를 것으로 예측한 선수입니다.', en: 'were predicted to rise.' },
      draw: () => said
    },
    {
      frame: scene.shot,
      hold: true,
      ko: '발표',
      en: 'Announced',
      sayKo: '선수를 누르면 예측과 발표를 비교합니다.',
      sayEn: 'Press a player to compare the two.',
      score: {
        n: held,
        of: all.length,
        ko: `발표가 예측 범위에 든 선수입니다. 라운드 전체로는 ${BOOST_ROUND.of}명 중 ${BOOST_ROUND.hit}명입니다.`,
        en: `fell within the predicted range. Over the whole round it was ${BOOST_ROUND.hit} of ${BOOST_ROUND.of}.`
      },
      draw: () => came
    }
  ],
  /** What is said about one player at the first moment, or at the second. */
  tell: (man, second) => {
    const b = BOOSTS[man];
    if (!b) return { ko: `${nameKo(man)}은 예측이 없는 선수입니다.`, en: `${nameEn(man)} had no prediction.` };
    if (second) return { ko: `${nameKo(man)}은 ${b.was + b.low}에서 ${b.was + b.high} 사이로 예측했고, 발표는 ${b.was + b.got}입니다.`, en: `${nameEn(man)}: predicted ${b.was + b.low} to ${b.was + b.high}, announced ${b.was + b.got}.` };
    return { ko: `${nameKo(man)}은 ${b.was}에서 ${toward(b.was + b.up)} 예측했습니다. 오를 확률은 ${b.odds}%입니다.`, en: `${nameEn(man)}: ${b.was}, predicted ${b.was + b.up}, with a ${b.odds}% chance to rise.` };
  }
};
