// Layout of the 3D circuit on the overview page: Shanghai International Circuit.
//
// Track outline: the Shanghai International Circuit line of bacinger/f1-circuits (cn-2004.geojson,
// MIT License), converted from longitude/latitude to metres around 31.3407 N, 121.2214 E
// (x = east, z = south). The list starts on the start line, about 295 m before Turn 1 on the main
// straight, and runs clockwise like the race.

/** Centre line of the closed track in metres: [x (east), z (south)]. */
export const TRACK_POINTS = [
  [-92.9, 378.6], [-287.5, 424.8], [-379.7, 447.9], [-396.5, 449.4], [-416.8, 449.4], [-434.8, 443.7],
  [-447.2, 438.4], [-463.5, 428.0], [-475.3, 417.4], [-484.3, 405.4], [-491.0, 391.3], [-496.6, 377.1],
  [-497.2, 361.9], [-496.6, 344.6], [-494.4, 331.5], [-490.5, 318.9], [-483.2, 307.9], [-473.0, 298.4],
  [-450.5, 288.6], [-429.7, 288.6], [-413.5, 294.8], [-406.7, 302.1], [-402.2, 310.0], [-401.7, 321.0],
  [-405.0, 336.7], [-411.7, 360.3], [-413.5, 370.3], [-409.5, 380.3], [-400.0, 390.7], [-383.6, 397.0],
  [-365.7, 393.3], [-356.1, 387.1], [-349.9, 376.6], [-344.3, 366.1], [-338.7, 351.9], [-335.3, 336.3],
  [-334.2, 318.4], [-337.0, 303.2], [-346.0, 286.4], [-352.2, 276.0], [-370.7, 253.4], [-420.2, 200.5],
  [-458.4, 150.7], [-489.9, 116.6], [-529.2, 72.1], [-541.6, 51.0], [-547.3, 35.9], [-587.7, -83.1],
  [-600.6, -118.8], [-611.8, -153.9], [-612.4, -162.8], [-607.4, -170.1], [-597.2, -174.4], [-579.8, -171.1],
  [-561.8, -159.1], [-546.7, -146.6], [-531.5, -130.3], [-510.1, -108.3], [-491.6, -81.1], [-458.9, -23.9],
  [-415.2, 53.2], [-401.1, 74.6], [-387.1, 91.4], [-371.3, 106.6], [-352.8, 116.6], [-333.0, 124.0],
  [-312.8, 128.1], [-289.2, 128.1], [-268.4, 124.0], [-248.2, 116.6], [-228.0, 104.0], [-208.8, 88.3],
  [-193.7, 70.5], [-177.4, 35.4], [-152.1, -18.1], [-141.4, -34.4], [-130.2, -45.4], [-116.1, -53.7],
  [-95.3, -62.7], [-75.6, -64.3], [-58.7, -62.7], [-43.5, -56.9], [-30.1, -48.0], [-20.6, -40.1],
  [-12.1, -30.7], [29.5, 50.0], [39.7, 61.0], [52.0, 64.7], [63.8, 62.6], [74.5, 58.4],
  [116.1, 3.3], [121.7, -7.7], [121.7, -17.6], [118.3, -27.6], [16.6, -200.5], [-47.0, -303.2],
  [-116.7, -418.5], [-126.2, -421.7], [-135.8, -419.1], [-144.8, -411.2], [-155.4, -399.2], [-165.6, -386.6],
  [-175.1, -380.3], [-186.9, -376.6], [-199.3, -378.7], [-211.6, -389.7], [-226.3, -406.0], [-233.6, -419.1],
  [-238.0, -431.1], [-240.3, -449.0], [-239.2, -465.2], [-236.3, -480.9], [-231.3, -495.6], [-217.8, -513.4],
  [-204.9, -523.4], [-186.9, -531.3], [-167.8, -535.4], [-152.6, -537.0], [-134.1, -536.0], [-109.9, -530.2],
  [-94.2, -523.4], [-77.8, -514.5], [-55.4, -493.5], [-35.7, -465.7], [177.9, -138.7], [311.2, 62.6],
  [380.3, 167.5], [441.0, 262.3], [521.3, 382.3], [607.4, 508.2], [612.4, 519.2], [611.8, 529.6],
  [604.5, 537.0], [592.8, 536.0], [568.5, 524.4], [554.5, 514.4], [538.8, 502.9], [374.1, 278.0],
  [366.8, 273.9], [353.3, 272.8], [147.0, 321.6]
];

/** Track width in metres. */
export const TRACK_WIDTH = 15;

/**
 * Where each project's sector starts, as a fraction of the lap from the start line. Each start
 * is a bridge over a straight. Index i belongs to PROJECT_ORDER[i].
 * Turn 4-5, Turn 6-7, Turn 10-11, the back straight twice, Turn 15-16.
 */
export const SECTOR_STARTS = [0.1836, 0.29, 0.4809, 0.6645, 0.7673, 0.8774];

/** Corner apexes as fractions of the lap, for the telemetry's location line. */
export const CORNERS = [
  ['Turn 1', 0.0951], ['Turn 2', 0.1118], ['Turn 3', 0.1252], ['Turn 4', 0.1376], ['Turn 5', 0.2096], ['Turn 6', 0.2555],
  ['Turn 7', 0.3268], ['Turn 8', 0.3953], ['Turn 9', 0.432], ['Turn 10', 0.4537], ['Turn 11', 0.5412], ['Turn 12', 0.5572],
  ['Turn 13', 0.5822], ['Turn 14', 0.8456], ['Turn 15', 0.8614], ['Turn 16', 0.9126]
];

/** Named straights as [name, from, to] fractions of the lap. */
export const STRAIGHTS = [
  ['Main Straight', 0.9178, 1], ['Main Straight', 0, 0.0541], ['Back Straight', 0.6265, 0.8407]
];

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
