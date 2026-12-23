// The data quality checker's four criteria, on the record of one goal: a header from a corner that is stopped
// on the line. The scene is made in 3D (see render-src/replay/corner.py), and four mistakes are in its record.
import side from '../../assets/video/replay/corner-side.mp4';
import line from '../../assets/video/replay/corner-line.mp4';
import top from '../../assets/video/replay/corner-top.mp4';
import poster from '../../assets/video/replay/corner-poster.webp';
import sideTouch from '../../assets/video/replay/corner-side-touch.webp';
import sideShot from '../../assets/video/replay/corner-side-shot.webp';
import lineTouch from '../../assets/video/replay/corner-line-touch.webp';
import lineShot from '../../assets/video/replay/corner-line-shot.webp';
import topTouch from '../../assets/video/replay/corner-top-touch.webp';
import topShot from '../../assets/video/replay/corner-top-shot.webp';
import scene from './goalLine.json';
import { arrow, label, line3d, project } from './replayDrawing';

const EDGE = 0.06; // the far edge of the goal line, in metres; the posts are as wide as the line
const R = 0.11; // the ball
const BALL = scene.shotAt.ball;
/** By how much the ball is short of being over the line as a whole. */
const SHORT = Math.round((EDGE - (BALL[1] - R)) * 100);
const CAMS = ['side', 'line', 'top'];
// where the labels go in each camera's picture (1600 by 900), clear of the players and the ball
const PLACES = {
  side: { scorer: [840, 110], agree: [420, 300], valid: [1380, 150], match: [225, 500] },
  line: { scorer: [1090, 230], agree: [170, 372], valid: [240, 120], match: [1060, 560] },
  top: { scorer: [640, 610], agree: [1180, 600], valid: [1430, 700], match: [420, 420] }
};
// how far along the corner's flight its label points, where the camera sees that
const NAMED = { side: 7, line: 15, top: 15 };

const header = (cam) => {
  const place = PLACES[cam];
  const at = project(scene.view[cam].touch);
  const head = ([x, y, z]) => at([x, y, z + 0.12]);
  const way = scene.corner;
  return {
    shapes: [{ kind: 'pass', d: line3d(at, [...way].reverse()) }],
    tags: [
      label('scorer', '득점자 비어 있음', 'No scorer', place.scorer, head(scene.touchAt.head.nine)),
      label('agree', '5번 퇴장으로 기록', 'Number 5: sent off', place.agree, head(scene.touchAt.head.four)),
      label('valid', '코너킥 좌표 1.03', 'Corner at 1.03', place.valid, at(way[NAMED[cam]]))
    ]
  };
};
const stopped = (cam, small) => {
  const place = PLACES[cam];
  const at = project(scene.view[cam].shot);
  const on = (x, z = 0) => [x, EDGE, z];
  const bx = BALL[0];
  return {
    shapes: [
      { kind: 'plane', d: `${line3d(at, [on(bx - 0.75), on(bx + 0.75), on(bx + 0.75, 0.62), on(bx - 0.75, 0.62)])}Z` },
      { kind: 'goal-line', d: line3d(at, [on(bx - 0.75), on(bx + 0.75)]) },
      { kind: 'strike', d: line3d(at, scene.header) },
      { kind: 'strike-head', d: arrow(at, scene.header.at(-2), scene.header.at(-1), small ? 60 : 34) }
    ],
    tags: [label('match', `골라인에 ${SHORT}cm 걸림`, `${SHORT} cm still on the line`, place.match, at(BALL))]
  };
};
const drawn = (make, cuts) => {
  const [large, small] = [false, true].map((s) => Object.fromEntries(CAMS.map((c) => [c, make(c, s)])));
  return Object.assign((cam, onPhone) => (onPhone ? small : large)[cam], { cut: cuts });
};

export const goalLine = {
  id: 'goal-line',
  projectId: 'entry-data-quality-guard',
  tabKo: '데이터 품질 검증 도구',
  tabEn: 'Data quality checker',
  titleKo: '골로 적힌 코너킥 헤더',
  titleEn: 'A header from a corner, down as a goal',
  textKo: '경기 한 판의 값 수백 개가 빠짐없이, 모순 없이 쌓였는지 클릭 한 번으로 확인하는 도구입니다. 이 골의 기록에 오류 네 건을 넣었습니다.',
  textEn: 'One click checks that the hundreds of values in a match are complete and do not contradict each other. The record of this goal has four mistakes in it.',
  altKo: '코너킥이 올라오고, 빨강 9번이 골문 앞으로 달려 들어갑니다.',
  altEn: 'A corner comes in and red number 9 runs in front of goal.',
  noteKo: '3D로 연출한 장면',
  noteEn: 'A scene made in 3D',
  fps: 25,
  frames: scene.times.length,
  times: scene.times,
  poster,
  cams: [
    { id: 'side', ko: '측면', en: 'Side', src: side },
    { id: 'line', ko: '골라인', en: 'Goal line', src: line },
    { id: 'top', ko: '위', en: 'Above', src: top }
  ],
  marks: [
    {
      frame: scene.touch,
      hold: true,
      ko: '헤더',
      en: 'Header',
      sayKo: '이 헤더의 기록에서 오류 세 건을 찾았습니다.',
      sayEn: 'Three mistakes in the record of this header.',
      draw: drawn(header, { side: sideTouch, line: lineTouch, top: topTouch })
    },
    {
      frame: scene.shot,
      hold: true,
      ko: '골라인',
      en: 'Goal line',
      sayKo: '공이 골라인을 다 넘지 않았는데 골로 적혀 있습니다. 오류는 모두 네 건입니다.',
      sayEn: 'Not the whole ball is over the line, yet it is down as a goal: four mistakes in all.',
      draw: drawn(stopped, { side: sideShot, line: lineShot, top: topShot })
    }
  ],
  checks: [
    { key: 'whole', mark: 0, bad: true, ko: '완전성', en: 'Complete', textKo: '골 기록은 있는데 득점자가 비어 있습니다.', textEn: 'There is a goal, but no scorer.' },
    { key: 'valid', mark: 0, bad: true, ko: '유효성', en: 'Valid', textKo: '코너킥 좌표가 1.03입니다. 0과 1 사이여야 합니다.', textEn: 'The corner’s place is 1.03, outside 0 to 1.' },
    { key: 'match', mark: 1, bad: true, ko: '정합성', en: 'Matching', textKo: '골로 적혔는데 공이 골라인을 넘지 않았습니다.', textEn: 'Down as a goal, but short of the line.' },
    { key: 'agree', mark: 0, bad: true, ko: '일관성', en: 'Consistent', textKo: '빨강 기록은 남색 5번 퇴장, 남색 기록은 출전입니다.', textEn: 'Red’s record: Navy 5 is off. Navy’s: still on.' }
  ]
};
