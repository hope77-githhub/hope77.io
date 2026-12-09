const t=`<svg viewBox="0 0 1024 672" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="dqg-checks-ko-title dqg-checks-ko-desc">
<title id="dqg-checks-ko-title">품질 검사 단계 (FC Online 매치 상세 데이터 적용)</title>
<desc id="dqg-checks-ko-desc">FC Online 매치 상세 데이터가 완전성 · 유효성, 요약과 상세의 정합성, 값 사이 관계의 정합성, 참가자 간 일관성의 네 단계 검사를 차례로 거쳐 Pass / Fail 품질 리포트와 장면 · 좌표 확인으로 이어지는 구조.</desc>
<defs>
<marker id="dqg-checks-ko-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#475569"/></marker>
<marker id="dqg-checks-ko-arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#0052ff"/></marker>
<marker id="dqg-checks-ko-arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#047857"/></marker>
<marker id="dqg-checks-ko-arrow-green" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#0b8a4f"/></marker>
</defs>
<rect width="100%" height="100%" fill="#fafafa"/>
<line x1="512" y1="104" x2="512" y2="144" stroke="#0b8a4f" stroke-width="1.3" marker-end="url(#dqg-checks-ko-arrow-green)"/>
<line x1="512" y1="464" x2="512" y2="504" stroke="#475569" stroke-width="1.2" marker-end="url(#dqg-checks-ko-arrow)"/>
<rect x="40" y="144" width="944" height="320" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
<line x1="40" y1="224" x2="984" y2="224" stroke="rgba(30,41,59,0.12)" stroke-width="1"/>
<line x1="40" y1="304" x2="984" y2="304" stroke="rgba(30,41,59,0.12)" stroke-width="1"/>
<line x1="40" y1="384" x2="984" y2="384" stroke="rgba(30,41,59,0.12)" stroke-width="1"/>
<rect x="40" y="224" width="944" height="80" fill="rgba(0,82,255,0.07)" stroke="#0052ff" stroke-width="1.6"/>
<rect x="56" y="168" width="20" height="12" rx="2" fill="transparent" stroke="rgba(30,41,59,0.4)" stroke-width="0.8"/>
<text x="66.0" y="177" fill="#1e293b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">01</text>
<text x="92" y="178" fill="#1e293b" font-size="14" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">완전성 · 유효성</text>
<text x="92" y="198" fill="#475569" font-size="12" font-weight="400" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">있어야 할 값이 올바른 모양으로 있는가</text>
<text x="344" y="178" fill="#1e293b" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">필수 값 누락 없음</text>
<text x="344" y="196" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="start">goalTime · x · y · type · result · spId</text>
<text x="596" y="178" fill="#1e293b" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">허용 코드 · 타입</text>
<text x="596" y="196" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="start">type 1~12 · result 1~3</text>
<text x="816" y="178" fill="#1e293b" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">좌표 0~1 범위</text>
<text x="816" y="196" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="start">x · y · assistX · assistY</text>
<rect x="56" y="248" width="20" height="12" rx="2" fill="transparent" stroke="rgba(0,82,255,0.5)" stroke-width="0.8"/>
<text x="66.0" y="257" fill="#0052ff" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">02</text>
<text x="92" y="258" fill="#0052ff" font-size="14" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">정합성 · 요약 ↔ 상세</text>
<text x="92" y="278" fill="#475569" font-size="12" font-weight="400" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">합계와 내역이 맞는가</text>
<text x="344" y="258" fill="#1e293b" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">슈팅 합계 = 슈팅 내역 수</text>
<text x="344" y="276" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="start">shootTotal = shootDetail count</text>
<text x="596" y="258" fill="#1e293b" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">골 합계 = 골로 끝난 슈팅 수</text>
<text x="596" y="276" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="start">goalTotal = shots with result: 3</text>
<rect x="56" y="328" width="20" height="12" rx="2" fill="transparent" stroke="rgba(30,41,59,0.4)" stroke-width="0.8"/>
<text x="66.0" y="337" fill="#1e293b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">03</text>
<text x="92" y="338" fill="#1e293b" font-size="14" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">정합성 · 값 사이 관계</text>
<text x="92" y="358" fill="#475569" font-size="12" font-weight="400" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">말이 되는 숫자인가</text>
<text x="344" y="338" fill="#1e293b" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">성공 ≤ 시도</text>
<text x="344" y="356" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="start">passSuccess ≤ passTry</text>
<text x="596" y="338" fill="#1e293b" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">어시스트 ↔ 선수 ID</text>
<text x="596" y="356" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="start">assist: false → assistSpId = -1</text>
<rect x="56" y="408" width="20" height="12" rx="2" fill="transparent" stroke="rgba(30,41,59,0.4)" stroke-width="0.8"/>
<text x="66.0" y="417" fill="#1e293b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">04</text>
<text x="92" y="418" fill="#1e293b" font-size="14" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">일관성 · 참가자 간</text>
<text x="92" y="438" fill="#475569" font-size="12" font-weight="400" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">양쪽 참가자의 기록이 서로 맞는가</text>
<text x="344" y="418" fill="#1e293b" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">점유율 합 100</text>
<text x="344" y="436" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="start">possession sums to 100</text>
<text x="596" y="418" fill="#1e293b" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">골 수 ↔ 승패</text>
<text x="596" y="436" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="start">goals ↔ matchResult</text>
<rect x="272" y="40" width="480" height="64" rx="6" fill="#fafafa"/>
<rect x="272" y="40" width="480" height="64" rx="6" fill="#e5f6ec" stroke="#0b8a4f" stroke-width="1"/>
<rect x="280" y="48" width="24" height="12" rx="2" fill="transparent" stroke="rgba(11,138,79,0.45)" stroke-width="0.8"/>
<text x="292" y="57" fill="#097c47" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">API</text>
<text x="512" y="76" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">FC Online 매치 상세 데이터</text>
<text x="512" y="92" fill="#097c47" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">matchInfo[]: matchDetail · shoot · shootDetail[] · pass · defence · player[]</text>
<rect x="368" y="504" width="288" height="64" rx="6" fill="#fafafa"/>
<rect x="368" y="504" width="288" height="64" rx="6" fill="#f0ebff" stroke="#6236e8" stroke-width="1"/>
<rect x="376" y="512" width="40" height="12" rx="2" fill="transparent" stroke="rgba(98,54,232,0.45)" stroke-width="0.8"/>
<text x="396.0" y="521" fill="#6236e8" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">REPORT</text>
<text x="512" y="534" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle"><tspan fill="#097c47">Pass</tspan> / <tspan fill="#c92a2a">Fail</tspan> 품질 리포트</text>
<text x="512" y="552" fill="#6236e8" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">+ 장면 · 좌표 확인</text>
<line x1="40" y1="600" x2="984" y2="600" stroke="rgba(30,41,59,0.1)" stroke-width="0.8"/>
<text x="40" y="628" fill="#475569" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">범례</text>
<rect x="88" y="619" width="14" height="10" rx="2" fill="#e5f6ec" stroke="#0b8a4f" stroke-width="1"/>
<text x="108" y="628" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">입력 데이터</text>
<rect x="200" y="619" width="14" height="10" rx="2" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
<text x="220" y="628" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">검사 단계</text>
<rect x="300" y="619" width="14" height="10" rx="2" fill="#eaf0ff" stroke="#0052ff" stroke-width="1.6"/>
<text x="320" y="628" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">핵심 단계</text>
<rect x="400" y="619" width="14" height="10" rx="2" fill="#f0ebff" stroke="#6236e8" stroke-width="1"/>
<text x="420" y="628" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">결과</text>
</svg>
`;export{t as default};
