// Layout of the 3D circuit on the overview page: Silverstone.
//
// Track outline: the Silverstone Circuit line of bacinger/f1-circuits (gb-1948.geojson, MIT
// License), converted from longitude/latitude to metres around 52.0712 N, 1.0168 W
// (x = east, z = south). The list starts on the start line, 45% along the Hamilton Straight
// between Club and Abbey, and runs clockwise like the race.

/** Centre line of the closed track in metres: [x (east), z (south)]. */
export const TRACK_POINTS = [
  [-389, 237.9], [-266, 78.6], [-215.7, 14.5], [-205.3, 2.4], [-187, -9.5], [-165.2, -14.7],
  [-147.3, -15.3], [-122.6, -13.2], [-53.8, -2.8], [-31.1, -0.1], [-7.6, 0.9], [19.2, -2.8],
  [43.5, -9], [65.3, -21], [207.9, -133.5], [217.2, -139.7], [228.5, -145.5], [240.2, -146.6],
  [249.1, -143.4], [257.3, -136.1], [262.1, -127.8], [286.4, -43.3], [293.8, -31.4], [303.8, -24.1],
  [315.6, -23.5], [328.6, -29.3], [336.7, -39.7], [341.9, -50.6], [352.1, -78.3], [360.1, -101.7],
  [366.2, -124.7], [369.4, -147], [371.5, -170.6], [369.8, -195], [365, -205.9], [352.5, -220],
  [-109.7, -638.9], [-122.2, -646.8], [-139.7, -655.6], [-161.1, -658.7], [-183.4, -656.2], [-206, -645.2],
  [-214.2, -635.3], [-219.9, -620.7], [-229.2, -544.6], [-234.4, -529], [-245.7, -516.4], [-262.8, -508.2],
  [-281.4, -505.5], [-302, -510.8], [-316.6, -520.6], [-325.5, -532.1], [-332.4, -545.6], [-333.6, -560.2],
  [-330.8, -575.9], [-319.5, -601.4], [-260, -718.6], [-240.9, -741.1], [-222.2, -759.9], [-195.5, -782.7],
  [-173.7, -797.9], [-146.1, -809.4], [-122.2, -817.1], [-71.6, -823.4], [99.3, -839], [286, -855.1],
  [319.2, -853.1], [344.7, -844.7], [361.4, -833.8], [381.2, -810.9], [393.7, -784.8], [403.9, -752],
  [418.1, -696.3], [432.7, -641.6], [441.1, -581.1], [444.8, -543.1], [449.6, -450.9], [451.7, -372.2],
  [454.9, -341.5], [466.7, -312.7], [488.9, -272.6], [498.3, -249.7], [497.9, -232.5], [493.8, -212.2],
  [462.2, -129.3], [460.2, -95.9], [465, -72.1], [476.4, -51.7], [507.6, -8.5], [514.8, 11.4],
  [515.7, 34.8], [510.4, 56.2], [491.4, 79.6], [467.1, 96.8], [433.8, 116.1], [408, 131.2],
  [389.7, 148.9], [368.7, 183.8], [327.4, 260.9], [100.1, 676.2], [25.6, 791.4], [4.5, 819.5],
  [-12.5, 834.6], [-32.3, 844.5], [-53, 849.7], [-72, 848.2], [-93.1, 843.4], [-110.9, 835.7],
  [-126.7, 823.2], [-140.1, 803.3], [-144.1, 795.6], [-164.4, 751.8], [-187, 712.7], [-211.3, 680.4],
  [-227.9, 660.6], [-246.5, 640.2], [-279.4, 606.9], [-352.7, 519.9], [-360, 515.2], [-370.1, 514.1],
  [-380.2, 518.9], [-411, 546.5], [-421.5, 550.2], [-432, 549.1], [-440.9, 545.4], [-453.5, 533.5],
  [-466.9, 519.9], [-483.5, 498], [-495.6, 474.5], [-504.2, 450.6], [-511.4, 423.5], [-512.2, 412.5],
  [-510.2, 401.6], [-504.2, 391.2], [-489.6, 368.2]
];

/** Track width in metres. */
export const TRACK_WIDTH = 15;

/**
 * Where each project's sector starts, as a fraction of the lap from the start line. Each start
 * is a bridge over a straight. Index i belongs to PROJECT_ORDER[i].
 * Farm-Village, Wellington Straight, National Straight, Copse-Maggotts, Hangar Straight, Vale.
 */
export const SECTOR_STARTS = [0.1158, 0.2636, 0.4509, 0.5602, 0.7597, 0.8968];

/** Corner apexes as fractions of the lap, for the telemetry's location line. */
export const CORNERS = [
  ['Abbey', 0.0547], ['Farm', 0.0945], ['Village', 0.1358], ['The Loop', 0.1624], ['Aintree', 0.1945],
  ['Brooklands', 0.3196], ['Luffield', 0.354], ['Woodcote', 0.4076], ['Copse', 0.5111], ['Maggotts', 0.5979],
  ['Becketts', 0.6426], ['Chapel', 0.6712], ['Stowe', 0.8408], ['Vale', 0.9226], ['Club', 0.9478]
];

/** Named straights as [name, from, to] fractions of the lap. */
export const STRAIGHTS = [
  ['Hamilton Straight', 0.9719, 1], ['Hamilton Straight', 0, 0.034], ['Wellington Straight', 0.2, 0.306],
  ['National Straight', 0.4362, 0.4655], ['Hangar Straight', 0.7044, 0.8001]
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
