import f1Img5 from '../assets/images/f1/05_tv_overlay_hud.webp';
import f1Img9 from '../assets/images/f1/09_practice_setup_analysis.png';
import f1DemoPoster from '../assets/images/f1/demo_poster_shanghai.webp';
import f1SetupKo from '../assets/images/f1/v1/ui_setup_ko.png';
import f1SetupEn from '../assets/images/f1/v1/ui_setup_en.png';
import f1CompareKo from '../assets/images/f1/v1/ui_compare_ko.png';
import f1CompareEn from '../assets/images/f1/v1/ui_compare_en.png';
import f1LiveKo from '../assets/images/f1/v1/ui_live_ko.png';
import f1LiveEn from '../assets/images/f1/v1/ui_live_en.png';
import f1LapsKo from '../assets/images/f1/v1/ui_laps_ko.png';
import f1LapsEn from '../assets/images/f1/v1/ui_laps_en.png';
import f1CornersKo from '../assets/images/f1/v1/ui_corners_ko.png';
import f1CornersEn from '../assets/images/f1/v1/ui_corners_en.png';
import f1TrackKo from '../assets/images/f1/v1/ui_track_ko.png';
import f1TrackEn from '../assets/images/f1/v1/ui_track_en.png';
import f1DemoVideo from '../assets/videos/f1_demo_shanghai_race.mp4';
import fcoImg2 from '../assets/images/fco/02_boost_pitch.png';
import fcoImg3 from '../assets/images/fco/03_boost_team.png';
import fcoImg4 from '../assets/images/fco/04_record_identity.png';
import fcoImg5 from '../assets/images/fco/05_record_matchups.png';
import fcoImg6 from '../assets/images/fco/06_record_improve.png';
import fcoImg7 from '../assets/images/fco/07_record_shots.png';
import traitImg1 from '../assets/images/fco-trait/01_icon_heel_impact.png';
import traitImg2 from '../assets/images/fco-trait/02_activation_conditions.png';
import traitImg3 from '../assets/images/fco-trait/03_usage_post_play.png';
import traitCommitCapture from '../assets/images/authorship/fco-trait-github-commit.png';

export const CASE_STUDIES_DATA = [
  // =========================================================================
  // 1. LoL 커뮤니케이션 패턴 및 SNA 분석 (arXiv:2512.20116)
  // =========================================================================
  {
    id: 'log-entry-com-study',
    category: 'Research / Data Engineering',
    badgeTextKo: '학술 논문 등재 (arXiv)',
    badgeTextEn: 'Published on arXiv',
    badgeType: 'purple',
    titleKo: 'RTS (LoL) 팀 커뮤니케이션 패턴 연구 — 결정적 순간, 팀은 어떻게 대화하는가',
    titleEn: 'RTS (LoL) Team Communication Research — How Teams Talk at Decisive Moments',
    tabLabelKo: 'RTS (LoL) 연구',
    tabLabelEn: 'RTS (LoL) Research',
    oneLinerKo: 'LoL 팀이 한타 · 오브젝트 싸움 같은 결정적 순간에 어떻게 대화하는지, 음성과 게임 기록을 맞춰 통계로 밝힌 연구입니다.',
    oneLinerEn: 'Research showing how LoL teams talk at decisive moments such as team fights and objectives, by aligning voice chat with game logs.',
    roleKo: '리드 데이터 엔지니어 (2저자 / 파이프라인 설계, 음성-로그 동기화, 통계 모델링)',
    roleEn: 'Lead Data Engineer (2nd Author / Pipeline Architecture, Audio-Log Sync, Statistical Modeling)',
    period: '2023.09 – 2025.09',
    publication: 'arXiv:2512.20116',
    paperUrl: 'https://arxiv.org/abs/2512.20116',
    repoUrl: 'https://github.com/hope77-githhub/Proj_code',
    techStack: ['Python', 'Pandas/NumPy', 'RoBERTa', 'NetworkX (SNA)', 'Riot API', 'Discord Voice Bot'],

    story: {
      problem: {
        headlineKo: 'e스포츠 팀의 대화가 경기에 어떤 영향을 주는지, 감이 아닌 숫자로 설명할 방법이 없었습니다.',
        headlineEn: 'There was no way to explain, with numbers rather than intuition, how a team\'s communication affects the game.',
        pointsKo: [
          '리그 오브 레전드(LoL) 같은 5인 팀 게임은 0.1초 단위 판단과 실시간 음성 대화로 승패가 갈리지만, 기존 분석은 킬 · 데스 · 승패 같은 **결과 숫자**에만 머물렀습니다.',
          '실제 경기 음성과 게임 기록을 대조해 보니 **말을 많이 한 팀이 이긴다는 관계는 없었습니다.** 중요한 것은 말의 양이 아니라 "언제, 누가, 어떤 말을 했는가"였습니다.',
          '게임 기록과 음성은 기록되는 시각 기준이 서로 달라, **같은 순간을 정확히 맞춰 보는 것부터** 어려웠습니다.'
        ],
        pointsEn: [
          'In five-player games like League of Legends (LoL), split-second decisions and live voice chat decide matches, yet analysis stopped at **outcome numbers** such as kills, deaths, and wins.',
          'Comparing real match audio with game logs showed **no link between talking more and winning**. What mattered was not how much was said, but when, by whom, and what.',
          'Game logs and voice recordings run on different clocks, so even **lining up the same moment** was hard.'
        ]
      },
      approach: {
        headlineKo: '결정적인 순간(한타 · 오브젝트 싸움)을 기준으로, 누가 누구에게 어떤 종류의 말을 했는지 팀의 "대화 지도"를 그려 비교하기로 했습니다.',
        headlineEn: 'Anchor the analysis on decisive moments (teamfights, objective fights) and draw a "conversation map" of who said what kind of thing to whom.',
        pointsKo: [
          '대화를 단순히 세지 않고 말의 **역할**로 나눴습니다. 정보 공유("미드 플래시 없음"), 지시("원딜 먼저 물어"), 수락("내가 들어갈게") 세 가지입니다.',
          '선수를 점, 말의 흐름을 선으로 이어 **팀의 대화 구조를 네트워크(지도)로** 만들고, 경기 초반(14분 전) vs 후반, 평상시 vs 결정적 교전 순간을 비교했습니다.',
          '숫자로 나온 결과가 실제 팀 상황과 맞는지 **선수 설문과 코칭 스태프 인터뷰로 한 번 더 확인**하도록 설계했습니다.'
        ],
        pointsEn: [
          'Instead of counting words, utterances were sorted by **role**: informing ("mid has no flash"), directing ("dive their ADC first"), and committing ("I\'ll go in").',
          'Players became points and messages became lines, turning team talk into a **network map** that was compared across early (before 14 min) vs late game and calm play vs decisive fights.',
          'To make sure the numbers matched reality, the design included **player surveys and coaching-staff interviews**.'
        ]
      },
      method: {
        headlineKo: '84경기 · 45,660개 발화를 모아 언어 모델, 네트워크 분석, 통계 검증으로 분석했습니다.',
        headlineEn: '45,660 utterances from 84 matches, analyzed with a language model, network analysis, and statistical tests.',
        data: [
          {
            nameKo: '인게임 이벤트 로그 (Riot API)',
            nameEn: 'In-game event logs (Riot API)',
            descKo: '킬 · 오브젝트 처치 등 경기 중 일어난 사건을 밀리초 단위 시각과 함께 기록한 데이터',
            descEn: 'Match events such as kills and objectives, each stamped to the millisecond'
          },
          {
            nameKo: '팀 음성 대화 (Discord 봇)',
            nameEn: 'Team voice chat (Discord bot)',
            descKo: '5명의 음성 채널을 녹음해 텍스트로 바꾼(STT) 발화 45,660개',
            descEn: 'Five-player voice channels recorded and transcribed (speech-to-text): 45,660 utterances'
          },
          {
            nameKo: '선수 설문 · 코칭 스태프 인터뷰',
            nameEn: 'Player surveys & coaching interviews',
            descKo: '숫자로 나온 결과가 실제 팀 상황과 맞는지 확인하기 위한 자료',
            descEn: 'Used to check that the numbers matched what was really happening in the team'
          }
        ],
        methods: [
          {
            nameKo: '시계열 보간 (Interpolation)',
            nameEn: 'Time-series interpolation',
            descKo: '기록 주기가 다른 두 데이터의 시각을 수학적으로 맞춰 오차를 **50ms(0.05초) 미만**으로 정렬',
            descEn: 'Mathematically aligns two streams recorded at different rates to **under 50 ms**'
          },
          {
            nameKo: 'RoBERTa 언어 모델',
            nameEn: 'RoBERTa language model',
            descKo: '각 발화가 정보 공유 · 지시 · 수락 중 어떤 의도인지 자동으로 분류',
            descEn: 'Automatically labels each utterance as informing, directing, or committing'
          },
          {
            nameKo: '소셜 네트워크 분석 (SNA)',
            nameEn: 'Social network analysis (SNA)',
            descKo: '대화가 팀 전체에 고르게 퍼졌는지(밀도), 한 사람에게 쏠렸는지(중심화)를 계산',
            descEn: 'Measures whether talk spreads across the team (density) or concentrates on one person (centralization)'
          },
          {
            nameKo: '통계 검증 + 혼합 연구',
            nameEn: 'Statistical tests + mixed methods',
            descKo: '차이가 우연이 아닌지 가설 검증으로 확인하고, 설문 · 인터뷰 결과와 교차 확인',
            descEn: 'Hypothesis tests rule out chance, and results are cross-checked against surveys and interviews'
          }
        ]
      },
      solution: {
        headlineKo: '게임 기록과 음성을 자동으로 모으고 시각을 맞추는 수집 파이프라인부터 분석 · 리포트까지 직접 만들었습니다.',
        headlineEn: 'I built the whole chain myself: automatic collection and time alignment of game logs and voice, then analysis and reporting.',
        flow: [
          { titleKo: '게임 이벤트 수집 (Riot API)', titleEn: 'Collect game events (Riot API)' },
          { titleKo: '음성 녹음 · 텍스트 변환', titleEn: 'Record & transcribe voice' },
          { titleKo: '시각 맞추기 (보간)', titleEn: 'Align timestamps (interpolation)' },
          { titleKo: '발화 의도 분류 (RoBERTa)', titleEn: 'Classify intent (RoBERTa)' },
          { titleKo: '대화 네트워크 분석 (SNA)', titleEn: 'Analyze the conversation network (SNA)' }
        ],
        pointsKo: [
          '경기 시작과 종료를 자동으로 감지해 모든 이벤트를 **누락 없이(누락률 0%)** 기록하고, 경기가 끝나면 데이터를 검증한 뒤 리포트를 메일로 자동 발송했습니다.',
          'Discord 봇이 5명의 음성을 끊김 없이 녹음하고 텍스트로 바꿔, 사람이 영상과 음성을 일일이 대조하던 작업을 없앴습니다.',
          '짧은 시간 구간마다 대화 네트워크 지표를 자동 계산해, 경기 흐름에 따라 대화 구조가 어떻게 바뀌는지 추적했습니다.'
        ],
        pointsEn: [
          'Match start and end were detected automatically so every event was logged with **0% loss**; after each match the data was validated and a report was emailed automatically.',
          'A Discord bot recorded all five voices without gaps and transcribed them, replacing manual audio-to-video matching.',
          'Network metrics were computed for each short time window to track how the conversation structure shifted during a match.'
        ]
      },
      result: {
        headlineKo: '결정적인 순간일수록 팀 대화가 "지시 → 수락" 중심으로 바뀌고 참여가 고르게 퍼진다는 것을 통계적으로 증명해, arXiv에 논문으로 공개했습니다.',
        headlineEn: 'I showed statistically that at decisive moments team talk shifts to "direct → commit" and participation spreads out, and published it on arXiv.',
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
            labelKo: '게임 기록 ↔ 음성 시각 오차',
            labelEn: 'Timing error between logs and voice',
            noteKo: '이벤트 누락률 0%',
            noteEn: '0% event loss'
          },
          {
            valueKo: 'p < .001',
            valueEn: 'p < .001',
            labelKo: '결정적 순간의 대화 구조 변화',
            labelEn: 'Shift in conversation structure at decisive moments',
            noteKo: '우연히 나올 확률 0.1% 미만',
            noteEn: 'Less than a 0.1% chance of being random'
          },
          {
            valueKo: 'arXiv:2512.20116',
            valueEn: 'arXiv:2512.20116',
            labelKo: '국제 학술 아카이브 논문 공개',
            labelEn: 'Paper published on arXiv',
            noteKo: '2저자 · 파이프라인 설계와 통계 분석 담당',
            noteEn: 'Second author; pipeline design and statistics'
          }
        ],
        pointsKo: [
          '특정 프로팀(Pro B)에서 한 사람이 대화를 독점하는 **이상 패턴**을 숫자로 찾아냈고, 선수 설문(p < .05)과 인터뷰로 실제 "화자 독점" · "코칭 피드백 부재" 문제였음을 확인했습니다.',
          '게임 기록과 음성만으로 팀의 소통 문제를 진단할 수 있음을 보여, **데이터 기반 코칭 도구**의 가능성을 입증했습니다.'
        ],
        pointsEn: [
          'The numbers flagged an **anomaly** in one pro team (Pro B), where a single player dominated the talk; player surveys (p < .05) and interviews confirmed real "speaker monopoly" and "missing coaching feedback" issues.',
          'Showing that game logs and voice alone can diagnose team communication problems made the case for **data-driven coaching tools**.'
        ]
      }
    },

    sections: [
      {
        titleKo: '연구 설계 — 데이터셋 · 발화 분류 · 네트워크 모델',
        titleEn: 'Research Design — Dataset, Speech Acts, Network Model',
        tocKo: '연구 설계',
        tocEn: 'Research design',
        contentKo: `### 1. 대규모 멀티모달 데이터셋 구축
- **분석 표본**: 총 **84경기, 45,660개 발화**에 이르는 대규모 멀티모달(인게임 이벤트 + 다채널 음성) 데이터셋 구축
- **절대 시계열 정합**: Riot API와 Discord Voice Bot에 Unix Timestamp를 결합하고 수학적 보간법(Interpolation)을 적용하여 동기화 오차를 50ms 미만으로 수렴

### 2. 화행 이론(Speech Act) & RoBERTa 자연어 모델링
- 발화 문맥을 단순 텍스트가 아닌 전술적 화행 의도로 정밀 분류:
  - **정보 공유(Informative)**: 인게임 상태 전달 ("미드 플 빠짐", "용 30초 전")
  - **지시(Directive)**: 전술적 행동 지시 ("원딜 먼저 물어", "뒤로 빼")
  - **수락/약속(Commissive)**: 오더 수용 및 행동 약속 ("내가 들어갈게", "알겠어")

### 3. 동적 소셜 네트워크 분석(SNA) 모델링
- **Network Topology**: 선수를 Node로, RoBERTa 의도 가중치를 유향 Edge(Directed Edge)로 매핑
- **맥락별 분할 분석**:
  - 경기 흐름: 14분 이전 라인전 단계 vs 14분 이후 한타·운영 단계
  - 교전 구간: 일반 파밍 구간 vs 핵심 교전(MoI: Moment of Interest) 구간
- **통계적 가설 검증**: 네트워크 밀도(Density)와 중심화(Centralization)의 변화에 대한 다변량 통계 검증 (p < .001)

### 4. 혼합 연구(Mixed-Methods) 기반 교차 검증 설계
- 정량 지표의 임상적 유효성을 뒷받침하기 위해 선수단 설문(p < .05) 및 코칭 스태프 심층 인터뷰를 병행 설계`,
        contentEn: `### 1. Large-Scale Multimodal Dataset
- **Empirical Corpus**: Ingested and structured **84 matches and 45,660 utterances** combining in-game telemetries and multichannel voice recordings.
- **Microsecond Synchronization**: Synchronized disparate logging clocks via universal Unix timestamps and mathematical interpolation down to < 50ms.

### 2. Speech Act Theory & RoBERTa NLP Modeling
- Classified utterance context into strategic tactical speech acts:
  - **Informative**: In-game status transmission ("Mid flash blown", "Dragon in 30s")
  - **Directive**: Tactical execution commands ("Focus ADC first", "Fall back")
  - **Commissive**: Tactical acknowledgement and commitment ("I'll engage", "Understood")

### 3. Dynamic Social Network Analysis (SNA)
- **Graph Topology**: Modeled players as nodes and classified tactical intents as directed weighted edges.
- **Contextual Segmentation**: Evaluated game phases (< 14m laning vs > 14m objective warfare) and engagement states (calm vs MoI: Moment of Interest).
- **Hypothesis Testing**: Statistically tested network density and centralization shifts (p < .001).

### 4. Mixed-Methods Triangulation
- Designed player questionnaires (p < .05) and in-depth coaching staff interviews to validate the practical accuracy of the quantitative network metrics.`
      },
      {
        titleKo: '구현 — 수집 · 동기화 파이프라인과 분석 엔진',
        titleEn: 'Implementation — Collection & Sync Pipeline, Analysis Engine',
        tocKo: '구현',
        tocEn: 'Implementation',
        contentKo: `### 1. 실시간 데이터 수집 & 무결성 파이프라인
- **Riot API & 게임 클라이언트 스키마 엔진**: 킬/데스, 주요 오브젝트 처치 등 경기 라이프사이클 이벤트를 밀리초 단위로 수집하고 무결성(0% Drop) 보장
- **Discord Audio Capture Bot**: 5인 음성 채널을 분할 패킷 청크로 무손실 버퍼링 및 Whisper STT 텍스트 변환 파이프라인 구축

### 2. 수학적 타임스탬프 보간 알고리즘
- 음성 발화 구간(Start-End)과 인게임 사건 타임라인 간의 샘플링 주기 지연을 스플라인/선형 보간으로 보정하여 프레임 수준 일치성 확보

### 3. 동적 SNA 그래프 엔진 및 진단 리포팅
- NetworkX를 활용해 타임 윈도우별 네트워크 밀도와 고유벡터/외향 중심성(Centrality) 지표를 자동 산출
- 경기 종료 즉시 소통 구조 이상치(화자 독점, 의사소통 단절 등) 패턴을 시각화하여 이메일로 전송하는 엔드투엔드 리포팅 자동화`,
        contentEn: `### 1. Real-Time Telemetry & Lossless Audio Pipelines
- **Riot API & In-Game Schema Parser**: Ingested match lifecycle events (kills, assists, objectives) at millisecond precision with 0% drop rate.
- **Discord Voice Bot**: Captured 5-player multichannel audio packets without loss and routed chunks through automated STT pipelines.

### 2. Time-Series Interpolation Algorithm
- Synchronized disparate sampling rates between speech utterances and in-game event occurrences via mathematical spline/linear interpolation down to frame accuracy.

### 3. Dynamic SNA Graph Engine & Automated Reporting
- Employed NetworkX to compute dynamic network density and centrality metrics across micro-windows.
- Automated post-match triage reports diagnosing communication bottlenecks and speaker monopoly via automated email delivery.`
      },
      {
        titleKo: '연구 결과 상세',
        titleEn: 'Detailed Findings',
        tocKo: '연구 결과',
        tocEn: 'Findings',
        highlight: true,
        contentKo: `### 1. 맥락 기반 소통 변화 규명 (p < .001)
- **84경기(45,660개 발화)** 대상 SNA 네트워크 분석을 수행하여 경기 흐름 및 교전에 따른 소통의 질적 전환을 입증했습니다.
- **의사결정 패턴 전환**: 핵심 교전(MoI) 구간 및 경기 후반부(14분 이후)로 갈수록 단순 정보 공유에서 **'지시-수락(Directive → Commissive)'** 중심의 고속 의사결정 체계로 전환됨을 규명했습니다.
- **네트워크 구조의 유연화**: 교전 상황에서 팀원 간 발언 참여 폭(밀도)이 유의미하게 확장되고, 특정 인물에 편중되던 발언 의존도(중심화)가 완화되는 유연한 팀워크 구조를 통계적으로 증명했습니다 (p < .001).

### 2. 정량 지표 기반 팀 진단 프레임워크 검증 (p < .05)
- **이상치 조기 발견**: 프로팀과 아마추어팀 비교 분석 중 발견된 특정 프로팀(Pro B)의 이상치(낮은 밀도, 비대칭적으로 높은 중심화)를 감지했습니다.
- **설문 & 심층 인터뷰 교차 검증**: 선수단 설문(p < .05) 및 심층 인터뷰와의 교차 검증을 통해, 오디오 및 인게임 로그만으로 도출한 네트워크 지표가 실제 팀 내 **'특정 화자 독점 현상'** 및 **'코칭 피드백 부재'** 문제를 정확히 진단해 냄을 증명했습니다.
- **데이터 기반 이스포츠 코칭 실효성 입증**: 주관적인 감에 의존하던 기존 피드백에서 벗어나, 데이터만으로 팀의 의사소통 병목을 비침습적으로 정밀 진단하는 코칭 도구의 실효성을 확립했습니다.

### 3. 학술적 공인 및 기술 성과
- **국제 학술 프리프린트(arXiv:2512.20116) 공식 등재**: 엄격한 통계적 가설 검증과 분석 방법론의 신뢰성을 인정받아 글로벌 학술 아카이브에 정식 논문으로 등재되었습니다.
- **멀티모달 시계열 오차 50ms 미만 & 0% 누락률**: 이종 데이터 엔지니어링 파이프라인의 완벽한 무결성을 입증했습니다.`,
        contentEn: `### 1. Uncovering Context-Driven Communication Shifts (p < .001)
- Conducted dynamic SNA across **84 matches (45,660 utterances)**, proving qualitative structural shifts across match phases.
- **Shift to Directive-Commissive Patterns**: Statistically validated that during Moments of Interest (MoI) and late-game phases (> 14m), communication shifted rapidly from passive information sharing to agile **'Directive → Commissive'** decision-making.
- **Network Democratization**: Demonstrated that decisive teamfights significantly increased team-wide participation (network density) while decreasing reliance on any single individual (centralization) (p < .001).

### 2. Validating Quantitative Team Diagnostic Frameworks (p < .05)
- **Anomaly Detection**: Pinpointed anomalous metrics in a professional team (Pro B) characterized by low network density and high centralization.
- **Triangulation via Surveys & Interviews**: Cross-validated with player surveys (p < .05) and coaching staff interviews, proving that telemetry-derived network metrics precisely detected internal **'speaker monopoly'** and **'absence of coaching feedback'**.
- **Empirical E-Sports Coaching Tools**: Established the validity of non-invasive, data-driven coaching tools replacing subjective intuition with empirical diagnostics.

### 3. Academic Recognition & Technical Robustness
- **Formal arXiv Publication (arXiv:2512.20116)**: Recognized by the international academic research community for empirical rigor and reproducibility.
- **Sub-50ms Multimodal Alignment & 0% Drop Rate**: Proven zero-loss pipeline robustness under high-volume streaming conditions.`
      },
      {
        titleKo: '배운 점',
        titleEn: 'Lessons Learned',
        tocKo: '배운 점',
        tocEn: 'Lessons',
        contentKo: `### 1. 데이터 분석의 본질은 실무 페인 포인트 해결
데이터 엔지니어링과 분석은 단순히 숫자를 나열하는 것을 넘어, 현장의 실질적인 문제(화자 독점, 피드백 부재)를 정밀 진단하고 실행 가능한 해결책을 제시할 때 진정한 가치를 발휘함을 배웠습니다.

### 2. 정량 지표와 정성 조사의 삼각검증(Triangulation)
단일 데이터 소스에 매몰되지 않고, 로그 기반 SNA 지표(p < .001)를 현장 인터뷰 및 설문(p < .05)과 교차 검증함으로써 모델의 현실 설명력을 극대화하는 혼합 연구 방법론의 가치를 체득했습니다.`,
        contentEn: `### 1. True Data Science Solves Real Operational Bottlenecks
Learned that data engineering and analytics achieve true impact when diagnosing real operational bottlenecks (speaker monopoly, lack of coaching feedback) and offering actionable interventions rather than mere metric reporting.

### 2. Power of Mixed-Methods Triangulation
Gained methodological mastery in combining quantitative telemetry/SNA metrics (p < .001) with qualitative surveys and interviews (p < .05), safeguarding against analytical blindspots and ensuring grounded empirical truth.`
      }
    ]
  },
  // =========================================================================
  // 2. Game Data Quality Guard (게임 경기 데이터 품질 관리 툴)
  //    실무 데이터 · 상황 · 수치는 비공개 → 페이지 전체를 넥슨 Open API의
  //    FC Online 매치 상세 데이터에 빗대어 서술 (실무 수치 · 사내 맥락 사용 금지)
  // =========================================================================
  {
    id: 'entry-data-quality-guard',
    aliases: ['entry-automation-test'],
    category: 'Data Quality & Validation Automation',
    badgeTextKo: '진행 중',
    badgeTextEn: 'In Progress',
    badgeType: 'info',
    titleKo: '게임 데이터 품질 가드 — 경기 기록 데이터가 정확하게 쌓이도록 지키는 자동 검증 툴',
    titleEn: 'Game Data Quality Guard — Keeping Match Data Accurate, Automatically',
    tabLabelKo: '데이터 품질 가드',
    tabLabelEn: 'Data Quality Guard',
    oneLinerKo: '게임 경기 기록이 빠짐없이, 형식에 맞게, 서로 모순 없이 쌓였는지 사람 대신 자동으로 확인하는 도구입니다.',
    oneLinerEn: 'A tool that checks, instead of a person, that game match data is complete, well-formed, and free of contradictions.',
    heroMetrics: [2, 3, 1],
    roleKo: '개인 프로젝트 · 설계 및 풀스택 개발',
    roleEn: 'Personal Project · Design & Full-Stack Development',
    noticeKo: '실무 데이터와 화면은 공개할 수 없어, 이 페이지의 모든 설명은 같은 원리를 넥슨 Open API에 공개된 FC Online 매치 상세 데이터에 빗대어 설명합니다.',
    noticeEn: 'Real data and screens are confidential, so everything on this page explains the same approach using the public FC Online match detail data from the Nexon Open API.',
    period: '2025.12 – 현재',
    periodEn: '2025.12 – Present',
    techStack: ['Python', 'FastAPI', 'React', 'YAML Data Schema', 'pandas', 'FFmpeg & OpenCV', 'RapidFuzz', 'cx_Freeze'],

    story: {
      problem: {
        headlineKo: '경기 한 판이 남기는 수백 개의 기록이 정확한지, 사람이 눈으로 하나하나 확인하기에는 한계가 있습니다.',
        headlineEn: 'A single match leaves hundreds of recorded values, and checking by eye that every one is correct does not scale.',
        pointsKo: [
          'FC온라인 경기 한 판이 끝나면 매치 데이터에 두 참가자의 결과 · 점유율 · 슈팅 · 패스 · 수비 기록, 슈팅마다의 시간 · 좌표 · 결과, 선수별 개인 기록까지 **수백 개의 값**이 남습니다. 이 데이터는 전적 검색, 통계, 밸런스 분석의 근거가 되기 때문에 **값 하나만 빠지거나 틀려도 그 위의 분석이 모두 어긋납니다.**',
          '사람이 확인하려면 경기마다 데이터를 열어 "총 골 수 = 골로 끝난 슈팅 수", "두 팀 점유율 합 = 100%" 같은 관계를 **손으로 계산해 대조**해야 하고, 경기 수만큼 시간이 늘어납니다.',
          '값 하나하나는 형식이 맞아도 **서로 어긋나는 경우**는 눈으로 찾기 어렵고, 확인하는 사람마다 기준이 달라 결과가 흔들립니다.'
        ],
        pointsEn: [
          'When an FC Online match ends, its match data holds **hundreds of values**: each participant\'s result, possession, shots, passes, and defending, plus time, position, and outcome for every shot and per-player stats. Match history, statistics, and balance analysis all build on this data, so **one missing or wrong value skews everything built on top of it.**',
          'Checking by hand means opening each match and **calculating relations yourself**, such as "total goals = shots that ended in a goal" or "both teams\' possession adds up to 100%", and the time grows with every match.',
          'Values can each look well-formed yet **contradict each other**, which is hard to spot by eye, and results vary with whoever is checking.'
        ]
      },
      approach: {
        headlineKo: '"무엇이 정상인가"를 규칙으로 한 번 정해 두고, 반복 확인은 툴이, 판단이 필요한 예외는 사람이 맡도록 나눴습니다.',
        headlineEn: 'Define "what correct looks like" once as rules, let the tool do the repetitive checks, and leave judgment calls on exceptions to people.',
        pointsKo: [
          '"패스 성공 수는 패스 시도 수보다 클 수 없다", "어시스트가 없으면 어시스트 선수 ID는 -1이어야 한다"처럼 사람이 머릿속으로 하던 확인 기준을 **코드 규칙으로 옮기면**, 누가 언제 돌려도 같은 결과가 나옵니다.',
          '데이터 구조가 바뀌어도 툴을 고치지 않도록, 검사 기준을 코드가 아니라 **데이터 명세(스키마) 파일에서 읽어 오게** 설계했습니다.',
          '목표는 세 가지입니다. ① 반복 확인 시간 줄이기 ② 누가 확인해도 **같은 Pass / Fail 판정** ③ 아낀 시간을 연장전 · 승부차기 · 몰수 경기 같은 **드문 예외 상황(엣지 케이스)** 확인에 쓰기.'
        ],
        pointsEn: [
          'Turning the checks people do in their heads, such as "pass successes can never exceed pass attempts" or "with no assist, the assisting player ID must be -1", **into code rules** gives the same answer no matter who runs it, or when.',
          'So the tool does not need rewriting whenever the data changes, the criteria are **read from a data specification (schema) file** rather than hard-coded.',
          'Three goals: ① less repetitive checking, ② **the same pass / fail call** whoever checks, ③ more time for rare **edge cases** such as extra time, penalty shoot-outs, and forfeits.'
        ]
      },
      method: {
        headlineKo: 'FC온라인 매치 데이터 · 메타데이터 · 경기 녹화 영상을 재료로, 데이터 품질의 네 가지 기준을 자동 검사로 바꿨습니다.',
        headlineEn: 'Using FC Online match data, metadata, and match recordings, I turned four data quality criteria into automatic checks.',
        data: [
          {
            nameKo: '매치 상세 데이터 (넥슨 Open API)',
            nameEn: 'Match detail data (Nexon Open API)',
            descKo: '경기마다 참가자별 `matchDetail` · `shoot` · `shootDetail[]` · `pass` · `defence` · `player[]` 기록',
            descEn: 'Per-participant `matchDetail`, `shoot`, `shootDetail[]`, `pass`, `defence`, and `player[]` records for every match'
          },
          {
            nameKo: '메타데이터',
            nameEn: 'Metadata',
            descKo: '선수(spid) · 포지션 · 시즌 · 매치 종류 목록. 기록된 ID가 실제로 있는 값인지 대조하는 기준',
            descEn: 'Lists of players (spid), positions, seasons, and match types, used to confirm recorded IDs really exist'
          },
          {
            nameKo: '데이터 명세 (스키마)',
            nameEn: 'Data specification (schema)',
            descKo: '각 값의 형식 · 허용 범위 · 코드(예: 슈팅 결과 1~3)를 정리해 YAML 파일로 관리',
            descEn: 'Format, allowed range, and codes for each value (e.g. shot result 1–3), kept as YAML files'
          },
          {
            nameKo: '경기 녹화 영상',
            nameEn: 'Match recordings',
            descKo: '기록된 골 시간 · 슈팅 위치가 실제 장면과 맞는지 눈으로 대조하는 자료',
            descEn: 'Video used to confirm that recorded goal times and shot positions match the actual scene'
          }
        ],
        methods: [
          {
            nameKo: '데이터 품질 4가지 기준',
            nameEn: 'Four data quality criteria',
            descKo: '**완전성**(필수 값이 빠짐없이) → **유효성**(좌표 0~1, 정해진 코드) → **정합성**(총 골 수 = 골 슈팅 수) → **일관성**(양 팀 점유율 합 100) 순서로 검사',
            descEn: 'Checked in order: **completeness** (no required value missing) → **validity** (coordinates 0–1, agreed codes) → **consistency** (total goals = goal shots) → **cross-record agreement** (possession sums to 100)'
          },
          {
            nameKo: '규칙 모듈 + 스키마 참조',
            nameEn: 'Rule modules + schema reference',
            descKo: '검사 영역마다 규칙을 독립 모듈로 두고, 기준값은 명세에서 읽어 자동으로 판정',
            descEn: 'One independent rule module per check area, with expected values read from the spec'
          },
          {
            nameKo: '시간 동기화',
            nameEn: 'Time synchronization',
            descKo: '`goalTime` 같은 기록 시각을 영상 시각과 맞춰, 문제가 된 골 장면을 클릭 한 번으로 재생',
            descEn: 'Aligns recorded times such as `goalTime` with the video so the flagged goal plays in one click'
          },
          {
            nameKo: '유사도 매칭',
            nameEn: 'Similarity matching',
            descKo: '새로 찾은 문제를 이미 알려진 이슈 목록과 비교해 **처음 보는 문제만** 남김',
            descEn: 'Compares new findings with the known-issue list so **only genuinely new problems** remain'
          }
        ]
      },
      solution: {
        headlineKo: '매치 데이터 불러오기부터 품질 검사 · 장면 확인 · 이슈 대조 · 결과 판정까지 한 프로그램 안에서 끝나도록 만들었습니다.',
        headlineEn: 'I built one program that covers everything from loading match data to quality checks, scene review, issue matching, and the final verdict.',
        flow: [
          { titleKo: '매치 데이터 불러오기', titleEn: 'Load match data' },
          { titleKo: '명세 기반 품질 검사', titleEn: 'Schema-based quality checks' },
          { titleKo: '문제 장면 · 좌표 확인', titleEn: 'Review the scene & positions' },
          { titleKo: '기존 이슈와 대조', titleEn: 'Match against known issues' },
          { titleKo: 'Pass / Fail 리포트', titleEn: 'Pass / fail report' }
        ],
        pointsKo: [
          '`matchInfo[1].player[5].status.tackle`처럼 깊숙이 들어간 값도 경로만으로 찾아, 경기 한 판의 수백 개 값을 **클릭 한 번으로** 검사합니다.',
          '**오탐(정상인데 문제로 잘못 잡는 것)을 줄이는 데** 가장 공을 들였습니다. 어시스트가 없을 때의 `assistSpId = -1`은 "없음"을 뜻하는 정상 값이고, 몰수 경기는 골 수와 승패가 맞지 않아도 정상입니다. 이런 예외까지 규칙에 넣어야 경고를 믿을 수 있습니다.',
          '슈팅 · 어시스트 좌표를 **2D / 3D 피치 위에** 그려, 숫자만으로는 안 보이는 이상(의미 없는 기본 좌표 등)을 눈으로 바로 구별합니다.',
          '별도 설치 없이 실행되는 단일 프로그램으로 배포합니다.'
        ],
        pointsEn: [
          'Deep values such as `matchInfo[1].player[5].status.tackle` are reached by path alone, so the hundreds of values in a match are checked **in one click**.',
          'The most effort went into **cutting false alarms** (correct data flagged as wrong). With no assist, `assistSpId = -1` is a valid "none", and in a forfeit the goals need not match the result. Only when such exceptions are in the rules can the warnings be trusted.',
          'Shot and assist positions are drawn **on a 2D / 3D pitch**, exposing problems numbers alone hide, such as meaningless default coordinates.',
          'It ships as a single no-install executable.'
        ]
      },
      result: {
        headlineKo: '사람이 손으로 하던 반복 확인을 규칙이 대신하고, 누가 확인해도 같은 기준으로 판정할 수 있게 되었습니다.',
        headlineEn: 'Rules now do the repetitive checking people did by hand, and anyone gets the same verdict under the same criteria.',
        metrics: [
          {
            valueKo: '4가지 기준',
            valueEn: '4 criteria',
            labelKo: '데이터 품질을 판정하는 기준',
            labelEn: 'Criteria that define data quality',
            noteKo: '완전성 · 유효성 · 정합성 · 일관성',
            noteEn: 'Completeness, validity, consistency, cross-record agreement'
          },
          {
            valueKo: '6개 영역 · 20여 개 규칙',
            valueEn: '6 areas · 20+ rules',
            labelKo: 'FC온라인 매치 데이터에 적용한 검사 범위',
            labelEn: 'Checks applied to FC Online match data',
            noteKo: '세부 규칙은 아래 기술 상세 "검사 규칙"',
            noteEn: 'See "Rules" in the deep dive below'
          },
          {
            valueKo: '클릭 1번',
            valueEn: 'One click',
            labelKo: '경기 한 판 수백 개 값의 품질 검사',
            labelEn: 'Quality check of a match\'s hundreds of values',
            noteKo: '데이터 불러오기부터 리포트까지',
            noteEn: 'From loading data to the report'
          },
          {
            valueKo: '코드 수정 0줄',
            valueEn: '0 lines of code',
            labelKo: '데이터 구조가 바뀔 때 필요한 툴 수정',
            labelEn: 'Tool changes needed when the data changes',
            noteKo: '명세(YAML) 파일만 갱신',
            noteEn: 'Only the spec (YAML) file is updated'
          }
        ],
        pointsKo: [
          '확인 기준이 규칙으로 고정되어 **누가 언제 확인해도 같은 판정**이 나오고, 사람은 연장전 · 승부차기 · 몰수 경기 · 자책골처럼 **규칙으로 잡기 어려운 예외 상황**에 시간을 쓸 수 있습니다.',
          '같은 방식을 **FCO Live Boost Lab**에서 넥슨 Open API 응답의 정합성 확인에 실제로 적용해, 화면의 숫자가 게임 안 기록과 맞도록 했습니다.'
        ],
        pointsEn: [
          'With criteria fixed as rules, **anyone gets the same verdict at any time**, and people spend their time on **edge cases rules cannot easily capture**, such as extra time, shoot-outs, forfeits, and own goals.',
          'The same approach is used in **FCO Live Boost Lab** to check Nexon Open API responses, so the numbers on screen match the game\'s records.'
        ]
      }
    },

    sections: [
      {
        titleKo: '원리 — 값 하나가 맞아도 전체는 틀릴 수 있다 (공개 데이터 예시)',
        titleEn: 'Principle — Every Value Can Be Valid While the Whole Is Wrong (Public-Data Example)',
        tocKo: '원리',
        tocEn: 'Principle',
        contentKo: `> 실무 데이터와 화면은 공개할 수 없어, 같은 원리를 넥슨 Open API에 공개된 FC Online 매치 상세(match-detail) 데이터에 적용해 설명합니다.

### 1. 데이터 품질이란 — "빠짐없이, 형식대로, 서로 맞게"
데이터 품질은 값이 그냥 "있는지"가 아니라, 분석에 써도 될 만큼 믿을 수 있는지를 말합니다. 이 툴은 아래 네 가지 기준으로 데이터를 확인합니다.
- **완전성**: 있어야 할 값이 빠짐없이 기록되었는가
- **유효성**: 값이 약속된 형식 · 범위 · 코드 안에 있는가
- **정합성**: 요약과 상세 내역, 값과 값이 서로 앞뒤가 맞는가
- **일관성**: 서로 다른 기록(예: 두 참가자의 기록)끼리 일치하는가

### 2. 왜 FC Online 매치 상세 데이터인가
FC Online 매치 하나에는 참가자별 \`matchDetail\`(결과, 점유율, 카드, 컨트롤러), \`shoot\`(슈팅·골 요약), \`shootDetail[]\`(슈팅마다 시간·좌표·종류·결과·선수), \`pass\`, \`defence\`, 그리고 선수별 \`player[].status\`까지 수백 개의 값이 담깁니다. 요약값과 상세 내역, 참가자와 참가자 사이가 서로 맞물려 있어 데이터 품질 검사를 보여주기에 좋은 예시입니다.

### 3. 값 하나가 맞아도 전체는 틀릴 수 있다
각 값의 형식이 올바르더라도 서로 맞물려야 하는 값들이 어긋나면 데이터는 신뢰할 수 없습니다. 예를 들어 \`goalTotal\`은 명세상 \`goalInPenalty + goalOutPenalty + goalPenaltyKick\`과 같아야 하고, \`shootDetail\`에서 결과가 골(\`result: 3\`)인 슈팅 수와도 맞아야 합니다. 이런 관계는 사람이 매번 손으로 확인하기 어렵기 때문에 규칙으로 만들어 자동으로 확인합니다.`,
        contentEn: `> Internal data and screens are confidential, so the same approach is shown on the public FC Online match detail data from the Nexon Open API.

### 1. What Data Quality Means — Complete, Well-Formed, Consistent
Data quality is not whether a value exists but whether it can be trusted for analysis. The tool checks four criteria:
- **Completeness**: is every required value recorded?
- **Validity**: is each value within its agreed format, range, and codes?
- **Consistency**: do summaries agree with line items, and values with each other?
- **Cross-record agreement**: do separate records (e.g. the two participants) agree?

### 2. Why FC Online Match Detail Data
A single match holds per-participant \`matchDetail\` (result, possession, cards, controller), \`shoot\` (shot and goal totals), \`shootDetail[]\` (time, position, type, result, and player per shot), \`pass\`, \`defence\`, and per-player \`player[].status\`: hundreds of interlocking values, a good showcase for quality checks.

### 3. Every Value Can Be Valid While the Whole Is Wrong
\`goalTotal\` must equal \`goalInPenalty + goalOutPenalty + goalPenaltyKick\` and also the number of \`shootDetail\` entries with \`result: 3\` (goal). Relations like this are impractical to check by hand every time, so they become rules.`
      },
      {
        titleKo: '툴 구조와 데이터 흐름',
        titleEn: 'Tool Structure & Data Flow',
        tocKo: '구조',
        tocEn: 'Structure',
        contentKo: `### 1. 데이터 명세(스키마) 참조
- 검사할 항목과 타입, 허용 값을 명세 파일(YAML)에서 읽어 옵니다. 데이터 구조가 바뀌어도 명세만 갱신하면 툴 코드를 고칠 필요가 없습니다.

### 2. 중첩 · 배열 구조 자동 탐색
- \`matchInfo[1].player[5].status.tackle\`처럼 깊이 들어간 값도 경로만으로 찾아 검사합니다.

### 3. 영역별 규칙 모듈과 맥락 분기
- 슈팅 · 패스 · 수비 · 선수 기록처럼 검사 영역마다 규칙을 독립 모듈로 두고, 판정은 모두 이 규칙 모듈에서만 내리도록 일원화해 같은 문제가 두 번 보고되지 않게 했습니다. 매치 종류 같은 맥락에 따라 기대값을 다르게 적용합니다.

### 4. 영상 동기화 · 피치 시각화
- 녹화 영상의 시각과 데이터의 시각을 맞춰 검사 결과에서 해당 장면으로 바로 이동하고, 선수 · 공 · 슈팅 좌표를 2D / 3D 피치 위에 그려 숫자만으로는 안 보이는 이상을 눈으로 확인합니다.

### 5. 품질 리포트 · 탭 단위 확장
- 항목별 Pass / Fail 리포트를 만들고, 이미 알려진 이슈와 유사도로 대조해 새로 확인할 것만 남깁니다. 새 기능은 탭으로 붙이고, 별도 설치 없이 실행되는 프로그램으로 배포합니다.`,
        contentEn: `### 1. Data Specification (Schema) Reference
- Check targets, types, and allowed values are read from spec files (YAML); structural changes only need a spec update, not new code.

### 2. Nested & Array Path Resolution
- Deep values such as \`matchInfo[1].player[5].status.tackle\` are reached by path alone.

### 3. Per-Area Rule Modules with Context Branching
- Each check area (shots, passes, defending, player stats) has its own rule module, and every verdict comes from those modules only, so one problem is never reported twice. Expectations change with context such as match type.

### 4. Video Sync & Pitch Visualization
- Recording time is aligned with data time to jump straight to the scene, and player, ball, and shot positions are drawn on a 2D / 3D pitch to expose problems numbers alone hide.

### 5. Quality Reports & Tab-Based Extension
- Pass / fail reports per item, fuzzy-matched against known issues so only new findings remain. New features plug in as tabs; the tool ships as a no-install executable.`,
        architectureDiagrams: [
          {
            id: 'diag-automation-system',
            tabTitleKo: '시스템 아키텍쳐',
            tabTitleEn: 'System Architecture',
            titleKo: '시스템 아키텍쳐',
            titleEn: 'System Architecture',
            defaultScale: 0.75,
            mermaidChart: `flowchart TD
    subgraph Source["입력"]
        API["FC Online 매치 상세 데이터<br/>(match-detail)"]
        META["메타데이터<br/>spid · spposition · season · matchtype"]
        VID["경기 녹화 영상"]
        ISS["기존 이슈 목록"]
    end

    subgraph Engine["FastAPI 품질 검사 엔진"]
        SPEC["데이터 명세(스키마) 참조"]
        RULE["영역별 규칙 모듈"]
        CHK["품질 검사 실행기"]
        SYNC["시간 동기화"]
        MATCH["유사도 매칭"]
    end

    subgraph UI["React 대시보드 (탭 확장형)"]
        R1["품질 리포트<br/>(Pass / Fail)"]
        R2["피치 시각화 2D / 3D"]
        R3["문제 장면 재생"]
        R4["품질 추세 트래킹"]
    end

    API --> CHK
    META --> CHK
    SPEC --> CHK
    RULE --> CHK
    CHK --> MATCH
    ISS --> MATCH
    MATCH --> R1
    CHK --> R2
    R1 --> R4
    VID --> SYNC
    CHK --> SYNC
    SYNC --> R3`,
            mermaidChartEn: `flowchart TD
    subgraph Source["Input"]
        API["FC Online match detail data<br/>(match-detail)"]
        META["Metadata<br/>spid · spposition · season · matchtype"]
        VID["Match recording"]
        ISS["Known-issue list"]
    end

    subgraph Engine["FastAPI Quality Check Engine"]
        SPEC["Data spec (schema) reference"]
        RULE["Per-area rule modules"]
        CHK["Quality check runner"]
        SYNC["Time sync"]
        MATCH["Similarity matching"]
    end

    subgraph UI["React Dashboard (tab-based)"]
        R1["Quality report<br/>(pass / fail)"]
        R2["Pitch visualization 2D / 3D"]
        R3["Flagged-scene replay"]
        R4["Quality trend tracking"]
    end

    API --> CHK
    META --> CHK
    SPEC --> CHK
    RULE --> CHK
    CHK --> MATCH
    ISS --> MATCH
    MATCH --> R1
    CHK --> R2
    R1 --> R4
    VID --> SYNC
    CHK --> SYNC
    SYNC --> R3`
          },
          {
            id: 'diag-automation-checks',
            tabTitleKo: '품질 검사 단계',
            tabTitleEn: 'Quality Check Layers',
            titleKo: '품질 검사 단계 (FC Online 매치 상세 데이터 적용)',
            titleEn: 'Quality Check Layers (Applied to FC Online Match Detail)',
            defaultScale: 1.0,
            mermaidChart: `flowchart LR
    IN["matchInfo[]<br/>matchDetail · shoot · shootDetail[]<br/>pass · defence · player[]"]

    subgraph L1["1. 완전성 · 유효성"]
        A1["필수 값 누락 없음<br/>허용 코드 · 타입<br/>좌표 0~1 범위"]
    end
    subgraph L2["2. 정합성 · 요약 ↔ 상세"]
        A2["shootTotal = shootDetail 수<br/>goalTotal = 골 결과 수"]
    end
    subgraph L3["3. 정합성 · 값 사이 관계"]
        A3["성공 ≤ 시도<br/>assist ↔ assistSpId"]
    end
    subgraph L4["4. 일관성 · 참가자 간"]
        A4["점유율 합 100<br/>골 수 ↔ matchResult"]
    end

    OUT["Pass / Fail 품질 리포트<br/>+ 장면 · 좌표 확인"]

    IN --> A1 --> A2 --> A3 --> A4 --> OUT`,
            mermaidChartEn: `flowchart LR
    IN["matchInfo[]<br/>matchDetail · shoot · shootDetail[]<br/>pass · defence · player[]"]

    subgraph L1["1. Completeness · Validity"]
        A1["No required value missing<br/>allowed codes · types<br/>coordinates within 0–1"]
    end
    subgraph L2["2. Consistency · Summary ↔ Detail"]
        A2["shootTotal = shootDetail count<br/>goalTotal = goal-result shots"]
    end
    subgraph L3["3. Consistency · Relations"]
        A3["success ≤ attempt<br/>assist ↔ assistSpId"]
    end
    subgraph L4["4. Agreement · Cross-participant"]
        A4["possession sums to 100<br/>goals ↔ matchResult"]
    end

    OUT["Pass / fail quality report<br/>+ scene · coordinate check"]

    IN --> A1 --> A2 --> A3 --> A4 --> OUT`
          }
        ]
      },
      {
        titleKo: '품질 검사 규칙 상세 (FC Online 매치 데이터 적용 예)',
        titleEn: 'Quality Rules in Detail (Applied to FC Online Match Data)',
        tocKo: '검사 규칙',
        tocEn: 'Rules',
        highlight: true,
        contentKo: `같은 원리를 FC Online 매치 상세 데이터에 적용하면, 아래 검사를 사람의 손을 거치지 않고 자동으로 수행할 수 있습니다. 데이터 품질 기준별로 묶었습니다.

### 1. 완전성 · 유효성 — 있어야 할 값이 올바른 모양으로 있는가
- 슈팅마다 \`goalTime\` · \`x\` · \`y\` · \`type\` · \`result\` · \`spId\`가 빠짐없이 기록되었는지
- \`matchResult\`는 "승"·"무"·"패", \`matchEndType\`은 0·1·2, \`controller\`는 keyboard·pad·etc 중 하나인지
- \`shootDetail[].type\`이 1~12, \`result\`가 1~3처럼 약속된 코드 안에 있는지
- \`x\`, \`y\`, \`assistX\`, \`assistY\` 좌표가 경기장 기준 0~1 범위 안에 있는지

### 2. 정합성 ① 요약 ↔ 상세 — 합계와 내역이 맞는가
- \`shootTotal\`과 \`shootDetail\` 항목 수, \`goalTotal\`과 골로 끝난 슈팅 수가 맞는지
- \`goalTotal = goalInPenalty + goalOutPenalty + goalPenaltyKick\`이 성립하는지
- 선수별 \`player[].status\`의 골·패스 합계가 팀 단위 \`shoot\`·\`pass\` 요약과 맞는지

### 3. 정합성 ② 값 사이의 관계 — 말이 되는 숫자인가
- 성공 수가 시도 수를 넘지 않는지 (\`passSuccess ≤ passTry\`, \`tackleSuccess ≤ tackleTry\`, \`effectiveShootTotal ≤ shootTotal\`, \`goalHeading ≤ shootHeading\`)
- \`assist\`가 false면 \`assistSpId\`가 -1, true면 실제 선수 식별자인지
- \`inPenalty\` 값이 슈팅 좌표가 페널티박스 안에 있는지와 일치하는지

### 4. 일관성 — 양쪽 참가자의 기록이 서로 맞는가
- 두 참가자의 \`possession\` 합이 100인지
- 양쪽 골 수를 비교한 결과가 각자의 \`matchResult\`와 맞는지 (몰수 등 \`matchEndType\` 예외는 별도 처리)

### 5. 메타데이터 · 맥락 검사
- \`spId\`, \`spPosition\`, \`seasonId\`, \`matchType\`이 메타데이터 목록에 실제로 있는 값인지
- \`matchType\`에 따라 기대값이 달라지는 항목은 규칙을 다르게 적용하는지

### 6. 시간 · 장면 확인
- 전·후반, 연장, 승부차기 구간이 함께 담긴 \`goalTime\` 값을 실제 경기 시각으로 풀어, 녹화 영상의 해당 장면과 나란히 확인
- 슈팅·어시스트 좌표를 피치 위에 그려, 의미 없는 기본 좌표로 남은 기록을 눈으로 바로 구별`,
        contentEn: `Applied to FC Online match detail data, the following checks run automatically, grouped by data quality criterion.

### 1. Completeness & Validity — Is Each Value Present and Well-Formed?
- Every shot records \`goalTime\`, \`x\`, \`y\`, \`type\`, \`result\`, and \`spId\`
- \`matchResult\` in 승/무/패, \`matchEndType\` in 0/1/2, \`controller\` in keyboard/pad/etc
- \`shootDetail[].type\` within 1–12 and \`result\` within 1–3
- \`x\`, \`y\`, \`assistX\`, \`assistY\` within the 0–1 pitch range

### 2. Consistency ① Summary ↔ Detail — Do Totals Match Line Items?
- \`shootTotal\` vs number of \`shootDetail\` entries; \`goalTotal\` vs goal-result shots
- \`goalTotal = goalInPenalty + goalOutPenalty + goalPenaltyKick\`
- Per-player \`player[].status\` sums vs team \`shoot\`/\`pass\` summaries

### 3. Consistency ② Relations — Do the Numbers Make Sense?
- Successes never exceed attempts (\`passSuccess ≤ passTry\`, \`tackleSuccess ≤ tackleTry\`, \`effectiveShootTotal ≤ shootTotal\`, \`goalHeading ≤ shootHeading\`)
- \`assist: false\` implies \`assistSpId = -1\`, and \`assist: true\` requires a real player ID
- \`inPenalty\` agrees with whether the shot coordinates fall inside the box

### 4. Cross-Record Agreement — Do Both Participants Agree?
- Both participants' \`possession\` sums to 100
- Goal comparison agrees with each side's \`matchResult\` (forfeit \`matchEndType\` handled separately)

### 5. Metadata & Context
- \`spId\`, \`spPosition\`, \`seasonId\`, \`matchType\` exist in the metadata lists
- Rules adapt where expectations differ by \`matchType\`

### 6. Time & Scene
- \`goalTime\` (half, extra time, shoot-out encoded together) is decoded and shown beside the recorded scene
- Shot and assist coordinates are drawn on the pitch, exposing placeholder positions at a glance`
      },
      {
        titleKo: '엔지니어링 포인트 — 믿을 수 있고 빠른 검사기 만들기',
        titleEn: 'Engineering Notes — Building a Checker People Trust, and Fast',
        tocKo: '엔지니어링',
        tocEn: 'Engineering',
        contentKo: `> 아래 예시도 모두 FC온라인 매치 데이터에 빗대어 설명합니다.

### 1. 오탐 줄이기 — 경고가 많으면 아무도 믿지 않는다
- **문제**: 명세를 문자 그대로 적용하면 정상 데이터도 문제로 잡힙니다. 어시스트가 없을 때의 \`assistSpId = -1\`, 몰수 경기에서 골 수와 맞지 않는 \`matchResult\`, 승부차기 골이 섞인 \`goalTime\`은 겉보기엔 이상하지만 모두 정상입니다.
- **해결**: 명세상 "없음"을 뜻하는 값과 특정 조건에서만 의미가 있는 값을 규칙에서 구분하고, 관련 값끼리 교차 확인합니다. (예: \`assist\`가 false면 \`assistSpId\`는 -1이어야 정상, true면 실제 선수 ID여야 정상) 판정은 영역별 규칙 모듈 한 곳에서만 내려, 같은 문제가 두 개의 경고로 보고되지 않게 합니다.
- **결과**: 리포트에는 실제 문제만 남고, 사람은 경고를 믿고 바로 확인할 수 있습니다.

### 2. 속도 — 느린 곳을 측정한 뒤에 고치기
- **문제**: 검사 결과를 보여 줄 때 선수 ID(\`spId\`)를 이름으로 바꾸는데, 수만 명 규모의 선수 메타데이터를 매번 처음부터 검색하면 경기 수가 늘수록 급격히 느려집니다.
- **해결**: 추측 대신 프로파일링으로 병목을 찾고, 메타데이터를 한 번만 읽어 사전(dict)으로 캐시합니다. 검사는 별도 스레드에서 돌려 검사 중에도 화면이 멈추지 않게 합니다.
- **결과**: 검사 로직은 그대로 두고 조회 방식만 바꾸기 때문에, 바꾸기 전후 결과 파일의 해시(sha256)를 비교해 결과가 한 글자도 달라지지 않았는지까지 확인합니다.

### 3. 선수 식별 — 같은 선수 카드를 양 팀이 쓸 때
- **문제**: FC온라인에서는 두 참가자가 같은 선수 카드(같은 \`spId\`)를 쓸 수 있습니다. 선수 기록을 \`spId\`만으로 묶으면 두 팀의 기록이 섞입니다.
- **해결**: 어느 참가자(\`matchInfo[]\`)의 기록인지와 \`spId\`를 함께 써서 선수를 식별하고, 피치 위에 그릴 때 애매하면 이벤트 좌표에 가장 가까운 선수로 확정합니다.
- **결과**: "선수별 기록 합계 = 팀 요약" 같은 검사가 올바른 팀 기준으로 계산되고, 피치 위 표시도 올바른 팀 선수에게 연결됩니다.

### 4. 확장성 — 명세 파일만 넣으면 검사 범위가 늘어난다
- 검사 기준을 코드에 박지 않고 YAML 명세에서 읽도록 하고, 영역별 규칙 · 시각화 모듈을 분리했습니다. 새 기록 항목이 생겨도 명세 파일만 추가하면 바로 검사할 수 있는 구조입니다.`,
        contentEn: `> Every example below also uses FC Online match data as the stand-in.

### 1. Cutting False Alarms — Nobody Trusts a Tool That Cries Wolf
- **Problem**: Applying the spec literally flags correct data. \`assistSpId = -1\` when there is no assist, a \`matchResult\` that does not match the goals in a forfeit, and a \`goalTime\` that includes shoot-out goals all look odd but are valid.
- **Fix**: Rules distinguish values the spec defines as "none" from values that only matter under certain conditions, and related values are cross-checked (if \`assist\` is false, \`assistSpId\` must be -1; if true, it must be a real player ID). Verdicts come from one rule module per area, so one problem never shows up as two warnings.
- **Result**: Only real problems stay in the report, so people can trust a warning and act on it.

### 2. Speed — Measure Before You Fix
- **Problem**: Results show player names, converted from player IDs (\`spId\`); searching tens of thousands of player metadata entries from scratch every time gets slow fast as matches pile up.
- **Fix**: Profile instead of guessing, read the metadata once and cache it as a dict, and run checks on a separate thread so the screen never freezes.
- **Result**: Since only the lookup changes, not the check logic, output hashes (sha256) are compared before and after to confirm the results are identical.

### 3. Player Identity — When Both Teams Use the Same Card
- **Problem**: In FC Online both participants can field the same player card (the same \`spId\`). Grouping player stats by \`spId\` alone mixes the two teams.
- **Fix**: Identify players by participant (\`matchInfo[]\`) plus \`spId\`, and when drawing on the pitch, resolve any ambiguity to the player closest to the event position.
- **Result**: Checks such as "player totals = team summary" are computed for the right team, and pitch markers attach to the right team's player.

### 4. Extensibility — Add a Spec File, Get New Checks
- Criteria are read from YAML specs rather than hard-coded, with rule and visualization modules split per area. A new recorded field only needs a spec file to be checked.`
      },
      {
        titleKo: '배운 점 & 다음 단계',
        titleEn: 'Lessons & Next Steps',
        tocKo: '배운 점',
        tocEn: 'Lessons',
        contentKo: `### 1. 데이터는 '관계'로 확인해야 한다
- 값 하나하나가 맞는지보다 요약과 상세, 참가자와 참가자 사이가 서로 맞는지를 볼 때 실제 문제가 드러난다는 점을 배웠습니다.

### 2. 오탐을 줄이는 것이 신뢰를 만든다
- 경고가 너무 많이 뜨는 검사기는 결국 쓰이지 않습니다. 명세가 말하는 "정상"을 정확히 이해하고 맥락에 따라 기대값을 달리하는 것이 툴을 실제로 쓰이게 만드는 핵심이었습니다.

### 3. 고치기 전에 측정한다
- 느린 원인은 예상(검사 로직)과 달리 이름 조회였습니다. 추측 대신 측정으로 병목을 찾고, 고친 뒤 결과가 바뀌지 않았는지까지 확인하는 습관이 생겼습니다.

### 4. 명세를 참조하는 구조는 다른 데이터로도 확장된다
- 검사 기준을 명세에서 가져오는 구조 덕분에 같은 원리를 전혀 다른 데이터에도 적용할 수 있습니다. 실제로 FCO Live Boost Lab 프로젝트에서 넥슨 Open API 응답의 정합성을 확인할 때 같은 방식을 썼습니다.

### 5. 다음 단계
- 새 기능에 맞춘 검사 항목 설계와 자동 검사 범위 확장
- 원하는 검사 영역 · 경기만 골라 보는 필터와 스냅샷 형태의 시각화
- 시각화 화면에서 최신 규칙으로 바로 다시 검사하는 기능`,
        contentEn: `### 1. Check Relationships, Not Just Values
- Real problems appear when summaries, details, and participants are checked against each other.

### 2. Fewer False Alarms Build Trust
- A checker that flags everything gets ignored. Understanding exactly what the spec calls "normal" and adapting expectations to context is what keeps the tool in use.

### 3. Measure Before Fixing
- The slowdown was name lookups, not the checks I suspected. I now find bottlenecks by measuring, and confirm the output is unchanged after the fix.

### 4. Spec-Driven Design Carries Over to Other Data
- Because criteria come from the spec, the same approach works on entirely different data; FCO Live Boost Lab uses it to check Nexon Open API responses.

### 5. Next Steps
- Design checks for new features and widen automatic coverage
- Filters by check area or match, and snapshot-style visualization
- Re-run the latest rules directly from the visualizer`
      }
    ]
  },
  // =========================================================================
  // 3. F125 Tool (실시간 텔레메트리 & AI 음성 엔지니어) — Demo 완성
  // =========================================================================
  {
    id: 'log-entry-f1',
    category: 'Real-Time Telemetry & AI Voice',
    badgeTextKo: 'v1.0 완성 · 데모 공개',
    badgeTextEn: 'v1.0 · Demo Live',
    badgeType: 'success',
    titleKo: 'F125 Tool — F1 게임 속 나만의 AI 레이스 엔지니어',
    titleEn: 'F125 Tool — Your Own AI Race Engineer for the F1 Game',
    tabLabelKo: 'F125 Tool',
    tabLabelEn: 'F125 Tool',
    oneLinerKo: 'F1 게임 데이터로 레이스 상황을 판단해, 직접 만든 AI 엔지니어 목소리로 무전하고 게임 위에 TV 중계 그래픽을 그려 주는 심레이싱 앱입니다.',
    oneLinerEn: 'A sim-racing app that reads F1 game data, radios you in an AI race-engineer voice I built, and draws TV broadcast graphics over the game.',
    roleKo: '개인 프로젝트 · 기획, 데이터 수신 · 분석 서버, 무전 시스템, 음성 파인튜닝, 대시보드 · TV 오버레이',
    roleEn: 'Personal Project · Planning, Data Server, Radio System, Voice Fine-Tuning, Dashboard & TV Overlay',
    period: '2026.07 – 2026.12',
    periodEn: '2026.07 – 2026.12',
    repoUrl: 'https://github.com/hope77-githhub/F125_Personal_RaceEngineer',
    demoUrl: 'https://hope77-githhub.github.io/F125_Personal_RaceEngineer/',
    techStack: ['Python', 'FastAPI', 'UDP (60Hz)', 'WebSocket', 'React', 'Node · Electron Overlay', 'GPT-SoVITS (Few-shot Fine-tuning)', 'Whisper', 'pytest', 'cx_Freeze (.exe)'],

    story: {
      problem: {
        headlineKo: 'F1 게임에는 실제 F1처럼 달리는 중에 무전으로 상황을 알려 주는 레이스 엔지니어가 없습니다.',
        headlineEn: 'The F1 game has no race engineer on the radio telling you what is going on, the way real F1 drivers have.',
        pointsKo: [
          '실제 F1 드라이버는 운전에만 집중하고, 엔지니어가 무전으로 **"앞차와 1.3초", "이번 랩 박스", "섹터 3 옐로 플래그"** 처럼 필요한 것만 알려 줍니다.',
          '게임 화면에도 숫자는 있지만, **시속 300km로 달리면서 작은 숫자를 읽으면 실수가 납니다.**',
          '달리고 난 뒤에도 **어느 코너에서 왜 느렸는지** 알려 주는 사람이 없습니다.'
        ],
        pointsEn: [
          'A real F1 driver just drives while the engineer radios only what matters: **"1.3 s to the car ahead", "box this lap", "yellow flag in sector three"**.',
          'The game does show numbers, but **reading small figures at 300 km/h causes mistakes.**',
          'After a run, nobody tells you **which corner cost time and why**.'
        ]
      },
      approach: {
        headlineKo: '게임이 내보내는 데이터로 상황을 판단하고, 미리 만든 엔지니어 목소리로 말하게 했습니다. 판단은 규칙, 목소리는 AI입니다.',
        headlineEn: 'Judge the situation from the data the game broadcasts and speak with pre-made engineer lines: rules decide, AI provides the voice.',
        pointsKo: [
          '게임은 설정 하나로 속도 · 위치 · 순위 · 갭 · 타이어 · 깃발 · 페널티를 **1초에 60번** 내보냅니다. 이걸 받아 해석하면 됩니다.',
          '무전은 **숫자가 틀리면 안 되기** 때문에 상황 판단은 규칙으로 하고, 게임의 실제 값만 말하게 했습니다.',
          '게임이 그래픽카드를 거의 다 쓰므로, 목소리는 달리는 중에 만들지 않고 **모든 문장을 미리 만들어** 둡니다.'
        ],
        pointsEn: [
          'With one setting, the game sends speed, position, places, gaps, tyres, flags, and penalties **60 times per second**; the job is to receive and interpret it.',
          'A radio call **must never get a number wrong**, so rules make the decisions and only the game\'s real values are spoken.',
          'The game uses nearly all of the graphics card, so **every line is made in advance** rather than generated mid-race.'
        ]
      },
      method: {
        headlineKo: '60Hz 텔레메트리, 3분 36초의 목소리 녹음, 24개 서킷의 코너 맵으로 만들었습니다.',
        headlineEn: 'Built from 60 Hz telemetry, 3 min 36 s of recorded voice, and corner maps for 24 tracks.',
        data: [
          {
            nameKo: '게임 텔레메트리 (UDP)',
            nameEn: 'Game telemetry (UDP)',
            descKo: '차 상태 · 랩 · 순위 · 세션 · 이벤트(세이프티카, 페널티, 충돌)를 담은 데이터 묶음(패킷), **1초에 60번**',
            descEn: 'Packets with car state, laps, places, session, and events (safety car, penalties, collisions), **60 per second**'
          },
          {
            nameKo: '서킷 코너 맵 24개',
            nameEn: 'Corner maps for 24 tracks',
            descKo: '공식 코너 번호와 위치. "7번 코너에서 시간을 잃었다"처럼 코너를 짚는 기준',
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
            descKo: '게임사가 공개한 형식대로 0과 1을 "287km/h, 7단, 앞차와 1.3초" 같은 값으로 변환',
            descEn: 'Turns 0s and 1s into values like "287 km/h, 7th gear, 1.3 s to the car ahead" using the published format'
          },
          {
            nameKo: '상황 감지 + 우선순위 무전',
            nameEn: 'Situation detection + prioritised radio',
            descKo: '73가지 상황을 매 순간 확인하고, 급한 무전은 끼어들게, 나머지는 줄을 세워 직선 구간에서 내보냄',
            descEn: 'Checks 73 situations continuously; urgent calls cut in, the rest queue and go out on a straight'
          },
          {
            nameKo: '퓨샷 음성 파인튜닝 (GPT-SoVITS)',
            nameEn: 'Few-shot voice fine-tuning (GPT-SoVITS)',
            descKo: '이미 말할 줄 아는 AI 모델에 짧은 녹음만 들려줘 "이 사람 목소리"로 맞춤',
            descEn: 'Nudges a model that already speaks toward one person\'s voice with a short recording'
          },
          {
            nameKo: 'AI 받아쓰기로 품질 채점 (Whisper)',
            nameEn: 'AI transcription as a quality check (Whisper)',
            descKo: '만든 음성을 다시 글자로 바꿔, 대본과 가장 같은 결과만 채택',
            descEn: 'Transcribes each generated line back and keeps the take closest to the script'
          }
        ]
      },
      solution: {
        headlineKo: '데이터 받기 → 상황 판단 → 무전 · 화면까지 이어지는 앱을 만들고, 무전은 실제 중계처럼 들리게, 화면은 끊김 없이 보이게 다듬었습니다.',
        headlineEn: 'I built an app that runs from receiving data through judging the situation to radio and screens, then tuned the radio to sound like a broadcast and the graphics to move without stutter.',
        flow: [
          { titleKo: '게임 데이터 받기 (초당 60번)', titleEn: 'Receive game data (60 Hz)' },
          { titleKo: '해석 · 랩 · 코너별 기록', titleEn: 'Decode & log laps / corners' },
          { titleKo: '73가지 상황 판단', titleEn: 'Judge 73 situations' },
          { titleKo: '우선순위대로 무전', titleEn: 'Radio by priority' },
          { titleKo: '대시보드 · TV 오버레이', titleEn: 'Dashboard & TV overlay' }
        ],
        pointsKo: [
          '**포메이션 랩부터 체커 플래그까지 73가지 상황**에 반응합니다. 순위 변동, 앞 · 뒤차 갭과 그 변화, 앞차보다 빠른 섹터, 피트 타이밍과 복귀 예상 순위, 세이프티카 · 깃발, 페널티, 손상, 날씨, 남은 랩까지 다룹니다.',
          '**실제 팀 라디오처럼**: 세이프티카 · 피트인 같은 급한 무전은 말하던 무전을 끊고 들어오고, 나머지는 줄을 서서 직선 구간에서 중요한 순서대로 나옵니다. 너무 늦어진 무전은 버립니다.',
          '**숫자는 언제나 게임의 실제 값**입니다. 그 값에 맞는 녹음 문장이 없으면 비슷한 숫자로 바꾸지 않고, 그 부분을 말하지 않습니다.',
          '**TV 오버레이는 끊김 없이**: 데이터가 고르게 도착하지 않아도 화면을 그릴 때마다 값을 보간 · 예측해 속도 · RPM · 갭 · 랩 시계가 부드럽게 움직입니다.',
          '**대시보드는 탭 4개(라이브 · 랩 분석 · 서킷 맵 · 차량)로 정리했습니다.** 달리는 중에는 베스트 랩 대비 실시간 델타와 예상 랩 타임을, 달린 뒤에는 두 랩을 겹쳐 시간을 가장 많이 잃은 코너 3곳과 그 이유를 보여 줍니다.',
          '**스틴트 예측**: 랩당 타이어 마모로 체커 때 마모와 70%까지 남은 랩을 계산하고, 연료 여유와 함께 피트가 필요한지 한 줄로 알려 줍니다.',
          '**설치 없이 실행**: cx_Freeze로 F1RaceEngineer.exe를 만들어 Python 없이 바로 실행됩니다. (TV 오버레이만 Node.js가 필요합니다)',
          '**데이터가 없으면 조용히**: 게임 데이터가 끊기면 무전을 멈추고, 3초 뒤 오버레이를 숨깁니다.'
        ],
        pointsEn: [
          '**73 situations from the formation lap to the chequered flag**: places, the gap ahead and behind and how it changes, sectors where you are quicker than the car ahead, pit timing and rejoin position, safety car and flags, penalties, damage, weather, and laps to go.',
          '**Like real team radio**: urgent calls such as safety car or box cut in over the current call; the rest queue and go out on a straight in order of importance. Calls that have waited too long are dropped.',
          '**Numbers are always the game\'s real values.** If there is no recorded sentence for a value, it is left out instead of being rounded to a nearby one.',
          '**A TV overlay without stutter**: even when data arrives unevenly, every frame interpolates and briefly predicts values, so speed, RPM, gaps, and the lap clock move smoothly.',
          '**The dashboard now has four tabs (Live, Laps, Track, Car).** While driving it shows the live delta to your best lap and the predicted lap time; afterwards it overlays two laps and ranks the three corners that cost the most time, with the reason.',
          '**Stint forecast**: from wear per lap it estimates tyre wear at the flag and laps until 70 %, and with the fuel margin says in one line whether you need to pit.',
          '**Runs without setup**: a cx_Freeze build, F1RaceEngineer.exe, runs without Python (only the TV overlay needs Node.js).',
          '**Silent without data**: the radio stops when game data stops, and the overlay hides after 3 seconds.'
        ]
      },
      result: {
        headlineKo: '실제 레이스 중에 엔지니어가 데이터를 근거로 무전하고 TV 중계 그래픽이 함께 움직이는 앱을, 설치 없이 실행되는 v1.0과 공개 데모 페이지까지 완성했습니다.',
        headlineEn: 'I finished the app — the engineer radios you during a real race from live data while TV graphics move alongside — as a v1.0 that runs without setup, plus a public demo page.',
        metrics: [
          {
            valueKo: '73가지',
            valueEn: '73',
            labelKo: '무전으로 반응하는 레이스 상황',
            labelEn: 'Race situations the radio responds to',
            noteKo: '포메이션 랩 ~ 체커 플래그, 우선순위 5단계',
            noteEn: 'Formation lap to chequered flag, five priority levels'
          },
          {
            valueKo: '0.03초',
            valueEn: '0.03 s',
            labelKo: '게임 → TV 오버레이 표시 지연',
            labelEn: 'Delay from game to TV overlay',
            noteKo: '이전 0.06초, 녹화 패킷으로 측정 (60Hz)',
            noteEn: 'Was 0.06 s; measured with recorded packets at 60 Hz'
          },
          {
            valueKo: '1,174문장',
            valueEn: '1,174 lines',
            labelKo: '미리 만든 엔지니어 음성 (56분)',
            labelEn: 'Pre-made engineer lines (56 min)',
            noteKo: '3분 36초 녹음으로 파인튜닝, 집 그래픽카드(RTX 3070 8GB)',
            noteEn: 'Fine-tuned from 3 min 36 s of audio on a home RTX 3070 (8 GB)'
          },
          {
            valueKo: '0.93',
            valueEn: '0.93',
            labelKo: '생성 음성과 대본의 평균 일치율',
            labelEn: 'Average match between generated voice and script',
            noteKo: 'Whisper 받아쓰기로 채점, 1에 가까울수록 대본과 같음',
            noteEn: 'Scored by Whisper transcription; closer to 1 is closer to the script'
          },
          {
            valueKo: '128개',
            valueEn: '128',
            labelKo: '자동 테스트',
            labelEn: 'Automated tests',
            noteKo: '상황별 무전, 랩 디브리프, 음성 파일 누락, 대시보드 전송 · 녹화 검사',
            noteEn: 'Radio situations, lap debrief, missing voice files, dashboard stream and recording'
          }
        ],
        pointsKo: [
          '상하이 레이스 데모 영상(57초)에서 추월 · 옐로 플래그 · 타이어 온도 무전이 TV 오버레이와 함께 나오는 모습을 볼 수 있습니다. (아래 기술 상세의 "데모 · 화면")',
          '데모 페이지(GitHub Pages)에서 소리와 함께 보고, 무전 장면으로 바로 이동할 수 있습니다.',
          '대시보드 전송량을 한 번에 약 14MB에서 **약 11KB**로 줄이고 녹화를 별도 스레드로 옮겨, 화면 값이 게임보다 늦는 시간을 약 0.06초에서 **0.03초**로 줄였습니다.'
        ],
        pointsEn: [
          'The Shanghai race demo (57 s) under "Demo & screens" below shows overtake, yellow-flag, and tyre-temperature calls together with the TV overlay.',
          'The demo page (GitHub Pages) plays it with sound and jumps straight to each radio moment.',
          'Cutting the dashboard stream from about 14 MB to **about 11 KB** per tick and moving recording to its own thread brought on-screen lag from about 0.06 s down to **0.03 s**.'
        ]
      }
    },

    sections: [
      {
        titleKo: '데모 영상 & 화면',
        titleEn: 'Demo Video & Screens',
        tocKo: '데모 · 화면',
        tocEn: 'Demo & screens',
        highlight: true,
        contentKo: `### 상하이 레이스 — 엔지니어 무전과 TV 중계 그래픽
상하이 20랩 레이스의 2~3랩을 레드불로 달린 장면입니다. 차를 뺀 화면의 모든 것(순위표, 랩 카드, 무전 카드, 헤일로 HUD, 엔지니어 목소리)은 이 앱이 게임 데이터로 만든 것입니다. **소리를 켜고 보세요.**

### 영상에서 보이고 들리는 것
- **0:04** 추월해서 11위, 오른쪽에 무전 카드 — "Good move, that is the place. Position eleven. Keep it going."
- **0:24** 다른 드라이버의 패스티스트 랩 배너
- **0:30** 순위표에 옐로 플래그 — "Yellow flag in sector three. No overtaking, be ready to lift."
- **0:38** 초반이라 타이어가 차가움 — "The tyres are cold. Push harder to bring the temperature up."`,
        contentEn: `### Shanghai Race — Engineer Radio and TV Broadcast Graphics
Laps 2–3 of a 20-lap race at Shanghai in the Red Bull. Everything on screen except the car (timing tower, lap card, radio card, halo HUD, the engineer's voice) is made by this app from the game's data. **Turn the sound on.**

### What You See and Hear
- **0:04** Overtake into P11, radio card on the right — "Good move, that is the place. Position eleven. Keep it going."
- **0:24** Fastest-lap banner for another driver
- **0:30** Yellow flag in the tower — "Yellow flag in sector three. No overtaking, be ready to lift."
- **0:38** Cold tyres early in the race — "The tyres are cold. Push harder to bring the temperature up."`,
        video: {
          src: f1DemoVideo,
          poster: f1DemoPoster,
          titleKo: '데모 영상 — 상하이 레이스 2~3랩 (57초)',
          titleEn: 'Demo Video — Shanghai Race, Laps 2–3 (57 s)',
          descKo: '추월 · 옐로 플래그 · 타이어 온도 무전이 나오고, 순위표 갭이 앞차 간격과 선두 대비 갭으로 번갈아 바뀝니다. 헤일로 HUD는 속도 · 기어 · RPM · 페달 · 배터리 · 다음 코너를 보여 줍니다.',
          descEn: 'Overtake, yellow-flag, and tyre-temperature calls; the tower alternates between interval and gap to the leader; the halo HUD shows speed, gear, RPM, pedals, battery, and the next turn.'
        },
        screenshots: [
          {
            src: f1Img5,
            titleKo: '1. TV 중계 오버레이 · 헤일로 HUD',
            titleEn: '1. TV Broadcast Overlay & Halo HUD',
            descKo: '게임 화면 위에 투명하게 그리는 중계 그래픽만 따로 본 모습입니다. 순위표(랩 수 · 갭 · 타이어), 패스티스트 랩 배너, 섹터 카드, 헤일로 HUD(속도 · 기어 · RPM · 페달 · 배터리 · 오버테이크 · 액티브 에어로 · 다음 코너)가 모두 게임 데이터로 움직입니다.',
            descEn: 'The broadcast graphics on their own: timing tower (laps, gaps, tyres), fastest-lap banner, sector card, and the halo HUD (speed, gear, RPM, pedals, battery, overtake, active aero, next turn), all driven by the game\u2019s data.'
          },
          {
            src: f1SetupKo,
            srcEn: f1SetupEn,
            titleKo: '2. 세션 시작 — LIVE · 리플레이',
            titleEn: '2. Session Start — Live & Replay',
            descKo: 'LIVE 또는 리플레이를 고르고, 엔지니어 무전 · TV 오버레이 · 녹화 저장을 스위치로 켜고 끕니다. 헷갈리기 쉬운 설정은 "?" 도움말로 알려 줍니다.',
            descEn: 'Pick LIVE or replay, then switch engineer radio, TV overlay, and keep-recordings on or off. The two easy-to-miss settings sit behind a "?" hint.'
          },
          {
            src: f1CompareKo,
            srcEn: f1CompareEn,
            wide: true,
            titleKo: '3. 랩 비교 — 시간을 가장 많이 잃은 코너 3곳',
            titleEn: '3. Lap Comparison — The Three Corners That Cost the Most',
            descKo: '두 랩을 거리 기준으로 겹쳐 속도 · 기준 랩 대비 시간 · 스로틀 · 브레이크를 비교하고, 시간을 가장 많이 잃은 코너 3곳과 그 이유(진입 · 정점 속도, 브레이킹 지점), 가장 많이 번 코너를 보여 줍니다.',
            descEn: 'Overlays two laps by distance (speed, time vs the reference lap, throttle, brake) and shows the three corners that lost the most time with the reason (entry / apex speed, braking point), plus the corner that gained the most.'
          },
          {
            src: f1LiveKo,
            srcEn: f1LiveEn,
            titleKo: '4. 라이브 탭 — 실시간 델타 · 예상 랩 타임',
            titleEn: '4. Live Tab — Live Delta & Predicted Lap',
            descKo: '달리는 중에 베스트 랩 대비 실시간 델타와 이번 랩 예상 타임, 속도 · 기어 · RPM, 실시간 순위를 보여 줍니다.',
            descEn: 'While driving: the live delta to your best lap, the predicted lap time, speed, gear, RPM, and the live order.'
          },
          {
            src: f1LapsKo,
            srcEn: f1LapsEn,
            titleKo: '5. 랩 요약 — 페이스 · 일관성',
            titleEn: '5. Lap Summary — Pace & Consistency',
            descKo: '베스트 랩, 평균 페이스, 이론상 베스트, 일관성과 랩별 페이스 그래프를 한눈에 봅니다.',
            descEn: 'Best lap, average pace, theoretical best, consistency, and a lap-by-lap pace chart at a glance.'
          },
          {
            src: f1CornersKo,
            srcEn: f1CornersEn,
            titleKo: '6. 코너별 분석 표',
            titleEn: '6. Turn-by-Turn Table',
            descKo: '모든 코너를 실제 이름과 함께 진입 · 정점 · 탈출 속도, 기어, 페달, 제동 지점으로 정리하고 랩을 바꿔 가며 비교합니다.',
            descEn: 'Every corner by name with entry / apex / exit speed, gear, pedals, and braking point, switchable by lap.'
          },
          {
            src: f1TrackKo,
            srcEn: f1TrackEn,
            titleKo: '7. 서킷 맵 · 섹터',
            titleEn: '7. Circuit Map & Sectors',
            descKo: '주행 라인 위의 코너 번호를 누르면 그 코너 기록이 열리고, 랩별 섹터 기록과 차이를 함께 봅니다.',
            descEn: 'Click a turn number on the racing line to open its data, alongside sector times and deltas per lap.'
          },
          {
            src: f1Img9,
            titleKo: '8. 프랙티스 셋업 분석',
            titleEn: '8. Practice Setup Analysis',
            descKo: '내 베스트 랩을 가장 빠른 차와 비교해 최고 속도와 저 · 중 · 고속 코너 속도 차이를 보여 주고, 타이어 공기압 · 윙 · 밸런스를 "유지 / 변경 추천"으로 판정해 바꿀 값을 제안합니다.',
            descEn: 'Compares my best lap with the fastest car (top speed and slow / medium / fast corners), rates tyre pressure, wing, and balance as keep or change, and suggests new values.'
          }
        ]
      },
      {
        titleKo: '만든 기능',
        titleEn: 'What I Built',
        tocKo: '기능',
        tocEn: 'Features',
        contentKo: `### 1. 엔지니어 무전 — 73가지 레이스 상황
- **출발 · 순위**: 포메이션 랩, 첫 랩에서 얻거나 잃은 순위, 추월하거나 추월당했을 때, 앞차가 피트인해서 오른 순위.
- **갭 · 배틀**: 앞 · 뒤차 갭과 지난 랩 대비 변화, 앞차보다 빠른 섹터, 상대 타이어. 1초 안이면 매 랩 공격 · 방어 조언(2026 규정은 오버테이크 모드, 이전 규정은 DRS).
- **피트**: 타이어 마모, 피트 윈도우, "Box, box"와 복귀 예상 순위, 뒤차의 언더컷.
- **세이프티카 · 깃발 · 페널티**: SC · VSC, 옐로(어느 섹터인지) · 블루 · 레드 플래그, 트랙 리밋 경고, 타임 페널티.
- **차량 · 날씨 · 남은 랩**: 스핀, 손상, 연료, 배터리, 타이어 온도, 비 예보와 타이어 교체, 마지막 랩, 순위별 체커 무전.

### 2. 랩 디브리프
- 랩을 마치면 베스트보다 몇 초 느렸는지, 어느 섹터 · 코너에서 **왜**(브레이킹이 늦음 · 이름, 코너 속도, 탈출) 잃었는지 말해 줍니다.

### 3. 엔지니어에게 질문
- "앞차 잡을 수 있어?", "어디서 시간을 잃고 있어?", "언제 피트인 해야 해?" 등 **7가지 질문**에 지금 데이터로 계산한 답을 음성으로 들려줍니다. (한국어 · 영어)

### 4. TV 중계 오버레이
- 순위표의 갭이 **5초마다 앞차 간격 ↔ 선두 대비 갭**으로 바뀌고, 한 바퀴 뒤진 차는 **+1 LAP**으로 표시합니다.
- 엔지니어가 말하는 동안 **무전 카드**가 뜨고, 문장은 무전 차임이 울리는 사이 빠르게 채워져 목소리가 시작될 때 이미 완성돼 있습니다.
- 헤일로 HUD는 팀마다 차에 자동으로 맞춰지고, 차가 피트에 있거나 데이터가 끊기면 알아서 숨습니다.
- **차량 상태 카드**: 게임 메뉴(MFD)를 열지 않아도 타이어 4개 마모(40%부터 노랑, 60%부터 빨강), 연료 여유(랩 단위), 손상을 보여 줍니다. 순위가 바뀌면 순위표 행이 중계처럼 미끄러지며 자리를 바꾸고, 게임을 멈추면 오버레이도 숨습니다.
- TV 오버레이는 오픈소스 f1-25-tv-overlay(MIT)를 바탕으로 앱에 통합하고, 헤일로 HUD · 무전 카드 · 보간 · 차량 상태 카드를 더했습니다.

### 5. 대시보드 — 탭 4개
- **라이브**: 베스트 랩 대비 실시간 델타와 예상 랩 타임.
- **랩 분석**: 두 랩을 거리 기준으로 겹쳐 비교(속도 · 누적 시간 차 · 스로틀 · 브레이크)하고, 시간을 가장 많이 잃은 코너 3곳과 이유, 가장 많이 번 코너를 보여 줍니다. 베스트 · 평균 페이스 · 이론상 베스트 · 일관성도 함께 봅니다.
- **서킷 맵**: 24개 서킷 코너 맵과 섹터 기록.
- **차량**: 랩당 타이어 마모로 체커 때 마모와 70%까지 남은 랩, 연료 여유를 계산해 피트 필요 여부를 한 줄로 알려 주는 스틴트 예측.
- 녹화한 주행은 게임 없이 리플레이로 다시 보고, 녹화 파일은 "녹화 저장"을 끄면 알아서 지워집니다.

### 6. 설치 없이 실행 (v1.0)
- cx_Freeze로 만든 **F1RaceEngineer.exe**는 Python 없이 바로 실행됩니다. (TV 오버레이만 Node.js가 필요합니다)`,
        contentEn: `### 1. Engineer Radio — 73 Race Situations
- **Start & places**: formation lap, places won or lost on lap one, overtakes made or suffered, places gained when the car ahead pits.
- **Gaps & battles**: the gap ahead and behind and its change since last lap, sectors where you are quicker than the car ahead, the rival's tyres; within 1 s, attack / defend advice every lap (overtake mode under 2026 rules, DRS before).
- **Pit**: tyre wear, the pit window, "Box, box" with the rejoin position, an undercut from behind.
- **Safety car, flags, penalties**: SC / VSC, yellow (with the sector), blue and red flags, track-limit warnings, time penalties.
- **Car, weather, laps to go**: spins, damage, fuel, battery, tyre temperature, rain and tyre changes, last lap, a finish call for every position.

### 2. Lap Debrief
- After a lap: how far off the best it was, and in which sector and turn the time went and **why** (late or early braking, corner speed, exit).

### 3. Ask the Engineer
- **Seven questions** such as "Can I catch the car ahead?", "Where am I losing time?", and "When should I pit?" are answered by voice from live data (Korean or English).

### 4. TV Broadcast Overlay
- The tower's gap column alternates **every 5 s between interval and gap to the leader**; lapped cars show **+1 LAP**.
- A **radio card** opens while the engineer speaks; its text fills in during the radio chime, so it is complete when the voice starts.
- The halo HUD fits each team's car automatically and hides in the pits or when data stops.
- **Car status card**: tyre wear for all four tyres (yellow from 40 %, red from 60 %), fuel margin in laps, and damage, with no need to open the in-game MFD. When places change, tower rows slide into their new slots like on TV, and the overlay hides while the game is paused.
- The TV overlay builds on the open-source f1-25-tv-overlay (MIT), integrated into the app and extended with the halo HUD, radio card, smoothing, and the car status card.

### 5. Dashboard — Four Tabs
- **Live**: the live delta to your best lap and the predicted lap time.
- **Laps**: two laps overlaid by distance (speed, cumulative gap, throttle, brake) with the three corners that lost the most time and why, and the corner that gained the most; plus best, average pace, theoretical best, and consistency.
- **Track**: corner maps for 24 tracks and sector times.
- **Car**: a stint forecast — tyre wear at the flag, laps until 70 % wear, and fuel margin — with a one-line pit verdict.
- Recorded runs replay without the game; recordings delete themselves unless "keep recordings" is on.

### 6. Runs Without Setup (v1.0)
- **F1RaceEngineer.exe**, built with cx_Freeze, runs without Python (only the TV overlay needs Node.js).`
      },
      {
        titleKo: '시스템 구조 — 데이터가 무전이 되기까지',
        titleEn: 'System Architecture — From Data to Radio',
        tocKo: '구조',
        tocEn: 'Architecture',
        contentKo: `### 데이터가 무전이 되기까지 5단계
1. **받기**: 게임이 1초에 60번 보내는 데이터 묶음(패킷)을 내 PC의 Python 서버가 받습니다. 받자마자 TV 오버레이에도 그대로 넘겨, 오버레이는 분석을 기다리지 않습니다.
2. **해석하기**: 게임사가 공개한 형식대로 0과 1을 "287km/h, 7단, 앞차와 1.3초" 같은 값으로 바꿉니다.
3. **기록하기**: 차 위치를 코너 맵과 맞춰 랩마다, 코너마다 제동 지점 · 최저 속도 · 탈출 속도를 정리합니다.
4. **판단하기**: 매 순간 게임 상태를 한 장의 스냅샷으로 만들고, 73가지 상황 중 지금 말할 것이 있는지 규칙으로 확인합니다. 무전 디렉터가 우선순위를 정해 끼어들지, 줄을 설지 결정합니다.
5. **말하기 · 보여 주기**: 무전 차임 뒤에 미리 만든 문장을 재생하고, 같은 내용을 대시보드 자막과 TV 오버레이의 무전 카드로 보여 줍니다.

> 핵심 설계: **판단은 규칙으로, 목소리는 AI로.** 숫자는 규칙이 정확하고, 사람 같은 목소리는 AI가 잘합니다.`,
        contentEn: `### Five Steps from Data to Radio
1. **Receive**: the Python server on my PC catches the packets the game sends 60 times per second and passes each one straight to the TV overlay, so the overlay never waits for the analysis.
2. **Decode**: following the game's published format, 0s and 1s become values like "287 km/h, 7th gear, 1.3 s to the car ahead".
3. **Record**: matching the car's position to the corner map, it logs braking point, minimum speed, and exit speed for every corner of every lap.
4. **Decide**: the game state becomes a snapshot many times a second, and rules check which of the 73 situations is worth a call. The radio director sets the priority: cut in, or queue.
5. **Speak & show**: after the radio chime it plays the pre-made line and shows the same words as a dashboard caption and a radio card on the TV overlay.

> Key design: **rules for decisions, AI for the voice.** Rules are exact with numbers; AI is better at sounding human.`,
        architectureDiagrams: [
          {
            id: 'diag-system-runtime',
            tabTitleKo: '전체 구조',
            tabTitleEn: 'Overall Architecture',
            titleKo: '전체 구조 — 게임 데이터가 무전과 화면이 되기까지',
            titleEn: 'Overall Architecture — From Game Data to Radio and Screens',
            defaultScale: 0.75,
            mermaidChart: `flowchart TD
    subgraph Input["입력"]
        G["F1 25 게임<br/>데이터를 1초에 60번 전송<br/>(UDP 20777)"]
        RP["녹화한 주행 파일<br/>(리플레이)"]
    end

    subgraph Server["내 PC의 Python 서버 (FastAPI)"]
        L["① 수신기<br/>패킷 받기"]
        P["② 해석기<br/>0과 1 → 속도 · 순위 · 갭 · 깃발"]
        C["코너 맵 24개"]
        S["③ 기록 관리자<br/>랩 · 코너 · 타이어"]
        B["④ 무전 디렉터<br/>73가지 상황 · 우선순위"]
        V["⑤ 음성 창고<br/>미리 만든 문장 1,174개"]
    end

    subgraph Screens["보고 듣는 곳"]
        D["웹 대시보드<br/>(React · WebSocket)"]
        H["엔지니어 무전<br/>차임 + 음성 + 자막"]
        O["TV 중계 오버레이<br/>(게임 화면 위)"]
    end

    G --> L
    RP -. "다시 보기" .-> L
    L --> P --> S
    C --> S
    S --> B --> V --> H
    S -- "실시간 전송" --> D
    L -- "받자마자 전달 (20778)" --> O
    H -- "무전 카드" --> O`,
            mermaidChartEn: `flowchart TD
    subgraph Input["Input"]
        G["F1 25 game<br/>sends data 60 times per second<br/>(UDP 20777)"]
        RP["Recorded run files<br/>(replay)"]
    end

    subgraph Server["Python Server on My PC (FastAPI)"]
        L["① Receiver<br/>catches packets"]
        P["② Decoder<br/>0s and 1s → speed · places · gaps · flags"]
        C["24 corner maps"]
        S["③ Recorder<br/>laps · corners · tyres"]
        B["④ Radio director<br/>73 situations · priorities"]
        V["⑤ Voice library<br/>1,174 pre-made lines"]
    end

    subgraph Screens["Where You See and Hear It"]
        D["Web dashboard<br/>(React · WebSocket)"]
        H["Engineer radio<br/>chime + voice + caption"]
        O["TV broadcast overlay<br/>(over the game)"]
    end

    G --> L
    RP -. "replay" .-> L
    L --> P --> S
    C --> S
    S --> B --> V --> H
    S -- "live stream" --> D
    L -- "forwarded on arrival (20778)" --> O
    H -- "radio card" --> O`
          },
          {
            id: 'diag-f1-radio',
            tabTitleKo: '무전이 나오기까지',
            tabTitleEn: 'How a Radio Call Happens',
            titleKo: '무전이 나오기까지 — 지켜보기 → 판단하기 → 순서 정하기 → 말하기',
            titleEn: 'How a Radio Call Happens — Watch → Decide → Order → Speak',
            defaultScale: 0.85,
            mermaidChart: `flowchart TD
    subgraph Watch["1. 지켜보기"]
        direction LR
        W1["게임 상태 스냅샷<br/>순위 · 갭 · 타이어 · 깃발"] ~~~ W2["게임 이벤트<br/>세이프티카 · 페널티 · 충돌"]
    end
    subgraph Ask["드라이버가 물어볼 때"]
        direction LR
        Q1["질문 · 버튼<br/>(앞차 잡을 수 있어?)"] --> Q2["지금 데이터로 답 계산"]
    end
    subgraph Judge["2. 판단하기 (규칙)"]
        direction LR
        J1["73가지 상황 중<br/>지금 해당하는 것"] --> J2["그 숫자의 녹음 문장이 있나?<br/>없으면 그 숫자는 말하지 않기"]
    end
    subgraph Order["3. 순서 정하기 (무전 디렉터)"]
        direction LR
        R1["우선순위 5단계<br/>긴급 · 중요 · 보통 · 분위기"] --> R2["긴급이면 끼어들기<br/>아니면 줄 서서 직선에서"] --> R3["너무 늦어진 무전은 버리기"]
    end
    subgraph Speak["4. 말하기"]
        direction LR
        K1["무전 차임 + 음성"] --> K2["대시보드 자막"] --> K3["TV 오버레이 무전 카드"]
    end
    Watch --> Judge --> Order --> Speak
    Ask --> Speak`,
            mermaidChartEn: `flowchart TD
    subgraph Watch["1. Watch"]
        direction LR
        W1["Game state snapshot<br/>places · gaps · tyres · flags"] ~~~ W2["Game events<br/>safety car · penalties · collisions"]
    end
    subgraph Ask["When the Driver Asks"]
        direction LR
        Q1["Question · preset<br/>(Can I catch the car ahead?)"] --> Q2["Answer from live data"]
    end
    subgraph Judge["2. Decide (rules)"]
        direction LR
        J1["Which of the 73<br/>situations applies now"] --> J2["Is there a recorded line for that number?<br/>if not, leave the number out"]
    end
    subgraph Order["3. Order (radio director)"]
        direction LR
        R1["Five priority levels<br/>urgent · important · normal · colour"] --> R2["Urgent cuts in<br/>others queue for a straight"] --> R3["Drop calls that waited too long"]
    end
    subgraph Speak["4. Speak"]
        direction LR
        K1["Radio chime + voice"] --> K2["Dashboard caption"] --> K3["Radio card on the TV overlay"]
    end
    Watch --> Judge --> Order --> Speak
    Ask --> Speak`
          },
          {
            id: 'diag-f1-voice',
            tabTitleKo: '목소리 파인튜닝',
            tabTitleEn: 'Voice Fine-Tuning',
            titleKo: '목소리 파인튜닝 — 3분 36초 녹음이 1,174개 무전 문장이 되기까지',
            titleEn: 'Voice Fine-Tuning — From 3 min 36 s of Audio to 1,174 Radio Lines',
            defaultScale: 0.85,
            mermaidChart: `flowchart TD
    subgraph Base["2. 이미 말할 줄 아는 모델"]
        direction LR
        B1["수천 시간 음성으로 미리 학습된<br/>GPT-SoVITS v2ProPlus"]
    end
    subgraph Data["1. 재료 준비"]
        direction LR
        A1["엔지니어 목소리 녹음<br/>9개 · 3분 36초"] --> A2["조용한 부분에서 자르기<br/>문장 44개 (3~10초)"] --> A3["받아쓰기<br/>(Whisper)"]
    end
    subgraph Tune["3. 살짝 맞추기 (파인튜닝)"]
        direction LR
        T1["목소리 색깔(음색)<br/>SoVITS · 12번 반복"] --> T2["말투 · 억양<br/>GPT · 10번째 결과 선택"]
    end
    subgraph Bake["4. 무전 문장 미리 만들기"]
        direction LR
        K1["문장마다 여러 번 생성"] --> K2["Whisper로 다시 받아쓰기"] --> K3["대본과 가장 같은 것 채택<br/>(평균 0.93)"]
    end
    OUT["무전 문장 1,174개 · 56분<br/>(앱은 골라서 재생만)"]
    Data --> Tune
    Base --> Tune
    Tune --> Bake --> OUT`,
            mermaidChartEn: `flowchart TD
    subgraph Base["2. A Model That Already Speaks"]
        direction LR
        B1["GPT-SoVITS v2ProPlus<br/>pre-trained on thousands of hours"]
    end
    subgraph Data["1. Prepare the Material"]
        direction LR
        A1["Engineer voice recordings<br/>9 clips · 3 min 36 s"] --> A2["Cut at silences<br/>44 sentences (3–10 s)"] --> A3["Transcribe<br/>(Whisper)"]
    end
    subgraph Tune["3. Nudge It (Fine-Tuning)"]
        direction LR
        T1["Timbre<br/>SoVITS · 12 rounds"] --> T2["Delivery · intonation<br/>GPT · round 10 chosen"]
    end
    subgraph Bake["4. Pre-Make Every Line"]
        direction LR
        K1["Generate each line several times"] --> K2["Transcribe back with Whisper"] --> K3["Keep the closest match<br/>(avg 0.93)"]
    end
    OUT["1,174 radio lines · 56 min<br/>(the app just picks and plays)"]
    Data --> Tune
    Base --> Tune
    Tune --> Bake --> OUT`
          }
        ]
      },
      {
        titleKo: '목소리 파인튜닝 쉽게 이해하기',
        titleEn: 'Voice Fine-Tuning, Explained Simply',
        tocKo: '목소리 파인튜닝',
        tocEn: 'Voice fine-tuning',
        contentKo: `### 1. 파인튜닝이란? — 이미 잘하는 학생에게 '말투'만 가르치기
처음부터 말하는 법을 가르치려면 수천 시간의 녹음이 필요합니다. 그래서 이미 말하기를 배운 AI 모델(GPT-SoVITS)에 엔지니어 목소리 **3분 36초**만 들려주며 **조금만 고쳐 주는** 퓨샷(few-shot) 파인튜닝을 썼습니다.

### 2. 목소리는 두 단계로 만들어진다
- **① 무엇을 어떻게 말할지 (GPT 단계)**: 발음과 억양, 말하는 속도를 정합니다. 여기서 **말투**를 배웁니다.
- **② 누구 목소리로 낼지 (SoVITS 단계)**: 실제 소리로 바꾸면서 **목소리 색깔(음색)**을 입힙니다.

### 3. 학습 — 오래 배운다고 좋은 건 아니었다
- 녹음 9개를 3~10초 문장 44개로 자르고 Whisper로 받아쓴 뒤, 음색은 12번, 말투는 15번 반복 학습했습니다.
- 말투를 15번까지 배우자 오히려 발음이 불안정해졌습니다(**과학습**). 그래서 귀로 비교해 **10번째 결과**를 골랐습니다.
- 집 그래픽카드(RTX 3070 8GB)로 몇 분이면 끝납니다.

### 4. 품질 검사 — AI가 만든 목소리를 AI가 채점
- 문장마다 여러 번 만들고 Whisper로 다시 받아써, **대본과 가장 같은 것**을 남겼습니다. 평균 일치율은 **0.93**입니다.
- 계속 또렷하지 않은 문장은 표현을 바꿨습니다. 예를 들어 문장 끝의 숫자는 흐려지기 쉬워서, 숫자를 문장 앞쪽에 두었습니다.
- "Position eleven", "zero point three seconds"처럼 숫자가 들어간 문장은 **숫자마다 문장 전체를** 따로 만들어, 조각을 이어 붙인 것보다 자연스럽게 들립니다.

### 5. 왜 미리 만들어 둘까?
- 게임이 그래픽카드를 거의 다 쓰기 때문에, 달리는 중에 목소리를 만들면 게임이 끊길 수 있습니다. 그래서 **1,174문장(56분, 43MB)**을 미리 만들어 두고, 앱은 상황에 맞는 파일을 **골라서 재생만** 합니다.
- 목소리마다 폴더 하나라서, 다른 엔지니어 목소리는 코드 수정 없이 폴더만 추가하면 됩니다.

### 6. 시도했다가 버린 방법
- **학습 없이 바로 따라 하는 모델(XTTS-v2)**: 목소리가 덜 닮았고 짧은 문장 뒤에 잡음이 붙었습니다.
- **더 큰 최신 모델(Fish Audio S2 Pro)**: 그래픽카드 메모리가 16~24GB 필요해 8GB로는 돌릴 수 없었습니다.`,
        contentEn: `### 1. What Is Fine-Tuning? — Teaching a Good Student a New Accent
Teaching speech from scratch needs thousands of hours of audio. Instead I took a model that already speaks (GPT-SoVITS) and **nudged it slightly** with just **3 min 36 s** of the engineer's voice: few-shot fine-tuning.

### 2. A Voice Is Made in Two Steps
- **① What to say and how (GPT step)**: pronunciation, intonation, and pace. This step learns the **delivery**.
- **② Whose voice (SoVITS step)**: turns it into sound with the right **timbre**.

### 3. Training — Longer Was Not Better
- Nine recordings were cut into 44 sentences of 3–10 s and transcribed with Whisper; timbre was trained for 12 rounds and delivery for 15.
- At 15 rounds pronunciation became unstable (**overfitting**), so I compared by ear and used **round 10**.
- It takes a few minutes on a home RTX 3070 (8 GB).

### 4. Quality Check — AI Grading AI
- Each line was generated several times, transcribed back with Whisper, and the take **closest to the script** was kept (average match **0.93**).
- Lines that stayed unclear were reworded; for example a number at the very end of a sentence tends to blur, so numbers sit earlier.
- Lines with numbers ("Position eleven", "zero point three seconds") are **whole sentences for each number**, which sounds more natural than stitched pieces.

### 5. Why Make Them in Advance?
- The game uses almost all of the graphics card, so generating speech mid-race could make it stutter. **1,174 lines (56 min, 43 MB)** are pre-made, and the app only **picks and plays** the right file.
- Each voice is one folder, so another engineer voice needs a new folder, not new code.

### 6. Tried and Dropped
- **Zero-shot cloning (XTTS-v2)**: less similar voice and noise after short phrases.
- **A larger new model (Fish Audio S2 Pro)**: needs 16–24 GB of graphics memory; won't run on 8 GB.`
      },
      {
        titleKo: '배운 점 & 다음 단계',
        titleEn: 'Lessons & Next Steps',
        tocKo: '배운 점',
        tocEn: 'Lessons',
        contentKo: `### 1. AI는 꼭 필요한 곳에만
- 처음에는 판단까지 AI에게 맡기려 했지만, 1초에 60번 들어오는 숫자를 빠르고 정확하게 판단하는 데는 규칙이 더 나았습니다. AI는 사람처럼 들리는 목소리에 썼습니다.

### 2. 현실감은 '틀린 말을 하지 않는 것'에서 나온다
- 녹음 문장이 없는 숫자를 가까운 값으로 바꿔 말하면 편하지만, 게임 화면과 다른 숫자가 들리는 순간 현실감이 깨집니다. 그래서 **실제 값이 아니면 말하지 않는다**는 규칙을 모든 무전에 적용했습니다.

### 3. 무전은 내용만큼 타이밍이 중요하다
- 무전이 중간에 끊기는 문제를 추적해 보니, 문장 길이를 짧게 잡고 다음 무전이 앞 무전을 덮어쓰고 있었습니다. 실제 팀 라디오처럼 **우선순위 · 대기열 · 직선 구간 기다리기**를 넣어 해결했습니다.

### 4. 60Hz여도 부드럽지 않을 수 있다
- 데이터는 1초에 60번 오지만 고르게 도착하지 않고, 분석이 오버레이 전달을 막고 있었습니다. 전달을 분석과 분리하고, 화면을 그릴 때마다 **값을 보간 · 예측**해 끊김을 없앴습니다.

### 5. 데이터가 적을 땐 덜 배운 모델이 나을 때가 있다
- 3분 36초라는 적은 데이터에서는 오래 학습할수록 발음이 무너졌습니다. 학습 횟수보다 결과를 귀로 듣고 고르는 과정이 중요했습니다.

### 6. 느린 화면의 원인은 '보내는 양'이었다
- 대시보드가 게임보다 늦게 따라오는 문제를 측정해 보니, 화면을 갱신할 때마다 지난 기록 전체(약 14MB)를 다시 보내고 있었습니다. **바뀐 값만 보내도록(약 11KB)** 바꾸고 녹화를 별도 스레드로 옮기자 지연이 약 0.06초에서 **0.03초**로 줄었습니다. 추측보다 측정이 먼저라는 걸 다시 배웠습니다.

### 7. 다음 단계
- 실제 게임에서 긴 레이스로 무전 빈도와 타이밍 검증
- 다른 엔지니어 목소리 추가 (폴더만 추가하면 되는 구조는 준비됨)
- 다른 드라이버 이름 부르기 (드라이버마다 문장 녹음 필요)
- 아직 매핑되지 않은 일부 코너 추가 (Jeddah T22~26 등)
- TV 오버레이까지 하나의 실행 파일로 묶기 (지금은 오버레이만 Node.js 필요)`,
        contentEn: `### 1. Use AI Only Where It's Needed
- I first planned to let AI make decisions too, but rules proved faster and more exact for numbers arriving 60 times per second. AI went where it shines: a human-sounding voice.

### 2. Realism Comes from Never Saying Something Wrong
- Rounding a value to the nearest recorded line is convenient, but hearing a number that differs from the screen breaks the illusion. So every call follows one rule: **if it is not the real value, don't say it**.

### 3. In Radio, Timing Matters as Much as Content
- Calls were being cut off mid-sentence: line lengths were underestimated and the next call overwrote the current one. Real team-radio habits fixed it: **priorities, a queue, and waiting for a straight**.

### 4. 60 Hz Does Not Mean Smooth
- Data arrives 60 times a second but unevenly, and the analysis was delaying the overlay forwarding. Forwarding now runs apart from the analysis, and every frame **interpolates and predicts** values, so nothing stutters.

### 5. With Little Data, Less Training Can Be Better
- With only 3 min 36 s, longer training made pronunciation worse. Listening to the results mattered more than the round count.

### 6. The Slow Screen Was About How Much I Sent
- Measuring why the dashboard lagged behind the game showed it was resending the whole history (about 14 MB) on every update. Sending **only what changed (about 11 KB)** and moving recording to its own thread cut the lag from about 0.06 s to **0.03 s**. Measure before guessing.

### 7. Next Steps
- Check call frequency and timing over long races in the real game
- Add more engineer voices (the one-folder-per-voice structure is ready)
- Call other drivers by name (needs lines recorded per driver)
- Map the remaining corners (Jeddah T22–26 and a few others)
- Bundle the TV overlay into the same executable (today only the overlay needs Node.js)`
      }
    ]
  },
  // =========================================================================
  // 4. NEIS Letter Counter (개선 버전)
  // =========================================================================
  {
    id: 'log-entry-neis',
    category: 'Internal Utility & Automation',
    badgeTextKo: '완료 · 배포 중',
    badgeTextEn: 'Completed · Live',
    badgeType: 'success',
    titleKo: 'NEIS Letter Counter — 생활기록부 바이트 계산 & 엑셀 중복 문장 탐지 도구',
    titleEn: 'NEIS Letter Counter — Byte Counter & Excel Duplicate-Sentence Finder for School Records',
    tabLabelKo: 'NEIS 문자 계산기',
    tabLabelEn: 'NEIS Letter Counter',
    oneLinerKo: '생활기록부 글자 수를 나이스(NEIS) 규격 그대로 세고, 엑셀 속 중복 문장을 행 번호로 바로 찾아 주는 도구입니다.',
    oneLinerEn: 'A tool that counts school-record length exactly as NEIS does and pinpoints duplicate sentences by Excel row.',
    heroMetrics: [0, 1, 3],
    roleKo: '프론트엔드 개발 (바이트 계산 엔진 · SheetJS 엑셀 파서 · 중복 탐지 구현)',
    roleEn: 'Frontend development (byte engine, SheetJS Excel parser, duplicate detection)',
    period: '2026.09',
    periodEn: '2026.09',
    techStack: ['React', 'JavaScript (ES6+)', 'SheetJS (xlsx)', 'RegEx', 'Client In-Memory'],

    story: {
      problem: {
        headlineKo: '학교생활기록부 작성 시기마다, 선생님들은 "바이트 초과" 오류와 중복 문장 찾기로 밤늦게까지 일했습니다.',
        headlineEn: 'Every school-record season, teachers stayed late fighting "byte limit exceeded" errors and hunting for duplicate sentences.',
        pointsKo: [
          '교육행정정보시스템(NEIS)은 글자 수를 **독자 규격**(한글 3바이트, 줄바꿈 2바이트 등)으로 셉니다. 일반 글자 수 세기 사이트로 맞춘 문장도 입력하면 길이 초과로 튕기기 일쑤였습니다.',
          '수백 명 학생의 평가 문장 중 서로 겹치는 문장을 엑셀에서 Ctrl+F로 하나씩 찾느라 **1시간 이상**이 걸렸습니다.',
          '학생 평가는 민감한 개인정보라 **외부 서버에 올리는 도구는 쓸 수 없었습니다.**'
        ],
        pointsEn: [
          'NEIS, the national school administration system, counts length with **its own rules** (Hangul 3 bytes, line break 2 bytes, etc.), so text sized with ordinary counters was often rejected as too long.',
          'Finding overlapping sentences across hundreds of students meant pressing Ctrl+F in Excel one sentence at a time: **over an hour** of work.',
          'Student evaluations are sensitive personal data, so **tools that upload to a server were off-limits.**'
        ]
      },
      approach: {
        headlineKo: '데이터를 어디에도 보내지 않고 브라우저 안에서만 계산하는, NEIS 규격 그대로의 도구를 만들기로 했습니다.',
        headlineEn: 'Build a tool that follows the NEIS rules exactly and does all its work inside the browser, sending data nowhere.',
        pointsKo: [
          'NEIS가 실제로 세는 방식을 **그대로 따라 계산**하면 입력 오류를 미리 막을 수 있습니다.',
          '엑셀 파일을 서버에 올리지 않고 **브라우저 메모리 안에서만** 읽어, 개인정보가 밖으로 나가지 않게 했습니다.',
          '중복은 "어느 행과 겹치는지" **행 번호로 바로** 알려 주고, 그 자리에서 고쳐 다시 엑셀로 저장할 수 있게 했습니다.'
        ],
        pointsEn: [
          'Counting **exactly the way NEIS does** prevents input errors before they happen.',
          'Excel files are read **only in browser memory**, never uploaded, so personal data never leaves the machine.',
          'Duplicates are reported **by row number** and can be fixed in place and saved back to Excel.'
        ]
      },
      method: {
        headlineKo: '선생님들이 쓰는 엑셀 파일을 그대로 입력으로 받아, 규격 계산과 문장 단위 비교로 처리했습니다.',
        headlineEn: 'The teachers\' own Excel files are the input, processed with spec-exact counting and sentence-level comparison.',
        data: [
          {
            nameKo: '생활기록부 엑셀 파일',
            nameEn: 'School-record Excel files',
            descKo: '학생별 평가 문장이 행(Row)마다 담긴 시트 (수백 행)',
            descEn: 'Sheets with one student\'s evaluation per row (hundreds of rows)'
          },
          {
            nameKo: 'NEIS 바이트 규격',
            nameEn: 'NEIS byte rules',
            descKo: '한글 3바이트, 영문 · 숫자 · 공백 1바이트, 줄바꿈 2바이트',
            descEn: 'Hangul 3 bytes; letters, digits, and spaces 1 byte; line break 2 bytes'
          }
        ],
        methods: [
          {
            nameKo: '브라우저 인메모리 처리 (SheetJS)',
            nameEn: 'In-browser processing (SheetJS)',
            descKo: '엑셀을 서버 전송 없이 브라우저 안에서 읽고 씀',
            descEn: 'Reads and writes Excel inside the browser with no server transfer'
          },
          {
            nameKo: '유니코드 기반 바이트 계산',
            nameEn: 'Unicode-based byte counting',
            descKo: '글자마다 종류(한글 · 영문 · 공백 · 줄바꿈)를 판별해 NEIS 방식으로 합산',
            descEn: 'Classifies every character (Hangul, Latin, space, line break) and sums bytes the NEIS way'
          },
          {
            nameKo: '문장 분리 + 해시맵 색인',
            nameEn: 'Sentence splitting + hash-map index',
            descKo: '글을 문장 단위로 나누고, 같은 문장이 나온 행 번호를 표(해시맵)에 기록해 즉시 찾음',
            descEn: 'Splits text into sentences and records the rows each sentence appears in, for instant lookup'
          }
        ]
      },
      solution: {
        headlineKo: '엑셀을 올리면 2초 안에 중복 행을 표시하고, 고친 내용을 바로 엑셀로 내려받는 도구를 만들었습니다.',
        headlineEn: 'I built a tool that marks duplicate rows within 2 seconds of loading an Excel file and exports the edits straight back to Excel.',
        flow: [
          { titleKo: '엑셀 파일 선택 (서버 전송 없음)', titleEn: 'Pick an Excel file (no upload)' },
          { titleKo: 'NEIS 규격 바이트 계산', titleEn: 'Count bytes the NEIS way' },
          { titleKo: '문장 단위 중복 탐지', titleEn: 'Detect duplicate sentences' },
          { titleKo: '중복 행 번호 표시', titleEn: 'Show duplicate row numbers' },
          { titleKo: '수정 후 엑셀 내려받기', titleEn: 'Edit and download Excel' }
        ],
        pointsKo: [
          '"Row 5, Row 19와 중복"처럼 **겹치는 위치를 행 번호로** 보여 줍니다.',
          '화면에서 문장을 고치면 바이트 수와 중복 여부가 **즉시 다시 계산**됩니다.',
          '수정 사항을 반영한 .xlsx 파일을 **한 번에 내려받을** 수 있습니다.'
        ],
        pointsEn: [
          'Overlaps are shown **by row number**, e.g. "duplicate of Row 5, Row 19".',
          'Editing a sentence on screen **recalculates** bytes and duplicates instantly.',
          'The edited sheet downloads as an .xlsx file **in one click**.'
        ]
      },
      result: {
        headlineKo: '1시간 넘게 걸리던 중복 확인이 2초로 줄었고, NEIS 입력 시 길이 초과 오류를 미리 막을 수 있게 되었습니다.',
        headlineEn: 'Duplicate checks dropped from over an hour to 2 seconds, and NEIS length errors are caught before entry.',
        metrics: [
          {
            valueKo: '1시간+ → 2초',
            valueEn: '1 h+ → 2 s',
            labelKo: '수백 행 엑셀의 중복 문장 확인',
            labelEn: 'Duplicate check across hundreds of rows',
            noteKo: '확인 작업 시간 90% 이상 단축',
            noteEn: '90%+ less checking time'
          },
          {
            valueKo: '100%',
            valueEn: '100%',
            labelKo: 'NEIS 바이트 계산 규격 일치',
            labelEn: 'Match with NEIS byte rules',
            noteKo: '일반 글자 수 세기와 다른 독자 규격 그대로 계산',
            noteEn: 'The same rules NEIS uses, unlike generic counters'
          },
          {
            valueKo: '0건',
            valueEn: '0',
            labelKo: 'NEIS 입력 시 길이 초과 반려',
            labelEn: 'Length rejections when entering into NEIS',
            noteKo: '입력 전에 미리 확인',
            noteEn: 'Caught before entry'
          },
          {
            valueKo: '0건',
            valueEn: '0',
            labelKo: '외부 서버로 전송되는 데이터',
            labelEn: 'Data sent to any server',
            noteKo: '모든 처리를 브라우저 안에서',
            noteEn: 'Everything runs in the browser'
          }
        ]
      }
    },

    sections: [
      {
        titleKo: '설계 원칙 — 개인정보 보호와 규격 준수',
        titleEn: 'Design Principles — Privacy and Spec Compliance',
        tocKo: '설계 원칙',
        tocEn: 'Design principles',
        contentKo: `### 1. 100% 클라이언트 인메모리 샌드박스 (SheetJS)
- 단 한 바이트의 데이터도 외부 서버로 전송하지 않고, 브라우저 메모리(RAM) 내에서만 모든 처리를 완결하여 학생 개인정보 완벽 보호

### 2. 나이스 맞춤형 바이트 계산 알고리즘 정립
- 한글 3Byte, 영문/숫자/공백 1Byte, 줄바꿈(\r\n) 2Byte를 오차 없이 정밀 측정하는 전산 규격 완벽 준수

### 3. 문장 단위 차분(Diff) & 해시맵 기반 행(Row) 매핑
- 정규식 기반 문장 단위 분리 후 해시맵을 구축하여 중복 문장 발생 시 해당 행 번호(Row Index)를 즉각 매핑

### 4. 실시간 인라인 편집 및 양방향 엑셀 내보내기
- 웹 테이블에서 문장을 바로 수정하고, 수정 사항이 즉시 반영된 .xlsx 파일을 원클릭으로 다운로드하는 양방향 워크플로우 구축`,
        contentEn: `### 1. 100% In-Memory Sandbox (SheetJS)
- Zero server requests; processes all spreadsheet data entirely inside browser RAM to ensure absolute student data protection.

### 2. Strict Compliance with Official NEIS Byte Logic
- Implemented exact logic counting Hangul as 3 bytes, ASCII as 1 byte, and newlines as 2 bytes without discrepancies.

### 3. Sentence Diff & Hash-Indexed Row Mapping
- Regex-tokenized sentences into hash maps to instantaneously index duplicate occurrences with exact row numbers.

### 4. Real-Time Inline Editing & Bidirectional Excel Export
- Enabled direct table editing with automatic recalculation and 1-click export back to .xlsx format.`
      },
      {
        titleKo: '구현 상세',
        titleEn: 'Implementation Details',
        tocKo: '구현',
        tocEn: 'Implementation',
        contentKo: `### 1. 유니코드 코드포인트 순회 기반 정밀 바이트 엔진
- 자바스크립트 문자열의 유니코드 코드포인트를 순회하며 한글(3byte), 줄바꿈(\r\n, 2byte), 공백(1byte)을 구분 측정하는 전용 알고리즘 구축

### 2. SheetJS 인메모리 가상 워크북 파서
- 대용량 엑셀 파일 업로드 시 브라우저 내에서 가상 워크북으로 파싱하여 수백 행의 텍스트 셀을 2초 이내로 메모리에 적재

### 3. 행 단위 중복 문장 탐지 엔진
- 정규식 기반 문장 분리 후 각 문장의 출현 빈도와 행(Row) 인덱스를 맵에 캐싱하여, 중복 문장 발생 시 "Row 5, Row 19와 중복" 형태로 명시

### 4. 인라인 수정 및 실시간 엑셀 다운로드
- UI 상에서 문장을 수정하면 즉시 바이트 수치와 중복 상태가 실시간 재계산되며, 원본 서식을 보존한 엑셀 파일로 즉시 다운로드 지원`,
        contentEn: `### 1. Custom Byte Calculation Engine
- Traversed Unicode codepoints to accurately differentiate Hangul (3 bytes), newlines (2 bytes), and spaces (1 byte).

### 2. In-Memory SheetJS Workbook Parser
- Parsed multi-student spreadsheets directly into client virtual memory within 2 seconds with zero network transfer.

### 3. Sentence-Level Duplicate Detection Engine
- Tokenized text across rows into indexed hash maps, labeling duplicates with exact row indicators (e.g., "Duplicate in Row 5, Row 19").

### 4. Inline Editing & Real-Time Excel Export
- Synced inline modifications with real-time recalculations, allowing 1-click export of modified spreadsheets.`
      },
      {
        titleKo: '배운 점',
        titleEn: 'Lessons Learned',
        tocKo: '배운 점',
        tocEn: 'Lessons',
        contentKo: `### 1. 민감 도메인에서의 '순수 클라이언트 인메모리' 아키텍처의 위력
보안이 극도로 민감한 행정/교육 도메인에서는 서버를 쓰지 않는 "순수 클라이언트 인메모리(Client-Side Sandbox)" 아키텍처가 사용자에게 가장 큰 신뢰를 준다는 것을 확인했습니다.

### 2. 도메인 특수 규칙을 100% 준수하는 맞춤형 도구의 실질적 가치
사소해 보이는 업무라도 현장의 규칙(바이트 계산 방식, 중복 행 찾기)을 깊이 이해하고 맞춤형 도구를 만들었을 때 사용자의 체감 효용이 극대화된다는 엔지니어링 철학을 다졌습니다.`,
        contentEn: `### 1. Power of Pure Client-Side Sandboxes in Sensitive Domains
Confirmed that in privacy-sensitive domains, zero-server in-memory sandboxes provide the ultimate trust and adoption barrier.

### 2. Immense Value of Domain-Specific Precision Tools
Reaffirmed that deeply understanding domain-specific quirks (such as unique byte rules) and building precision tools delivers immense real-world productivity gains.`
      }
    ]
  },
  // =========================================================================
  // 5. 부스트랩 (BoostLab) — 예전 이름 FCO Live Boost Lab
  //    예측 모델 · 학습 · 데이터 수집 방법은 공개하지 않음 (서비스 보호)
  // =========================================================================
  {
    id: 'log-entry-fco-liveboost',
    category: 'Game Data Service · Full-Stack',
    badgeTextKo: '운영 준비 완료 · 계속 개선 중',
    badgeTextEn: 'Launch-Ready · Improving',
    badgeType: 'info',
    titleKo: '부스트랩 (BoostLab) — FC온라인 챔스 라이브 부스트 예측 & 구단 운영 도우미',
    titleEn: 'BoostLab — FC Online Champions League Live Boost Predictions & Club Toolkit',
    tabLabelKo: '부스트랩',
    tabLabelEn: 'BoostLab',
    oneLinerKo: 'FC온라인 유저가 카드를 사고, 강화하고, 상점에서 결제할 때 필요한 정보를 탭 5개에 모은 웹 서비스입니다.',
    oneLinerEn: 'A web service that puts what FC Online players need to buy cards, upgrade them, and spend in the shop into five tabs.',
    roleKo: '개인 프로젝트 · 기획, 풀스택 개발(FastAPI · React), 여러 사람이 쓰는 서비스 설계 · 운영 준비',
    roleEn: 'Personal Project · Planning, Full-Stack Development (FastAPI · React), Multi-User Service Design & Launch Prep',
    noticeKo: '라이브 부스트 예측 방식(모델 · 학습 · 데이터 수집)은 서비스 보호를 위해 공개하지 않습니다. 이 페이지는 서비스 기능과 운영 구조만 다룹니다.',
    noticeEn: 'How the Live Boost predictions work (model, training, data collection) is kept private to protect the service. This page covers only the features and how the service runs.',
    period: '2026.11 – 현재',
    periodEn: '2026.11 – Present',
    techStack: ['Python', 'FastAPI', 'React & TypeScript', 'Vite', 'Nexon Open API', 'gzip · ETag Cache', 'Rate Limiting', 'pytest'],

    story: {
      problem: {
        headlineKo: 'FC온라인 유저가 카드를 사고, 강화하고, 상점에서 결제할 때 필요한 정보가 여기저기 흩어져 있거나 아예 공개되지 않았습니다.',
        headlineEn: 'The information FC Online players need to buy cards, upgrade them, and spend in the shop was scattered, or not published at all.',
        pointsKo: [
          '챔스 카드는 실제 경기 활약에 따라 라운드마다 능력치(OVR)가 바뀌지만(라이브 부스트) 기준이 공개되지 않아, 유저는 **감으로** 카드를 사고팔았습니다.',
          '강화 확률표, 상점 확률 공시, 랭커 스쿼드, 내 공식경기 전적이 **서로 다른 곳에 흩어져** 있어 결정 하나를 내리려면 여러 사이트를 오가야 했습니다.',
          '혼자 쓰던 첫 버전은 **여러 사람이 동시에 열면 느려졌고**, 넥슨 API 하루 한도를 한 사람이 다 써 버릴 수도 있었습니다.'
        ],
        pointsEn: [
          'Champions League cards change OVR every round with real-match performance (Live Boost), but the criteria are unpublished, so players **bought and sold on a hunch**.',
          'Upgrade odds, shop probability notices, ranker squads, and your own match records **lived on different sites**, so one decision meant jumping between many pages.',
          'The first, single-user version **slowed down when several people opened it**, and one person could use up the whole daily Nexon API quota.'
        ]
      },
      approach: {
        headlineKo: '유저가 실제로 내리는 결정마다 탭을 하나씩 두고, 처음부터 여러 사람이 함께 쓰는 서비스로 다시 설계했습니다.',
        headlineEn: 'One tab per real decision, and a redesign as a service many people use at once.',
        pointsKo: [
          '결정 단위로 탭 5개: **라부 예측**(어떤 카드가 오를까) · **전적**(나는 왜 지나) · **상점**(무엇을 사야 이득인가) · **강화 · 랭커**(강화할까, 랭커는 누굴 쓰나) · **메타 분석**(지금 무엇이 강한가).',
          '넥슨 공지 · 확률표 숫자는 **출처와 확인한 날짜를 붙여 파일 하나에** 두었습니다. 규칙이 바뀌면 코드는 그대로 두고 파일만 고칩니다.',
          '같은 화면은 **한 번만 계산**하고, 바깥 서비스 호출은 **사람마다 몫을 나눠** 한 명이 전체를 막지 못하게 했습니다.'
        ],
        pointsEn: [
          'Five tabs, one per decision: **Live Boost** (which cards will rise), **Records** (why am I losing), **Shop** (what is worth buying), **Upgrade & Rankers** (should I upgrade, what do top players use), and **Meta** (what is strong right now).',
          'Numbers from Nexon notices and odds tables live **in one file each, with the source and check date**, so a rule change means editing a file, not code.',
          'Each screen is **computed once**, and calls to outside services are **split per person**, so no single user can block everyone else.'
        ]
      },
      method: {
        headlineKo: '공개된 공식 데이터와 공지만 쓰고, 같은 계산을 되풀이하지 않는 구조로 만들었습니다.',
        headlineEn: 'Only public official data and notices, in a structure that never repeats the same work.',
        data: [
          {
            nameKo: '넥슨 Open API',
            nameEn: 'Nexon Open API',
            descKo: '구단주 공식경기 기록. 하루 한도 안에서 **사람마다 몫을 나눠** 씁니다',
            descEn: 'Official match records per manager, **shared out per person** within the daily quota'
          },
          {
            nameKo: '데이터센터 공개 정보',
            nameEn: 'Public Data Center pages',
            descKo: '공식경기 **랭커 TOP 2,000**, 카드 시세 · 강화별 현재가, 팀컬러 규칙',
            descEn: 'The **top 2,000 rankers**, card prices by upgrade level, and team-colour rules'
          },
          {
            nameKo: '넥슨 공지 · 확률 공시',
            nameEn: 'Nexon notices & odds disclosures',
            descKo: '강화 확률표, 적응도 · 팀컬러 규칙, 상점 상품 확률. **출처 · 기준일**과 함께 보관',
            descEn: 'Upgrade odds, adaptability and team-colour rules, shop item odds, kept **with source and date**'
          }
        ],
        methods: [
          {
            nameKo: '한 번 계산, 여러 번 전송',
            nameEn: 'Compute once, send many times',
            descKo: '데이터가 그대로면 지난 결과를 쓰고, 큰 응답은 gzip · ETag까지 만들어 두었다가 바뀌지 않았으면 304로 끝냅니다',
            descEn: 'Reuses results while the data is unchanged; big responses are pre-built with gzip and an ETag and answered with 304 when nothing changed'
          },
          {
            nameKo: '사람(IP)별 호출 몫',
            nameEn: 'Per-person quotas',
            descKo: '넘으면 429와 함께 "언제 다시 되는지"를 알려 줍니다. 캐시에서 끝나는 요청은 세지 않습니다',
            descEn: 'Over the limit returns 429 with when to retry; requests served from cache are not counted'
          },
          {
            nameKo: '강화 기대 시도 수를 정확하게',
            nameEn: 'Exact expected upgrade attempts',
            descKo: '공지된 강화 확률로 목표 강화까지의 평균 · 절반 · 90% 시도 수를 흡수 마르코프 사슬로 계산합니다',
            descEn: 'Uses the published odds and an absorbing Markov chain for the mean, median, and 90th-percentile attempts to a target level'
          },
          {
            nameKo: '개발자 화면 잠금',
            nameEn: 'Locked developer screens',
            descKo: '관리 화면과 그 API는 로그인 없이는 401. 비밀번호는 해시로만, 5번 틀리면 5분 잠금',
            descEn: 'Admin screens and their APIs return 401 without login; passwords stored only as hashes; five failures lock for five minutes'
          }
        ]
      },
      solution: {
        headlineKo: '결정 하나에 화면 하나가 답하는 탭 5개와, 여러 사람이 써도 버티는 운영 장치를 만들었습니다.',
        headlineEn: 'I built five tabs, each answering one decision, plus the plumbing that keeps them up under many users.',
        flow: [
          { titleKo: '결정 고르기 (탭 5개)', titleEn: 'Pick a decision (5 tabs)' },
          { titleKo: '공개 데이터 받기 (사람별 몫)', titleEn: 'Fetch public data (per-person quota)' },
          { titleKo: '한 번 계산 · 저장', titleEn: 'Compute once & store' },
          { titleKo: '미리 만든 응답 전송', titleEn: 'Send pre-built responses' },
          { titleKo: '검색 · 다크 모드 · 모바일', titleEn: 'Search, dark mode, mobile' }
        ],
        pointsKo: [
          '**라부 예측**: 선수마다 다음 라운드 오를 확률 · 예측 OVR을 경기 라인업과 팀 목록으로 보여 주고, 넥슨 발표가 나오면 같은 화면에서 실제 결과와 맞았는지(✓ · ≈ · ✕)를 채웁니다. ☆로 담은 "내 선수"와 TOP 20 시세도 함께 봅니다.',
          '**전적**: 닉네임 하나로 전적 요약 · 감독모드 · FC 수익 캘린더 · 플레이 분석까지 하위 탭 4개를 봅니다.',
          '**상점**: 상품마다 1만 FC당 평균 가치로 효율을 매기고, 열쇠 상자 · 49칸 참여판 · 상품 개봉을 가상으로 해 봅니다.',
          '**강화 · 랭커**: 강화 계산기, 랭커 TOP 2,000이 자리마다 쓰는 선수 · 시즌 카드, 16개 포지션 OVR 계산기, 급여 상한까지 따지는 스쿼드 메이커.',
          '**메타 분석**: 팀컬러 · 포메이션 파워랭킹, 선수 실전 스탯(95% 구간), 같이 뛴 조합 승률, 예산 안 가성비 카드.',
          '**어디서든 찾기**: Ctrl K 검색 한 칸에서 선수 · 페이지 · 카드 · 구단주를 찾고, 초성(ㅅㅋㄷ → 스쿼드 메이커)으로도 찾습니다. 다크 모드와 휴대폰 하단 탭바도 넣었습니다.'
        ],
        pointsEn: [
          '**Live Boost**: each player’s chance to rise and predicted OVR next round, shown on match lineups and team lists; when Nexon announces, the same screen marks hits (✓ · ≈ · ✕). Starred "my players" and top-20 prices sit alongside.',
          '**Records**: one nickname opens four sub-tabs: summary, manager mode, FC earnings calendar, and play analysis.',
          '**Shop**: rates every product by average value per 10,000 FC and lets you simulate key boxes, the 49-tile board, and pack openings.',
          '**Upgrade & Rankers**: an upgrade calculator, the players and season cards the top 2,000 use in each slot, a 16-position OVR calculator, and a squad maker that checks the wage cap.',
          '**Meta**: team-colour and formation power rankings, real-match player stats with 95 % intervals, win rates of pairings, and value cards within a budget.',
          '**Find anything**: one Ctrl K search finds players, pages, cards, and managers, even by Korean initial consonants. Dark mode and a mobile bottom tab bar are included.'
        ]
      },
      result: {
        headlineKo: '40명이 동시에 쉬지 않고 요청해도 초당 약 500건을 오류 없이 처리하고, 26/27 시즌 공개 준비까지 마쳤습니다.',
        headlineEn: 'With 40 people requesting nonstop, it serves about 500 responses per second with zero errors, and it is ready for the 26/27 season launch.',
        metrics: [
          {
            valueKo: '500건/초',
            valueEn: '500 req/s',
            labelKo: '동시 40명 요청 처리량',
            labelEn: 'Throughput with 40 concurrent users',
            noteKo: '이전 약 18건/초, 오류 0건',
            noteEn: 'Was about 18 req/s; zero errors'
          },
          {
            valueKo: '5개',
            valueEn: '5',
            labelKo: '결정 단위로 나눈 탭',
            labelEn: 'Tabs, one per decision',
            noteKo: '라부 예측 · 전적 · 상점 · 강화 · 랭커 · 메타',
            noteEn: 'Live Boost, Records, Shop, Upgrade & Rankers, Meta'
          },
          {
            valueKo: 'TOP 2,000',
            valueEn: 'Top 2,000',
            labelKo: '매일 자동으로 받는 랭커 데이터',
            labelEn: 'Ranker data refreshed daily',
            noteKo: '서버가 하루 한 번 받아 랭커 픽 · 메타 분석에 반영',
            noteEn: 'Fetched once a day for ranker picks and meta'
          },
          {
            valueKo: '6단계',
            valueEn: '6 steps',
            labelKo: '새 시즌 공개 체크리스트',
            labelEn: 'New-season launch checklist',
            noteKo: '26/27 챔스는 개발자 미리보기로 준비 완료',
            noteEn: '26/27 is ready behind a developer preview'
          }
        ],
        pointsKo: [
          '새 시즌은 넥슨이 카드를 내놓는 날 체크리스트(규칙 확정 → 카드 목록 → 대진 → 팀 이름 → 공개 → 확인)대로 열면 되고, 서버를 다시 켜지 않아도 바로 바뀝니다.'
        ],
        pointsEn: [
          'On the day Nexon releases the new cards, the season opens by following the checklist (rules → card list → fixtures → team names → publish → check), with no server restart.'
        ]
      }
    },

    sections: [
      {
        titleKo: '탭 5개 — 결정마다 한 화면',
        titleEn: 'Five Tabs — One Screen per Decision',
        tocKo: '기능',
        tocEn: 'Features',
        highlight: true,
        contentKo: `### 1. 라부 예측 (메인)
- 예측이 나온 가장 최근 라운드가 먼저 열리고, 라운드마다 "발표 완료 · 발표 전"이 표시됩니다.
- 선수 이름 · 팀으로 바로 찾고, ☆로 **내 선수**에 담으면 라운드마다 그 선수들의 예측과 발표 결과가 검색창 아래에 바로 보입니다.
- **TOP 20 · 시세 현황 · 전체 선수 표**(오를 확률 · 예상 상승폭 · 내릴 확률 정렬, 팀 · 포지션 거르기)에서 오를 선수를 찾습니다.
- 선수 줄을 펼치면 시즌 라부 흐름(라운드마다 예측 · 실제)이 보이고, **링크 공유**로 그 선수 예측을 바로 여는 주소를 보냅니다.
- **시즌 라부 누적**: 이번 시즌 넥슨 발표를 선수별로 이어 붙인 순위와 팀별 합계.

### 2. 전적
- 구단주 닉네임 하나로 **전적 요약 · 감독모드 · FC 수익 캘린더 · 플레이 분석**. 최근 조회 8명과 즐겨찾기, 링크 복사를 지원합니다.
- 플레이 분석은 1:1 공식경기 성향, 상성, 대처법, 잘 쓰는 · 아쉬운 선수를 보여 줍니다.

### 3. 상점
- **현질 효율**: 1만 FC당 평균 가치로 상품을 S~D로 매기고, 예산을 넣으면 추천 조합을 보여 줍니다.
- **가상 체험**: 열쇠 상자 열기, 49칸 참여판, 상품 1 · 10 · 100개 개봉. 나온 카드를 뒤집어 보여 주고 평균 대비 운을 표시합니다.

### 4. 강화 · 랭커
- **강화 계산기**: 이번 한 번의 결과 분포와 평균 손익, 목표까지 평균 · 절반 · 10명 중 9명 시도 수, 바로 사는 값과 비교.
- **랭커 픽**: 공식경기 TOP 2,000이 자리마다 선발로 쓰는 선수 · 시즌 카드 TOP 5. 무엇이든 누르면 그것을 쓰는 랭커와 그 랭커의 선발 11명이 뜹니다.
- **OVR 계산기 · 스쿼드 메이커**: 강화 · 적응도 · 팀컬러를 넣은 16개 포지션 OVR, 급여 상한(315) · 팀컬러 단계 확인, 링크로 스쿼드 공유.

### 5. 메타 분석
- **팀컬러 · 포메이션 파워랭킹**, **선수 실전 스탯**(승률과 95% 구간, 쓴 랭커 실력으로 기대한 승률 대비 차이), **조합**(센터백 · 볼란치 · 투톱 듀오), **가성비 · 수수료 계산기**.

### 어디서든
- **검색 (Ctrl K · ⌘K · /)**: 선수 · 페이지 · 카드 · 구단주를 한 칸에서, 초성으로도 찾습니다. 최근 연 것 6개는 이 브라우저에만 남습니다.
- **다크 모드**: 기기 설정을 따르고, 첫 화면부터 깜빡임이 없습니다. 기기의 "동작 줄이기" 설정이면 움직임도 멈춥니다.
- **휴대폰**: 폭 640px 이하에서는 탭이 화면 아래 탭바로 내려갑니다.`,
        contentEn: `### 1. Live Boost (Main)
- Opens on the latest round with predictions; every round shows "announced" or "before announcement".
- Search by player or team; star players into **My players** to see their predictions and results each round right under the search box.
- Find risers in **Top 20, Prices, and the full player table** (sort by chance to rise, expected gain, or chance to fall; filter by team and position).
- Expand a player for their season trend (predicted vs actual each round) and **share a link** that opens that prediction directly.
- **Season totals**: every Nexon announcement this season joined per player, with team totals.

### 2. Records
- One manager nickname opens **summary, manager mode, FC earnings calendar, and play analysis**, with the last eight lookups, favourites, and link copy.
- Play analysis covers 1v1 tendencies, matchups, counters, and which players work or not.

### 3. Shop
- **Value for money**: grades products S–D by average value per 10,000 FC and recommends a mix for a budget.
- **Simulators**: key boxes, the 49-tile board, and opening 1, 10, or 100 packs, with cards flipped over and luck vs average shown.

### 4. Upgrade & Rankers
- **Upgrade calculator**: the outcome spread and average profit of one try; mean, median, and 9-in-10 attempts to a target; compared with buying outright.
- **Ranker picks**: the top five players and season cards the top 2,000 start in each slot; click anything to see who uses it and their starting XI.
- **OVR calculator & squad maker**: 16-position OVR with upgrade, adaptability, and team colours; wage cap (315) and team-colour tiers; share a squad by link.

### 5. Meta
- **Team-colour and formation power rankings**, **real-match player stats** (win rate with 95 % intervals vs what the users' skill predicts), **pairings** (centre-back, pivot, and strike duos), and a **value & fee calculator**.

### Everywhere
- **Search (Ctrl K · ⌘K · /)**: players, pages, cards, and managers in one box, even by Korean initial consonants; the last six opened stay in this browser only.
- **Dark mode**: follows the device, with no flash on first load; motion stops when the device asks for reduced motion.
- **Mobile**: under 640 px the tabs move to a bottom tab bar.`,
        screenshots: [
          {
            src: fcoImg2,
            wide: true,
            titleKo: '1. 라부 예측 — 경기 라인업 · 선수별 예측 배지',
            titleEn: '1. Live Boost — Match Lineup with Per-Player Predictions',
            descKo: '끝난 경기를 고르면 두 팀 선수가 실제 포지션 위에 시즌 카드 얼굴로 서고, 선수마다 예측 부스트와 오를 확률 배지가 붙습니다. 1 · 2차전 전환과 교체 투입 선수까지 한 화면에서 봅니다.',
            descEn: 'Pick a finished match: both teams stand in their real positions with season-card faces and per-player predicted boost and rise-chance badges; switch legs and see substitutes on one screen.'
          },
          {
            src: fcoImg3,
            titleKo: '2. 라부 예측 — 팀별 예측과 실제 결과',
            titleEn: '2. Live Boost — Team Predictions vs Results',
            descKo: '선수마다 시작 → 예측 OVR, 오를 확률, 예측 범위를 보여 주고, 넥슨 발표가 나오면 실제 OVR과 맞았는지를 함께 표시합니다.',
            descEn: 'Start → predicted OVR, chance to rise, and likely range per player, with the actual OVR and a hit mark once Nexon announces.'
          },
          {
            src: fcoImg4,
            titleKo: '3. 전적 — 플레이 분석 리포트',
            titleEn: '3. Records — Play Analysis Report',
            descKo: '플레이 유형 레이더에 닮은 랭커 · 랭커 평균을 겹쳐 보고, 천적 · 먹잇감, 해결사, 득점 · 실점 루트와 시간대를 요약합니다. (닉네임은 가렸습니다)',
            descEn: 'A play-style radar against similar rankers and the ranker average, with nemesis and prey, top scorer, and scoring / conceding routes and minutes (nickname hidden).'
          },
          {
            src: fcoImg5,
            titleKo: '4. 전적 — 상성표',
            titleEn: '4. Records — Matchup Board',
            descKo: '상대 유형별 승률을 천적부터 먹잇감까지 정리하고, 내 평소 승률 · 랭커 승률과 나란히 놓습니다.',
            descEn: 'Win rate by opponent style, from nemesis to prey, next to my usual rate and the rankers’.'
          },
          {
            src: fcoImg6,
            titleKo: '5. 전적 — 개선점',
            titleEn: '5. Records — Fixes',
            descKo: '랭커와 차이가 큰 부분을 골라, 이유와 구체적인 플레이 팁을 급한 순서로 보여 줍니다.',
            descEn: 'The biggest gaps with rankers, with reasons and concrete tips ordered by urgency.'
          },
          {
            src: fcoImg7,
            titleKo: '6. 전적 — 슈팅 분석',
            titleEn: '6. Records — Shot Analysis',
            descKo: '슈팅 위치와 결과를 지도에 그리고, 구역별 전환율을 비교 대상과 나란히 보여 줍니다.',
            descEn: 'Shot locations and outcomes on the pitch, with zone conversion side by side.'
          }
        ]
      },
      {
        titleKo: '여러 사람이 함께 쓰는 구조',
        titleEn: 'Built for Many Users at Once',
        tocKo: '구조',
        tocEn: 'Architecture',
        contentKo: `### 같은 일은 한 번만
- **계산**: 데이터 파일이 그대로면 지난 결과를 그대로 씁니다. 여러 사람이 동시에 처음 열어도 계산은 한 번만 합니다.
- **전송**: 큰 응답(라운드 전체 선수 · 메타 분석 · 랭커 픽 · 상점 상품)은 JSON · gzip · ETag까지 만들어 두었다가 그대로 보내고, 브라우저가 같은 ETag를 보내면 304로 끝냅니다.
- **화면**: 첫 화면(라부 예측)만 먼저 받고 다른 탭은 열 때 받습니다. 탭에 마우스를 올리거나 한가할 때 미리 받고, 같은 요청이 동시에 나가면 하나로 묶습니다.

### 바깥 서비스는 나눠 쓰기
- 서버 하나가 모두를 대신해 넥슨 Open API · 데이터센터 · 상점을 부르므로, **사람(IP)마다 몫**을 나눴습니다. 넘으면 429와 함께 언제 다시 되는지 알려 주고, 캐시에서 끝나는 요청과 서버 배경 작업은 세지 않습니다.
- 바깥 서비스 연결이 실패하면 영어 오류 원문 대신 **"넥슨 데이터센터에 연결하지 못했습니다 (응답이 너무 늦습니다)"**처럼 보여 주고, 원문은 서버 로그에만 남깁니다.

### 서버가 알아서 하는 일
- 켤 때 라운드 상태 · 라운드별 전체 선수 예측 · 랭커 픽 · 메타 분석을 미리 계산해 **첫 방문자가 기다리지 않게** 합니다.
- 랭커 데이터를 하루 한 번 받고, **30일이 지난 넥슨 데이터는 6시간마다 지웁니다.**`,
        contentEn: `### Do Each Job Once
- **Compute**: while the data files are unchanged, the last result is reused; even if many people open a screen first at the same moment, it is computed once.
- **Send**: big responses (all players in a round, meta, ranker picks, shop products) are pre-built as JSON with gzip and an ETag, sent as-is, and answered with 304 when the browser already has that ETag.
- **Screens**: only the first tab loads up front; other tabs load when opened, or early on hover or idle time, and identical requests in flight are merged.

### Share Outside Services Fairly
- One server calls the Nexon Open API, Data Center, and shop on everyone's behalf, so **each person (IP) gets a share**; over the limit returns 429 with when to retry, and cache hits and background jobs are not counted.
- When an outside service fails, users see a plain message such as **"Could not reach the Nexon Data Center (it is responding too slowly)"** instead of the raw error, which stays in the server log.

### What the Server Does on Its Own
- On start-up it precomputes round status, every player's prediction per round, ranker picks, and meta, so **the first visitor never waits**.
- Ranker data is refreshed once a day, and **Nexon data older than 30 days is deleted every six hours**.`,
        architectureDiagrams: [
          {
            id: 'diag-boostlab-service',
            tabTitleKo: '요청 흐름',
            tabTitleEn: 'Request Flow',
            titleKo: '여러 사람이 쓸 때의 요청 흐름',
            titleEn: 'Request Flow Under Many Users',
            defaultScale: 0.7,
            mermaidChart: `flowchart TD
    UI["브라우저 (React + TypeScript)<br/>탭 5개 · 같은 요청은 하나로 묶기"]
    ET{"ETag가 같은가?"}
    R304["304<br/>(보낼 것 없음)"]
    CALC["FastAPI · 한 번만 계산<br/>결과 저장 + 미리 만든 응답<br/>(JSON · gzip · ETag)"]
    RL["사람(IP)별 호출 몫<br/>넘으면 429 + 다시 되는 시각"]
    BG["배경 작업<br/>랭커 하루 1번 · 30일 지난 데이터 정리"]
    NX["넥슨 Open API"]
    DC["데이터센터 · 상점 공개 정보"]

    UI --> ET
    ET -- "같음" --> R304
    ET -- "다름" --> CALC
    CALC --> RL
    RL --> NX
    RL --> DC
    BG --> NX
    BG --> CALC`,
            mermaidChartEn: `flowchart TD
    UI["Browser (React + TypeScript)<br/>5 tabs · identical requests merged"]
    ET{"Same ETag?"}
    R304["304<br/>(nothing to send)"]
    CALC["FastAPI · compute once<br/>stored results + pre-built responses<br/>(JSON · gzip · ETag)"]
    RL["Per-person (IP) share<br/>429 + retry time when over"]
    BG["Background jobs<br/>rankers daily · purge data over 30 days"]
    NX["Nexon Open API"]
    DC["Public Data Center & shop pages"]

    UI --> ET
    ET -- "same" --> R304
    ET -- "changed" --> CALC
    CALC --> RL
    RL --> NX
    RL --> DC
    BG --> NX
    BG --> CALC`
          }
        ]
      },
      {
        titleKo: '문제 해결 과정',
        titleEn: 'Problem Solving',
        tocKo: '문제 해결',
        tocEn: 'Problem solving',
        contentKo: `### 1. 동시에 40명이 열면 느려진다 → 초당 약 18건에서 500건으로
- **문제**: 혼자 쓸 때는 빨랐지만, 40명이 쉬지 않고 요청하는 부하 시험에서 초당 약 18건밖에 처리하지 못했습니다.
- **원인**: 요청마다 같은 계산을 처음부터 다시 하고, 큰 응답을 매번 새로 만들어 압축하고 있었습니다.
- **해결**: 계산 결과를 저장해 두고(동시에 처음 열어도 한 번만), 큰 응답은 gzip · ETag까지 미리 만들어 그대로 보내게 했습니다.
- **결과**: 같은 시험에서 **초당 약 500건, 오류 0건**.

### 2. 한 사람이 하루 한도를 다 써 버릴 수 있다 → 사람별 몫
- **문제**: 넥슨 Open API 키 하나를 서버가 모두를 대신해 쓰므로, 한 사람이 많이 부르면 다른 사람은 그날 전적을 못 봅니다.
- **해결**: 넥슨 Open API · 데이터센터 · 상점 데이터 받기마다 사람(IP)별 몫을 두고, 넘으면 429와 다시 되는 시각을 알려 줍니다. 앞에 프록시를 두는 경우를 위해 실제 접속 IP를 읽는 설정도 넣었습니다.

### 3. 새 시즌 공개 날 실수하지 않게 → 체크리스트
- **문제**: 시즌 공개 날에는 규칙 확정, 카드 목록, 대진, 팀 이름까지 순서대로 해야 할 일이 많고, 순서가 틀리면 첫 라운드 OVR이 어긋납니다.
- **해결**: 개발자 화면에 **공개 체크리스트**를 만들어 남은 단계를 순서대로 보여 주고, 26/27 시즌은 방문자에게 "준비 중"으로만 보이는 미리보기로 준비해 두었습니다. 공개는 설정 파일 한 줄로, 서버 재시작 없이 바뀝니다.

### 4. 오류 메시지가 유저를 겁주지 않게
- 바깥 서비스 연결이 실패하면 영어 오류 원문이 그대로 나오던 것을, 무엇이 왜 안 됐는지 알려 주는 한국어 문장으로 바꾸고 원문은 서버 로그에만 남겼습니다.`,
        contentEn: `### 1. Slow with 40 Users → from About 18 to 500 Requests per Second
- **Problem**: fast for one person, but a load test with 40 nonstop users managed only about 18 requests per second.
- **Cause**: every request redid the same computation and rebuilt and recompressed large responses.
- **Fix**: store computed results (computed once even when many arrive together) and pre-build large responses with gzip and an ETag.
- **Result**: the same test now gives **about 500 requests per second with zero errors**.

### 2. One Person Could Use Up the Daily Quota → Per-Person Shares
- **Problem**: the server uses one Nexon Open API key for everyone, so one heavy user could leave others without records for the day.
- **Fix**: per-person (IP) shares for the Nexon Open API, Data Center, and shop data, with 429 and a retry time when exceeded, plus a setting to read the real client IP behind a proxy.

### 3. No Mistakes on Season Launch Day → A Checklist
- **Problem**: launch day needs rules, the card list, fixtures, and team names in the right order, and a wrong order skews first-round OVRs.
- **Fix**: a **launch checklist** on the developer screen shows the remaining steps in order; 26/27 is prepared as a preview that visitors see only as "coming soon". Publishing is one line in a settings file, with no restart.

### 4. Error Messages That Don't Scare Users
- Raw English connection errors were replaced with Korean sentences that say what failed and why; the raw text stays in the server log.`
      },
      {
        titleKo: '배운 점 & 다음 단계',
        titleEn: 'Lessons & Next Steps',
        tocKo: '배운 점',
        tocEn: 'Lessons',
        contentKo: `### 1. 혼자 쓰는 도구와 여러 사람이 쓰는 서비스는 다르다
- 기능이 같아도 동시에 여러 사람이 쓰면 계산 반복, 호출 한도, 오류 메시지가 전부 문제가 됩니다. 부하 시험으로 **숫자를 먼저 재고** 고친 것이 가장 효과가 컸습니다.

### 2. 규칙은 코드 밖에
- 강화 확률, 팀컬러, 급여 상한 같은 규칙은 자주 바뀝니다. 출처 · 기준일과 함께 파일로 빼 두니 바뀔 때 코드를 건드리지 않아도 됐습니다.

### 3. 숫자보다 답
- 같은 데이터라도 "무엇을 살까, 강화할까"처럼 유저가 묻는 순서로 탭을 나누자 비로소 쓰이는 도구가 됐습니다.

### 4. 다음 단계
- 26/27 챔스 카드 발표 날 시즌 공개
- 실제 방문자 사용 기록을 보고 자주 쓰는 화면부터 더 다듬기`,
        contentEn: `### 1. A Personal Tool Is Not a Shared Service
- Same features, but with many users at once, repeated work, quotas, and error messages all become problems. **Measuring first** with a load test paid off most.

### 2. Keep Rules Outside the Code
- Upgrade odds, team colours, and the wage cap change often; keeping them in files with source and date meant no code changes when they did.

### 3. Answers over Numbers
- Splitting tabs by the questions users actually ask ("what should I buy, should I upgrade") is what made the same data useful.

### 4. Next Steps
- Launch the 26/27 season on the day Nexon releases the cards
- Polish the most-used screens based on real visitor usage`
      }
    ]
  },
  // =========================================================================
  // 6. FC 온라인 신규 특성 제안 — 블라인드 링커 (my 신특 공모전)
  // =========================================================================
  {
    id: 'log-entry-fco-trait',
    category: 'Game Design · Data-Driven Proposal',
    badgeTextKo: '공모전 제출 완료',
    badgeTextEn: 'Submitted',
    badgeType: 'success',
    titleKo: 'FC 온라인 신규 특성 제안 — 블라인드 링커 (my 신특 공모전)',
    titleEn: 'FC Online New Trait Proposal — Blind Linker (Trait Idea Contest)',
    tabLabelKo: '신규 특성 제안',
    tabLabelEn: 'New Trait Proposal',
    oneLinerKo: '골문을 등지고 받은 공을 힐 · 노룩 원터치로 동료에게 잇는 플레이를 살리는 신규 특성을 직접 기획해, 넥슨 공모전에 제출했습니다.',
    oneLinerEn: 'A new trait I designed to reward back-to-goal heel and no-look one-touch passes, submitted to Nexon’s trait idea contest.',
    heroMetrics: [0, 1, 3],
    roleKo: '개인 · 기획, 근거 데이터 조사, 특성 설계, 아이콘 · 발표 자료 제작',
    roleEn: 'Solo · Concept, Evidence Research, Trait Design, Icon & Deck Production',
    period: '2026.11.20',
    periodEn: '2026.11.20',
    techStack: ['Game Design', 'FC Online 공식 데이터센터', 'Competitive Analysis', 'SVG Icon Design', 'PptxGenJS'],

    // Proof of authorship — shown right under the "submitted" header
    authorship: {
      repo: 'hope77-githhub/hope77.io',
      sha: 'ac652251a5b3679a368ae8044b0731b98a01a8d3',
      branch: 'main',
      committedAt: '2026-11-20 20:47 KST',
      capture: traitCommitCapture,
      titleKo: '이 아이디어는 제가 직접 냈습니다',
      titleEn: 'This Idea Is Mine',
      claimKo: '**"블라인드 링커"는 장자훈(Jahoon Jang)의 아이디어입니다.** 골문을 등지고 받은 공을 힐 · 노룩 원터치로 등 뒤 동료에게 연결하는 장면을 강화하는 특성을 제가 직접 떠올리고 기획했습니다.',
      claimEn: '**"Blind Linker" is Jahoon Jang’s own idea.** I came up with and designed a trait that strengthens back-to-goal heel / no-look one-touch passes to a teammate behind.',
      detailKo: '넥슨 "my 신특 공모전"에 제출한 날(2026.11.20), 기획안 전체(설명 · 근거 데이터 · 아이콘 · 도식)를 GitHub 공개 저장소에 커밋해 작성 시점과 내용을 기록으로 남겼습니다. 아래 커밋 번호로 언제든 원본을 확인할 수 있습니다.',
      detailEn: 'On the day I submitted it to Nexon’s trait idea contest (2026.11.20), I committed the whole proposal (write-up, evidence data, icon, diagrams) to a public GitHub repository, recording when it was written and what it contained. The commit below shows the original at any time.',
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
        headlineKo: 'FC온라인의 공격 특성은 돌파 · 마무리 쪽에 쏠려 있어, 짧은 패스로 풀어 가는 "연계 축구"를 좋아하는 유저에게는 고를 특성이 거의 없었습니다.',
        headlineEn: 'FC Online\'s attacking traits lean heavily toward dribbling and finishing, leaving almost nothing for players who love short-passing link-up football.',
        pointsKo: [
          '"특성"은 선수 카드에 붙여 특정 플레이를 강화하는 능력입니다. 그런데 신규 특성 17종 중 **패스 계열은 "커맨더" 1종뿐**이고, 그마저 공식 설명상 원터치 · 플레어 패스에서는 효과가 제한됩니다.',
          '실제 축구에서는 외질 · 사비 · 이니에스타처럼 **골문을 등지고 원터치 힐패스로 동료에게 연결하는 장면**이 매 경기 나오지만, 게임에서는 정확도가 낮아 실전에서 쓰기 어렵습니다.'
        ],
        pointsEn: [
          'A "trait" is an ability attached to a player card that boosts a specific kind of play. Of the 17 new traits, **only one ("Commander") is about passing**, and officially its effect is limited for one-touch and flair passes.',
          'In real football, players like Özil, Xavi, and Iniesta **flick one-touch heel passes to teammates with their back to goal** every match, but in the game such passes are too inaccurate to rely on.'
        ]
      },
      approach: {
        headlineKo: '"연계 특성이 없다"는 느낌을 먼저 데이터로 확인한 뒤, 비어 있는 영역만 정확히 채우는 특성을 설계하기로 했습니다.',
        headlineEn: 'First confirm with data that link-up traits really are missing, then design a trait that fills exactly that gap.',
        pointsKo: [
          '기존 특성을 **전부 조사**해, 겹치는 특성이 있는지부터 확인했습니다.',
          '공식 **사용률 데이터**로 "정말 선택지가 부족한지"를 확인했습니다.',
          '기존 특성을 잠식하지 않고, 출시 후에도 **밸런스를 조정하기 쉬운 좁은 조건**으로 설계했습니다.'
        ],
        pointsEn: [
          '**Audit every existing trait** to check for overlap first.',
          'Use official **usage data** to confirm that choices really are lacking.',
          'Design with **narrow, tunable conditions** so it does not cannibalize existing traits and stays easy to balance after launch.'
        ]
      },
      method: {
        headlineKo: '공식 업데이트 공지와 데이터센터의 포지션별 특성 사용률을 근거로 삼았습니다.',
        headlineEn: 'Grounded in official update notices and position-level trait usage from the official data center.',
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
            descKo: 'FC 온라인 공식 데이터센터, 2026.11.20 기준, 상위 랭크(슈퍼챔피언스~월드클래스3) 1:1 공식경기',
            descEn: 'FC Online official data center as of 2026.11.20, top ranks (Super Champions – World Class 3), 1v1 ranked'
          },
          {
            nameKo: '실제 축구 장면',
            nameEn: 'Real football footage',
            descKo: '외질 · 사비 · 이니에스타 · 지루 · 피르미누의 등진 원터치 힐 연계',
            descEn: 'Back-to-goal one-touch heel links by Özil, Xavi, Iniesta, Giroud, and Firmino'
          }
        ],
        methods: [
          {
            nameKo: '전수 조사 · 분류',
            nameEn: 'Full audit & classification',
            descKo: '17종을 돌파 · 침투 / 마무리 / 피지컬 / 패스 / 수비 / GK로 분류',
            descEn: 'All 17 sorted into dribbling, finishing, physical, passing, defense, and GK'
          },
          {
            nameKo: '포지션별 사용률 비교',
            nameEn: 'Usage comparison by position',
            descKo: 'ST · CAM · CM · CDM의 상위 5개 특성을 비교해 공백 확인',
            descEn: 'Top-5 traits for ST, CAM, CM, and CDM compared to find the gap'
          },
          {
            nameKo: '구현 선례 분석',
            nameEn: 'Precedent analysis',
            descKo: '"방향"을 발동 조건으로 쓰는 기존 특성(레이저 슈터)과 EA FC의 유사 PlayStyle 확인',
            descEn: 'An existing direction-based trait (Laser Shooter) and a similar EA FC PlayStyle'
          }
        ]
      },
      solution: {
        headlineKo: '등진 상태에서 원터치로 등 뒤 동료에게 보내는 패스만 강화하는 "블라인드 링커"를 설계하고, 아이콘과 발표 자료까지 만들어 제출했습니다.',
        headlineEn: 'I designed "Blind Linker", which boosts only one-touch passes sent behind you while your back is to goal, and submitted it with an icon and a deck.',
        flow: [
          { titleKo: '실축 장면 관찰', titleEn: 'Observe real matches' },
          { titleKo: '신규 특성 17종 전수 조사', titleEn: 'Audit all 17 traits' },
          { titleKo: '사용률 데이터로 공백 확인', titleEn: 'Confirm the gap with usage data' },
          { titleKo: '특성 설계', titleEn: 'Design the trait' },
          { titleKo: '아이콘 · 발표 자료 제출', titleEn: 'Submit icon & deck' }
        ],
        pointsKo: [
          '**4가지 조건**(등진 상태 · 원터치 · 플레어 패스 입력 · 등 뒤 180° 방향)을 모두 만족할 때만 발동해 게임 밸런스를 흔들지 않습니다.',
          '발동 각도 · 보정치 · 압박 거리 · 공 속도 · 발동 구역의 **5가지 조정 레버**로 출시 후에도 밸런스를 맞출 수 있습니다.',
          '기존 특성 아이콘 규칙을 따른 아이콘과 **15쪽 발표 자료**를 만들었습니다.'
        ],
        pointsEn: [
          'It triggers only when **all four conditions** hold (back to goal, one-touch, flair-pass input, rear 180° direction), so it does not upset game balance.',
          '**Five tuning levers** (angle, bonus, pressure distance, ball speed, zone) allow balancing after launch.',
          'An icon following the existing trait-icon rules and a **15-page deck** were produced.'
        ]
      },
      result: {
        headlineKo: '데이터로 "빈 자리"를 증명한 기획안을 넥슨 공모전에 제출했습니다.',
        headlineEn: 'I submitted a proposal to Nexon\'s contest that proves the gap with data.',
        metrics: [
          {
            valueKo: '17종 중 1종',
            valueEn: '1 of 17',
            labelKo: '패스 계열 신규 특성',
            labelEn: 'New traits about passing',
            noteKo: '그마저 원터치 · 플레어 패스는 효과 제한',
            noteEn: 'Even that one is limited on one-touch and flair passes'
          },
          {
            valueKo: '100%',
            valueEn: '100%',
            labelKo: 'ST · CAM 상위 5개 특성 중 돌파 · 마무리 계열 비율',
            labelEn: 'Dribbling / finishing share of the ST and CAM top 5',
            noteKo: '상위 5개 사용률 합 88.2% · 85.3%',
            noteEn: 'Top-5 usage totals of 88.2% and 85.3%'
          },
          {
            valueKo: '8~9%',
            valueEn: '8–9%',
            labelKo: '중원(CM · CDM)에서도 유일한 패스 특성 사용률',
            labelEn: 'Usage of the only passing trait, even in midfield',
            noteKo: '두 포지션 모두 5위',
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
          '기능 설명에 그치지 않고 **사업적 타당성**(카드 · 이벤트 가치, 낮은 개발 · 밸런스 리스크, 보는 재미)까지 함께 제시했습니다.'
        ],
        pointsEn: [
          'Beyond the feature itself, the proposal made the **business case**: card and event value, low development and balance risk, and spectator appeal.'
        ]
      }
    },

    sections: [
      {
        titleKo: '제안 개요 — 블라인드 링커',
        titleEn: 'Proposal Overview — Blind Linker',
        tocKo: '제안 개요',
        tocEn: 'Proposal',
        contentKo: `### 블라인드 링커 (Blind Linker)
골문을 등지고 공을 받는 상황에서, 등 뒤로 보내는 힐 · 힐훅 · 노룩 원터치 패스의 정확도를 높이고 전용 모션을 우선 발동시키는 신규 특성입니다. 티키타카, 그 시절 바르셀로나와 아스날의 연계 축구를 좋아하는 유저를 위한 '연계형' 특성입니다.

### 발동 조건 (네 가지 모두 충족 시)
- **등진 상태**: 몸 방향이 공격 방향의 반대쪽 ±60° 이내
- **다이렉트**: 퍼스트 터치 없는 원터치 (선입력 인정)
- **입력**: C+S(땅볼) 또는 C+W(스루) 플레어 패스
- **방향**: 몸 기준 등 뒤 180° 반원 안으로 보내는 패스
- 빠른 공 · 수비 근접 · 약발 사용 시 보정 감소, 밸런스 레버(발동 각도 180° → 150° → 120° 등)로 사후 조정

### 활용 상황
- **포스트 플레이 원투**: 센터백을 등진 ST가 침투하는 CAM에게 힐패스 → 레이저 슈터로 마무리
- **측면 백힐 오버래핑**: 등진 윙어가 오버래핑 풀백에게 힐 스루 → 크로스 포쳐로 마무리
- **중원 탈압박**: 압박 속 CM이 돌아서지 않고 힐 원터치 → 커맨더 로빙 스루로 전환

### 아이콘
기존 신규 특성 아이콘의 규칙(금색 육각 배지 + 단색 실루엣)을 지키고, 유일한 패스 특성인 커맨더의 '공 + 굵은 회전 화살표' 문법을 따라 뒤꿈치가 공을 치는 순간을 그렸습니다.`,
        contentEn: `### Blind Linker
A new trait that improves the accuracy of heel / heel-hook / no-look one-touch passes sent behind the player when receiving with the back to goal, and prioritizes dedicated flick animations — built for fans of tiki-taka style link-up play.

### Activation (all four required)
- **Back to goal**: body facing within ±60° of the opposite of the attack direction
- **Direct**: one-touch, no first touch (pre-input allowed)
- **Input**: C+S (ground) or C+W (through) flair pass
- **Direction**: pass sent into the rear 180° half-circle
- Reduced bonus for fast incoming balls, close pressure and weak foot; tunable via balance levers (activation angle 180° → 150° → 120°, etc.)

### Use Cases
- **Post-play one-two**: ST with back to the CB heels into a running CAM → finished with Laser Shooter
- **Wide back-heel overlap**: winger heels a through ball to the overlapping full-back → Cross Poacher finish
- **Escaping midfield pressure**: CM flicks first-time without turning → switch via Commander's lofted through ball

### Icon
Follows the existing new-trait icon rules (gold hexagon badge, single-color silhouette) and Commander's "ball + bold spin arrow" grammar, showing the heel striking the ball.`,
        screenshots: [
          {
            src: traitImg1,
            titleKo: '신규 특성 아이콘 — 힐 임팩트',
            titleEn: 'Trait Icon — Heel Impact',
            descKo: '뒤꿈치가 공을 치는 순간과 뒤로 감기는 회전 화살표로 "등 뒤로 보내는 힐 원터치"를 표현했습니다.',
            descEn: 'The heel striking the ball with a backward spin arrow conveys a one-touch heel pass behind the player.'
          },
          {
            src: traitImg2,
            titleKo: '발동 조건 — 등 뒤 180° 발동 구역',
            titleEn: 'Activation — Rear 180° Zone',
            descKo: '네 가지 조건과 발동 구역 도식. 레이저 슈터처럼 "방향"을 발동 조건으로 삼아 구현 선례를 함께 제시했습니다.',
            descEn: 'Four conditions with the activation-zone diagram; direction-based conditions already exist (Laser Shooter).'
          },
          {
            src: traitImg3,
            titleKo: '활용 상황 — 포스트 플레이 원투',
            titleEn: 'Use Case — Post-Play One-Two',
            descKo: '받는 패스 → 블라인드 링커 발동 → 다음 연결 순서로 장면별 전술 도식과 조작법을 정리했습니다.',
            descEn: 'Each use case is laid out as receive → trait triggers → next action, with a tactical diagram and controls.'
          }
        ]
      },
      {
        titleKo: '데이터 근거 상세 — 왜 이 특성인가',
        titleEn: 'Data Rationale — Why This Trait',
        tocKo: '데이터 근거',
        tocEn: 'Data rationale',
        contentKo: `### 1. 신규 특성 17종 전수 조사 — 패스 계열은 1종뿐
- 공식 업데이트 공지와 데이터센터 아이콘 목록으로 신규 특성 17종을 모두 분류했습니다: 돌파 · 침투 3 / 마무리 3 / 피지컬 2 / **패스 1(커맨더)** / 수비 5 / GK 3.
- 커맨더는 롱패스 전환 특성이며, 공식 설명에서 **"논스톱 · 플레어 패스와 같은 상황에서는 효과가 제한"**된다고 명시되어 있습니다. 즉 짧은 원터치 · 플레어 연계는 설계상 비어 있는 영역입니다.

### 2. 실제 사용률 — 공격은 개인기 · 마무리에 쏠려 있다
> 출처: FC 온라인 공식 데이터센터 '포지션 별 인기 특성', 2026.11.20 10:00 기준, 1:1 공식경기 슈퍼챔피언스~월드클래스3, 8강 획득(신규) 특성
- **ST**: 아크로바틱 피니셔 24.1% · 트릭스터 19.0% · 라인 브레이커 17.8% · 크로스 포쳐 17.5% · 스피드스터 9.8% → 상위 5개 모두 돌파 · 마무리 (합계 88.2%)
- **CAM**: 트릭스터 28.2% · 스피드스터 18.0% · 라인 브레이커 18.0% · 크로스 포쳐 11.3% · 아크로바틱 피니셔 9.8% → 상위 5개 모두 돌파 · 마무리 (합계 85.3%)
- **CM**: 레이저 슈터 26.1% · 2개의 심장 14.2% · 스피드스터 11.5% · 트릭스터 11.4% · 커맨더 8.8%
- **CDM**: 레이저 슈터 34.7% · 파이터 18.6% · 2개의 심장 14.3% · 체이서 10.6% · 커맨더 8.0%
- 해석: 연계의 중심인 2선과 중원까지 슈팅 · 돌파 특성이 1순위이고, 유일한 패스 특성은 5위(8~9%)에 머뭅니다. **연계형 플레이스타일을 뒷받침할 특성 선택지 자체가 부족하다**는 점이 사용 데이터로 확인됩니다.

### 3. 실제 축구 근거
- 신규 특성의 목적은 '실제 축구에서 간헐적으로 드러나는 플레이를 조건부로 재현'하는 것입니다. 외질 · 사비 · 이니에스타 · 지루 · 피르미누의 등진 원터치 힐 연계는 매 경기 나오는 장면이지만, 게임에서는 정확도 문제로 실전 선택지가 되지 못합니다.

### 4. 구현 가능성 근거
- 레이저 슈터가 이미 '공이 굴러오는 방향'을 발동 조건으로 사용합니다. 방향 기반 조건은 검증된 설계 방식입니다.
- 모션은 기존 플레어 패스(힐 · 노룩) 모션을 재사용할 수 있고, EA FC 본가에도 원터치 백힐을 다루는 PlayStyle(Pinged Pass)이 존재합니다.`,
        contentEn: `### 1. Audit of All 17 New Traits — Only One Passing Trait
- Classified all 17 traits from official notices and the data center icon list: Dribbling 3 / Finishing 3 / Physical 2 / **Passing 1 (Commander)** / Defense 5 / GK 3.
- Commander targets long transition passes, and the official notice states its effect is **limited for one-touch and flair passes** — short one-touch link-up is an unaddressed design space.

### 2. Usage Data — Attack Skews to Dribbling & Finishing
> Source: FC Online official data center, as of 2026.11.20 10:00, 1v1 ranked (Super Champions ~ World Class 3), tier-8 (new) traits
- **ST**: Acrobatic Finisher 24.1%, Trickster 19.0%, Line Breaker 17.8%, Cross Poacher 17.5%, Speedster 9.8% → all top-5 dribbling/finishing (88.2%)
- **CAM**: Trickster 28.2%, Speedster 18.0%, Line Breaker 18.0%, Cross Poacher 11.3%, Acrobatic Finisher 9.8% → all top-5 dribbling/finishing (85.3%)
- **CM**: Laser Shooter 26.1%, Two Hearts 14.2%, Speedster 11.5%, Trickster 11.4%, Commander 8.8%
- **CDM**: Laser Shooter 34.7%, Fighter 18.6%, Two Hearts 14.3%, Chaser 10.6%, Commander 8.0%
- Takeaway: even in the link-up zones, shooting/dribbling traits rank first while the sole passing trait sits fifth (8–9%) — **there are too few options that support a link-up play style**.

### 3. Real-Football Basis
- New traits aim to reproduce occasional real-match plays under conditions. Back-to-goal one-touch heel links (Özil, Xavi, Iniesta, Giroud, Firmino) happen every match, yet in-game they are too inaccurate to use.

### 4. Feasibility
- Laser Shooter already uses ball direction as a trigger, so direction-based conditions are proven.
- Existing flair (heel / no-look) animations can be reused; EA FC's Pinged Pass PlayStyle also covers first-time back-heels.`
      },
      {
        titleKo: '사업적 타당성 — 왜 넣을 만한가',
        titleEn: 'Business Rationale — Why It Is Worth Adding',
        tocKo: '사업적 타당성',
        tocEn: 'Business case',
        highlight: true,
        contentKo: `### 1. 운영 방향과 일치 — 선택지 다변화
- 개발진은 저사용 신규 특성을 상향하며 "선택지로서의 의미가 충분히 있어야 된다"는 방향을 밝혔습니다. 돌파 · 마무리에 쏠린 공격 메타에 '연계'라는 새 루트를 더하는 것은 이 방향과 정확히 맞닿습니다.

### 2. 카드 · 이벤트 가치 (BM 관점)
- 신규 특성은 신규 클래스의 고유 특성, '신규특성 100% 선수팩' 같은 이벤트 보상의 핵심 셀링 포인트로 쓰이고 있습니다.
- 블라인드 링커는 외질 · 사비 · 이니에스타 · 지루형 플레이메이커 카드와 짧은 패스 · 시야 능력치에 새로운 수요를 만들어, 기존에 덜 쓰이던 선수군의 가치를 재조명할 수 있습니다.

### 3. 낮은 개발 · 밸런스 리스크
- **겹침 없음**: 커맨더가 효과를 제한한 논스톱 · 플레어 영역만 담당해 기존 특성을 잠식하지 않고, 오히려 '짧게 연계 → 길게 전환'으로 커맨더와 시너지를 냅니다.
- **좁은 조건**: 네 가지 조건을 모두 만족해야 해 메타 붕괴 위험이 낮고, 발동 각도 · 보정치 · 압박 거리 · 공 속도 · 발동 구역 5단계 레버로 출시 후 조정이 가능합니다.
- **재사용**: 기존 플레어 패스 모션과 방향 조건 설계를 재사용해 신규 리소스 부담이 작습니다.

### 4. 보는 재미 (e스포츠 · 콘텐츠)
- 힐 · 노룩 원터치 골은 FSL 하이라이트와 스트리밍 클립으로 소비되기 좋은 장면이라, 경쟁전 플레이를 넘어 콘텐츠 화제성까지 기대할 수 있습니다.`,
        contentEn: `### 1. Aligned with the Live-Ops Direction
- Developers have buffed under-used new traits, stating each trait must be a meaningful choice. Adding a 'link-up' route to a dribbling/finishing-heavy meta fits that direction.

### 2. Card & Event Value (Monetization)
- New traits are a core selling point of new classes and event rewards such as guaranteed new-trait player packs.
- Blind Linker creates fresh demand for playmaker cards (Özil, Xavi, Iniesta, Giroud types) and for short passing / vision stats.

### 3. Low Development & Balance Risk
- **No overlap**: it covers only the one-touch/flair space Commander excludes, and pairs with it ("short link → long switch").
- **Narrow trigger**: all four conditions are required, and five post-launch levers (angle, bonus, pressure distance, ball speed, zone) allow tuning.
- **Reuse**: existing flair animations and direction-based trigger design keep new asset cost low.

### 4. Spectacle (Esports & Content)
- Heel / no-look one-touch goals are highly clippable moments for FSL highlights and streams.`
      },
      {
        titleKo: '배운 점',
        titleEn: 'Lessons Learned',
        tocKo: '배운 점',
        tocEn: 'Lessons',
        contentKo: `### 1. 만들기 전에 있는 것부터 전수 조사
- 처음에는 '연계 특성이 없다'고 가정했지만, 17종을 모두 확인하며 커맨더의 존재와 공식 제한 문구를 찾았습니다. 주장의 범위를 '짧은 원터치 연계'로 좁히자 오히려 차별점이 더 선명해졌습니다.

### 2. 아이디어는 데이터로, 디자인은 기존 문법으로
- 사용률 데이터가 '왜 지금 필요한가'를 설득했고, 아이콘은 새로운 은유보다 공식 패스 아이콘의 문법(공 + 궤적)을 따를 때 '원래 게임에 있던 특성'처럼 보였습니다.`,
        contentEn: `### 1. Audit What Exists Before Designing
- I first assumed no link-up trait existed; auditing all 17 surfaced Commander and its official limitation. Narrowing the claim to short one-touch link-up made the differentiation sharper.

### 2. Data for the Idea, Existing Grammar for the Design
- Usage data explained why the trait is needed now, and the icon looked native once it followed the official passing-icon grammar (ball + trajectory).`
      }
    ]
  }
];
