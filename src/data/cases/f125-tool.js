import f1Img5 from '../../assets/images/f1/05_tv_overlay_hud.webp';
import f1Img9 from '../../assets/images/f1/09_practice_setup_analysis.png';
import f1DemoPoster from '../../assets/images/f1/demo_poster_shanghai.webp';
import f1SetupKo from '../../assets/images/f1/v1/ui_setup_ko.png';
import f1SetupEn from '../../assets/images/f1/v1/ui_setup_en.png';
import f1CompareKo from '../../assets/images/f1/v1/ui_compare_ko.png';
import f1CompareEn from '../../assets/images/f1/v1/ui_compare_en.png';
import f1LiveKo from '../../assets/images/f1/v1/ui_live_ko.png';
import f1LiveEn from '../../assets/images/f1/v1/ui_live_en.png';
import f1LapsKo from '../../assets/images/f1/v1/ui_laps_ko.png';
import f1LapsEn from '../../assets/images/f1/v1/ui_laps_en.png';
import f1CornersKo from '../../assets/images/f1/v1/ui_corners_ko.png';
import f1CornersEn from '../../assets/images/f1/v1/ui_corners_en.png';
import f1TrackKo from '../../assets/images/f1/v1/ui_track_ko.png';
import f1TrackEn from '../../assets/images/f1/v1/ui_track_en.png';
import f1DemoVideo from '../../assets/videos/f1_demo_shanghai_race.mp4';

// =========================================================================
// 3. F125 Tool (실시간 텔레메트리 & AI 음성 엔지니어) — Demo 완성
// =========================================================================
const f125Tool = {
  id: 'log-entry-f1',
  category: 'Real-Time Telemetry & AI Voice',
  badgeTextKo: 'v1.1 완성 · 데모 공개',
  badgeTextEn: 'v1.1 · Demo Live',
  badgeType: 'success',
  titleKo: 'F125 Tool — F1 게임 속 나만의 AI 레이스 엔지니어',
  titleEn: 'F125 Tool — Your Own AI Race Engineer for the F1 Game',
  tabLabelKo: 'F125 Tool',
  tabLabelEn: 'F125 Tool',
  spotlight: {
    kind: 'first',
    icon: 'fas fa-flag-checkered',
    labelKo: '최초 사례',
    labelEn: 'First of its kind',
    textKo: '방송 오버레이와 AI 음성 엔지니어를 실시간 레이스 전략에 처음 접목',
    textEn: 'The first to bring a broadcast overlay and an AI voice engineer to real-time race strategy'
  },
  // One sentence that says exactly what it is: the same one in the room, the list, the garage and on its page
  summaryKo: '달리느라 못 보는 숫자를 대신 읽고, 지금 필요한 말만 무전해 주는 F1 게임용 AI 레이스 엔지니어입니다.',
  summaryEn: 'An AI race engineer for the F1 game: it reads the numbers for you and radios only what you need.',
  // The story in three lines (room and list): what was wrong, how it was fixed, what came of it
  brief: {
    startKo: '시속 300km로 달리며 화면의 작은 숫자를 읽으면 실수가 납니다.',
    startEn: 'Reading small figures on the screen at 300 km/h causes mistakes.',
    fixKo: '게임이 1초에 60번 보내는 값을 앱이 대신 읽고, 73가지 상황을 규칙으로 판단하게 했습니다.',
    fixEn: 'The app reads the values the game sends 60 times a second, and rules judge 73 situations.',
    resultKo: '지금 필요한 말만 AI 엔지니어가 무전으로 알려 줍니다.',
    resultEn: 'The AI engineer says on the radio only what the driver needs now.'
  },
  roleKo: '개인 프로젝트 · 기획, 데이터 수신 · 분석 서버, 무전 시스템, 음성 파인튜닝, 대시보드 · TV 오버레이',
  roleEn: 'Personal Project · Planning, Data Server, Radio System, Voice Fine-Tuning, Dashboard & TV Overlay',
  roleItemsKo: ['개인 프로젝트', '기획', '데이터 수신 · 분석 서버', '무전 시스템', '음성 파인튜닝', '대시보드 · TV 오버레이'],
  roleItemsEn: ['Personal Project', 'Planning', 'Data Server', 'Radio System', 'Voice Fine-Tuning', 'Dashboard & TV Overlay'],
  period: '2026.07 – 2027.01',
  periodEn: '2026.07 – 2027.01',
  repoUrl: 'https://github.com/hope77-githhub/F125_Personal_RaceEngineer',
  demoUrl: 'https://hope77-githhub.github.io/F125_Personal_RaceEngineer/',
  // Code technologies only (language, framework, core library or model); no build/test tools or techniques
  techStack: ['Python', 'FastAPI', 'WebSocket', 'React', 'Electron', 'GPT-SoVITS', 'Whisper'],
  // What the project ran on: data sources and inputs
  dataUsedKo: ['게임 텔레메트리 (UDP · 1초 60번)', '서킷 코너 맵 24개', '엔지니어 목소리 녹음 3분 36초'],
  dataUsedEn: ['Game telemetry (UDP, 60 per second)', 'Corner maps for 24 tracks', '3 min 36 s of race-engineer recordings'],

  story: {
    kind: 'trouble',
    start: {
      headlineKo: '달리면서는 숫자를 볼 틈이 없고, 달린 뒤에는 왜 느렸는지 알 수 없었습니다.',
      headlineEn: 'There is no time to read numbers while driving, and nobody to ask afterwards why a lap was slow.',
      textKo: [
        '게임 화면에 숫자는 있습니다. 하지만 시속 300km로 달리며 읽으면 실수가 납니다. 주행이 끝나도 어느 코너에서 왜 느렸는지 알려 주는 사람이 없습니다.',
        '실제 F1 드라이버에게는 "앞차와 1.3초", "이번 랩 박스"처럼 필요한 것만 무전하는 엔지니어가 있습니다. 게임에는 그 역할이 빠져 있었습니다.'
      ],
      textEn: [
        'The game does show numbers, but reading them at 300 km/h causes mistakes. And once the run is over, nobody tells you which corner cost time and why.',
        'A real F1 driver has an engineer who radios only what matters: “1.3 s to the car ahead”, “box this lap”. The game had nobody in that role.'
      ]
    },
    fix: {
      turns: [
        {
          titleKo: '필요한 데이터는 이미 게임이 보내고 있었습니다',
          titleEn: 'The game was already sending the data',
          textKo: '게임은 속도, 순위, 깃발 값을 **1초에 60번** 내보냅니다. 0과 1로 된 이 값을 받아 "287km/h, 7단, 앞차와 1.3초"처럼 읽을 수 있게 풀었습니다.',
          textEn: 'It sends speed, position and flags **60 times a second**. I decoded those 0s and 1s into “287 km/h, 7th gear, 1.3 s to the car ahead”.'
        },
        {
          titleKo: '판단까지 AI에 맡기려다 규칙으로 바꿨습니다',
          titleEn: 'I meant to let AI decide as well, and went with rules',
          textKo: '빠르게 들어오는 숫자는 규칙이 더 빠르고 정확하게 판단했습니다. 무전은 숫자가 틀리면 안 되므로, 73가지 상황을 규칙으로 가리고 게임의 실제 값만 말하게 했습니다.',
          textEn: 'For numbers arriving this fast, rules were quicker and more exact. A radio call must never get a number wrong, so rules judge 73 situations and only the game’s real values are spoken.'
        },
        {
          titleKo: '목소리는 달리기 전에 모두 만들어 두었습니다',
          titleEn: 'Every line is voiced before the race',
          textKo: '달리는 동안에는 게임이 그래픽카드를 거의 다 씁니다. 그래서 3분 36초 녹음으로 목소리를 파인튜닝해 1,174문장을 미리 만들고, 대본과 가장 같게 들리는 것만 남겼습니다.',
          textEn: 'The game uses nearly all of the graphics card. So I fine-tuned a voice on 3 min 36 s of recordings, made 1,174 lines in advance, and kept the takes closest to the script.'
        },
        {
          titleKo: '무전이 겹치자 실제 팀 라디오의 순서를 따랐습니다',
          titleEn: 'Calls ran into each other, so I followed real team radio',
          textKo: '다음 무전이 말하던 무전을 덮어쓰고 있었습니다. 급한 무전은 끼어들고, 나머지는 직선 구간을 기다렸다가 중요한 순서로 나오게 했습니다.',
          textEn: 'A new call would cut off the one being spoken. Now urgent calls cut in, and the rest wait for a straight and go out in order of importance.'
        },
        {
          titleKo: '화면이 늦게 따라오는 원인은 재 보고 찾았습니다',
          titleEn: 'I measured why the screen lagged behind',
          textKo: '화면을 새로 그릴 때마다 지난 기록 전체를 다시 보내고 있었습니다. 보내는 양을 약 14MB에서 11KB로 줄이고 녹화를 따로 돌려, 지연을 0.06초에서 **0.03초**로 낮췄습니다.',
          textEn: 'Every update resent the whole history. I cut it from about 14 MB to about 11 KB and moved recording to its own thread, which took the delay from 0.06 s to **0.03 s**.'
        }
      ]
    },
    made: {
      headlineKo: '무전, TV 중계 그래픽, 랩 분석이 한 앱에서 함께 돌아갑니다.',
      headlineEn: 'Radio, TV graphics and lap analysis run together in one app.',
      flow: [
        { titleKo: '데이터 받기 (60Hz)', titleEn: 'Receive data (60 Hz)' },
        { titleKo: '해석 · 랩 · 코너별 기록', titleEn: 'Decode & log laps / corners' },
        { titleKo: '73가지 상황 판단', titleEn: 'Judge 73 situations' },
        { titleKo: '우선순위대로 무전', titleEn: 'Radio by priority' },
        { titleKo: '대시보드 · TV 오버레이', titleEn: 'Dashboard & TV overlay' }
      ],
      does: [
        {
          titleKo: '상황별 팀 라디오',
          titleEn: 'Team radio for the situation',
          textKo: '73가지 상황을 판단해 엔지니어 목소리로 무전',
          textEn: 'Judges 73 race situations and speaks in an engineer’s voice'
        },
        {
          titleKo: 'TV 중계 그래픽',
          titleEn: 'TV broadcast graphics',
          textKo: '순위표와 헤일로 HUD를 게임 화면 위에 표시',
          textEn: 'A timing tower and halo HUD drawn over the game'
        },
        {
          titleKo: '랩 비교 분석',
          titleEn: 'Lap comparison',
          textKo: '시간을 가장 많이 잃은 코너 3곳과 이유를 표시',
          textEn: 'Shows the three corners that cost the most time, and why'
        }
      ]
    },
    result: {
      headlineKo: '달리는 동안에는 귀로 듣고, 달린 뒤에는 느린 코너와 이유를 봅니다. v1.1과 데모를 공개했습니다.',
      headlineEn: 'You listen while driving, and see the slow corners and why afterwards. Version 1.1 and a demo are out.',
      metrics: [
        {
          valueKo: '73가지',
          valueEn: '73',
          labelKo: '무전으로 반응하는 상황',
          labelEn: 'Race situations the radio responds to',
          noteKo: '포메이션 랩 ~ 체커 플래그, 우선순위 5단계',
          noteEn: 'Formation lap to chequered flag, five priority levels'
        },
        {
          valueKo: '0.03초',
          valueEn: '0.03 s',
          labelKo: '게임 → 오버레이 지연',
          labelEn: 'Delay from game to TV overlay',
          noteKo: '이전 0.06초, 녹화 패킷으로 측정',
          noteEn: 'Was 0.06 s; measured with recorded packets at 60 Hz'
        },
        {
          valueKo: '1,174문장',
          valueEn: '1,174 lines',
          labelKo: '미리 만든 무전 음성',
          labelEn: 'Pre-made engineer lines (56 min)',
          noteKo: '총 56분 · RTX 3070 8GB로 파인튜닝',
          noteEn: 'Fine-tuned from 3 min 36 s of audio on an RTX 3070 (8 GB)'
        },
        {
          valueKo: '0.93',
          valueEn: '0.93',
          labelKo: '음성 ↔ 대본 평균 일치율',
          labelEn: 'Average match between generated voice and script',
          noteKo: 'Whisper 채점, 1에 가까울수록 정확',
          noteEn: 'Scored by Whisper transcription; closer to 1 is closer to the script'
        },
        {
          valueKo: '205개',
          valueEn: '205',
          labelKo: '자동 테스트',
          labelEn: 'Automated tests',
          noteKo: '무전 · 디브리프 · 음성 누락 · 대시보드',
          noteEn: 'Radio situations, lap debrief, missing voice files, dashboard'
        }
      ],
      pointsKo: [
        '데모 영상(57초): 상하이 레이스의 추월, 옐로 플래그, 타이어 무전을 담았습니다.',
        '데모 페이지: 소리와 함께 보고, 무전 장면으로 바로 이동할 수 있습니다.'
      ],
      pointsEn: [
        'Demo video (57 s): overtake, yellow-flag and tyre calls from a race at Shanghai.',
        'Demo page: watch with sound and jump straight to each radio moment.'
      ]
    },
    lessons: {
      headlineKo: 'AI는 목소리에만 쓰고, 판단과 성능은 규칙과 측정으로 풀었습니다.',
      headlineEn: 'AI worked best on the voice alone. Decisions and performance were better solved with rules and measurement.',
      pointsKo: ['현실감: 녹음에 없는 숫자는 비슷한 값으로 바꾸지 않고 **아예 말하지 않습니다.**'],
      pointsEn: ['Realism comes from never saying something wrong: a number with no recorded line is not rounded to a nearby one, **it is left out.**'],
      nextKo: [
        '실제 게임의 긴 레이스로 무전 빈도와 타이밍 검증',
        '다른 엔지니어 목소리 추가, 드라이버 이름 부르기 (드라이버마다 녹음 필요)'
      ],
      nextEn: [
        'Check call frequency and timing over long races in the real game',
        'Add more engineer voices and call other drivers by name (needs lines recorded per driver)'
      ]
    }
  },

  sources: {
    summaryKo: '60Hz 텔레메트리, 3분 36초 목소리 녹음, 24개 서킷 코너 맵을 썼습니다.',
    summaryEn: '60 Hz telemetry, 3 min 36 s of recorded voice, and corner maps for 24 tracks.',
    data: [
      {
        nameKo: '게임 텔레메트리 (UDP)',
        nameEn: 'Game telemetry (UDP)',
        descKo: '차 상태 · 순위 · 이벤트 등을 담은 패킷, **1초에 60번**',
        descEn: 'Packets with car state, places, events, and more, **60 per second**'
      },
      {
        nameKo: '서킷 코너 맵 24개',
        nameEn: 'Corner maps for 24 tracks',
        descKo: '공식 코너 번호와 위치. "7번 코너"처럼 짚는 기준',
        descEn: 'Official turn numbers and positions, used to say "we lost the time at turn seven"'
      },
      {
        nameKo: '레이스 엔지니어 목소리 녹음',
        nameEn: 'Race-engineer voice recordings',
        descKo: '9개 클립, 총 **3분 36초**. 목소리 파인튜닝 재료',
        descEn: '9 clips, **3 min 36 s** in total: the material for voice fine-tuning'
      }
    ],
    methods: [
      {
        nameKo: '실시간 패킷 해석',
        nameEn: 'Real-time packet decoding',
        descKo: '0과 1을 "287km/h, 7단, 앞차와 1.3초" 같은 값으로 변환',
        descEn: 'Turns 0s and 1s into values like "287 km/h, 7th gear, 1.3 s to the car ahead" using the published format'
      },
      {
        nameKo: '상황 감지 + 우선순위 무전',
        nameEn: 'Situation detection + prioritised radio',
        descKo: '73가지 상황을 규칙으로 확인, 5단계 우선순위로 순서 결정',
        descEn: 'Checks 73 situations by rule at every moment and orders calls by five priority levels'
      },
      {
        nameKo: '음성 파인튜닝 (GPT-SoVITS)',
        nameEn: 'Voice fine-tuning (GPT-SoVITS)',
        descKo: '말할 줄 아는 AI 모델에 짧은 녹음을 들려줘 목소리를 맞춤',
        descEn: 'Nudges a model that already speaks toward one person\'s voice with a short recording'
      },
      {
        nameKo: '받아쓰기 채점 (Whisper)',
        nameEn: 'Transcription scoring (Whisper)',
        descKo: '만든 음성을 다시 글자로 바꿔, 대본과 가장 같은 결과만 채택',
        descEn: 'Transcribes each generated line back and keeps the take closest to the script'
      }
    ]
  },

  sections: [
    {
      titleKo: '데모 영상 · 화면',
      titleEn: 'Demo Video & Screens',
      tocKo: '데모 · 화면',
      tocEn: 'Demo & screens',
      summaryKo: '상하이 레이스 57초 데모 영상과 앱 화면 8장입니다.',
      summaryEn: 'A 57 s Shanghai race demo and eight app screens.',
      highlight: true,
      contentKo: `### 상하이 레이스 2~3랩
상하이 20랩 레이스를 레드불로 달린 장면입니다.
차를 뺀 화면의 모든 것은 이 앱이 게임 데이터로 만들었습니다.
- **그래픽**: 순위표, 랩 카드, 무전 카드, 헤일로 HUD
- **목소리**: 엔지니어 무전도 이 앱이 냅니다. 소리를 켜고 보세요.

### 영상 속 장면
- **0:04** 추월해서 11위, 오른쪽에 무전 카드
  - "Good move, that is the place. Position eleven. Keep it going."
- **0:24** 다른 드라이버의 패스티스트 랩 배너
- **0:30** 순위표에 옐로 플래그
  - "Yellow flag in sector three. No overtaking, be ready to lift."
- **0:38** 초반이라 타이어가 차가움
  - "The tyres are cold. Push harder to bring the temperature up."`,
      contentEn: `### Shanghai Race, Laps 2–3
Laps 2–3 of a 20-lap race at Shanghai in the Red Bull. Everything on screen except the car is made by this app from the game's data.
- **Graphics**: timing tower, lap card, radio card, halo HUD
- **Voice**: the engineer's radio comes from this app too. Turn the sound on.

### What You See and Hear
- **0:04** Overtake into P11, radio card on the right
  - "Good move, that is the place. Position eleven. Keep it going."
- **0:24** Fastest-lap banner for another driver
- **0:30** Yellow flag in the tower
  - "Yellow flag in sector three. No overtaking, be ready to lift."
- **0:38** Cold tyres early in the race
  - "The tyres are cold. Push harder to bring the temperature up."`,
      video: {
        src: f1DemoVideo,
        poster: f1DemoPoster,
        titleKo: '데모 영상 — 상하이 레이스 2~3랩 (57초)',
        titleEn: 'Demo Video — Shanghai Race, Laps 2–3 (57 s)',
        descKo: '추월 · 옐로 플래그 · 타이어 온도 무전이 나옵니다. 순위표 갭은 앞차 간격과 선두 대비 갭으로 번갈아 바뀝니다.',
        descEn: 'Overtake, yellow-flag, and tyre-temperature calls. The tower alternates between interval and gap to the leader.'
      },
      screenshots: [
        {
          src: f1Img5,
          titleKo: '1. TV 중계 오버레이 · 헤일로 HUD',
          titleEn: '1. TV Broadcast Overlay & Halo HUD',
          descKo: '게임 위에 투명하게 그리는 그래픽만 본 모습입니다.\n순위표 · 패스티스트 랩 배너 · 섹터 카드가 데이터로 움직입니다.',
          descEn: 'The graphics drawn over the game, on their own. The timing tower, fastest-lap banner, and sector card all run on game data.'
        },
        {
          src: f1SetupKo,
          srcEn: f1SetupEn,
          titleKo: '2. 세션 시작 — LIVE · 리플레이',
          titleEn: '2. Session Start — Live & Replay',
          descKo: 'LIVE나 리플레이를 고르고, 무전 · 오버레이 · 녹화 저장을 스위치로 켭니다.\n헷갈리는 설정엔 "?" 도움말이 있습니다.',
          descEn: 'Pick LIVE or replay, then switch radio, overlay, and keep-recordings on or off. Easy-to-miss settings have a "?" hint.'
        },
        {
          src: f1CompareKo,
          srcEn: f1CompareEn,
          wide: true,
          titleKo: '3. 랩 비교 — 시간을 가장 많이 잃은 코너 3곳',
          titleEn: '3. Lap Comparison — The Three Corners That Cost the Most',
          descKo: '두 랩을 거리 기준으로 겹쳐 속도 · 기준 랩 대비 시간 · 페달을 비교합니다. 가장 많이 번 코너도 보여 줍니다.',
          descEn: 'Overlays two laps by distance to compare speed, time vs the reference lap, and pedals. It also shows the corner that gained the most.'
        },
        {
          src: f1LiveKo,
          srcEn: f1LiveEn,
          titleKo: '4. 라이브 탭 — 실시간 델타 · 예상 랩 타임',
          titleEn: '4. Live Tab — Live Delta & Predicted Lap',
          descKo: '달리는 중에 베스트 랩 대비 실시간 델타와 예상 랩 타임을 봅니다.\n속도 · 기어 · RPM과 실시간 순위도 나옵니다.',
          descEn: 'While driving: the live delta to your best lap and the predicted lap time, plus speed, gear, RPM, and the live order.'
        },
        {
          src: f1LapsKo,
          srcEn: f1LapsEn,
          titleKo: '5. 랩 요약 — 페이스 · 일관성',
          titleEn: '5. Lap Summary — Pace & Consistency',
          descKo: '베스트 랩 · 평균 페이스 · 이론상 베스트를 보여 줍니다.\n일관성과 랩별 페이스 그래프도 함께 봅니다.',
          descEn: 'Best lap, average pace, and theoretical best, with consistency and a lap-by-lap pace chart.'
        },
        {
          src: f1CornersKo,
          srcEn: f1CornersEn,
          titleKo: '6. 코너별 분석 표',
          titleEn: '6. Turn-by-Turn Table',
          descKo: '모든 코너를 실제 이름으로 정리합니다.\n진입 · 정점 · 탈출 속도와 기어 · 페달 · 제동 지점을 랩별로 비교합니다.',
          descEn: 'Every corner by name. Compare entry / apex / exit speed, gear, pedals, and braking point lap by lap.'
        },
        {
          src: f1TrackKo,
          srcEn: f1TrackEn,
          titleKo: '7. 서킷 맵 · 섹터',
          titleEn: '7. Circuit Map & Sectors',
          descKo: '주행 라인 위 코너 번호를 누르면 그 코너 기록이 열립니다.\n랩별 섹터 기록과 차이도 함께 봅니다.',
          descEn: 'Click a turn number on the racing line to open its data. Sector times and deltas per lap sit alongside.'
        },
        {
          src: f1Img9,
          titleKo: '8. 프랙티스 셋업 분석',
          titleEn: '8. Practice Setup Analysis',
          descKo: '타이어 공기압 · 윙 · 밸런스를 "유지 / 변경 추천"으로 판정합니다.\n바꿔야 하면 어떤 값으로 바꿀지 제안합니다.',
          descEn: 'Rates tyre pressure, wing, and balance as keep or change, and suggests new values.'
        }
      ]
    },
    {
      titleKo: '만든 기능',
      titleEn: 'What I Built',
      tocKo: '기능',
      tocEn: 'Features',
      summaryKo: '73가지 무전 상황과 오버레이 · 대시보드의 세부 기능입니다.',
      summaryEn: 'The 73 radio situations, plus overlay and dashboard details.',
      contentKo: `### 1. 무전 — 73가지 상황
- **출발 · 순위**: 포메이션 랩, 첫 랩에서 얻거나 잃은 순위, 추월 · 피추월, 앞차 피트인으로 오른 순위
- **갭 · 배틀**: 앞 · 뒤차 갭과 지난 랩 대비 변화, 앞차보다 빠른 섹터, 상대 타이어
  - 1초 안이면 매 랩 공격 · 방어 조언 (2026 규정은 오버테이크 모드, 이전 규정은 DRS)
- **피트**: 타이어 마모, 피트 윈도우, "Box, box"와 복귀 예상 순위, 뒤차의 언더컷
- **세이프티카 · 깃발 · 페널티**: SC · VSC, 옐로 · 블루 · 레드 플래그, 트랙 리밋 경고, 타임 페널티
  - 옐로 플래그는 어느 섹터인지까지 알려 줍니다.
- **차량**: 스핀, 손상, 연료, 배터리, 타이어 온도
- **날씨 · 남은 랩**: 비 예보와 타이어 교체, 마지막 랩, 순위별 체커 무전

### 2. 랩 디브리프 · 질문하기
- **랩 디브리프**: 랩을 마치면 베스트보다 몇 초 느렸는지, 어느 섹터 · 코너에서 왜 잃었는지 말합니다.
  - 이유: 늦거나 이른 브레이킹, 코너 속도, 탈출
- **엔지니어에게 질문**: 7가지 질문에 지금 데이터로 계산한 답을 음성으로 들려줍니다. (한국어 · 영어)
  - 예: "앞차 잡을 수 있어?", "어디서 시간을 잃고 있어?", "언제 피트인 해야 해?"

### 3. TV 중계 오버레이
- **순위표**: 랩 수 · 갭 · 타이어를 보여 주고, 순위가 바뀌면 행이 중계처럼 미끄러집니다.
  - 갭은 **5초마다** 앞차 간격과 선두 대비 갭으로 바뀝니다. 한 바퀴 뒤진 차는 +1 LAP입니다.
- **무전 카드**: 엔지니어가 말하는 동안 뜹니다. 문장은 무전 차임 동안 채워져, 목소리보다 먼저 완성됩니다.
- **헤일로 HUD**: 팀마다 차에 자동으로 맞춰지고, 차가 피트에 있으면 숨습니다.
  - 표시: 속도 · 기어 · RPM, 페달 · 배터리, 오버테이크 · 액티브 에어로 · 다음 코너
- **차량 상태 카드**: 게임 메뉴(MFD)를 열지 않아도 타이어 4개 마모, 연료 여유, 손상을 봅니다.
  - 마모는 40%부터 노랑, 60%부터 빨강입니다. 연료 여유는 랩 단위입니다.
- **숨김**: 게임을 멈추거나 차가 차고 · 피트 레인에 있거나 레이스가 끝나면 숨습니다. 데이터가 끊기면 무전이 멈추고, 3초 뒤 오버레이도 숨습니다.
- **바탕**: 오픈소스 f1-25-tv-overlay(MIT)를 앱에 통합했습니다.
  - 더한 것: 헤일로 HUD, 무전 카드, 보간, 차량 상태 카드

### 4. 대시보드 · 리플레이
- **탭 4개**: 라이브, 랩 분석, 서킷 맵, 차량. 화면은 "데모 영상 · 화면"에 있습니다.
- **랩 분석**: 잃은 이유를 진입 · 정점 속도와 브레이킹 지점으로 설명합니다.
- **서킷 맵**: 24개 서킷 코너 맵과 섹터 기록. Jeddah T22~26 등 일부 코너는 아직 매핑 전입니다.
- **차량 탭 — 스틴트 예측**: 랩당 타이어 마모로 체커 때 마모와 70%까지 남은 랩을 계산합니다.
  - 연료 여유와 함께, 피트가 필요한지 한 줄로 알려 줍니다.
- **프랙티스 셋업 분석**: 내 베스트 랩과 가장 빠른 차의 최고 속도, 저 · 중 · 고속 코너 속도를 비교합니다.
- **리플레이**: 녹화한 주행은 게임 없이 다시 봅니다. "녹화 저장"을 끄면 녹화 파일은 알아서 지워집니다.

### 5. 설치 없이 실행 (v1.1)
- cx_Freeze로 만든 \`F1RaceEngineer.exe\`는 Python 없이 바로 실행됩니다.
- TV 오버레이도 함께 들어 있어, 따로 설치할 것이 없습니다.
- 콘솔 창 없이 앱 화면이 바로 열리고, 그 화면을 닫으면 모두 종료됩니다.`,
      contentEn: `### 1. Engineer Radio — 73 Race Situations
- **Start & places**: formation lap, places won or lost on lap one, overtakes made or suffered, places gained when the car ahead pits
- **Gaps & battles**: the gap ahead and behind and its change since last lap, sectors where you are quicker than the car ahead, the rival's tyres
  - Within 1 s, attack / defend advice every lap (overtake mode under 2026 rules, DRS before)
- **Pit**: tyre wear, the pit window, "Box, box" with the rejoin position, an undercut from behind
- **Safety car, flags, penalties**: SC / VSC, yellow, blue, and red flags, track-limit warnings, time penalties
  - Yellow-flag calls include the sector.
- **Car**: spins, damage, fuel, battery, tyre temperature
- **Weather & laps to go**: rain and tyre changes, last lap, a finish call for every position

### 2. Lap Debrief & Questions
- **Lap debrief**: after a lap, how far off the best it was, and in which sector and turn the time went and why.
  - Reasons: late or early braking, corner speed, exit
- **Ask the engineer**: seven questions are answered by voice from live data (Korean or English).
  - Examples: "Can I catch the car ahead?", "Where am I losing time?", "When should I pit?"

### 3. TV Broadcast Overlay
- **Timing tower**: shows laps, gaps, and tyres; when places change, rows slide like on TV.
  - The gap column alternates **every 5 s** between interval and gap to the leader. Lapped cars show +1 LAP.
- **Radio card**: opens while the engineer speaks. Its text fills in during the radio chime, so it is complete before the voice starts.
- **Halo HUD**: fits each team's car automatically and hides while the car is in the pits.
  - Shows: speed, gear, RPM; pedals, battery; overtake, active aero, next turn
- **Car status card**: wear on all four tyres, fuel margin, and damage, with no need to open the in-game MFD.
  - Wear turns yellow from 40 % and red from 60 %. Fuel margin is in laps.
- **Hiding**: the overlay hides while the game is paused, while the car is in the garage or pit lane, and once the race is over. When data stops, the radio stops and the overlay hides after 3 s.
- **Base**: built on the open-source f1-25-tv-overlay (MIT), integrated into the app.
  - Added: halo HUD, radio card, smoothing, car status card

### 4. Dashboard & Replay
- **Four tabs**: Live, Laps, Track, Car. The screens are under "Demo & screens".
- **Laps**: explains lost time by entry / apex speed and braking point.
- **Track**: corner maps for 24 tracks and sector times. A few corners, such as Jeddah T22–26, are not mapped yet.
- **Car tab — stint forecast**: from wear per lap, estimates tyre wear at the flag and laps until 70 %.
  - With the fuel margin, it says in one line whether you need to pit.
- **Practice setup analysis**: compares top speed and slow / medium / fast corner speed between my best lap and the fastest car.
- **Replay**: recorded runs replay without the game. Recordings delete themselves unless "keep recordings" is on.

### 5. Runs Without Setup (v1.1)
- \`F1RaceEngineer.exe\`, built with cx_Freeze, runs without Python.
- The TV overlay comes with it, so there is nothing else to install.
- It opens straight into its own window without a console, and closing that window quits everything.`
    },
    {
      titleKo: '시스템 구조',
      titleEn: 'System Architecture',
      tocKo: '구조',
      tocEn: 'Architecture',
      summaryKo: '게임 데이터가 무전이 되는 5단계와, 끊김 문제를 고친 방법입니다.',
      summaryEn: 'The five steps from game data to radio, and how two stutters were fixed.',
      contentKo: `### 데이터가 무전이 되기까지 5단계
1. **받기**: 게임이 보내는 UDP 패킷을 내 PC의 Python 서버가 받습니다.
  - 담긴 값: 속도 · 위치 · 타이어, 순위 · 갭, 깃발 · 페널티
  - 패킷: 차 상태 · 랩 · 순위, 세션, 이벤트(세이프티카 · 페널티 · 충돌)
2. **해석 · 기록하기**: 패킷을 값으로 바꾸고, 차 위치를 코너 맵에 맞춥니다.
  - 랩 · 코너마다 제동 지점, 최저 속도, 탈출 속도를 남깁니다.
3. **판단하기**: 매 순간 게임 상태를 스냅샷 하나로 만들고, 73가지 상황을 규칙으로 확인합니다.
4. **순서 정하기**: 무전 디렉터가 우선순위를 보고 끼어들지, 줄을 설지 정합니다.
5. **말하기 · 보여 주기**: 무전 차임 뒤에 미리 만든 문장을 재생합니다.
  - 같은 문장을 대시보드 자막과 TV 오버레이의 무전 카드로도 보여 줍니다.

### 무전이 중간에 끊기던 문제
- 원인: 문장 길이를 짧게 잡아, 다음 무전이 말하던 무전을 덮어쓰고 있었습니다.
- 해결: 실제 팀 라디오처럼 우선순위, 대기열, 직선 구간 기다리기를 넣었습니다.
- 너무 늦어진 무전은 내보내지 않고 버립니다.

### TV 오버레이가 끊기던 문제
- 원인: 데이터가 1초에 60번 와도 고르게 도착하지 않고, 분석이 오버레이 전달을 막고 있었습니다.
- 해결: 패킷을 받자마자 오버레이에 넘겨, 분석을 기다리지 않게 했습니다.
- 보간 · 예측하는 값은 속도, RPM, 갭, 랩 시계입니다.`,
      contentEn: `### Five Steps from Data to Radio
1. **Receive**: the Python server on my PC catches the UDP packets the game sends.
  - Values: speed, position, tyres; places, gaps; flags, penalties
  - Packets: car state, laps, places; session; events (safety car, penalties, collisions)
2. **Decode & record**: packets become values, and the car's position is matched to the corner map.
  - For every lap and corner it logs braking point, minimum speed, and exit speed.
3. **Decide**: many times a second the game state becomes one snapshot, and rules check the 73 situations.
4. **Order**: the radio director looks at the priority and decides: cut in, or queue.
5. **Speak & show**: after the radio chime it plays the pre-made line.
  - The same words appear as a dashboard caption and as the radio card on the TV overlay.

### Calls Cut Off Mid-Sentence
- Cause: line lengths were underestimated, so the next call overwrote the one being spoken.
- Fix: real team-radio habits: priorities, a queue, and waiting for a straight.
- Calls that have waited too long are dropped.

### A Stuttering TV Overlay
- Cause: data arrives 60 times a second but unevenly, and the analysis was delaying the overlay forwarding.
- Fix: each packet goes to the overlay as soon as it arrives, without waiting for the analysis.
- The values interpolated and predicted are speed, RPM, gaps, and the lap clock.`,
      architectureDiagrams: [
        {
          id: 'diag-system-runtime',
          tabTitleKo: '전체 구조',
          tabTitleEn: 'Overall Architecture',
          titleKo: '전체 구조 — 게임 데이터가 무전과 화면이 되기까지',
          titleEn: 'Overall Architecture — From Game Data to Radio and Screens',
          diagram: 'f1-architecture'
        },
        {
          id: 'diag-f1-radio',
          tabTitleKo: '무전이 나오기까지',
          tabTitleEn: 'How a Radio Call Happens',
          titleKo: '무전이 나오기까지 — 지켜보기 → 판단하기 → 순서 정하기 → 말하기',
          titleEn: 'How a Radio Call Happens — Watch → Decide → Order → Speak',
          diagram: 'f1-radio'
        },
        {
          id: 'diag-f1-voice',
          tabTitleKo: '목소리 파인튜닝',
          tabTitleEn: 'Voice Fine-Tuning',
          titleKo: '목소리 파인튜닝 — 3분 36초 녹음이 1,174개 무전 문장이 되기까지',
          titleEn: 'Voice Fine-Tuning — From 3 min 36 s of Audio to 1,174 Radio Lines',
          diagram: 'f1-voice'
        }
      ]
    },
    {
      titleKo: '목소리 파인튜닝',
      titleEn: 'Voice Fine-Tuning',
      tocKo: '목소리 파인튜닝',
      tocEn: 'Voice fine-tuning',
      summaryKo: '3분 36초 녹음으로 1,174개 무전 문장을 만든 과정입니다.',
      summaryEn: 'How 3 min 36 s of audio became 1,174 radio lines.',
      contentKo: `### 1. 퓨샷 파인튜닝 — 말투만 새로 가르치기
처음부터 말하는 법을 가르치려면 수천 시간의 녹음이 필요합니다.
그래서 이미 말할 줄 아는 GPT-SoVITS에 **3분 36초**만 들려주는 퓨샷(few-shot) 파인튜닝을 썼습니다.
- **GPT 단계 — 무엇을 어떻게 말할지**: 발음, 억양, 말하는 속도를 정합니다. 여기서 말투를 배웁니다.
- **SoVITS 단계 — 누구 목소리로 낼지**: 실제 소리로 바꾸며 목소리 색깔(음색)을 입힙니다.

### 2. 학습 — 오래 배운다고 좋은 건 아니었다
- 녹음 9개를 3~10초 문장 44개로 자르고, Whisper로 받아썼습니다.
- 음색은 12번, 말투는 15번 반복 학습했습니다.
- 말투를 15번까지 배우자 오히려 발음이 불안정해졌습니다(과학습).
  - 그래서 귀로 비교해 **10번째 결과**를 골랐습니다. 학습 횟수보다 듣고 고르는 과정이 중요했습니다.
- 집 그래픽카드(RTX 3070 8GB)로 몇 분이면 끝납니다.

### 3. 품질 검사 — AI가 만든 목소리를 AI가 채점
- **여러 번 만들어 고르기**: 문장마다 여러 번 생성한 뒤, 대본과 가장 같은 것을 남겼습니다.
- **표현 바꾸기**: 계속 또렷하지 않은 문장은 고쳐 썼습니다.
  - 예: 끝에서 흐려지는 숫자는 문장 앞쪽에 두었습니다.
- **숫자마다 문장 전체를**: 숫자가 든 문장은 통째로 만들었습니다.
  - 예: "Position eleven", "zero point three seconds"
  - 조각을 이어 붙인 것보다 자연스럽게 들립니다.

### 4. 미리 만든 음성 파일
- **1,174문장, 56분, 43MB**: 앱은 상황에 맞는 파일을 골라 재생만 합니다.
- 목소리마다 폴더 하나라서, 다른 엔지니어 목소리는 코드 수정 없이 폴더만 추가하면 됩니다.

### 5. 시도했다가 버린 방법
- **XTTS-v2 — 학습 없이 바로 따라 하기**: 목소리가 덜 닮았고, 짧은 문장 뒤에 잡음이 붙었습니다.
- **Fish Audio S2 Pro — 더 큰 최신 모델**: 8GB 그래픽카드로는 돌릴 수 없었습니다.
  - 그래픽카드 메모리가 16~24GB 필요합니다.`,
      contentEn: `### 1. Few-Shot Fine-Tuning — Teaching Only the Delivery
Teaching speech from scratch needs thousands of hours of audio. Instead I took GPT-SoVITS, a model that already speaks, and fine-tuned it on just **3 min 36 s** of the engineer's voice (few-shot).
- **GPT step — what to say and how**: sets pronunciation, intonation, and pace. This step learns the delivery.
- **SoVITS step — whose voice**: turns it into sound with the right timbre.

### 2. Training — Longer Was Not Better
- Nine recordings were cut into 44 sentences of 3–10 s and transcribed with Whisper.
- Timbre was trained for 12 rounds and delivery for 15.
- At 15 rounds, pronunciation became unstable (overfitting).
  - So I compared by ear and used **round 10**. Listening and choosing mattered more than the round count.
- It takes a few minutes on a home RTX 3070 (8 GB).

### 3. Quality Check — AI Grading AI
- **Generate several, keep one**: each line was generated several times, and the take closest to the script was kept.
- **Rewording**: lines that stayed unclear were rewritten. For example, a number that blurred at the end of a sentence moved earlier.
- **A whole sentence per number**: lines with numbers, like "Position eleven" or "zero point three seconds", were made whole for each number.
  - This sounds more natural than stitched pieces.

### 4. Pre-Made Voice Files
- **1,174 lines, 56 min, 43 MB**: the app only picks and plays the right file.
- Each voice is one folder, so another engineer voice needs a new folder, not new code.

### 5. Tried and Dropped
- **XTTS-v2 — zero-shot cloning**: the voice was less similar, with noise after short phrases.
- **Fish Audio S2 Pro — a larger new model**: needs 16–24 GB of graphics memory, so it won't run on 8 GB.`
    }
  ]
};

export default f125Tool;
