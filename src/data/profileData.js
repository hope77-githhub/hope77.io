import { PROJECT_CARDS } from './projects';

// Profile, certifications and working principles shown on the overview page.

export const PROFILE = {
  nameKo: '장자훈',
  nameEn: 'Jahoon Jang',
  handle: 'hope77',
  roleKo: '문제 해결사 · 자동화 도구 개발자',
  roleEn: 'Problem Solver · Automation Tool Builder',
  currentKo: 'EA 코리아',
  currentEn: 'EA Korea',
  currentSince: '2025.11 –',
  introKo: '반복 작업을 자동화해 업무 효율을 80% 높이고, 숨은 엣지 케이스를 먼저 찾습니다.',
  introEn: 'I automate repetitive work to raise efficiency by 80% and find the edge cases people tend to miss, faster.',
  email: 'bijabi99@gmail.com',
  github: 'https://github.com/hope77-githhub',
  githubLabel: 'github.com/hope77-githhub'
};

export const PROFILE_STATS = [
  { value: String(PROJECT_CARDS.length), unitKo: '개', unitEn: '', labelKo: '프로젝트', labelEn: 'Projects' },
  { value: '1', unitKo: '편', unitEn: '', labelKo: 'arXiv 논문 (2저자)', labelEn: 'arXiv paper (2nd author)' },
  { value: '4', unitKo: '개', unitEn: '', labelKo: '국가 · 공인 자격', labelEn: 'Certifications' },
  // LCK Academy Series: 2 wins + 4 runner-ups (historyData.js)
  { value: '6', unitKo: '회', unitEn: '', labelKo: 'e스포츠 대회 입상 (코치)', labelEn: 'eSports podiums (coach)' }
];

export const CERTIFICATIONS = [
  {
    nameKo: '정보처리기사',
    nameEn: 'Engineer Information Processing',
    date: '2026.12',
    issuerKo: '한국산업인력공단',
    issuerEn: 'HRD Korea',
    categoryKo: '국가기술자격',
    categoryEn: 'National',
    icon: 'fas fa-laptop-code'
  },
  {
    nameKo: '빅데이터분석기사',
    nameEn: 'Engineer Big Data Analytics',
    date: '2025.07',
    issuerKo: '한국데이터산업진흥원',
    issuerEn: 'Korea Data Agency',
    categoryKo: '국가기술자격',
    categoryEn: 'National',
    icon: 'fas fa-chart-line'
  },
  {
    nameKo: 'ADsP',
    nameEn: 'ADsP',
    subKo: '데이터분석 준전문가',
    subEn: 'Data Analytics Semi-Professional',
    date: '2025.06',
    issuerKo: '한국데이터산업진흥원',
    issuerEn: 'Korea Data Agency',
    categoryKo: '국가공인 민간자격',
    categoryEn: 'Accredited',
    icon: 'fas fa-database'
  },
  {
    nameKo: 'SQLD',
    nameEn: 'SQLD',
    subKo: 'SQL 개발자',
    subEn: 'SQL Developer',
    date: '2025.04',
    issuerKo: '한국데이터산업진흥원',
    issuerEn: 'Korea Data Agency',
    categoryKo: '국가공인 민간자격',
    categoryEn: 'Accredited',
    icon: 'fas fa-server'
  }
];

export const PRINCIPLES = [
  {
    icon: 'fas fa-circle-question',
    titleKo: '본질적 질문에서 시작',
    titleEn: 'Start From "Why?"',
    descKo: "당연한 것도 '왜?'라고 물으며 문제 해결을 시작합니다.",
    descEn: "I don't take things for granted; every solution starts with asking why."
  },
  {
    icon: 'fas fa-screwdriver-wrench',
    titleKo: '수작업 병목은 도구로',
    titleEn: 'Turn Bottlenecks Into Tools',
    descKo: '반복 수작업이 보이면 원클릭 도구를 직접 기획하고 만듭니다.',
    descEn: 'When I spot repetitive manual work, I design and build a one-click tool for it.'
  },
  {
    icon: 'fas fa-chart-simple',
    titleKo: '데이터로 검증',
    titleEn: 'Prove It With Data',
    descKo: '직감 대신 수치와 통계 검증으로 결과를 확인합니다.',
    descEn: 'I check results with numbers and statistical tests, not gut feeling.'
  },
  {
    icon: 'fas fa-cubes',
    titleKo: '오래가는 시스템',
    titleEn: 'Build Systems That Last',
    descKo: '임시방편 대신 자동 검증과 모듈 구조로 팀이 계속 쓰게 합니다.',
    descEn: 'Instead of one-off fixes, I build automated, modular tools a team can keep using.'
  }
];
