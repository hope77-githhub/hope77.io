// The new trait's four conditions, on a move from the proposal's own list of uses: a striker with his back to
// goal heels the ball to a runner, who shoots first time. The scene is made in 3D (see render-src/replay).
import front from '../../assets/video/replay/linker-front.mp4';
import goal from '../../assets/video/replay/linker-goal.mp4';
import top from '../../assets/video/replay/linker-top.mp4';
import poster from '../../assets/video/replay/linker-poster.webp';
import frontTouch from '../../assets/video/replay/linker-front-touch.webp';
import frontShot from '../../assets/video/replay/linker-front-shot.webp';
import goalTouch from '../../assets/video/replay/linker-goal-touch.webp';
import goalShot from '../../assets/video/replay/linker-goal-shot.webp';
import topTouch from '../../assets/video/replay/linker-top-touch.webp';
import topShot from '../../assets/video/replay/linker-top-shot.webp';
import scene from './blindLinker.json';
import { arrow, label, line3d, project, sector, spoke, turn } from './replayDrawing';

const LIMIT = 60; // how far from straight away from the goal the body may be turned, in degrees
const REAR = 1.8; // metres: how large the half circle behind him is drawn
const STANCE = 1.25;
const { touchAt } = scene;
const AWAY = [0, -1]; // straight away from the goal
const FACE = [touchAt.face[0], touchAt.face[1]];
const BACK = [-FACE[0], -FACE[1]];
const NAMED = { front: 8, goal: 2, top: 4 }; // the place on the pass its label points at, in the open
/** How far he is turned from straight away from the goal. */
const TURNED = Math.round((Math.acos(FACE[0] * AWAY[0] + FACE[1] * AWAY[1]) * 180) / Math.PI);
const LATER = scene.times[scene.shot] - scene.times[scene.touch];
const CAMS = ['front', 'goal', 'top'];
const PASS = scene.pass.map(([x, y]) => [x, y, 0]); // on the grass
// where the labels go in each camera's picture (1600 by 900), clear of the players and the ball
const PLACES = {
  front: { stance: [235, 640], rear: [1294, 728], pass: [755, 674] },
  goal: { stance: [690, 650], rear: [1450, 680], pass: [1075, 745] },
  top: { stance: [370, 712], rear: [320, 470], pass: [830, 550] }
};
// on a phone the labels are larger beside the players, and the foot of the picture is free
const SMALL = {
  front: { stance: [200, 835], rear: [1294, 835] },
  goal: { stance: [560, 650], rear: [1450, 840], pass: [1150, 810] },
  top: { stance: [180, 800], rear: [110, 400], pass: [900, 560] }
};

const touch = (cam, small) => {
  const place = small ? { ...PLACES[cam], ...SMALL[cam] } : PLACES[cam];
  const at = project(scene.view[cam].touch);
  const feet = touchAt.nine;
  const on = ([x, y], far) => at([feet[0] + x * far, feet[1] + y * far, 0]);
  const goal = cam === 'goal'; // from there the ball hides the line he faces along
  return {
    shapes: [
      { kind: 'rear', d: sector(at, feet, BACK, 90, REAR) },
      { kind: 'stance', d: sector(at, feet, AWAY, LIMIT, STANCE) },
      { kind: 'facing', d: spoke(at, feet, FACE, STANCE) },
      { kind: 'pass', d: line3d(at, PASS) },
      { kind: 'pass-head', d: arrow(at, PASS.at(-2), PASS.at(-1), small ? 60 : 34) }
    ],
    tags: [
      label('stance', `등진 각도 ${TURNED}°`, `Turned ${TURNED}°`, place.stance, goal ? on(turn(AWAY, 45), STANCE * 0.9) : on(FACE, STANCE)),
      label('rear', '등 뒤 180° 반원', '180° behind him', place.rear, on(turn(BACK, cam === 'front' ? -80 : 55), REAR))
    ]
  };
};
const shot = (cam, small) => {
  const place = small ? { ...PLACES[cam], ...SMALL[cam] } : PLACES[cam];
  const at = project(scene.view[cam].shot);
  return {
    shapes: [
      { kind: 'pass', d: line3d(at, PASS) },
      { kind: 'strike', d: line3d(at, scene.strike) },
      { kind: 'strike-head', d: arrow(at, scene.strike.at(-2), scene.strike.at(-1), small ? 60 : 34) }
    ],
    tags: [label('pass', '힐패스', 'Heel pass', place.pass, at(PASS[NAMED[cam]]))]
  };
};
const drawn = (make, cuts) => {
  const [large, small] = [false, true].map((s) => Object.fromEntries(CAMS.map((c) => [c, make(c, s)])));
  return Object.assign((cam, onPhone) => (onPhone ? small : large)[cam], { cut: cuts });
};

export const blindLinker = {
  id: 'blind-linker',
  projectId: 'log-entry-fco-trait',
  tabKo: '신규 특성 제안',
  tabEn: 'New trait proposal',
  titleKo: '블라인드 링커가 발동하는 순간',
  titleEn: 'The moment Blind Linker fires',
  textKo: '등진 채 등 뒤로 보내는 원터치 힐패스를 살리는 특성입니다. 네\u00a0조건이 모두 맞아야 발동합니다.',
  textEn: 'A trait for one-touch heel passes sent behind you with your back to goal. All four conditions have to hold.',
  altKo: '빨강 9번이 골문을 등지고 서 있고, 남색 4번이 바로 뒤에 붙어 있습니다.',
  altEn: 'Red number 9 stands with his back to goal, navy number 4 right behind him.',
  noteKo: '3D로 연출한 장면',
  noteEn: 'A scene made in 3D',
  fps: 25,
  frames: scene.times.length,
  times: scene.times,
  poster,
  cams: [
    { id: 'front', ko: '정면', en: 'Front', src: front },
    { id: 'goal', ko: '골문 쪽', en: 'From goal', src: goal },
    { id: 'top', ko: '위', en: 'Above', src: top }
  ],
  marks: [
    {
      frame: scene.touch,
      hold: true,
      ko: '힐패스',
      en: 'Heel pass',
      sayKo: '네 조건이 모두 맞았습니다. 특성이 발동합니다.',
      sayEn: 'All four conditions hold. The trait fires.',
      draw: drawn(touch, { front: frontTouch, goal: goalTouch, top: topTouch })
    },
    {
      frame: scene.shot,
      ko: '슈팅',
      en: 'Shot',
      sayKo: `${LATER.toFixed(2)}초 뒤, 침투한 10번이 바로 슈팅합니다.`,
      sayEn: `${LATER.toFixed(2)} seconds later number 10 shoots first time.`,
      draw: drawn(shot, { front: frontShot, goal: goalShot, top: topShot })
    }
  ],
  checks: [
    { key: 'stance', ko: '등진 상태', en: 'Stance', textKo: `골문 반대쪽에서 ${TURNED}°입니다. ${LIMIT}°까지 됩니다.`, textEn: `Turned ${TURNED}° from straight away; up to ${LIMIT}° counts.` },
    { key: 'direct', ko: '다이렉트', en: 'Direct', textKo: '퍼스트 터치 없이 바로 찼습니다.', textEn: 'Played without a first touch.' },
    { key: 'input', ko: '입력', en: 'Input', textKo: 'C+S, 땅볼 플레어 패스입니다.', textEn: 'C+S, a flair pass along the ground.' },
    { key: 'rear', ko: '방향', en: 'Direction', textKo: '등 뒤 180° 반원 안으로 보냈습니다.', textEn: 'Into the 180° half circle behind him.' }
  ]
};
