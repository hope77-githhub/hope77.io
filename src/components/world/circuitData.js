// Layout of the 3D "data circuit" on the overview page.
// The circuit is drawn in world units; the telemetry treats one lap as LAP_METERS.

/** Control points of the closed track (x, elevation, z). The car runs in this order. */
export const TRACK_POINTS = [
  [-70, 0, 42], [-20, 0, 44], [30, 0, 44], [72, 0, 40],      // main straight
  [92, 0, 24], [88, 1.5, 4], [66, 3, -4],                     // turns 1-2
  [50, 4, -22], [62, 4.5, -42], [88, 4, -52],                 // esses
  [104, 3, -72], [92, 2, -92], [66, 1.5, -94],                // hairpin
  [34, 1, -78], [-6, 0.5, -60], [-40, 0.5, -52],              // back straight
  [-58, 1, -66], [-82, 1.5, -58], [-96, 1, -30],              // chicane, long left
  [-98, 0.5, 4], [-88, 0, 30]                                 // last corner
];

export const TRACK_WIDTH = 8;
export const LAP_METERS = 4800;

/**
 * Where each project's sector starts, as a fraction of the lap from the start line.
 * Index i belongs to PROJECT_ORDER[i], so the most important project comes first.
 */
export const SECTOR_STARTS = [0.035, 0.2, 0.36, 0.52, 0.68, 0.84];

/** Buildings around the circuit. Each opens a part of the old overview page. */
export const STATIONS = [
  {
    id: 'career',
    tag: 'PIT BUILDING',
    icon: 'fas fa-building',
    labelKo: '경력 · 연구',
    labelEn: 'Career & Research'
  },
  {
    id: 'pitwall',
    tag: 'PIT WALL',
    icon: 'fas fa-desktop',
    labelKo: '피트월 콘솔',
    labelEn: 'Pit Wall console'
  },
  {
    id: 'certs',
    tag: 'PODIUM',
    icon: 'fas fa-award',
    labelKo: '자격증',
    labelEn: 'Certifications'
  },
  {
    id: 'principles',
    tag: 'TEAM RADIO',
    icon: 'fas fa-tower-broadcast',
    labelKo: '일하는 방식',
    labelEn: 'How I Work'
  },
  {
    id: 'paddock',
    tag: 'PADDOCK',
    icon: 'fas fa-gamepad',
    labelKo: '패독 라운지',
    labelEn: 'Paddock Lounge'
  }
];
