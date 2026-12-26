import traitImg1 from '../../assets/images/fco-trait/01_icon_heel_impact.png';
import traitImg2 from '../../assets/images/fco-trait/02_activation_conditions.png';
import traitImg3 from '../../assets/images/fco-trait/03_usage_post_play.png';
import traitCommitCapture from '../../assets/images/authorship/fco-trait-github-commit.png';

// =========================================================================
// 6. FC 온라인 신규 특성 제안 — 블라인드 링커 (my 신특 공모전)
// =========================================================================
const fcoTrait = {
  id: 'log-entry-fco-trait',
  category: 'Game Design · Data-Driven Proposal',
  badgeTextKo: '완료',
  badgeTextEn: 'Completed',
  badgeType: 'success',
  titleKo: 'FC 온라인 신규 특성 제안 — 블라인드 링커 (my 신특 공모전)',
  titleEn: 'FC Online New Trait Proposal — Blind Linker (Trait Idea Contest)',
  tabLabelKo: '신규 특성 제안',
  tabLabelEn: 'New Trait Proposal',
  spotlight: {
    kind: 'award',
    icon: 'fas fa-trophy',
    labelKo: '공모전 당첨',
    labelEn: 'Contest winner',
    textKo: '넥슨 FC온라인 "my 신특 공모전" 당첨작',
    textEn: 'A winning entry in Nexon’s FC Online trait idea contest'
  },
  oneLinerKo: '등진 채 보내는 원터치 힐패스를 살리는 신규 특성 "블라인드 링커" 기획안입니다.',
  oneLinerEn: 'I designed "Blind Linker", a new trait for back-to-goal heel and no-look one-touch passes — a winning entry in Nexon’s trait idea contest.',
  // The three things to know first, shown under the name: what it does, then the fact behind it
  highlights: [
    {
      titleKo: '기존 특성 전수 조사',
      titleEn: 'Every existing trait checked',
      textKo: '신규 17종 중 패스 계열은 1종뿐임을 확인',
      textEn: 'Only 1 of the 17 new traits is about passing'
    },
    {
      titleKo: '사용률로 빈자리 확인',
      titleEn: 'The gap shown by usage data',
      textKo: 'ST, CAM 상위 5개가 모두 돌파와 마무리 특성',
      textEn: 'The top 5 at ST and CAM are all dribbling and finishing traits'
    },
    {
      titleKo: '좁은 발동 조건 설계',
      titleEn: 'A narrow trigger',
      textKo: '등진 채 등 뒤로 보내는 원터치 패스에만 발동',
      textEn: 'Fires only on a one-touch pass sent behind you, back to goal'
    }
  ],
  roleKo: '개인 · 기획, 근거 데이터 조사, 특성 설계, 아이콘 · 발표 자료 제작',
  roleEn: 'Solo · Concept, Evidence Research, Trait Design, Icon & Deck Production',
  roleItemsKo: ['개인', '기획', '근거 데이터 조사', '특성 설계', '아이콘 · 발표 자료 제작'],
  roleItemsEn: ['Solo', 'Concept', 'Evidence Research', 'Trait Design', 'Icon & Deck Production'],
  period: '2026.11.20',
  periodEn: '2026.11.20',
  // Code technologies only (language, framework, core library or model); no build/test tools or techniques
  techStack: ['SVG', 'PptxGenJS'],
  // What the project ran on: data sources and inputs
  dataUsedKo: ['신규 특성 17종 (공식 공지)', '포지션별 특성 사용률 (데이터센터)', '실제 축구 장면'],
  dataUsedEn: ['All 17 new traits (official notices)', 'Trait usage by position (Data Center)', 'Real football footage'],

  // Proof of authorship — shown right under the "submitted" header
  authorship: {
    repo: 'hope77-githhub/hope77.io',
    sha: 'ac652251a5b3679a368ae8044b0731b98a01a8d3',
    branch: 'main',
    committedAt: '2026-11-20 20:47 KST',
    capture: traitCommitCapture,
    titleKo: '이 아이디어는 제가 직접 냈습니다',
    titleEn: 'This Idea Is Mine',
    claimKo: '**"블라인드 링커"는 장자훈(Jahoon Jang)의 아이디어입니다.** 골문을 등지고 받은 공을 힐 · 노룩 원터치로 등 뒤 동료에게 잇는 특성입니다.',
    claimEn: '**"Blind Linker" is Jahoon Jang’s own idea.** I came up with and designed a trait for back-to-goal heel and no-look one-touch passes to a teammate behind.',
    detailKo: '공모전 제출일인 2026.11.20에 기획안 전체를 GitHub 공개 저장소에 커밋했습니다.\n작성 시점과 내용은 아래 커밋 번호로 언제든 확인할 수 있습니다.',
    detailEn: 'On 2026.11.20, the day I submitted it to Nexon’s trait idea contest, I committed the whole proposal to a public GitHub repository to record when it was written and what it said. The commit below shows the original at any time.',
    didKo: [
      '특성 아이디어 발상과 이름(블라인드 링커) 짓기',
      '신규 특성 17종 전수 조사와 겹치는 특성 확인',
      '공식 데이터센터 포지션별 사용률로 "빈 자리" 근거 정리',
      '발동 조건 · 밸런스 조정 방식 설계',
      '특성 아이콘 · 발동 조건 도식 · 활용 시나리오 그림 제작',
      '15쪽 기획 발표 자료 작성과 공모전 제출'
    ],
    didEn: [
      'Came up with the trait idea and its name (Blind Linker)',
      'Audited all 17 new traits for overlaps',
      'Built the "empty space" evidence from official position-level usage data',
      'Designed the activation conditions and how to tune balance',
      'Drew the trait icon, activation diagram and usage scenarios',
      'Wrote the 15-page proposal deck and submitted it'
    ],
    changesKo: '파일 5개 · +229줄 (특성 아이콘 · 설명 이미지 2장, 기획안 본문 · 일정 데이터)',
    changesEn: '5 files · +229 lines (trait icon, 2 explainer images, proposal text & timeline data)'
  },

  story: {
    problem: {
      headlineKo: '공격 특성은 돌파 · 마무리에 쏠려, 연계 축구용 특성이 거의 없었습니다.',
      headlineEn: 'FC Online’s attacking traits lean toward dribbling and finishing, leaving almost nothing for players who like short-passing link-up play.',
      pointsKo: [
        '특성이란: 선수 카드에 붙어 특정 플레이를 강화하는 능력입니다.',
        '패스 특성 1종: 신규 17종 중 패스 계열은 **커맨더 1종뿐**이고, 그마저 제한됩니다.',
        '실제 축구와 차이: 외질 · 사비의 **등진 원터치 힐패스**가 게임에선 정확도가 낮습니다.'
      ],
      pointsEn: [
        'One passing trait: a "trait" is an ability on a player card that boosts one kind of play. Of the 17 new traits, **only Commander** is about passing.',
        'Even that is limited: officially, Commander’s effect is limited for one-touch and flair passes.',
        'Gap with real football: Özil, Xavi, and Iniesta play **back-to-goal one-touch heel passes** every match, but in the game they are too inaccurate to rely on.'
      ]
    },
    approach: {
      headlineKo: '"연계 특성이 없다"를 데이터로 확인하고, 빈자리만 채우기로 했습니다.',
      headlineEn: 'I first checked with data that link-up traits really were missing, then set out to design a trait that fills only that gap.',
      pointsKo: [
        '전수 조사: 기존 특성을 **전부** 살펴, 겹치는 특성이 있는지부터 확인했습니다.',
        '사용률 확인: 공식 사용률 데이터로 정말 선택지가 부족한지 확인했습니다.',
        '좁은 조건: 기존 특성을 잠식하지 않고 **밸런스를 맞추기 쉽게** 좁혔습니다.'
      ],
      pointsEn: [
        'Full audit: I reviewed **every** existing trait to check for overlap first.',
        'Usage check: I used official usage data to confirm that choices really were lacking.',
        'Narrow conditions: I kept the conditions narrow so it would not eat into existing traits and would stay **easy to balance** after launch.'
      ]
    },
    method: {
      headlineKo: '공식 공지와 데이터센터의 포지션별 특성 사용률을 근거로 삼았습니다.',
      headlineEn: 'I used official update notices and position-level trait usage from the official data center as evidence.',
      data: [
        {
          nameKo: '신규 특성 17종',
          nameEn: 'All 17 new traits',
          descKo: '공식 업데이트 공지와 데이터센터 아이콘 목록',
          descEn: 'Official update notices and the data center\'s icon list'
        },
        {
          nameKo: '포지션별 인기 특성 사용률',
          nameEn: 'Popular traits by position',
          descKo: '2026.11.20 기준, 슈퍼챔피언스~월드클래스3 1:1 공식경기',
          descEn: 'As of 2026.11.20, Super Champions – World Class 3, 1v1 ranked'
        },
        {
          nameKo: '실제 축구 장면',
          nameEn: 'Real football footage',
          descKo: '외질 · 사비 · 이니에스타, 지루 · 피르미누의 등진 원터치 힐 연계',
          descEn: 'Back-to-goal one-touch heel links by Özil, Xavi, Iniesta, Giroud, and Firmino'
        }
      ],
      methods: [
        {
          nameKo: '전수 조사 · 분류',
          nameEn: 'Full audit & classification',
          descKo: '신규 17종을 여섯 계열로 나눠 겹치는 특성 확인',
          descEn: 'Sorted all 17 into six families to check for overlap'
        },
        {
          nameKo: '포지션별 사용률 비교',
          nameEn: 'Usage comparison by position',
          descKo: 'ST부터 CDM까지 네 포지션의 상위 5개 특성을 비교해 공백 확인',
          descEn: 'Compared the top-5 traits at four positions, ST to CDM, to find the gap'
        },
        {
          nameKo: '구현 선례 분석',
          nameEn: 'Precedent analysis',
          descKo: '"방향"을 발동 조건으로 쓰는 레이저 슈터와 EA FC의 비슷한 PlayStyle',
          descEn: 'Laser Shooter, which already triggers on direction, and a similar EA FC PlayStyle'
        }
      ]
    },
    solution: {
      headlineKo: '"블라인드 링커": 등진 채 등 뒤로 보내는 원터치 패스만 강화합니다.',
      headlineEn: 'I designed "Blind Linker", which boosts only one-touch passes to a teammate behind you while your back is to goal.',
      flow: [
        { titleKo: '실축 장면 관찰', titleEn: 'Observe real matches' },
        { titleKo: '신규 특성 17종 전수 조사', titleEn: 'Audit all 17 traits' },
        { titleKo: '사용률 데이터로 공백 확인', titleEn: 'Confirm the gap with usage data' },
        { titleKo: '특성 설계', titleEn: 'Design the trait' },
        { titleKo: '아이콘 · 발표 자료 제출', titleEn: 'Submit icon & deck' }
      ],
      pointsKo: [
        '좁은 발동 조건: 등진 채 원터치 플레어 패스를 **등 뒤로** 보낼 때만 발동합니다.',
        '조정 레버 5개: 발동 각도 · 보정치 같은 **레버**로 출시 후에도 밸런스를 맞춥니다.',
        '제출 자료: 공식 문법의 아이콘, 발동 조건 도식, 활용 시나리오를 만들었습니다.'
      ],
      pointsEn: [
        'Narrow trigger: it fires only on a one-touch flair pass sent behind you with your back to goal, meeting **all four conditions**.',
        'Five levers: **five tuning levers**, such as angle and bonus, let it be rebalanced after launch.',
        'Submission materials: a trait icon that follows the existing icon rules, an activation diagram, and usage-scenario drawings.'
      ]
    },
    result: {
      headlineKo: '데이터로 빈자리를 증명한 15쪽 기획안이 넥슨 공모전에 당첨됐습니다.',
      headlineEn: 'My 15-page proposal, which proves the gap with data, was a winning entry in Nexon’s contest.',
      metrics: [
        {
          valueKo: '17종 중 1종',
          valueEn: '1 of 17',
          labelKo: '패스 계열 신규 특성',
          labelEn: 'New traits about passing',
          noteKo: '그마저 원터치 · 플레어는 효과 제한',
          noteEn: 'Even that one is limited on one-touch and flair passes'
        },
        {
          valueKo: '100%',
          valueEn: '100%',
          labelKo: '상위 5개 중 돌파 · 마무리',
          labelEn: 'Dribbling / finishing share of the top 5',
          noteKo: 'ST · CAM 기준, 사용률 합 88.2% · 85.3%',
          noteEn: 'ST and CAM; top-5 usage totals 88.2% and 85.3%'
        },
        {
          valueKo: '8~9%',
          valueEn: '8–9%',
          labelKo: '중원 유일 패스 특성 사용률',
          labelEn: 'Usage of the only passing trait in midfield',
          noteKo: 'CM · CDM 모두 5위',
          noteEn: 'Fifth place at both CM and CDM'
        },
        {
          valueKo: '15쪽',
          valueEn: '15 pages',
          labelKo: '제출한 기획 발표 자료',
          labelEn: 'Submitted proposal deck',
          noteKo: '아이콘 · 발동 조건 도식 · 활용 시나리오 포함',
          noteEn: 'Icon, trigger diagram, and use cases'
        }
      ],
      pointsKo: [
        '사업적 타당성: 기능을 넘어 **카드 · 이벤트 가치**와 보는 재미까지 제시했습니다.',
        '낮은 리스크: 기존 특성과 겹치지 않고 모션을 재사용해 개발 부담이 작습니다.'
      ],
      pointsEn: [
        'Business case: beyond the feature itself, the proposal showed **card and event value** and spectator appeal.',
        'Low risk: it overlaps no existing trait and reuses existing animations, so development and balance costs stay small.'
      ]
    },
    lessons: {
      headlineKo: '있는 것부터 전수 조사하자, 주장은 좁아지고 차별점은 선명해졌습니다.',
      headlineEn: 'Auditing what already existed before designing narrowed my claim and made the difference sharper.',
      pointsKo: [
        '가정 바로잡기: 17종을 확인하며 **커맨더와 공식 제한 문구**를 찾았습니다.',
        '데이터로 설득: 사용률 데이터가 "왜 지금 필요한가"를 설명해 줬습니다.',
        '기존 문법 따르기: 아이콘을 공식 문법(공 + 궤적)에 맞추자 원래 특성처럼 보였습니다.'
      ],
      pointsEn: [
        'Correcting the assumption: I first assumed no link-up trait existed, but checking all 17 surfaced **Commander and its official limitation**.',
        'Data persuades: usage data explained why the trait is needed now.',
        'Design in the existing grammar: the icon looked native once it followed the official passing-icon grammar (ball + trajectory).'
      ]
    }
  },

  sections: [
    {
      titleKo: '블라인드 링커 설계',
      titleEn: 'Blind Linker Design',
      summaryKo: '무엇을 강화하고, 언제 발동하며, 어떻게 조정하는지 정리했습니다.',
      summaryEn: 'What it boosts, when it triggers, and how it is tuned.',
      tocKo: '제안 개요',
      tocEn: 'Proposal',
      contentKo: `### 무엇을 강화하나
- 대상: 골문을 등지고 받은 공을 등 뒤로 보내는 힐 · 힐훅 · 노룩 원터치 패스입니다.
- 효과: 이 패스의 정확도를 높이고, 전용 모션이 먼저 나오게 합니다.
- 대상 유저: 티키타카, 그 시절 바르셀로나와 아스날의 연계 축구를 좋아하는 유저입니다.

### 발동 조건 (네 가지 모두 충족 시)
- 등진 상태: 몸 방향이 공격 방향의 반대쪽 ±60° 이내
- 다이렉트: 퍼스트 터치 없는 원터치 (선입력 인정)
- 입력: C+S(땅볼) 또는 C+W(스루) 플레어 패스
- 방향: 몸 기준 등 뒤 180° 반원 안으로 보내는 패스

### 밸런스 조정
- 보정 감소: 빠른 공, 수비 근접, 약발 사용 시 보정이 줄어듭니다.
- 조정 레버 5개: 출시 후에도 아래 값을 바꿔 밸런스를 맞춥니다.
  - 발동 각도: 180° → 150° → 120° 등으로 좁힙니다
  - 보정치, 압박 거리
  - 공 속도, 발동 구역

### 활용 상황
- 포스트 플레이 원투: 센터백을 등진 ST가 침투하는 CAM에게 힐패스 → 레이저 슈터로 마무리
- 측면 백힐 오버래핑: 등진 윙어가 오버래핑 풀백에게 힐 스루 → 크로스 포쳐로 마무리
- 중원 탈압박: 압박 속 CM이 돌아서지 않고 힐 원터치 → 커맨더 로빙 스루로 전환

### 아이콘
- 기존 규칙: 다른 신규 특성 아이콘처럼 금색 육각 배지에 단색 실루엣을 썼습니다.
- 커맨더 문법: 유일한 패스 특성인 커맨더의 "공 + 굵은 회전 화살표" 표현을 따랐습니다.
- 장면: 뒤꿈치가 공을 치는 순간을 그렸습니다.`,
      contentEn: `### What It Boosts
- Target: heel, heel-hook, and no-look one-touch passes sent behind you after receiving with your back to goal.
- Effect: raises the accuracy of these passes and plays the dedicated animation first.
- For: fans of tiki-taka and the link-up football of Barcelona and Arsenal in their prime.

### Activation (All Four Required)
- Back to goal: body facing within ±60° of the opposite of the attack direction
- Direct: one-touch, no first touch (pre-input allowed)
- Input: C+S (ground) or C+W (through) flair pass
- Direction: pass sent into the rear 180° half-circle

### Balance Tuning
- Reduced bonus: fast incoming balls, close pressure, and the weak foot lower the bonus.
- Five levers: these values can change after launch to rebalance it.
  - Activation angle: narrowed 180° → 150° → 120°, etc.
  - Bonus, pressure distance
  - Ball speed, activation zone

### Use Cases
- Post-play one-two: ST with back to the CB heels into a running CAM → finished with Laser Shooter
- Wide back-heel overlap: winger heels a through ball to the overlapping full-back → Cross Poacher finish
- Escaping midfield pressure: CM flicks first-time without turning → switch via Commander's lofted through ball

### Icon
- Existing rules: a gold hexagon badge with a single-colour silhouette, like other new-trait icons.
- Commander's grammar: follows the "ball + bold spin arrow" style of Commander, the only passing trait.
- The moment: the heel striking the ball.`,
      screenshots: [
        {
          src: traitImg1,
          titleKo: '신규 특성 아이콘 — 힐 임팩트',
          titleEn: 'Trait Icon — Heel Impact',
          descKo: '뒤꿈치가 공을 치는 순간과 뒤로 감기는 회전 화살표입니다.\n"등 뒤로 보내는 힐 원터치"를 한 장에 표현했습니다.',
          descEn: 'The heel striking the ball with a backward spin arrow shows a one-touch heel pass behind the player.'
        },
        {
          src: traitImg2,
          titleKo: '발동 조건 — 등 뒤 180° 발동 구역',
          titleEn: 'Activation — Rear 180° Zone',
          descKo: '네 가지 조건과 발동 구역 도식입니다.\n"방향" 조건의 선례로 레이저 슈터를 함께 제시했습니다.',
          descEn: 'The four conditions and the activation-zone diagram, with Laser Shooter as a precedent for direction-based conditions.'
        },
        {
          src: traitImg3,
          titleKo: '활용 상황 — 포스트 플레이 원투',
          titleEn: 'Use Case — Post-Play One-Two',
          descKo: '받는 패스 → 블라인드 링커 발동 → 다음 연결 순서입니다.\n장면별 전술 도식과 조작법을 정리했습니다.',
          descEn: 'Each use case is laid out as receive → trait triggers → next action, with a tactical diagram and controls.'
        }
      ]
    },
    {
      titleKo: '데이터 근거',
      titleEn: 'The Data Behind It',
      summaryKo: '17종 분류와 포지션별 사용률로 빈자리를 확인한 과정입니다.',
      summaryEn: 'How the 17-trait audit and position-level usage showed the gap.',
      tocKo: '데이터 근거',
      tocEn: 'Data rationale',
      contentKo: `### 1. 신규 특성 17종 분류
- 분류: 17종을 여섯 계열로 나눴습니다.
  - 돌파 · 침투 3, 마무리 3, 피지컬 2
  - 패스 1 (커맨더), 수비 5, GK 3
- 커맨더의 한계: 롱패스 전환 특성입니다.
  - 공식 설명: "논스톱 · 플레어 패스와 같은 상황에서는 효과가 제한"
- 빈 영역: 짧은 원터치 · 플레어 연계는 설계상 **비어 있는 영역**입니다.

### 2. 포지션별 사용률
> 출처: 공식 데이터센터 '포지션 별 인기 특성', 2026.11.20 10:00 기준
- 범위: 1:1 공식경기 슈퍼챔피언스~월드클래스3, 8강 획득(신규) 특성
- ST: 상위 5개가 모두 돌파 · 마무리 계열입니다 (합계 88.2%).
  - 아크로바틱 피니셔 24.1%, 트릭스터 19.0%, 라인 브레이커 17.8%
  - 크로스 포쳐 17.5%, 스피드스터 9.8%
- CAM: 상위 5개가 모두 돌파 · 마무리 계열입니다 (합계 85.3%).
  - 트릭스터 28.2%, 스피드스터 18.0%, 라인 브레이커 18.0%
  - 크로스 포쳐 11.3%, 아크로바틱 피니셔 9.8%
- CM: 슈팅 특성 레이저 슈터가 1위(26.1%)이고, 커맨더는 5위(8.8%)입니다.
  - 2개의 심장 14.2%, 스피드스터 11.5%, 트릭스터 11.4%
- CDM: 레이저 슈터가 1위(34.7%)이고, 커맨더는 5위(8.0%)입니다.
  - 파이터 18.6%, 2개의 심장 14.3%, 체이서 10.6%

### 3. 실제 축구 · 구현 선례
- 특성의 목적: 실제 축구에서 가끔 드러나는 플레이를 조건부로 재현하는 것입니다.
- 방향 조건 선례: 레이저 슈터가 이미 "공이 굴러오는 방향"을 발동 조건으로 씁니다.
- 본가 선례: EA FC에도 원터치 백힐을 다루는 PlayStyle(Pinged Pass)이 있습니다.`,
      contentEn: `### 1. The 17 New Traits by Family
- Families: I sorted the 17 into six families.
  - Dribbling 3, Finishing 3, Physical 2
  - Passing 1 (Commander), Defense 5, GK 3
- Commander's limit: it is a long transition-pass trait, and the official notice says its effect is limited for one-touch and flair passes.
- The empty space: short one-touch and flair link-up is **not covered by design**.

### 2. Usage by Position
> Source: official data center, "Popular traits by position", as of 2026.11.20 10:00
- Scope: 1v1 ranked, Super Champions – World Class 3, tier-8 (new) traits
- ST: all top-5 are dribbling or finishing traits (88.2% combined).
  - Acrobatic Finisher 24.1%, Trickster 19.0%, Line Breaker 17.8%
  - Cross Poacher 17.5%, Speedster 9.8%
- CAM: all top-5 are dribbling or finishing traits (85.3% combined).
  - Trickster 28.2%, Speedster 18.0%, Line Breaker 18.0%
  - Cross Poacher 11.3%, Acrobatic Finisher 9.8%
- CM: the shooting trait Laser Shooter ranks first (26.1%), and Commander fifth (8.8%).
  - Two Hearts 14.2%, Speedster 11.5%, Trickster 11.4%
- CDM: Laser Shooter ranks first (34.7%), and Commander fifth (8.0%).
  - Fighter 18.6%, Two Hearts 14.3%, Chaser 10.6%

### 3. Real Football & Precedents
- What traits are for: recreating plays that show up now and then in real football, under set conditions.
- Direction precedent: Laser Shooter already uses the direction the ball is rolling from as a trigger.
- EA FC precedent: EA FC also has a PlayStyle for first-time back-heels (Pinged Pass).`
    },
    {
      titleKo: '사업적 타당성',
      titleEn: 'Business Case',
      summaryKo: '넥슨이 이 특성을 넣을 만한 이유를 네 가지로 정리했습니다.',
      summaryEn: 'Four reasons this trait is worth adding to the game.',
      tocKo: '사업적 타당성',
      tocEn: 'Business case',
      highlight: true,
      contentKo: `### 1. 운영 방향과 일치
- 개발진의 방향: 저사용 신규 특성을 상향하며 "선택지로서의 의미가 충분히 있어야 된다"고 밝혔습니다.
- 맞닿는 점: 돌파 · 마무리에 쏠린 공격 메타에 "연계"라는 새 루트를 더합니다.

### 2. 카드 · 이벤트 가치 (BM)
- 셀링 포인트: 신규 특성은 신규 클래스의 고유 특성과 이벤트 보상의 핵심입니다.
  - 예: "신규특성 100% 선수팩"
- 새 수요: 외질 · 사비 · 이니에스타형 플레이메이커 카드와 짧은 패스 · 시야 능력치에 수요가 생깁니다.
- 재조명: 기존에 덜 쓰이던 선수군의 가치를 다시 볼 수 있습니다.

### 3. 낮은 개발 · 밸런스 리스크
- 겹침 없음: 커맨더가 효과를 제한한 논스톱 · 플레어 영역만 맡아 기존 특성을 잠식하지 않습니다.
- 시너지: "짧게 연계 → 길게 전환"으로 커맨더와 함께 쓰입니다.
- 좁은 조건: 네 가지 조건을 모두 만족해야 해 메타 붕괴 위험이 낮습니다.
- 재사용: 기존 플레어 패스(힐 · 노룩) 모션과 방향 조건 설계를 다시 써 새 리소스 부담이 작습니다.

### 4. 보는 재미 (e스포츠 · 콘텐츠)
- 클립이 되는 장면: 힐 · 노룩 원터치 골은 FSL 하이라이트와 스트리밍 클립으로 소비되기 좋습니다.
- 화제성: 경쟁전 플레이를 넘어 콘텐츠 화제성까지 기대할 수 있습니다.`,
      contentEn: `### 1. Fits the Live-Ops Direction
- The developers' stance: when buffing under-used new traits, they said each trait must be a meaningful choice.
- The fit: it adds a "link-up" route to an attacking meta that leans on dribbling and finishing.

### 2. Card & Event Value (Monetization)
- Selling point: new traits are the core of new classes' signature traits and of event rewards.
  - Example: guaranteed new-trait player packs
- New demand: playmaker cards of the Özil, Xavi, and Iniesta type, and short passing and vision stats.
- Second look: players who were used less before can gain value again.

### 3. Low Development & Balance Risk
- No overlap: it covers only the one-touch and flair space Commander excludes, so it eats into no existing trait.
- Synergy: it pairs with Commander as "short link → long switch".
- Narrow trigger: all four conditions are required, so the risk of breaking the meta is low.
- Reuse: existing flair-pass (heel, no-look) animations and the direction-based trigger design keep new asset costs low.

### 4. Spectacle (Esports & Content)
- Clip-worthy moments: heel and no-look one-touch goals suit FSL highlights and stream clips.
- Buzz: beyond ranked play, it can create talk around content.`
    }
  ]
};

export default fcoTrait;
