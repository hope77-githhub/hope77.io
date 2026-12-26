// =========================================================================
// 2. Data Validation Tool (데이터 검증 도구)
//    예시는 모두 넥슨 Open API의 FC Online 매치 상세 데이터로 설명
// =========================================================================
const dataQualityGuard = {
  id: 'entry-data-quality-guard',
  aliases: ['entry-automation-test'],
  category: 'Data Quality & Validation Automation',
  badgeTextKo: '진행 중',
  badgeTextEn: 'In Progress',
  badgeType: 'info',
  titleKo: '데이터 검증 도구 — 경기 기록이 정확하게 쌓였는지 자동으로 확인',
  titleEn: 'Data Validation Tool — Checking Automatically That Match Records Are Accurate',
  tabLabelKo: '데이터 검증 도구',
  tabLabelEn: 'Data Validation Tool',
  oneLinerKo: '경기 기록이 빠짐없이, 형식에 맞게, 모순 없이 쌓였는지 자동 확인하는 도구입니다.',
  oneLinerEn: 'A tool that checks, instead of a person, that game match data is complete, well-formed, and free of contradictions.',
  // The three things to know first, shown under the name: what it does, then the fact behind it
  highlights: [
    {
      titleKo: '녹화부터 검증까지',
      titleEn: 'From recording to validation',
      textKo: '경기 녹화와 데이터 검증을 한 프로그램에서 진행',
      textEn: 'Match recording and data checks in one program'
    },
    {
      titleKo: '실시간 로직 수정',
      titleEn: 'Live logic edits',
      textKo: '서버에 반영하면 바로 검증에 적용',
      textEn: 'Update the server and the checks use it right away'
    },
    {
      titleKo: '스키마 로직화',
      titleEn: 'Schema turned into logic',
      textKo: '데이터 간의 연관성을 로직으로 만들어 검증',
      textEn: 'Links between values become logic that checks the data'
    }
  ],
  roleKo: '개인 프로젝트 · 설계 및 풀스택 개발',
  roleEn: 'Personal Project · Design & Full-Stack Development',
  roleItemsKo: ['개인 프로젝트', '설계', '풀스택 개발'],
  roleItemsEn: ['Personal Project', 'Design', 'Full-Stack Development'],
  period: '2025.12 – 현재',
  periodEn: '2025.12 – Present',
  // Code technologies only (language, framework, core library or model); no build/test tools or techniques
  techStack: ['Python', 'FastAPI', 'React', 'pandas', 'OpenCV · FFmpeg', 'RapidFuzz'],
  // What the project ran on: data sources and inputs
  dataUsedKo: ['넥슨 Open API 매치 상세', '선수 · 시즌 메타데이터', '데이터 명세', '경기 녹화 영상'],
  dataUsedEn: ['Nexon Open API match detail', 'Player & season metadata', 'Data specification', 'Match recordings'],

  story: {
    problem: {
      headlineKo: '경기 한 판의 수백 개 기록을 사람이 눈으로 다 확인할 수는 없습니다.',
      headlineEn: 'A single match leaves hundreds of recorded values, and checking by eye that every one is correct does not scale.',
      pointsKo: [
        '**수백 개 값** 중 하나만 틀려도 그 위의 전적 · 통계 · 밸런스 분석이 어긋납니다.',
        '손으로는 "총 골 수 = 골로 끝난 슈팅 수"를 **경기마다** 계산해야 합니다.',
        '형식은 맞아도 **값끼리 어긋나는** 경우는 찾기 어렵고, 기준도 사람마다 다릅니다.'
      ],
      pointsEn: [
        'Match history, statistics, and balance analysis all build on the **hundreds of values** one FC Online match leaves behind. One wrong value skews them all.',
        'Checking by hand means **calculating relations for every match**, such as "total goals = shots that ended in a goal".',
        'Values can each be well-formed yet **contradict each other**, which is hard to spot by eye, and every checker judges differently.'
      ]
    },
    approach: {
      headlineKo: '"정상"은 규칙으로 정하고, 반복은 툴에, 예외는 사람에게 맡겼습니다.',
      headlineEn: 'Define "what correct looks like" once as rules, let the tool do the repetitive checks, and leave judgment calls on exceptions to people.',
      pointsKo: [
        '코드 규칙: "성공 패스 ≤ 시도 패스" 같은 기준을 옮겨, 누가 돌려도 결과가 같습니다.',
        '스키마 로직화: **데이터 간의 연관성**을 로직으로 만들고, 기준값은 스키마 파일에서 읽습니다.',
        '목표 3가지: 반복 확인 줄이기 · 누구든 같은 판정 · 예외에 집중하기.'
      ],
      pointsEn: [
        'Checks people did in their heads, such as "pass successes can never exceed attempts", became **code rules**, so anyone gets the same answer at any time.',
        'The schema became logic: **links between values** are written as rules, and the expected values are read from the data specification (schema) file.',
        'Three goals: less repetitive checking, the same pass / fail verdict whoever checks, and more time for rare edge cases.'
      ]
    },
    method: {
      headlineKo: '매치 · 메타데이터 · 녹화 영상으로 품질 기준 4가지를 자동 검사했습니다.',
      headlineEn: 'Using FC Online match data, metadata, and match recordings, I turned four data quality criteria into automatic checks.',
      data: [
        {
          nameKo: '매치 상세 (넥슨 Open API)',
          nameEn: 'Match detail (Nexon Open API)',
          descKo: '경기마다 두 참가자의 팀 기록, 슈팅 상세, 선수별 기록',
          descEn: 'Team stats, shot details, and per-player stats for both participants in every match'
        },
        {
          nameKo: '메타데이터',
          nameEn: 'Metadata',
          descKo: '선수 · 시즌 · 매치 종류 목록. 기록된 ID가 실제 값인지 대조',
          descEn: 'Lists of players, seasons, match types, and more, used to confirm recorded IDs really exist'
        },
        {
          nameKo: '데이터 명세 (스키마)',
          nameEn: 'Data specification (schema)',
          descKo: '값마다 정한 형식 · 허용 범위 · 코드',
          descEn: 'The format, allowed range, and codes set for each value'
        },
        {
          nameKo: '경기 녹화 영상',
          nameEn: 'Match recordings',
          descKo: '기록된 골 시간 · 슈팅 위치가 실제 장면과 맞는지 대조',
          descEn: 'Video used to confirm that recorded goal times and shot positions match the actual scene'
        }
      ],
      methods: [
        {
          nameKo: '데이터 품질 4가지 기준',
          nameEn: 'Four data quality criteria',
          descKo: '완전성 → 유효성 → 정합성 → 일관성 순으로, 빠진 값부터 모순까지',
          descEn: 'Checked in order: completeness → validity → consistency → cross-record agreement, from missing values to contradictions'
        },
        {
          nameKo: '스키마 로직화',
          nameEn: 'Schema turned into logic',
          descKo: '데이터 간의 연관성을 영역별 로직으로 만들고, 기준값은 명세에서 읽어 판정',
          descEn: 'Links between values become one logic module per check area, with expected values read from the spec'
        },
        {
          nameKo: '시간 동기화',
          nameEn: 'Time synchronization',
          descKo: '골 시각을 녹화 영상의 시각과 맞춰, 문제 장면을 바로 재생',
          descEn: 'Aligns goal times with the recording so a flagged scene can be played right away'
        },
        {
          nameKo: '유사도 매칭',
          nameEn: 'Similarity matching',
          descKo: '알려진 이슈 목록과 비교해 **처음 보는 문제만** 남김',
          descEn: 'Compares new findings with the known-issue list so **only genuinely new problems** remain'
        }
      ]
    },
    solution: {
      headlineKo: '녹화부터 검증 · 장면 확인 · 판정까지 한 프로그램에서 끝냅니다.',
      headlineEn: 'I built one program that covers everything from recording the match to validation, scene review, and the pass / fail verdict.',
      flow: [
        { titleKo: '경기 녹화 · 데이터 불러오기', titleEn: 'Record the match, load its data' },
        { titleKo: '스키마 로직으로 검증', titleEn: 'Validate with schema logic' },
        { titleKo: '문제 장면 · 좌표 확인', titleEn: 'Review the scene & positions' },
        { titleKo: '기존 이슈와 대조', titleEn: 'Match against known issues' },
        { titleKo: 'Pass / Fail 리포트', titleEn: 'Pass / fail report' }
      ],
      pointsKo: [
        '녹화부터 검증까지: 경기 녹화와 데이터 검증을 **한 프로그램**에서 진행합니다.',
        '실시간 로직 수정: 고친 로직을 **서버에 반영하면** 바로 검증에 적용됩니다.',
        '오탐 줄이기: 정상을 문제로 잡지 않도록 몰수 경기 같은 **예외까지 규칙**에 넣었습니다.',
        '피치 시각화: 슈팅 · 어시스트 좌표를 **2D / 3D 피치**에 그려 이상을 바로 봅니다.',
        '바로 실행: 설치 없이 실행되는 단일 프로그램으로 배포합니다.'
      ],
      pointsEn: [
        'From recording to validation: recording the match and checking its data happen **in one program**.',
        'Live logic edits: once changed logic **is on the server**, the checks use it right away.',
        'The most effort went into cutting **false alarms** (correct data flagged as wrong). Only when exceptions such as forfeits are in the rules can warnings be trusted.',
        'Shot and assist positions are drawn **on a 2D / 3D pitch**, exposing problems such as meaningless default coordinates at a glance.',
        'It ships as a single no-install executable.'
      ]
    },
    result: {
      headlineKo: '반복 확인은 규칙이 대신하고, 누가 봐도 같은 기준으로 판정합니다.',
      headlineEn: 'Rules now do the repetitive checking people did by hand, and anyone gets the same verdict under the same criteria.',
      metrics: [
        {
          valueKo: '4가지 기준',
          valueEn: '4 criteria',
          labelKo: '품질 판정 기준',
          labelEn: 'Criteria that define data quality',
          noteKo: '완전성 · 유효성 · 정합성 · 일관성',
          noteEn: 'Completeness, validity, consistency, cross-record agreement'
        },
        {
          valueKo: '20여 개 규칙',
          valueEn: '6 areas · 20+ rules',
          labelKo: '6개 영역의 매치 데이터 검사',
          labelEn: 'Checks applied to FC Online match data',
          noteKo: '세부 내용은 기술 상세 "검사 규칙"',
          noteEn: 'See "Quality Rules" in the deep dive below'
        }
      ],
      pointsKo: [
        '사람의 시간: 승부차기 · 몰수 · 자책골 같은 **예외 상황**에 집중합니다.',
        '다른 곳에도: **부스트랩**의 넥슨 API 응답 확인에 같은 방식을 적용했습니다.'
      ],
      pointsEn: [
        'People can spend their time on **edge cases rules cannot easily capture**, such as shoot-outs, forfeits, and own goals.',
        'The same approach is used in **BoostLab** to check Nexon Open API responses, so the numbers on screen match the game\'s records.'
      ]
    },
    lessons: {
      headlineKo: '값 하나보다 값 사이의 관계를 볼 때 진짜 문제가 드러났습니다.',
      headlineEn: 'I learned that real problems show up when you check how values relate, not just each value on its own.',
      pointsKo: [
        '오탐이 적어야 쓰인다: 명세의 "정상"을 알고, 맥락마다 기대값을 달리했습니다.',
        '측정이 먼저: 느린 원인은 검사 로직이 아니라 **이름 조회**였습니다.',
        '구조의 재사용: 명세를 참조하는 구조는 다른 데이터에도 그대로 통했습니다.'
      ],
      pointsEn: [
        'A checker is used only if it rarely cries wolf. The key was knowing exactly what the spec calls "normal" and adapting expectations to context.',
        'Measure first. The slowdown was name lookups, not the check logic I suspected, and I now confirm the output is unchanged after a fix.',
        'Because the criteria come from the spec, the same approach carried over to entirely different data.'
      ],
      nextKo: [
        '새 기능에 맞춘 검사 항목 설계와 자동 검사 범위 확장',
        '검사 영역 · 경기를 골라 보는 필터와 스냅샷 형태의 시각화',
        '시각화 화면에서 최신 규칙으로 바로 다시 검사하기'
      ],
      nextEn: [
        'Design checks for new features and widen automatic coverage',
        'Filters by check area or match, and snapshot-style visualization',
        'Re-run the latest rules directly from the visualizer'
      ]
    }
  },

  sections: [
    {
      titleKo: '툴 구조와 데이터 흐름',
      titleEn: 'Tool Structure & Data Flow',
      tocKo: '구조',
      tocEn: 'Structure',
      summaryKo: '어떤 데이터를 읽고, 명세 · 규칙 모듈 · 화면으로 어떻게 나눴는지 정리했습니다.',
      summaryEn: 'What data the tool reads, and how it splits into spec, rule modules, and screens.',
      contentKo: `> 예시는 모두 넥슨 Open API에 공개된 FC Online 매치 상세 데이터입니다.

### 1. 검사 대상 데이터
매치 하나에는 참가자별 기록이 서로 맞물려 들어 있습니다.
- \`matchDetail\`: 결과 · 점유율 · 카드 등 경기 요약
- \`shoot\` · \`shootDetail[]\`: 슈팅 · 골 요약과 슈팅마다의 상세 기록
- \`pass\` · \`defence\`: 패스 · 수비 기록
- \`player[].status\`: 선수별 개인 기록

### 2. 명세 참조와 경로 탐색
- 검사 항목 · 타입 · 허용 값을 YAML 명세 파일에서 읽어 옵니다.
- 깊이 들어간 값도 경로만으로 찾습니다. 예: \`matchInfo[1].player[5].status.tackle\`

### 3. 영역별 모듈
- 슈팅 · 패스 · 수비처럼 검사 영역마다 규칙을 독립 모듈로 두었습니다.
- 시각화 모듈도 영역별로 나눴습니다.

### 4. 화면과 리포트
- 영상 동기화: 검사 결과에서 해당 장면으로 바로 이동합니다.
- 피치 시각화: 선수 · 공 · 슈팅 좌표를 2D / 3D 피치 위에 그립니다.
- 리포트: 항목별 Pass / Fail을 만들고, 알려진 이슈와 유사도로 대조합니다.
- 확장: 새 기능은 탭 단위로 붙입니다.`,
      contentEn: `> All examples use the public FC Online match detail data from the Nexon Open API.

### 1. Input Data
One match holds interlocking records for each participant.
- \`matchDetail\`: match summary such as result, possession, and cards
- \`shoot\` · \`shootDetail[]\`: shot and goal totals, plus a detailed record for every shot
- \`pass\` · \`defence\`: passing and defending stats
- \`player[].status\`: per-player stats

### 2. Spec Lookup & Path Resolution
- Check targets, types, and allowed values are read from YAML spec files.
- Deep values are found by path alone, e.g. \`matchInfo[1].player[5].status.tackle\`.

### 3. Per-Area Modules
- Shots, passes, and defending each have their own rule module.
- Visualization modules are split by area as well.

### 4. Screens & Reports
- Video sync: jump from a check result straight to the scene.
- Pitch view: players, ball, and shot positions drawn on a 2D / 3D pitch.
- Reports: pass / fail per item, matched against known issues by similarity.
- Extension: new features plug in as tabs.`,
      architectureDiagrams: [
        {
          id: 'diag-automation-system',
          tabTitleKo: '시스템 아키텍쳐',
          tabTitleEn: 'System Architecture',
          titleKo: '시스템 아키텍쳐',
          titleEn: 'System Architecture',
          diagram: 'dqg-architecture'
        }
      ]
    },
    {
      titleKo: '검사 규칙',
      titleEn: 'Quality Rules',
      tocKo: '검사 규칙',
      tocEn: 'Rules',
      summaryKo: '네 가지 품질 기준별로, 매치 데이터에 실제로 거는 검사를 모았습니다.',
      summaryEn: 'The checks run on match data, grouped by the four quality criteria.',
      contentKo: `데이터 품질은 값이 "있는지"가 아니라, 분석에 써도 될 만큼 믿을 수 있는지입니다.
값마다 형식이 맞아도, 서로 맞물린 값이 어긋나면 믿을 수 없습니다.

### 1. 완전성 · 유효성 — 있어야 할 값이 약속된 형식인가
- 필수 값: 슈팅마다 \`goalTime\`, \`x\`, \`y\`, \`type\`, \`result\`, \`spId\`가 모두 있는지
- 허용 코드: 값이 약속된 코드 안에 있는지
  - \`matchResult\`: "승" · "무" · "패"
  - \`matchEndType\`: 0 · 1 · 2
  - \`controller\`: keyboard · pad · etc
  - \`shootDetail[].type\`: 1~12, \`result\`: 1~3
- 좌표 범위: \`x\`, \`y\`, \`assistX\`, \`assistY\`가 경기장 기준 0~1 안에 있는지

### 2. 정합성 — 요약과 상세, 값과 값이 맞는가
- 요약 ↔ 상세: 합계와 내역이 같은지
  - \`shootTotal\` = \`shootDetail\` 항목 수
  - \`goalTotal\` = 골(\`result: 3\`)로 끝난 슈팅 수
  - \`goalTotal\` = \`goalInPenalty + goalOutPenalty + goalPenaltyKick\`
  - 선수별 \`player[].status\`의 골 · 패스 합계 = 팀 \`shoot\` · \`pass\` 요약
- 값 사이 관계: 말이 되는 숫자인지
  - 성공 ≤ 시도: \`passSuccess ≤ passTry\`, \`tackleSuccess ≤ tackleTry\`
  - 유효 슈팅 · 헤딩 골: \`effectiveShootTotal ≤ shootTotal\`, \`goalHeading ≤ shootHeading\`
  - 어시스트: \`assist\`가 false면 \`assistSpId\`가 -1, true면 실제 선수 ID
  - 페널티박스: \`inPenalty\`가 슈팅 좌표의 박스 안 여부와 일치

### 3. 일관성 — 두 참가자의 기록이 서로 맞는가
- 두 참가자의 \`possession\` 합이 100인지
- 양쪽 골 수 비교가 각자의 \`matchResult\`와 맞는지
  - 몰수 등 \`matchEndType\` 예외는 따로 처리

### 4. 메타데이터 · 맥락
- \`spId\`, \`spPosition\`, \`seasonId\`, \`matchType\`이 메타데이터 목록에 실제로 있는지
- \`matchType\`에 따라 기대값이 다른 항목은 규칙을 달리 적용

### 5. 시간 · 장면
- \`goalTime\`에 함께 담긴 전 · 후반, 연장, 승부차기 구간을 풀어 실제 경기 시각으로 바꿉니다.
- 바꾼 시각으로 녹화 영상의 해당 장면을 나란히 확인합니다.`,
      contentEn: `Data quality is not whether a value exists, but whether it is reliable enough for analysis. Every value can be well-formed while related values still disagree.

### 1. Completeness & Validity — Is Each Required Value There, in the Agreed Form?
- Required values: every shot has \`goalTime\`, \`x\`, \`y\`, \`type\`, \`result\`, and \`spId\`
- Allowed codes: each value stays within its agreed codes
  - \`matchResult\`: 승 / 무 / 패 (win / draw / loss)
  - \`matchEndType\`: 0 / 1 / 2
  - \`controller\`: keyboard / pad / etc
  - \`shootDetail[].type\`: 1–12, \`result\`: 1–3
- Coordinate range: \`x\`, \`y\`, \`assistX\`, \`assistY\` within the 0–1 pitch range

### 2. Consistency — Do Summaries, Details, and Values Agree?
- Summary ↔ detail: totals match line items
  - \`shootTotal\` = number of \`shootDetail\` entries
  - \`goalTotal\` = shots with \`result: 3\` (goal)
  - \`goalTotal = goalInPenalty + goalOutPenalty + goalPenaltyKick\`
  - Per-player \`player[].status\` goals and passes = team \`shoot\` and \`pass\` totals
- Relations: the numbers make sense
  - Successes ≤ attempts: \`passSuccess ≤ passTry\`, \`tackleSuccess ≤ tackleTry\`
  - Effective shots and headers: \`effectiveShootTotal ≤ shootTotal\`, \`goalHeading ≤ shootHeading\`
  - Assists: \`assist: false\` means \`assistSpId = -1\`; \`assist: true\` needs a real player ID
  - Penalty box: \`inPenalty\` agrees with whether the shot position is inside the box

### 3. Cross-Record Agreement — Do Both Participants Agree?
- Both participants' \`possession\` adds up to 100
- The goal comparison matches each side's \`matchResult\`
  - Forfeits and other \`matchEndType\` exceptions are handled separately

### 4. Metadata & Context
- \`spId\`, \`spPosition\`, \`seasonId\`, \`matchType\` exist in the metadata lists
- Rules change where expectations differ by \`matchType\`

### 5. Time & Scene
- \`goalTime\` packs the half, extra time, and shoot-out together; it is decoded into real match time.
- The decoded time brings up the matching scene in the recording, side by side.`,
      architectureDiagrams: [
        {
          id: 'diag-automation-checks',
          tabTitleKo: '품질 검사 단계',
          tabTitleEn: 'Quality Check Layers',
          titleKo: '품질 검사 단계 (FC Online 매치 상세 데이터 적용)',
          titleEn: 'Quality Check Layers (Applied to FC Online Match Detail)',
          diagram: 'dqg-checks'
        }
      ]
    },
    {
      titleKo: '엔지니어링 포인트',
      titleEn: 'Engineering Notes',
      tocKo: '엔지니어링',
      tocEn: 'Engineering',
      highlight: true,
      summaryKo: '오탐 줄이기, 속도 개선, 같은 선수 카드 구분을 문제 → 해결 → 결과로 정리했습니다.',
      summaryEn: 'False alarms, speed, and duplicate player cards, each as problem, fix, result.',
      contentKo: `### 1. 오탐 줄이기 — 경고가 많으면 아무도 믿지 않는다
- 문제: 명세를 문자 그대로 적용하면, 겉보기엔 이상한 정상 데이터까지 문제로 잡힙니다.
  - 어시스트가 없을 때의 \`assistSpId = -1\`
  - 몰수 경기에서 골 수와 맞지 않는 \`matchResult\`
  - 승부차기 골이 섞인 \`goalTime\`
- 해결: "없음"을 뜻하는 값과 특정 조건에서만 의미 있는 값을 규칙에서 구분했습니다.
  - 관련 값끼리 교차 확인합니다. 예: \`assist\`와 \`assistSpId\`
  - 판정은 영역별 규칙 모듈 한 곳에서만 내려, 같은 문제가 경고 두 개로 나오지 않습니다.
- 결과: 리포트에는 실제 문제만 남아, 경고를 믿고 바로 확인할 수 있습니다.

### 2. 속도 — 느린 곳을 측정한 뒤에 고치기
- 문제: 선수 ID(\`spId\`)를 이름으로 바꿀 때마다 수만 명분 메타데이터를 처음부터 검색했습니다.
  - 경기 수가 늘수록 급격히 느려졌습니다.
- 해결: 추측 대신 프로파일링으로 병목을 찾고, 메타데이터를 한 번만 읽어 사전(dict)으로 캐시했습니다.
  - 검사는 별도 스레드에서 돌려, 검사 중에도 화면이 멈추지 않습니다.
- 결과: 전후 결과 파일의 해시(sha256)를 비교해, 출력이 한 글자도 안 바뀌었는지 확인합니다.

### 3. 선수 식별 — 같은 선수 카드를 양 팀이 쓸 때
- 문제: 두 참가자가 같은 선수 카드(같은 \`spId\`)를 쓸 수 있어, \`spId\`만으로 묶으면 두 팀 기록이 섞입니다.
- 해결: 어느 참가자(\`matchInfo[]\`)의 기록인지와 \`spId\`를 함께 써서 선수를 식별합니다.
  - 피치에 그릴 때 애매하면, 이벤트 좌표에 가장 가까운 선수로 정합니다.
- 결과: "선수별 합계 = 팀 요약" 검사가 올바른 팀 기준으로 계산되고, 피치 표시도 맞는 선수에 붙습니다.`,
      contentEn: `### 1. Cutting False Alarms — Nobody Trusts a Tool That Cries Wolf
- Problem: Applying the spec literally flags correct data that only looks odd.
  - \`assistSpId = -1\` when there is no assist
  - A \`matchResult\` that does not match the goals in a forfeit
  - A \`goalTime\` that includes shoot-out goals
- Fix: Rules separate values the spec defines as "none" from values that only matter under certain conditions.
  - Related values are cross-checked, e.g. \`assist\` and \`assistSpId\`.
  - Each area's rule module is the only place a verdict is made, so one problem never becomes two warnings.
- Result: Only real problems stay in the report, so people can trust a warning and act on it.

### 2. Speed — Measure Before You Fix
- Problem: Each time the results screen turned a player ID (\`spId\`) into a name, it searched tens of thousands of metadata entries from scratch.
  - It got much slower as matches piled up.
- Fix: Profiling, not guessing, found the bottleneck; the metadata is now read once and cached as a dict.
  - Checks run on a separate thread, so the screen never freezes.
- Result: The check logic is untouched, so output file hashes (sha256) are compared before and after to confirm nothing changed.

### 3. Player Identity — When Both Teams Use the Same Card
- Problem: Both participants can field the same player card (same \`spId\`), so grouping by \`spId\` alone mixes the two teams.
- Fix: Players are identified by participant (\`matchInfo[]\`) plus \`spId\`.
  - On the pitch, any ambiguity goes to the player closest to the event position.
- Result: Checks such as "player totals = team summary" use the right team, and pitch markers attach to the right player.`
    }
  ]
};

export default dataQualityGuard;
