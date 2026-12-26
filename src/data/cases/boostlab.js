import fcoImg2 from '../../assets/images/fco/02_boost_pitch.png';
import fcoImg3 from '../../assets/images/fco/03_boost_team.png';
import fcoImg4 from '../../assets/images/fco/04_record_identity.png';
import fcoImg5 from '../../assets/images/fco/05_record_matchups.png';
import fcoImg6 from '../../assets/images/fco/06_record_improve.png';
import fcoImg7 from '../../assets/images/fco/07_record_shots.png';

// =========================================================================
// 5. 부스트랩 (BoostLab) — 예전 이름 FCO Live Boost Lab
//    예측 모델 · 학습 · 데이터 수집 방법은 공개하지 않음 (서비스 보호)
// =========================================================================
const boostlab = {
  id: 'log-entry-fco-liveboost',
  category: 'Game Data Service · Full-Stack',
  badgeTextKo: '운영 준비 완료 · 계속 개선 중',
  badgeTextEn: 'Launch-Ready · Improving',
  badgeType: 'info',
  titleKo: '부스트랩 (BoostLab) — FC온라인 챔스 라이브 부스트 예측 & 구단 운영 도우미',
  titleEn: 'BoostLab — FC Online Champions League Live Boost Predictions & Club Toolkit',
  tabLabelKo: '부스트랩',
  tabLabelEn: 'BoostLab',
  oneLinerKo: 'FC온라인 챔스 카드의 라이브 부스트 예측과 구단 운영을 돕는 웹 서비스입니다.',
  oneLinerEn: 'A web service that brings Live Boost predictions for FC Online Champions League cards, plus what players need to buy, upgrade, and spend, into five tabs.',
  // The three things to know first, shown under the name: what it does, then the fact behind it
  highlights: [
    {
      titleKo: '라이브 부스트 예측',
      titleEn: 'Live Boost predictions',
      textKo: '다음 라운드 상승 확률과 예측 OVR을 안내',
      textEn: 'The chance to rise and the predicted rating for the next round'
    },
    {
      titleKo: '구매와 강화 판단',
      titleEn: 'Buying and upgrading',
      textKo: '상품 가치, 강화 시도 수, 랭커 픽을 비교',
      textEn: 'Compares shop value, expected attempts and ranker picks'
    },
    {
      titleKo: '동시 접속 대응',
      titleEn: 'Built for many users',
      textKo: '40명이 함께 요청해도 초당 약 500건 처리',
      textEn: 'About 500 requests per second with 40 people at once'
    }
  ],
  roleKo: '개인 프로젝트 · 기획, 풀스택 개발(FastAPI · React), 여러 사람이 쓰는 서비스 설계 · 운영 준비',
  roleEn: 'Personal Project · Planning, Full-Stack Development (FastAPI · React), Multi-User Service Design & Launch Prep',
  roleItemsKo: ['개인 프로젝트', '기획', '풀스택 개발 (FastAPI · React)', '여러 사람이 쓰는 서비스 설계', '운영 준비'],
  roleItemsEn: ['Personal Project', 'Planning', 'Full-Stack Development (FastAPI · React)', 'Multi-User Service Design', 'Launch Prep'],
  noticeKo: '라이브 부스트 예측 방식(모델 · 학습 · 데이터 수집)은 서비스 보호를 위해 공개하지 않습니다.\n이 페이지는 서비스 기능과 운영 구조만 다룹니다.',
  noticeEn: 'How the Live Boost predictions work (model, training, data collection) is kept private to protect the service. This page covers only the features and how the service runs.',
  period: '2026.11 – 현재',
  periodEn: '2026.11 – Present',
  // Code technologies only (language, framework, core library or model); no build/test tools or techniques
  techStack: ['Python', 'FastAPI', 'React', 'TypeScript'],
  // What the project ran on: data sources and inputs
  dataUsedKo: ['넥슨 Open API 공식경기 기록', '데이터센터 랭커 · 카드 시세', '넥슨 확률 공시 · 공지'],
  dataUsedEn: ['Nexon Open API match records', 'Data Center rankers & card prices', 'Nexon odds disclosures & notices'],

  story: {
    problem: {
      headlineKo: '필요한 카드 · 강화 · 상점 정보가 흩어져 있거나 공개되지 않았습니다.',
      headlineEn: 'The card, upgrade, and shop information FC Online players need was scattered, or not published at all.',
      pointsKo: [
        '라이브 부스트(라부): 능력치가 라운드마다 바뀌지만, 기준이 비공개라 **감으로** 샀습니다.',
        '흩어진 정보: 확률표 · 랭커 스쿼드 · 내 전적을 보려면 **여러 사이트**를 오갔습니다.',
        '첫 버전의 한계: **여럿이 열면 느려졌고**, 한 명이 API 하루 한도를 다 쓸 수 있었습니다.'
      ],
      pointsEn: [
        'Live Boost: Champions League card ratings change every round with real-match form, but the rules are unpublished, so players **traded on a hunch**.',
        'Scattered info: upgrade and shop odds, ranker squads, and your own match records sat **on different sites**, so players had to jump between them.',
        'Single-user first version: it **slowed down when several people opened it**, and one person could use up the whole daily Nexon API quota.'
      ]
    },
    approach: {
      headlineKo: '유저의 결정마다 탭을 두고, 여럿이 쓰는 서비스로 다시 설계했습니다.',
      headlineEn: 'I gave each real decision its own tab, and redesigned the tool from the start as a service many people use at once.',
      pointsKo: [
        '결정마다 탭 하나: "어떤 카드가 오를까" 같은 질문 하나에 **탭 하나**가 답합니다.',
        '규칙은 파일로: 공지 · 확률표 숫자를 **출처 · 날짜**와 함께 두고 파일만 고칩니다.',
        '여럿이 쓰는 전제: 같은 화면은 **한 번만 계산**하고, 호출 한도는 사람마다 나눴습니다.'
      ],
      pointsEn: [
        'One tab per decision: each real question players ask, like "which card will rise" or "what is worth buying", gets **its own tab**.',
        'Rules in files: numbers from Nexon notices and odds tables live in files **with source and check date**, so a rule change means editing a file, not code.',
        'Built for many users: each screen is **computed once**, and calls to outside services are shared out per person so no one can block everyone else.'
      ]
    },
    method: {
      headlineKo: '공식 데이터와 공지만 쓰고, 같은 계산은 되풀이하지 않았습니다.',
      headlineEn: 'I used only public official data and notices, in a structure that never repeats the same work.',
      data: [
        {
          nameKo: '넥슨 Open API',
          nameEn: 'Nexon Open API',
          descKo: '구단주 공식경기 기록. 하루 한도를 **사람마다 나눠** 씁니다',
          descEn: 'Official match records per manager, **shared out per person** within the daily quota'
        },
        {
          nameKo: '데이터센터 공개 정보',
          nameEn: 'Public Data Center pages',
          descKo: '**랭커 TOP 2,000**, 카드 시세 · 강화별 현재가, 팀컬러 규칙',
          descEn: 'The **top 2,000 rankers**, card prices by upgrade level, and team-colour rules'
        },
        {
          nameKo: '넥슨 공지 · 확률 공시',
          nameEn: 'Nexon notices & odds disclosures',
          descKo: '강화 · 상점 확률, 적응도 · 팀컬러 규칙. **출처 · 기준일** 포함',
          descEn: 'Upgrade odds, adaptability and team-colour rules, shop item odds, kept **with source and date**'
        }
      ],
      methods: [
        {
          nameKo: '한 번 계산, 여러 번 전송',
          nameEn: 'Compute once, send many times',
          descKo: '변화가 없으면 지난 결과를 쓰고, 큰 응답은 gzip · ETag로 미리 준비',
          descEn: 'Reuses results while the data is unchanged, and pre-builds big responses with gzip and an ETag'
        },
        {
          nameKo: '사람(IP)별 호출 몫',
          nameEn: 'Per-person quotas',
          descKo: '넘으면 429와 재시도 시각 안내. 캐시 응답은 세지 않음',
          descEn: 'Over the limit returns 429 with a retry time; requests served from cache are not counted'
        },
        {
          nameKo: '강화 시도 수 정확히 계산',
          nameEn: 'Exact expected upgrade attempts',
          descKo: '흡수 마르코프 사슬로 목표까지 평균 · 절반 · 90% 시도 수 계산',
          descEn: 'Uses the published odds and an absorbing Markov chain for the mean, median, and 90th-percentile attempts'
        },
        {
          nameKo: '개발자 화면 잠금',
          nameEn: 'Locked developer screens',
          descKo: '관리 화면은 로그인 필수(401), 비밀번호는 해시, 5번 틀리면 5분 잠금',
          descEn: 'Admin screens and APIs return 401 without login; passwords stored only as hashes; five failures lock for five minutes'
        }
      ]
    },
    solution: {
      headlineKo: '결정마다 답하는 탭 5개와, 여럿이 써도 버티는 구조를 만들었습니다.',
      headlineEn: 'I built five tabs, each answering one decision, plus the server setup that holds up under many users.',
      flow: [
        { titleKo: '결정 고르기 (탭 5개)', titleEn: 'Pick a decision (5 tabs)' },
        { titleKo: '사람별 몫으로 데이터 받기', titleEn: 'Fetch data within per-person quotas' },
        { titleKo: '한 번 계산 · 저장', titleEn: 'Compute once & store' },
        { titleKo: '미리 만든 응답 전송', titleEn: 'Send pre-built responses' },
        { titleKo: '검색 · 다크모드 · 모바일', titleEn: 'Search, dark mode, mobile' }
      ],
      pointsKo: [
        '라부 예측: 다음 라운드 상승 확률과 예측 OVR, 발표 후 **적중 여부**를 보여 줍니다.',
        '전적 · 상점: 닉네임으로 전적을 보고, 상품은 **1만 FC당 평균 가치**로 고릅니다.',
        '강화 · 랭커 · 메타: 강화 계산기, 랭커 TOP 2,000 픽, 팀컬러 **파워랭킹**을 봅니다.',
        '어디서든 찾기: Ctrl K 한 칸에서 **초성으로도** 찾고, 휴대폰은 하단 탭바를 씁니다.'
      ],
      pointsEn: [
        'Live Boost: each player’s chance to rise and predicted rating (OVR) for the next round; after Nexon announces, the same screen marks **hit or miss**.',
        'Records & Shop: one nickname opens everything up to play analysis, and shop products are rated by **average value per 10,000 FC**.',
        'Upgrade, Rankers & Meta: an upgrade calculator, what the top 2,000 rankers use in each slot, and team-colour and formation **power rankings**.',
        'Find anything: one Ctrl K search box finds players, cards, and managers, **even by Korean initials**; on phones, tabs sit in a bottom bar.'
      ]
    },
    result: {
      headlineKo: '40명이 동시에 요청해도 초당 약 500건을 오류 없이 처리합니다.',
      headlineEn: 'With 40 people requesting nonstop, it serves about 500 responses per second with zero errors, and it is ready for the 26/27 season launch.',
      metrics: [
        {
          valueKo: '500건/초',
          valueEn: '500 req/s',
          labelKo: '동시 40명 처리량',
          labelEn: 'Throughput with 40 concurrent users',
          noteKo: '이전 약 18건/초, 오류 0건',
          noteEn: 'Was about 18 req/s; zero errors'
        },
        {
          valueKo: '5개',
          valueEn: '5',
          labelKo: '결정 단위로 나눈 탭',
          labelEn: 'Tabs, one per decision',
          noteKo: '라부 예측, 전적, 상점, 강화 · 랭커, 메타',
          noteEn: 'Live Boost, Records, Shop, Upgrade & Rankers, Meta'
        },
        {
          valueKo: 'TOP 2,000',
          valueEn: 'Top 2,000',
          labelKo: '매일 받는 랭커 데이터',
          labelEn: 'Ranker data refreshed daily',
          noteKo: '하루 한 번 받아 랭커 픽 · 메타에 반영',
          noteEn: 'Fetched once a day for ranker picks and meta'
        },
        {
          valueKo: '6단계',
          valueEn: '6 steps',
          labelKo: '새 시즌 공개 체크리스트',
          labelEn: 'New-season launch checklist',
          noteKo: '26/27 챔스는 미리보기로 준비 완료',
          noteEn: '26/27 is ready behind a developer preview'
        }
      ],
      pointsKo: [
        '새 시즌 공개: 발표 날 6단계 체크리스트대로 열면 **재시작 없이** 바뀝니다.',
        '공개 전 준비: 26/27 챔스는 "준비 중" 미리보기로 먼저 맞춰 두었습니다.'
      ],
      pointsEn: [
        'Season launch: on the day Nexon releases the cards, following the 6-step checklist switches the season **with no server restart**.',
        'Ready in advance: 26/27 is set up as a preview that visitors see only as "coming soon".'
      ]
    },
    lessons: {
      headlineKo: '여럿이 쓰는 서비스에선 부하 시험으로 숫자부터 재는 게 먼저였습니다.',
      headlineEn: 'A personal tool and a shared service turned out to be different, and measuring first with a load test paid off most.',
      pointsKo: [
        '동시 사용: 기능이 같아도 동시에 쓰면 계산 반복 · 호출 한도가 문제가 됩니다.',
        '규칙은 코드 밖에: 강화 확률 · 팀컬러 · 급여 상한을 파일로 빼 코드를 안 고칩니다.',
        '숫자보다 답: 유저가 묻는 순서로 탭을 나누자, 데이터가 쓰이는 도구가 됐습니다.'
      ],
      pointsEn: [
        'Many users at once: even with the same features, repeated work, quotas, and error messages all become problems.',
        'Rules outside the code: upgrade odds, team colours, and the wage cap change often; keeping them in files meant no code changes when they did.',
        'Answers over numbers: splitting tabs by the questions users ask ("what should I buy, should I upgrade") is what made the same data useful.'
      ],
      nextKo: [
        '26/27 챔스 카드 발표 날 시즌 공개',
        '실제 방문자 사용 기록을 보고 자주 쓰는 화면부터 더 다듬기'
      ],
      nextEn: [
        'Launch the 26/27 season on the day Nexon releases the cards',
        'Polish the most-used screens based on real visitor usage'
      ]
    }
  },

  sections: [
    {
      titleKo: '탭 5개 화면',
      titleEn: 'The Five Tabs',
      summaryKo: '탭마다 무엇을 보고 고를 수 있는지 실제 화면과 함께 정리했습니다.',
      summaryEn: 'What each tab shows and helps you decide, with real screens.',
      tocKo: '기능',
      tocEn: 'Features',
      highlight: true,
      contentKo: `### 1. 라부 예측 (메인)
- 첫 화면: 예측이 나온 최근 라운드가 먼저 열립니다. 라운드마다 "발표 완료 · 발표 전"을 표시합니다.
- 내 선수: 이름 · 팀으로 찾아 ☆로 담으면, 그 선수들의 예측과 결과가 검색창 아래에 보입니다.
- 오를 선수 찾기: TOP 20, 시세 현황, 전체 선수 표를 둡니다.
  - 정렬: 오를 확률 · 예상 상승폭 · 내릴 확률
  - 거르기: 팀 · 포지션
- 선수 상세: 줄을 펼치면 라운드별 예측 · 실제 흐름이 보이고, 링크로 그 선수 예측을 공유합니다.
- 시즌 라부 누적: 이번 시즌 넥슨 발표를 선수별로 이어 붙인 순위와 팀별 합계입니다.

### 2. 전적
- 하위 탭 4개: 닉네임 하나로 아래 화면을 봅니다.
  - 전적 요약 · 감독모드 · FC 수익 캘린더
  - 플레이 분석: 1:1 공식경기 성향 · 상성 · 대처법, 잘 쓰는 선수와 아쉬운 선수
- 편의 기능: 최근 조회 8명과 즐겨찾기를 남기고, 링크 복사를 지원합니다.

### 3. 상점
- 현질 효율: 평균 가치로 상품마다 S~D 등급을 매기고, 예산을 넣으면 추천 조합을 보여 줍니다.
- 가상 체험: 열쇠 상자 열기, 49칸 참여판, 상품 1 · 10 · 100개 개봉을 해 봅니다.
- 결과 화면: 나온 카드를 뒤집어 보여 주고, 평균 대비 운을 표시합니다.

### 4. 강화 · 랭커
- 강화 계산기: 이번 한 번의 결과 분포와 평균 손익을 보여 줍니다.
- 목표까지: 평균 · 절반 · 10명 중 9명의 시도 수를 구하고, 바로 사는 값과 비교합니다.
- 랭커 픽: 공식경기 TOP 2,000이 자리마다 선발로 쓰는 선수 · 시즌 카드 TOP 5입니다.
- 랭커 따라가기: 무엇이든 누르면 그것을 쓰는 랭커와 그 랭커의 선발 11명이 뜹니다.
- OVR 계산기: 강화 · 적응도 · 팀컬러를 넣어 16개 포지션 OVR을 계산합니다.
- 스쿼드 메이커: 급여 상한(315)과 팀컬러 단계를 확인하고, 링크로 스쿼드를 공유합니다.

### 5. 메타 분석
- 파워랭킹: 팀컬러와 포메이션의 순위를 매깁니다.
- 선수 실전 스탯: 승률과 95% 구간, 쓴 랭커 실력으로 기대한 승률 대비 차이를 보여 줍니다.
- 조합: 센터백 · 볼란치 · 투톱 듀오가 같이 뛴 승률입니다.
- 가성비 · 수수료 계산기: 예산 안에서 가성비 카드를 찾고 수수료를 계산합니다.`,
      contentEn: `### 1. Live Boost (Main)
- First screen: the latest round with predictions opens first. Each round shows "announced" or "before announcement".
- My players: find players by name or team and star them; their predictions and results show under the search box.
- Finding risers: Top 20, Prices, and the full player table.
  - Sort: chance to rise · expected gain · chance to fall
  - Filter: team · position
- Player detail: expand a row for the predicted vs actual trend per round, and share that prediction by link.
- Season totals: every Nexon announcement this season joined per player, with team totals.

### 2. Records
- Four sub-tabs: one nickname opens these screens.
  - Summary · manager mode · FC earnings calendar
  - Play analysis: 1v1 tendencies · matchups · counters, and which players work or not
- Extras: keeps the last eight lookups and favourites, and supports link copy.

### 3. Shop
- Value for money: grades products S–D by average value and recommends a mix for a budget.
- Simulators: key boxes, the 49-tile board, and opening 1, 10, or 100 packs.
- Results: cards are flipped over, and luck vs average is shown.

### 4. Upgrade & Rankers
- Upgrade calculator: the outcome spread and average profit of one try.
- To a target: mean, median, and 9-in-10 attempts, compared with buying outright.
- Ranker picks: the top five players and season cards the top 2,000 start in each slot.
- Follow the rankers: click anything to see who uses it and their starting XI.
- OVR calculator: 16-position OVR with upgrade, adaptability, and team colours.
- Squad maker: checks the wage cap (315) and team-colour tiers, and shares a squad by link.

### 5. Meta
- Power rankings: team colours and formations, ranked.
- Real-match player stats: win rate with 95 % intervals, and the gap from the win rate the users' skill predicts.
- Pairings: win rates of centre-back, pivot, and strike duos who played together.
- Value & fee calculator: finds value cards within a budget and works out the fee.`,
      screenshots: [
        {
          src: fcoImg2,
          wide: true,
          titleKo: '1. 라부 예측 — 경기 라인업 · 선수별 예측 배지',
          titleEn: '1. Live Boost — Match Lineup with Per-Player Predictions',
          descKo: '두 팀 선수가 실제 포지션에 서고, 예측 부스트 · 오를 확률 배지가 붙습니다. 1 · 2차전과 교체 선수도 봅니다.',
          descEn: 'Both teams stand in their real positions with predicted boost and rise-chance badges; switch legs and see substitutes too.'
        },
        {
          src: fcoImg3,
          titleKo: '2. 라부 예측 — 팀별 예측과 실제 결과',
          titleEn: '2. Live Boost — Team Predictions vs Results',
          descKo: '선수마다 시작 → 예측 OVR, 오를 확률, 예측 범위를 보여 줍니다.\n발표 후에는 실제 OVR과 적중 여부를 더합니다.',
          descEn: 'Start → predicted OVR, chance to rise, and likely range per player, plus the actual OVR and a hit mark after the announcement.'
        },
        {
          src: fcoImg4,
          titleKo: '3. 전적 — 플레이 분석 리포트',
          titleEn: '3. Records — Play Analysis Report',
          descKo: '플레이 유형 레이더를 랭커와 겹쳐 봅니다.\n천적 · 해결사 · 득실점 루트를 요약하고, 닉네임은 가렸습니다.',
          descEn: 'A play-style radar against rankers, with nemesis, top scorer, and scoring / conceding routes (nickname hidden).'
        },
        {
          src: fcoImg5,
          titleKo: '4. 전적 — 상성표',
          titleEn: '4. Records — Matchup Board',
          descKo: '상대 유형별 승률을 천적부터 먹잇감까지 정리합니다.\n내 평소 승률 · 랭커 승률과 나란히 놓습니다.',
          descEn: 'Win rate by opponent style, from nemesis to prey, next to my usual rate and the rankers’.'
        },
        {
          src: fcoImg6,
          titleKo: '5. 전적 — 개선점',
          titleEn: '5. Records — Fixes',
          descKo: '랭커와 차이가 큰 부분을 급한 순서로 고릅니다.\n이유와 구체적인 플레이 팁을 함께 보여 줍니다.',
          descEn: 'The biggest gaps with rankers, with reasons and concrete tips ordered by urgency.'
        },
        {
          src: fcoImg7,
          titleKo: '6. 전적 — 슈팅 분석',
          titleEn: '6. Records — Shot Analysis',
          descKo: '슈팅 위치와 결과를 지도에 그립니다.\n구역별 전환율을 비교 대상과 나란히 보여 줍니다.',
          descEn: 'Shot locations and outcomes on the pitch, with zone conversion side by side.'
        }
      ]
    },
    {
      titleKo: '여러 사람이 쓰는 구조',
      titleEn: 'Built for Many Users',
      summaryKo: '처리량을 초당 약 18건에서 500건으로 올린 방법과 운영 장치입니다.',
      summaryEn: 'How throughput rose from about 18 to 500 requests per second, and the safeguards around it.',
      tocKo: '구조',
      tocEn: 'Architecture',
      contentKo: `### 1. 초당 약 18건 → 500건
- 문제: 혼자 쓸 때는 빨랐지만, 40명이 쉬지 않고 요청하는 부하 시험에서 초당 약 18건에 그쳤습니다.
- 원인: 요청마다 같은 계산을 처음부터 다시 했고, 큰 응답도 매번 새로 만들어 압축했습니다.
- 해결: 계산과 전송을 한 번씩만 하게 바꿨습니다.
  - 계산: 데이터 파일이 그대로면 지난 결과를 씁니다. 동시에 처음 열어도 계산은 한 번입니다.
  - 전송: 큰 응답은 JSON · gzip · ETag까지 미리 만들어 둡니다. 같은 ETag가 오면 304로 끝냅니다.
  - 대상: 라운드 전체 선수, 그리고 메타 분석 · 랭커 픽 · 상점 상품
- 결과: 같은 시험에서 **초당 약 500건**을 처리하고, 오류는 0건입니다.

### 2. 바깥 서비스는 나눠 쓰기
- 문제: 한 사람이 많이 쓰면 다른 사람은 그날 전적을 못 봅니다.
- 원인: 서버가 넥슨 Open API 키 하나로 모두를 대신해 부릅니다.
- 해결: 넥슨 Open API · 데이터센터 · 상점 데이터 받기마다 사람(IP)별 몫을 두었습니다.
  - 서버 배경 작업은 몫에서 세지 않습니다.
  - 앞에 프록시를 두는 경우를 위해 실제 접속 IP를 읽는 설정도 넣었습니다.
- 오류 문구: 연결이 실패하면 영어 원문 대신 무엇이 왜 안 됐는지 한국어로 알려 줍니다.
  - 예: "넥슨 데이터센터에 연결하지 못했습니다 (응답이 너무 늦습니다)"
  - 영어 원문은 서버 로그에만 남깁니다.

### 3. 서버가 알아서 하는 일
- 켤 때 미리 계산: 첫 방문자가 기다리지 않게 큰 결과를 먼저 만듭니다.
  - 라운드 상태와 라운드별 전체 선수 예측
  - 랭커 픽 · 메타 분석
- 데이터 정리: 30일이 지난 넥슨 데이터는 6시간마다 지웁니다.

### 4. 새 시즌 공개 준비
- 문제: 공개 날에는 순서대로 할 일이 많고, 순서가 틀리면 첫 라운드 OVR이 어긋납니다.
- 해결: 개발자 화면의 공개 체크리스트가 남은 단계를 순서대로 보여 줍니다.
  - 규칙 확정 → 카드 목록 → 대진 → 팀 이름 → 공개 → 확인
- 공개 방법: 설정 파일 한 줄만 바꾸면 됩니다.`,
      contentEn: `### 1. About 18 → 500 Requests per Second
- Problem: fast for one person, but a load test with 40 nonstop users managed only about 18 requests per second.
- Cause: every request redid the same computation, and large responses were rebuilt and recompressed each time.
- Fix: compute and send each thing only once.
  - Compute: while the data files are unchanged, the last result is reused. Many first visitors at once still trigger one computation.
  - Send: large responses are pre-built as JSON with gzip and an ETag. A matching ETag gets a 304.
  - Covered: all players in a round, plus meta, ranker picks, and shop products
- Result: the same test now handles **about 500 requests per second** with zero errors.

### 2. Share Outside Services Fairly
- Problem: the server calls with one Nexon Open API key for everyone. One heavy user could leave others without records for the day.
- Fix: each person (IP) gets a share for the Nexon Open API, Data Center, and shop data.
  - Background jobs on the server are not counted.
  - A setting reads the real client IP when a proxy sits in front.
- Error text: when a connection fails, users see what failed and why in Korean, not the raw English error.
  - Example: "Could not reach the Nexon Data Center (it is responding too slowly)"
  - The raw error stays in the server log only.

### 3. What the Server Does on Its Own
- Precompute on start-up: big results are built first, so the first visitor never waits.
  - Round status and every player's prediction per round
  - Ranker picks and meta
- Clean-up: Nexon data older than 30 days is deleted every six hours.

### 4. Season Launch Prep
- Problem: launch day has many steps in a fixed order, and a wrong order skews first-round OVRs.
- Fix: a launch checklist on the developer screen shows the remaining steps in order.
  - Rules → card list → fixtures → team names → publish → check
- Publishing: change one line in a settings file.`,
      architectureDiagrams: [
        {
          id: 'diag-boostlab-service',
          tabTitleKo: '요청 흐름',
          tabTitleEn: 'Request Flow',
          titleKo: '여러 사람이 쓸 때의 요청 흐름',
          titleEn: 'Request Flow Under Many Users',
          diagram: 'boostlab-requests'
        }
      ]
    },
    {
      titleKo: '화면 구현',
      titleEn: 'Front-End Details',
      summaryKo: '필요한 화면만 먼저 받고, 기기 설정과 화면 크기에 맞춥니다.',
      summaryEn: 'Loads only what is needed first, and adapts to device settings and screen size.',
      tocKo: '화면',
      tocEn: 'Front end',
      contentKo: `### 필요한 것만 먼저 받기
- 첫 화면: 라부 예측만 먼저 받고, 다른 탭은 열 때 받습니다.
- 미리 받기: 탭에 마우스를 올리거나 브라우저가 한가할 때 미리 받습니다.
- 요청 묶기: 같은 요청이 동시에 나가면 하나로 묶습니다.

### 검색 · 다크 모드 · 휴대폰
- 검색: Ctrl K · ⌘K · / 로 열고, 페이지도 같은 칸에서 찾습니다. 예: ㅅㅋㄷ → 스쿼드 메이커
- 최근 기록: 최근 연 것 6개는 이 브라우저에만 남습니다.
- 다크 모드: 기기 설정을 따르고, 첫 화면부터 깜빡임이 없습니다.
- 동작 줄이기: 기기에서 이 설정을 켜면 움직임도 멈춥니다.
- 휴대폰: 폭 640px 이하에서는 탭이 화면 아래 탭바로 내려갑니다.`,
      contentEn: `### Load Only What Is Needed First
- First screen: only Live Boost loads up front; other tabs load when opened.
- Prefetch: a tab loads early on hover or when the browser is idle.
- Merge requests: identical requests in flight are merged into one.

### Search, Dark Mode, Mobile
- Search: opens with Ctrl K · ⌘K · /, and finds pages in the same box. Example: ㅅㅋㄷ → Squad Maker
- Recent items: the last six opened stay in this browser only.
- Dark mode: follows the device, with no flash on first load.
- Reduced motion: when the device asks for it, motion stops.
- Mobile: under 640 px the tabs move to a bottom tab bar.`
    }
  ]
};

export default boostlab;
