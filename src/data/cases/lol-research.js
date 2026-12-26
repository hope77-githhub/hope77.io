// =========================================================================
// 1. LoL 커뮤니케이션 패턴 및 SNA 분석 (arXiv:2512.20116)
// =========================================================================
const lolResearch = {
  id: 'log-entry-com-study',
  category: 'Research / Data Engineering',
  badgeTextKo: '완료',
  badgeTextEn: 'Completed',
  badgeType: 'purple',
  titleKo: 'RTS (LoL) 팀 커뮤니케이션 패턴 연구 — 결정적 순간, 팀은 어떻게 대화하는가',
  titleEn: 'RTS (LoL) Team Communication Research — How Teams Talk at Decisive Moments',
  tabLabelKo: 'Team Communication 연구',
  tabLabelEn: 'Team Communication study',
  spotlight: {
    kind: 'paper',
    icon: 'fas fa-graduation-cap',
    labelKo: 'arXiv 논문',
    labelEn: 'arXiv paper',
    textKo: '2저자 · 파이프라인 설계와 통계 분석 담당',
    textEn: '2nd author · pipeline design and statistical analysis'
  },
  // One sentence that says exactly what it is: the same one in the room, the list, the garage and on its page
  summaryKo: 'LoL 팀의 대화가 결정적 순간에 어떻게 달라지는지, 84경기의 음성과 게임 기록으로 밝힌 연구입니다.',
  summaryEn: 'A study of how LoL teams talk at decisive moments, from the voices and game logs of 84 matches.',
  // The story in three lines (room and list): what was wrong, how it was fixed, what came of it
  brief: {
    startKo: '팀의 대화가 경기에 어떤 영향을 주는지, 숫자로 설명할 방법이 없었습니다.',
    startEn: 'There was no way to show in numbers what a team’s talk does to its game.',
    fixKo: '두 기록의 시각을 50ms 미만 오차로 맞추고, 발화 45,660개를 정보 공유, 지시, 수락으로 나눴습니다.',
    fixEn: 'I lined the two records up to within 50 ms, and sorted 45,660 utterances into informing, directing and committing.',
    resultKo: '결정적 순간에는 대화가 정보 공유에서 지시와 수락 중심으로 바뀌었습니다.',
    resultEn: 'At decisive moments the talk moves from informing to directing and committing.'
  },
  roleKo: '리드 데이터 엔지니어 (2저자 / 파이프라인 설계, 음성-로그 동기화, 통계 모델링)',
  roleEn: 'Lead Data Engineer (2nd Author / Pipeline Architecture, Audio-Log Sync, Statistical Modeling)',
  // role as a list, shown as chips; the first item is the position
  roleItemsKo: ['리드 데이터 엔지니어', '2저자', '파이프라인 설계', '음성-로그 동기화', '통계 모델링'],
  roleItemsEn: ['Lead Data Engineer', '2nd Author', 'Pipeline Architecture', 'Audio-Log Sync', 'Statistical Modeling'],
  period: '2023.09 – 2025.09',
  publication: 'arXiv:2512.20116',
  paperUrl: 'https://arxiv.org/abs/2512.20116',
  repoUrl: 'https://github.com/hope77-githhub/Proj_code',
  // Code technologies only (language, framework, core library or model); no build/test tools or techniques
  techStack: ['Python', 'pandas · NumPy', 'RoBERTa', 'NetworkX'],
  // What the project ran on: data sources and inputs
  dataUsedKo: ['Riot API 게임 로그', 'Discord 팀 음성 45,660개', '선수 설문 · 코칭 인터뷰'],
  dataUsedEn: ['Riot API game logs', '45,660 Discord team voice lines', 'Player surveys & coaching interviews'],

  story: {
    kind: 'puzzle',
    start: {
      headlineKo: '팀의 대화가 경기에 어떤 영향을 주는지 궁금했습니다.',
      headlineEn: 'I wondered what a team’s talk does to its game.',
      textKo: [
        'LoL 팀 코치로 일할 때 선수들이 게임 중에 얼마나 자주 말하고 답하는지 분석해 소통 방식을 다듬었습니다.',
        '그런데 분석은 킬, 데스, 승패 같은 결과에 머물러 있었습니다. 대화가 경기에 주는 영향은 숫자로 설명할 방법이 없었습니다.'
      ],
      textEn: [
        'As a League of Legends coach, I studied how often my players spoke and answered during a game, and worked on how they talked to each other.',
        'But analysis stopped at outcomes such as kills, deaths and wins. There was no way to show in numbers what the talk itself did.'
      ]
    },
    fix: {
      turns: [
        {
          titleKo: '말이 많은 팀이 이기는 것은 아니었습니다',
          titleEn: 'The team that talks more does not win more',
          textKo: '음성과 게임 기록을 대조해 보니 말의 양과 승패는 관계가 없었습니다. 그래서 질문을 "언제, 누가, 무슨 말을 하는가"로 바꿨습니다.',
          textEn: 'Comparing voices with game logs showed no link between how much a team talks and whether it wins. So I changed the question to when, who and what.'
        },
        {
          titleKo: '같은 순간을 맞추는 것부터 어려웠습니다',
          titleEn: 'Lining up the same moment was the first obstacle',
          textKo: '게임 기록과 음성은 서로 다른 시계로 남습니다. 두 기록에 같은 기준 시각을 붙이고 보간으로 지연을 보정해, 오차를 **50ms 미만**으로 줄였습니다.',
          textEn: 'Game logs and voices run on different clocks. I stamped both with the same reference time and corrected the lag by interpolation, down to **under 50 ms**.'
        },
        {
          titleKo: '말을 세지 않고 역할로 나눴습니다',
          titleEn: 'I sorted the talk by its role instead of counting it',
          textKo: '언어 모델 RoBERTa가 발화 45,660개를 세 가지로 구분했습니다. 정보 공유("미드 플래시 없음"), 지시("원딜 먼저 물어"), 수락("내가 들어갈게")입니다.',
          textEn: 'The language model RoBERTa sorted 45,660 utterances into three kinds: informing (“mid has no flash”), directing (“dive their ADC first”) and committing (“I’ll go in”).'
        },
        {
          titleKo: '누가 누구에게 말하는지 이어 봤습니다',
          titleEn: 'I drew who speaks to whom',
          textKo: '선수를 점으로, 말의 흐름을 선으로 이어 대화 네트워크를 그렸습니다. 그리고 14분 전과 후, 평상시와 교전(한타, 오브젝트 싸움)을 서로 비교했습니다.',
          textEn: 'Players became points and messages became lines. I then compared the networks before and after 14 minutes, and calm play against fights over teams and objectives.'
        },
        {
          titleKo: '숫자가 현장과 맞는지 물어봤습니다',
          titleEn: 'I asked the players whether the numbers were right',
          textKo: '프로팀 Pro B에서는 한 사람이 대화를 독점하는 패턴이 보였습니다. 선수 설문(p < .05)과 코칭 스태프 인터뷰에서도 화자 독점과 피드백 부재가 확인됐습니다.',
          textEn: 'In one pro team, Pro B, a single player dominated the talk. A player survey (p < .05) and interviews with the coaching staff confirmed it, along with missing feedback.'
        }
      ]
    },
    made: {
      headlineKo: '수집부터 시각 맞추기, 분석, 리포트까지 이어지는 파이프라인을 직접 만들었습니다.',
      headlineEn: 'I built the whole pipeline myself, from collecting and lining up the records to analysis and reports.',
      flow: [
        { titleKo: '게임 이벤트 수집', titleEn: 'Collect game events' },
        { titleKo: '음성 녹음 · 텍스트 변환', titleEn: 'Record & transcribe voice' },
        { titleKo: '시각 맞추기 (보간)', titleEn: 'Align timestamps (interpolation)' },
        { titleKo: '발화 의도 분류', titleEn: 'Classify intent' },
        { titleKo: '대화 네트워크 분석', titleEn: 'Analyze the conversation network' }
      ],
      does: [
        {
          titleKo: '경기 자동 감지',
          titleEn: 'Detects every match',
          textKo: '시작과 종료를 감지해 모든 이벤트를 누락 없이 기록',
          textEn: 'Notices the start and the end, and logs every event with none lost'
        },
        {
          titleKo: '5인 음성 기록',
          titleEn: 'Records five voices',
          textKo: 'Discord 봇이 끊김 없이 녹음해 텍스트로 변환',
          textEn: 'A Discord bot records without gaps and turns speech into text'
        },
        {
          titleKo: '자동 리포트',
          titleEn: 'Reports by itself',
          textKo: '경기가 끝나면 데이터를 검증하고 메일로 발송',
          textEn: 'After a match it validates the data and mails a report'
        }
      ]
    },
    result: {
      headlineKo: '결정적 순간에는 대화가 정보 공유에서 "지시와 수락" 중심으로 바뀌었습니다.',
      headlineEn: 'At decisive moments, a team’s talk moves from informing to directing and committing.',
      metrics: [
        {
          valueKo: '84경기 · 45,660개',
          valueEn: '84 matches · 45,660',
          labelKo: '분석한 경기 · 발화 수',
          labelEn: 'Matches and utterances analyzed',
          noteKo: '게임 기록 + 5인 음성을 결합한 데이터셋',
          noteEn: 'Game logs combined with five-player voice'
        },
        {
          valueKo: '< 50ms',
          valueEn: '< 50 ms',
          labelKo: '기록 ↔ 음성 시각 오차',
          labelEn: 'Timing error between logs and voice',
          noteKo: '이벤트 누락률 0%',
          noteEn: '0% event loss'
        },
        {
          valueKo: 'p < .001',
          valueEn: 'p < .001',
          labelKo: '결정적 순간의 대화 변화',
          labelEn: 'Shift in conversation structure at decisive moments',
          noteKo: '우연히 나올 확률 0.1% 미만',
          noteEn: 'Less than a 0.1% chance of being random'
        },
        {
          valueKo: 'arXiv:2512.20116',
          valueEn: 'arXiv:2512.20116',
          labelKo: 'arXiv 논문 공개',
          labelEn: 'Paper published on arXiv',
          noteKo: '2저자 · 파이프라인 설계와 통계 분석 담당',
          noteEn: 'Second author; pipeline design and statistics'
        }
      ],
      pointsKo: [
        '참여 확산: 결정적 순간에는 대화 참여가 팀 전체로 고르게 퍼졌습니다.',
        '코칭 도구 가능성: 기록과 음성만으로 팀의 소통 문제를 진단할 수 있음을 보였습니다.'
      ],
      pointsEn: [
        'Wider participation: at decisive moments the talk spread evenly over the whole team.',
        'A case for coaching tools: game logs and voices alone were enough to diagnose how a team communicates.'
      ]
    },
    lessons: {
      headlineKo: '숫자는 현장 문제를 진단할 때 쓸모 있고, 교차 확인할 때 믿을 수 있습니다.',
      headlineEn: 'I learned that numbers matter when they diagnose a real problem, and can be trusted when field research backs them up.',
      pointsKo: [
        '진단이 목적: 숫자 나열이 아니라 현장 문제를 찾고 해법을 내야 의미가 있었습니다.',
        '혼합 연구: 로그 지표(p < .001)를 설문(p < .05) · 인터뷰와 교차 검증해야 했습니다.'
      ],
      pointsEn: [
        'Analysis earns its value not by listing numbers, but by diagnosing real problems such as speaker monopoly and missing feedback, and pointing to a fix.',
        'Mixed methods: instead of relying on one data source, log-based metrics (p < .001) had to be cross-checked against surveys (p < .05) and interviews to explain reality.'
      ]
    }
  },

  sources: {
    summaryKo: '84경기, 45,660개 발화를 언어 모델, 네트워크, 통계로 분석했습니다.',
    summaryEn: '45,660 utterances from 84 matches, studied with a language model, network analysis and statistics.',
    data: [
      {
        nameKo: '게임 이벤트 로그 (Riot API)',
        nameEn: 'Game event logs (Riot API)',
        descKo: '킬 · 오브젝트 등 경기 사건을 밀리초 단위 시각과 함께 기록',
        descEn: 'Match events such as kills and objectives, each stamped to the millisecond'
      },
      {
        nameKo: '팀 음성 대화 (Discord 봇)',
        nameEn: 'Team voice chat (Discord bot)',
        descKo: '5명 음성을 녹음해 텍스트로 바꾼(STT) 발화 45,660개',
        descEn: 'Five-player voice channels recorded and transcribed (speech-to-text): 45,660 utterances'
      },
      {
        nameKo: '선수 설문 · 코칭 스태프 인터뷰',
        nameEn: 'Player surveys & coaching interviews',
        descKo: '결과가 실제 팀 상황과 맞는지 확인하는 자료',
        descEn: 'Used to check that the numbers matched what was really happening in the team'
      }
    ],
    methods: [
      {
        nameKo: '보간(Interpolation)',
        nameEn: 'Time-series interpolation',
        descKo: '주기가 다른 두 데이터의 시각을 **50ms 미만** 오차로 정렬',
        descEn: 'Mathematically aligns two streams recorded at different rates to **under 50 ms**'
      },
      {
        nameKo: 'RoBERTa 언어 모델',
        nameEn: 'RoBERTa language model',
        descKo: '발화마다 정보 공유 · 지시 · 수락 중 의도를 자동 분류',
        descEn: 'Automatically labels each utterance as informing, directing, or committing'
      },
      {
        nameKo: '소셜 네트워크 분석 (SNA)',
        nameEn: 'Social network analysis (SNA)',
        descKo: '대화가 고르게 퍼졌는지(밀도), 한 사람에 쏠렸는지(중심화)',
        descEn: 'Measures whether talk spreads across the team (density) or concentrates on one person (centralization)'
      },
      {
        nameKo: '통계 검증 + 혼합 연구',
        nameEn: 'Statistical tests + mixed methods',
        descKo: '가설 검증으로 우연이 아님을 확인, 설문 · 인터뷰와 교차 확인',
        descEn: 'Hypothesis tests rule out chance, and results are cross-checked against surveys and interviews'
      }
    ]
  },

  sections: [
    {
      titleKo: '분석 설계',
      titleEn: 'Analysis Design',
      tocKo: '분석 설계',
      tocEn: 'Analysis design',
      summaryKo: '발화를 세 가지 의도로 나누고, 구간별 대화 네트워크 변화를 검증했습니다.',
      summaryEn: 'Utterances sorted into three intents, then network changes tested by game phase.',
      contentKo: `### 1. 발화 분류 — 화행 이론(Speech Act)
분류 기준은 화행 이론에서 가져왔습니다. 각 발화의 의도는 RoBERTa 모델이 자동으로 분류했습니다.
- 정보 공유(Informative): 게임 상태를 알리는 말. 예: "용 30초 전"
- 지시(Directive): 행동을 지시하는 말. 예: "뒤로 빼"
- 수락(Commissive): 지시를 받아들이거나 행동을 약속하는 말. 예: "알겠어"

### 2. 대화 네트워크 모델
- 노드(Node): 선수 한 명
- 유향 엣지(Directed Edge): 말한 사람에서 들은 사람으로 가는 발화
- 엣지 가중치: RoBERTa가 분류한 발화 의도

### 3. 비교 구간과 통계 검증
- 경기 흐름: 14분 이전 라인전 단계와 14분 이후 한타 · 운영 단계로 나눴습니다.
- 교전 상태: 일반 파밍 구간과 핵심 교전 구간(MoI, Moment of Interest)으로 나눴습니다.
- 검증: 구간별 밀도와 중심화 변화를 다변량 통계로 검증했습니다 (p < .001).`,
      contentEn: `### 1. Classifying Utterances — Speech Act Theory
The categories come from speech act theory. A RoBERTa model labeled the intent of each utterance.
- Informative: reports the game state. Example: "Dragon in 30s"
- Directive: tells someone what to do. Example: "Fall back"
- Commissive: accepts an order or commits to an action. Example: "Got it"

### 2. Conversation Network Model
- Node: one player
- Directed edge: an utterance, from the speaker to the listener
- Edge weight: the intent RoBERTa assigned

### 3. Comparison Windows & Statistical Tests
- Game phase: laning before 14 min vs teamfights and macro play after 14 min.
- Fight state: normal farming vs key fights (MoI, Moment of Interest).
- Test: changes in density and centralization were tested with multivariate statistics (p < .001).`
    },
    {
      titleKo: '수집 · 동기화 파이프라인',
      titleEn: 'Collection & Sync Pipeline',
      tocKo: '파이프라인',
      tocEn: 'Pipeline',
      highlight: true,
      summaryKo: '게임 이벤트와 5인 음성을 모아, 시각을 50ms 미만 오차로 맞춘 과정입니다.',
      summaryEn: 'How game events and five voices were collected and aligned to under 50 ms.',
      contentKo: `### 1. 게임 이벤트 수집
- Riot API와 게임 클라이언트 스키마 엔진으로 킬 · 데스 · 오브젝트 처치를 밀리초 단위로 모았습니다.

### 2. 음성 녹음 · 텍스트 변환
- Discord 봇이 5인 음성 채널을 패킷 청크로 나눠, 손실 없이 버퍼링했습니다.
- 녹음은 Whisper STT로 텍스트로 바꿨습니다.

### 3. 시각 맞추기
- 문제: 음성 발화 구간과 게임 이벤트는 샘플링 주기가 달라 시각이 어긋납니다.
- 해결: 두 기록에 Unix 타임스탬프를 붙이고, 스플라인 / 선형 보간으로 지연을 보정했습니다.
- 결과: 발화의 시작 · 끝 시각이 게임 이벤트와 프레임 수준으로 맞았습니다 (오차 **50ms 미만**).

### 4. 네트워크 지표 · 리포트
- NetworkX로 시간 구간마다 밀도와 중심성을 자동 계산했습니다.
- 중심성은 고유벡터 중심성과 외향 중심성을 썼습니다.
- 리포트에는 화자 독점, 의사소통 단절 같은 이상 패턴을 시각화해 담았습니다.`,
      contentEn: `### 1. Collecting Game Events
- Kills, deaths, and objectives were collected to the millisecond via the Riot API and a game-client schema engine.

### 2. Recording & Transcribing Voice
- A Discord bot split the five-player voice channel into packet chunks and buffered them without loss.
- Recordings were turned into text with Whisper STT.

### 3. Aligning Timestamps
- Problem: Utterances and game events are sampled at different rates, so their times drift apart.
- Fix: Both streams got Unix timestamps, and spline / linear interpolation corrected the lag.
- Result: Utterance start and end times lined up with game events at frame level (error **under 50 ms**).

### 4. Network Metrics & Reports
- NetworkX computed density and centrality for every time window.
- Centrality used eigenvector and out-degree measures.
- Reports visualized anomalies such as speaker monopoly and communication breakdowns.`,
      architectureDiagrams: [
        {
          id: 'diag-lol-pipeline',
          titleKo: '연구 파이프라인 — 게임 기록과 팀 음성이 연구 결과가 되기까지',
          titleEn: 'Research Pipeline — From Game Logs and Team Voice to Findings',
          diagram: 'lol-pipeline'
        }
      ]
    },
    {
      titleKo: '결과 상세',
      titleEn: 'Detailed Findings',
      tocKo: '결과 상세',
      tocEn: 'Findings',
      summaryKo: '어느 구간에서 어떤 지표가 바뀌었는지, Pro B를 어떻게 찾았는지 정리했습니다.',
      summaryEn: 'Which metrics changed in which phases, and how Pro B was spotted.',
      contentKo: `### 1. 결정적 순간의 대화 변화 (p < .001)
- 의사결정: 교전(MoI)과 14분 이후로 갈수록 정보 공유에서 지시 → 수락 중심으로 바뀌었습니다.
- 참여 구조: 교전 중에는 발언 참여 폭(밀도)이 넓어지고, 특정 인물에 대한 의존(중심화)은 줄었습니다.

### 2. Pro B를 찾아낸 지표
- 비교: 프로팀과 아마추어팀의 대화 네트워크를 함께 분석했습니다.
- 이상치: Pro B는 밀도가 낮고, 중심화가 비대칭적으로 높았습니다.`,
      contentEn: `### 1. How Talk Changes at Decisive Moments (p < .001)
- Decisions: In key fights (MoI) and after 14 min, talk moved from information sharing to directive → commissive.
- Participation: During fights, more players joined in (density rose) and reliance on one person fell (centralization dropped).

### 2. The Metrics That Flagged Pro B
- Comparison: Pro and amateur team networks were analyzed side by side.
- Anomaly: Pro B showed low density and lopsided, high centralization.`
    }
  ]
};

export default lolResearch;
