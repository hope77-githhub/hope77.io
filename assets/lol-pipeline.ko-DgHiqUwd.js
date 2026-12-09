const t=`<svg viewBox="0 0 1216 464" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="lol-pipeline-ko-title lol-pipeline-ko-desc">
<title id="lol-pipeline-ko-title">RTS (LoL) 팀 대화 연구 파이프라인</title>
<desc id="lol-pipeline-ko-desc">Riot API 게임 이벤트 로그와 Discord 봇으로 녹음해 텍스트로 바꾼 팀 음성을 보간으로 같은 시각에 맞추고, RoBERTa로 발화를 정보 공유 · 지시 · 수락으로 나눈 뒤, 대화 네트워크의 밀도 · 중심화를 경기 초반과 후반, 평상시와 결정적 교전으로 비교 · 검증하고 설문 · 인터뷰로 교차 확인해 결과를 낸 과정.</desc>
<defs>
<marker id="lol-pipeline-ko-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#475569"/></marker>
<marker id="lol-pipeline-ko-arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#0052ff"/></marker>
<marker id="lol-pipeline-ko-arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#047857"/></marker>
<marker id="lol-pipeline-ko-arrow-green" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#0b8a4f"/></marker>
</defs>
<rect width="100%" height="100%" fill="#fafafa"/>
<rect x="40" y="80" width="208" height="288" rx="8" fill="rgba(30,41,59,0.02)" stroke="rgba(11,138,79,0.35)" stroke-width="1"/>
<rect x="52" y="84" width="32" height="16" rx="2" fill="#fafafa"/>
<text x="68" y="96" fill="#097c47" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">수집</text>
<rect x="280" y="80" width="432" height="288" rx="8" fill="rgba(30,41,59,0.02)" stroke="rgba(30,41,59,0.1)" stroke-width="0.8"/>
<rect x="292" y="84" width="80" height="16" rx="2" fill="#fafafa"/>
<text x="332" y="96" fill="#64748b" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">정렬 · 분류</text>
<rect x="744" y="80" width="432" height="288" rx="8" fill="rgba(30,41,59,0.02)" stroke="rgba(30,41,59,0.1)" stroke-width="0.8"/>
<rect x="756" y="84" width="80" height="16" rx="2" fill="#fafafa"/>
<text x="796" y="96" fill="#64748b" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">분석 · 검증</text>
<line x1="232" y1="160" x2="296" y2="160" stroke="#0b8a4f" stroke-width="1.3" marker-end="url(#lol-pipeline-ko-arrow-green)"/>
<path d="M 232,304 H 376 Q 384,304 384,296 V 208" fill="none" stroke="#0b8a4f" stroke-width="1.3" marker-end="url(#lol-pipeline-ko-arrow-green)"/>
<line x1="472" y1="160" x2="520" y2="160" stroke="#0052ff" stroke-width="1.3" marker-end="url(#lol-pipeline-ko-arrow-accent)"/>
<line x1="696" y1="160" x2="760" y2="160" stroke="#475569" stroke-width="1.2" marker-end="url(#lol-pipeline-ko-arrow)"/>
<line x1="936" y1="160" x2="984" y2="160" stroke="#475569" stroke-width="1.2" marker-end="url(#lol-pipeline-ko-arrow)"/>
<line x1="848" y1="208" x2="848" y2="256" stroke="#475569" stroke-width="1.2" marker-end="url(#lol-pipeline-ko-arrow)"/>
<line x1="1072" y1="208" x2="1072" y2="256" stroke="#475569" stroke-width="1.2" marker-end="url(#lol-pipeline-ko-arrow)"/>
<line x1="936" y1="304" x2="984" y2="304" stroke="#475569" stroke-width="1.2" marker-end="url(#lol-pipeline-ko-arrow)"/>
<rect x="856" y="224" width="108" height="16" rx="2" fill="#fafafa"/>
<text x="910" y="236" fill="#c92a2a" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">Pro B 이상 패턴</text>
<rect x="56" y="112" width="176" height="96" rx="6" fill="#fafafa"/>
<rect x="56" y="112" width="176" height="96" rx="6" fill="#e5f6ec" stroke="#0b8a4f" stroke-width="1"/>
<rect x="64" y="120" width="24" height="12" rx="2" fill="transparent" stroke="rgba(11,138,79,0.45)" stroke-width="0.8"/>
<text x="76" y="129" fill="#097c47" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">LOG</text>
<text x="144" y="156" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">게임 이벤트 로그</text>
<text x="144" y="174" fill="#097c47" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">밀리초 시각 · 누락 0%</text>
<text x="144" y="190" fill="#097c47" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">Riot API</text>
<rect x="56" y="256" width="176" height="96" rx="6" fill="#fafafa"/>
<rect x="56" y="256" width="176" height="96" rx="6" fill="#e5f6ec" stroke="#0b8a4f" stroke-width="1"/>
<rect x="64" y="264" width="36" height="12" rx="2" fill="transparent" stroke="rgba(11,138,79,0.45)" stroke-width="0.8"/>
<text x="82" y="273" fill="#097c47" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">VOICE</text>
<text x="144" y="300" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">음성 녹음 · 텍스트 변환</text>
<text x="144" y="318" fill="#097c47" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">5명 음성 → 발화 45,660개</text>
<text x="144" y="334" fill="#097c47" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">Discord bot · Whisper STT</text>
<rect x="296" y="112" width="176" height="96" rx="6" fill="#fafafa"/>
<rect x="296" y="112" width="176" height="96" rx="6" fill="#eaf0ff" stroke="#0052ff" stroke-width="1.6"/>
<rect x="304" y="120" width="20" height="12" rx="2" fill="transparent" stroke="rgba(0,82,255,0.45)" stroke-width="0.8"/>
<text x="314" y="129" fill="#0052ff" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">01</text>
<text x="384" y="156" fill="#0052ff" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">시각 맞추기 (보간)</text>
<text x="384" y="174" fill="#0052ff" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">오차 50ms 미만</text>
<text x="384" y="190" fill="#0052ff" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">Unix time · spline/linear</text>
<rect x="520" y="112" width="176" height="96" rx="6" fill="#fafafa"/>
<rect x="520" y="112" width="176" height="96" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
<rect x="528" y="120" width="20" height="12" rx="2" fill="transparent" stroke="rgba(30,41,59,0.4)" stroke-width="0.8"/>
<text x="538" y="129" fill="#1e293b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">02</text>
<text x="608" y="156" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">발화 의도 분류</text>
<text x="608" y="174" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">말의 역할 세 가지</text>
<text x="608" y="190" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">RoBERTa</text>
<rect x="520" y="256" width="176" height="96" rx="6" fill="#fafafa"/>
<rect x="520" y="256" width="176" height="96" rx="6" fill="rgba(30,41,59,0.02)" stroke="rgba(30,41,59,0.3)" stroke-width="1" stroke-dasharray="4,3"/>
<rect x="528" y="264" width="44" height="12" rx="2" fill="transparent" stroke="rgba(30,41,59,0.25)" stroke-width="0.8"/>
<text x="550" y="273" fill="#64748b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">EXAMPLE</text>
<text x="608" y="300" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle"><tspan fill="#1e293b" font-weight="600">정보 공유</tspan> “용 30초 전”</text>
<text x="608" y="317" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle"><tspan fill="#1e293b" font-weight="600">지시</tspan> “원딜 먼저 물어”</text>
<text x="608" y="334" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle"><tspan fill="#1e293b" font-weight="600">수락</tspan> “내가 들어갈게”</text>
<rect x="760" y="112" width="176" height="96" rx="6" fill="#fafafa"/>
<rect x="760" y="112" width="176" height="96" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
<rect x="768" y="120" width="20" height="12" rx="2" fill="transparent" stroke="rgba(30,41,59,0.4)" stroke-width="0.8"/>
<text x="778" y="129" fill="#1e293b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">03</text>
<text x="848" y="148" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">대화 네트워크 지도</text>
<text x="848" y="166" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">선수는 점, 말은 선</text>
<text x="848" y="183" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">밀도 · 중심화</text>
<text x="848" y="199" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">NetworkX · time windows</text>
<rect x="984" y="112" width="176" height="96" rx="6" fill="#fafafa"/>
<rect x="984" y="112" width="176" height="96" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
<rect x="992" y="120" width="20" height="12" rx="2" fill="transparent" stroke="rgba(30,41,59,0.4)" stroke-width="0.8"/>
<text x="1002" y="129" fill="#1e293b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">04</text>
<text x="1072" y="148" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">맥락별 비교 · 가설 검증</text>
<text x="1072" y="166" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">초반 vs 후반 (14분)</text>
<text x="1072" y="183" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">평상시 vs 결정적 교전</text>
<text x="1072" y="199" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">multivariate · p &lt; .001</text>
<rect x="760" y="256" width="176" height="96" rx="6" fill="#fafafa"/>
<rect x="760" y="256" width="176" height="96" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
<rect x="768" y="264" width="20" height="12" rx="2" fill="transparent" stroke="rgba(30,41,59,0.4)" stroke-width="0.8"/>
<text x="778" y="273" fill="#1e293b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">05</text>
<text x="848" y="292" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">교차 검증 (혼합 연구)</text>
<text x="848" y="310" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">선수 설문 · 코칭 인터뷰</text>
<text x="848" y="327" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">화자 독점 · 피드백 부재</text>
<text x="848" y="343" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">survey p &lt; .05</text>
<rect x="984" y="256" width="176" height="96" rx="6" fill="#fafafa"/>
<rect x="984" y="256" width="176" height="96" rx="6" fill="#f0ebff" stroke="#6236e8" stroke-width="1"/>
<rect x="992" y="264" width="36" height="12" rx="2" fill="transparent" stroke="rgba(98,54,232,0.45)" stroke-width="0.8"/>
<text x="1010" y="273" fill="#6236e8" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">PAPER</text>
<text x="1072" y="292" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">연구 결과</text>
<text x="1072" y="310" fill="#6236e8" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">결정적 순간: 지시 → 수락</text>
<text x="1072" y="327" fill="#6236e8" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">참여는 더 고르게 퍼짐</text>
<text x="1072" y="343" fill="#6236e8" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">arXiv:2512.20116</text>
<text x="296" y="64" fill="#0052ff" font-size="14" font-style="italic" font-family="'Instrument Serif', 'Noto Serif', 'Noto Serif KR', serif" text-anchor="start">기록 시각 기준이 서로 달라, 같은 순간을 맞추는 것부터 어려웠다</text>
<line x1="40" y1="392" x2="1176" y2="392" stroke="rgba(30,41,59,0.1)" stroke-width="0.8"/>
<text x="40" y="420" fill="#475569" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">범례</text>
<rect x="88" y="411" width="14" height="10" rx="2" fill="#e5f6ec" stroke="#0b8a4f" stroke-width="1"/>
<text x="108" y="420" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">수집 데이터</text>
<rect x="200" y="411" width="14" height="10" rx="2" fill="#eaf0ff" stroke="#0052ff" stroke-width="1.6"/>
<text x="220" y="420" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">핵심 단계</text>
<rect x="300" y="411" width="14" height="10" rx="2" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
<text x="320" y="420" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">분석 단계</text>
<rect x="400" y="411" width="14" height="10" rx="2" fill="rgba(30,41,59,0.02)" stroke="rgba(30,41,59,0.3)" stroke-width="1" stroke-dasharray="4,3"/>
<text x="420" y="420" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">예시</text>
<rect x="468" y="411" width="14" height="10" rx="2" fill="#f0ebff" stroke="#6236e8" stroke-width="1"/>
<text x="488" y="420" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">연구 결과</text>
<line x1="568" y1="416" x2="596" y2="416" stroke="#475569" stroke-width="1.2" marker-end="url(#lol-pipeline-ko-arrow)"/>
<text x="604" y="420" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">데이터 흐름</text>
</svg>
`;export{t as default};
