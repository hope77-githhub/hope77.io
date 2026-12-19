// Things in the garage that open the rest of the portfolio. Each one moves when it is clicked.

/** Things in the garage with a label: the wall of project screens, the helmet, the pit wall stand, the run-plan board, the trophy cabinet, the radio and the sim rig. */
export const STATIONS = [
  {
    id: 'projects',
    tag: 'PROJECTS',
    icon: 'fas fa-display',
    // not just "Projects": the top bar's Projects tab is the projects page, this is the screens in the room
    labelKo: '프로젝트 화면',
    labelEn: 'Project screens'
  },
  {
    id: 'profile',
    tag: 'HELMET',
    icon: 'fas fa-helmet-safety',
    labelKo: '프로필',
    labelEn: 'Profile'
  },
  {
    id: 'pitwall',
    tag: 'PIT WALL',
    icon: 'fas fa-desktop',
    labelKo: '피트월 콘솔',
    labelEn: 'Pit Wall console'
  },
  {
    id: 'career',
    tag: 'RUN PLAN',
    icon: 'fas fa-clipboard-list',
    labelKo: '경력 · 연구',
    labelEn: 'Career & Research'
  },
  {
    id: 'certs',
    tag: 'TROPHIES',
    icon: 'fas fa-trophy',
    labelKo: '자격증',
    labelEn: 'Certifications'
  },
  {
    id: 'principles',
    tag: 'TEAM RADIO',
    icon: 'fas fa-headset',
    labelKo: '일하는 방식',
    labelEn: 'How I Work'
  },
  {
    id: 'paddock',
    tag: 'SIM RIG',
    icon: 'fas fa-gamepad',
    labelKo: '패독 라운지',
    labelEn: 'Paddock Lounge'
  }
];
