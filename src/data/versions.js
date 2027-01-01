// Projects that were made over, and how they looked before. A room in the home shows such a project twice: how it was on the wall to
// the left, and how it is now straight ahead (components/landing/walk/ThenStop.jsx). To show another project like that it is
// enough to give it an entry here, with up to three pictures of how it was: its room then gets the frame, the stop before it and the
// label by itself.
import universe from '../assets/images/skills/01_universe.webp';
import ask from '../assets/images/skills/02_ask.webp';
import planet from '../assets/images/skills/03_skill.webp';

export const BEFORE = {
  'log-entry-skill-collection': {
    name: ['예전 모습: 3D 우주', 'Before: a 3D universe'],
    steps: [
      {
        key: 'whole',
        name: ['전체 화면', 'The whole'],
        text: ['첫 버전은 우주였습니다. 저장소는 은하, 스킬은 행성이었습니다.', 'The first version was a universe: repositories were galaxies, and skills were planets.'],
        picture: universe
      },
      {
        key: 'ask',
        name: ['찾기', 'Search'],
        text: ['하고 싶은 일을 적으면 맞는 행성으로 안내했습니다.', 'Typing what you want to do led you to the right planet.'],
        picture: ask
      },
      {
        key: 'one',
        name: ['스킬 하나', 'One skill'],
        text: ['탐사선이 행성을 돌며 일하는 순서를 보여 줬습니다.', 'A probe circled the planet and showed how the skill works, step by step.'],
        picture: planet
      }
    ]
  }
};
