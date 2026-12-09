const t=`<svg viewBox="0 0 1008 576" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="dqg-architecture-ko-title dqg-architecture-ko-desc">
<title id="dqg-architecture-ko-title">데이터 품질 가드 시스템 구조</title>
<desc id="dqg-architecture-ko-desc">FC Online 매치 상세 데이터와 메타데이터를 품질 검사 실행기가 명세 · 규칙 모듈의 기준값으로 검사하고, 유사도 매칭과 시간 동기화를 거쳐 품질 리포트, 피치 시각화, 문제 장면 재생, 품질 추세 탭으로 보내는 구조.</desc>
<defs>
<marker id="dqg-architecture-ko-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#475569"/></marker>
<marker id="dqg-architecture-ko-arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#0052ff"/></marker>
<marker id="dqg-architecture-ko-arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#047857"/></marker>
</defs>
<rect width="100%" height="100%" fill="#fafafa"/>
<rect x="40" y="40" width="200" height="440" rx="8" fill="rgba(30,41,59,0.02)" stroke="rgba(30,41,59,0.1)" stroke-width="0.8"/>
<rect x="52" y="44" width="32" height="16" rx="2" fill="#fafafa"/>
<text x="68" y="56" fill="#64748b" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">입력</text>
<rect x="288" y="40" width="408" height="440" rx="8" fill="rgba(30,41,59,0.02)" stroke="rgba(30,41,59,0.1)" stroke-width="0.8"/>
<rect x="300" y="44" width="152" height="16" rx="2" fill="#fafafa"/>
<text x="376" y="56" fill="#64748b" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">FastAPI 품질 검사 엔진</text>
<rect x="744" y="40" width="224" height="440" rx="8" fill="rgba(30,41,59,0.02)" stroke="rgba(30,41,59,0.1)" stroke-width="0.8"/>
<rect x="756" y="44" width="176" height="16" rx="2" fill="#fafafa"/>
<text x="844" y="56" fill="#64748b" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">React 대시보드 (탭 확장형)</text>
<line x1="220" y1="112" x2="516" y2="112" stroke="#475569" stroke-width="1.2" marker-end="url(#dqg-architecture-ko-arrow)"/>
<line x1="220" y1="204" x2="308" y2="204" stroke="#475569" stroke-width="1.2" marker-end="url(#dqg-architecture-ko-arrow)"/>
<path d="M 220,320 H 256 Q 264,320 264,312 V 236 Q 264,228 272,228 H 308" fill="none" stroke="#475569" stroke-width="1.2" marker-end="url(#dqg-architecture-ko-arrow)"/>
<line x1="388" y1="288" x2="388" y2="248" stroke="#475569" stroke-width="1.2" marker-end="url(#dqg-architecture-ko-arrow)"/>
<path d="M 468,200 H 548 Q 556,200 556,192 V 144" fill="none" stroke="#475569" stroke-width="1.2" marker-end="url(#dqg-architecture-ko-arrow)"/>
<line x1="468" y1="216" x2="764" y2="216" stroke="#475569" stroke-width="1.2" marker-end="url(#dqg-architecture-ko-arrow)"/>
<path d="M 468,232 H 628 Q 636,232 636,240 V 392" fill="none" stroke="#475569" stroke-width="1.2" marker-end="url(#dqg-architecture-ko-arrow)"/>
<line x1="220" y1="424" x2="516" y2="424" stroke="#475569" stroke-width="1.2" marker-end="url(#dqg-architecture-ko-arrow)"/>
<line x1="676" y1="112" x2="764" y2="112" stroke="#475569" stroke-width="1.2" marker-end="url(#dqg-architecture-ko-arrow)"/>
<line x1="676" y1="424" x2="764" y2="424" stroke="#475569" stroke-width="1.2" marker-end="url(#dqg-architecture-ko-arrow)"/>
<path d="M 924,112 H 940 Q 948,112 948,120 V 312 Q 948,320 940,320 H 924" fill="none" stroke="#475569" stroke-width="1.2" marker-end="url(#dqg-architecture-ko-arrow)"/>
<rect x="200" y="260" width="56" height="16" rx="2" fill="#fafafa"/>
<text x="228" y="272" fill="#64748b" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">ID 대조</text>
<rect x="396" y="260" width="44" height="16" rx="2" fill="#fafafa"/>
<text x="418" y="272" fill="#64748b" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">기준값</text>
<rect x="688" y="90" width="64" height="16" rx="2" fill="#fafafa"/>
<text x="720" y="102" fill="#64748b" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">새 문제만</text>
<rect x="704" y="194" width="32" height="16" rx="2" fill="#fafafa"/>
<text x="720" y="206" fill="#64748b" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">좌표</text>
<rect x="60" y="80" width="160" height="64" rx="6" fill="#fafafa"/>
<rect x="60" y="80" width="160" height="64" rx="6" fill="rgba(30,41,59,0.05)" stroke="#475569" stroke-width="1"/>
<rect x="68" y="88" width="28" height="12" rx="2" fill="transparent" stroke="rgba(71,85,105,0.50)" stroke-width="0.8"/>
<text x="82" y="97" fill="#475569" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">LIST</text>
<text x="140" y="116" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">기존 이슈 목록</text>
<text x="140" y="132" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">known-issue list</text>
<rect x="60" y="184" width="160" height="64" rx="6" fill="#fafafa"/>
<rect x="60" y="184" width="160" height="64" rx="6" fill="rgba(71,85,105,0.10)" stroke="#64748b" stroke-width="1"/>
<rect x="68" y="192" width="24" height="12" rx="2" fill="transparent" stroke="rgba(100,116,139,0.40)" stroke-width="0.8"/>
<text x="80" y="201" fill="#64748b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">API</text>
<text x="140" y="220" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">매치 상세 데이터</text>
<text x="140" y="236" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">FC Online match-detail</text>
<rect x="60" y="288" width="160" height="64" rx="6" fill="#fafafa"/>
<rect x="60" y="288" width="160" height="64" rx="6" fill="rgba(30,41,59,0.05)" stroke="#475569" stroke-width="1"/>
<rect x="68" y="296" width="28" height="12" rx="2" fill="transparent" stroke="rgba(71,85,105,0.50)" stroke-width="0.8"/>
<text x="82" y="305" fill="#475569" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">META</text>
<text x="140" y="324" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">메타데이터</text>
<text x="140" y="340" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">spid · season · matchtype</text>
<rect x="60" y="392" width="160" height="64" rx="6" fill="#fafafa"/>
<rect x="60" y="392" width="160" height="64" rx="6" fill="rgba(71,85,105,0.10)" stroke="#64748b" stroke-width="1"/>
<rect x="68" y="400" width="36" height="12" rx="2" fill="transparent" stroke="rgba(100,116,139,0.40)" stroke-width="0.8"/>
<text x="86" y="409" fill="#64748b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">VIDEO</text>
<text x="140" y="428" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">경기 녹화 영상</text>
<text x="140" y="444" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">match recording</text>
<rect x="308" y="184" width="160" height="64" rx="6" fill="#fafafa"/>
<rect x="308" y="184" width="160" height="64" rx="6" fill="rgba(0,82,255,0.07)" stroke="#0052ff" stroke-width="1"/>
<rect x="316" y="192" width="36" height="12" rx="2" fill="transparent" stroke="rgba(0,82,255,0.5)" stroke-width="0.8"/>
<text x="334" y="201" fill="#0052ff" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CHECK</text>
<text x="388" y="220" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">품질 검사 실행기</text>
<text x="388" y="236" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">4 criteria · path lookup</text>
<rect x="308" y="288" width="160" height="64" rx="6" fill="#fafafa"/>
<rect x="308" y="288" width="160" height="64" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
<rect x="316" y="296" width="28" height="12" rx="2" fill="transparent" stroke="rgba(30,41,59,0.4)" stroke-width="0.8"/>
<text x="330" y="305" fill="#1e293b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">RULE</text>
<text x="388" y="324" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">명세 · 규칙 모듈</text>
<text x="388" y="340" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">YAML spec · 6 areas</text>
<rect x="516" y="80" width="160" height="64" rx="6" fill="#fafafa"/>
<rect x="516" y="80" width="160" height="64" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
<rect x="524" y="88" width="36" height="12" rx="2" fill="transparent" stroke="rgba(30,41,59,0.4)" stroke-width="0.8"/>
<text x="542" y="97" fill="#1e293b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">MATCH</text>
<text x="596" y="116" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">유사도 매칭</text>
<text x="596" y="132" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">new issues only</text>
<rect x="516" y="392" width="160" height="64" rx="6" fill="#fafafa"/>
<rect x="516" y="392" width="160" height="64" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
<rect x="524" y="400" width="28" height="12" rx="2" fill="transparent" stroke="rgba(30,41,59,0.4)" stroke-width="0.8"/>
<text x="538" y="409" fill="#1e293b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">SYNC</text>
<text x="596" y="428" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">시간 동기화</text>
<text x="596" y="444" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">goalTime ↔ video</text>
<rect x="764" y="80" width="160" height="64" rx="6" fill="#fafafa"/>
<rect x="764" y="80" width="160" height="64" rx="6" fill="rgba(30,41,59,0.03)" stroke="rgba(30,41,59,0.3)" stroke-width="1"/>
<rect x="772" y="88" width="40" height="12" rx="2" fill="transparent" stroke="rgba(30,41,59,0.22)" stroke-width="0.8"/>
<text x="792" y="97" fill="#64748b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">REPORT</text>
<text x="844" y="116" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">품질 리포트</text>
<text x="844" y="132" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">Pass / Fail</text>
<rect x="764" y="184" width="160" height="64" rx="6" fill="#fafafa"/>
<rect x="764" y="184" width="160" height="64" rx="6" fill="rgba(30,41,59,0.03)" stroke="rgba(30,41,59,0.3)" stroke-width="1"/>
<rect x="772" y="192" width="36" height="12" rx="2" fill="transparent" stroke="rgba(30,41,59,0.22)" stroke-width="0.8"/>
<text x="790" y="201" fill="#64748b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">PITCH</text>
<text x="844" y="220" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">피치 시각화</text>
<text x="844" y="236" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">2D / 3D</text>
<rect x="764" y="288" width="160" height="64" rx="6" fill="#fafafa"/>
<rect x="764" y="288" width="160" height="64" rx="6" fill="rgba(30,41,59,0.03)" stroke="rgba(30,41,59,0.3)" stroke-width="1"/>
<rect x="772" y="296" width="36" height="12" rx="2" fill="transparent" stroke="rgba(30,41,59,0.22)" stroke-width="0.8"/>
<text x="790" y="305" fill="#64748b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">TREND</text>
<text x="844" y="324" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">품질 추세 트래킹</text>
<rect x="764" y="392" width="160" height="64" rx="6" fill="#fafafa"/>
<rect x="764" y="392" width="160" height="64" rx="6" fill="rgba(30,41,59,0.03)" stroke="rgba(30,41,59,0.3)" stroke-width="1"/>
<rect x="772" y="400" width="36" height="12" rx="2" fill="transparent" stroke="rgba(30,41,59,0.22)" stroke-width="0.8"/>
<text x="790" y="409" fill="#64748b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">SCENE</text>
<text x="844" y="428" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">문제 장면 재생</text>
<text x="844" y="444" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">one-click replay</text>
<line x1="40" y1="504" x2="968" y2="504" stroke="rgba(30,41,59,0.1)" stroke-width="0.8"/>
<text x="40" y="532" fill="#475569" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">범례</text>
<rect x="88" y="523" width="14" height="10" rx="2" fill="rgba(0,82,255,0.07)" stroke="#0052ff" stroke-width="1"/>
<text x="108" y="532" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">핵심 검사</text>
<rect x="188" y="523" width="14" height="10" rx="2" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
<text x="208" y="532" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">처리 모듈</text>
<rect x="288" y="523" width="14" height="10" rx="2" fill="rgba(30,41,59,0.05)" stroke="#475569" stroke-width="1"/>
<text x="308" y="532" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">참조 데이터</text>
<rect x="400" y="523" width="14" height="10" rx="2" fill="rgba(71,85,105,0.10)" stroke="#64748b" stroke-width="1"/>
<text x="420" y="532" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">입력 데이터</text>
<rect x="512" y="523" width="14" height="10" rx="2" fill="rgba(30,41,59,0.03)" stroke="rgba(30,41,59,0.3)" stroke-width="1"/>
<text x="532" y="532" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">대시보드 탭</text>
</svg>
`;export{t as default};
