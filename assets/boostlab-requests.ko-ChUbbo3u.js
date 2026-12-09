const t=`<svg viewBox="0 0 960 712" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="boostlab-requests-ko-title boostlab-requests-ko-desc">
<title id="boostlab-requests-ko-title">BoostLab 요청 흐름</title>
<desc id="boostlab-requests-ko-desc">브라우저 요청은 ETag가 같으면 304로 끝나고, 다르면 FastAPI가 한 번만 계산해 둔 결과를 쓰며, 바깥 호출은 사람(IP)별 몫을 거쳐 넥슨 Open API와 데이터센터 · 상점 공개 정보로 가고, 배경 작업은 넥슨 데이터를 받고 켤 때 미리 계산하는 흐름.</desc>
<defs>
<marker id="boostlab-requests-ko-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#475569"/></marker>
<marker id="boostlab-requests-ko-arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#0052ff"/></marker>
<marker id="boostlab-requests-ko-arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#047857"/></marker>
<marker id="boostlab-requests-ko-arrow-green" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#0b8a4f"/></marker>
</defs>
<rect width="100%" height="100%" fill="#fafafa"/>
<line x1="520" y1="96" x2="520" y2="144" stroke="#0b8a4f" stroke-width="1.3" marker-end="url(#boostlab-requests-ko-arrow-green)"/>
<line x1="620" y1="192" x2="720" y2="192" stroke="#475569" stroke-width="1.2" marker-end="url(#boostlab-requests-ko-arrow)"/>
<line x1="520" y1="240" x2="520" y2="280" stroke="#475569" stroke-width="1.2" marker-end="url(#boostlab-requests-ko-arrow)"/>
<line x1="520" y1="360" x2="520" y2="400" stroke="#0052ff" stroke-width="1.3" marker-end="url(#boostlab-requests-ko-arrow-accent)"/>
<path d="M 488,480 V 504 Q 488,512 480,512 H 388 Q 380,512 380,520 V 544" fill="none" stroke="#475569" stroke-width="1.2" marker-end="url(#boostlab-requests-ko-arrow)"/>
<path d="M 552,480 V 504 Q 552,512 560,512 H 652 Q 660,512 660,520 V 544" fill="none" stroke="#475569" stroke-width="1.2" marker-end="url(#boostlab-requests-ko-arrow)"/>
<line x1="296" y1="320" x2="420" y2="320" stroke="#475569" stroke-width="1" stroke-dasharray="4,3" marker-end="url(#boostlab-requests-ko-arrow)"/>
<path d="M 168,360 V 568 Q 168,576 176,576 H 280" fill="none" stroke="#475569" stroke-width="1" stroke-dasharray="4,3" marker-end="url(#boostlab-requests-ko-arrow)"/>
<rect x="528" y="112" width="152" height="16" rx="2" fill="#fafafa"/>
<text x="604" y="124" fill="#64748b" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">같은 요청은 하나로 묶기</text>
<rect x="654" y="170" width="32" height="16" rx="2" fill="#fafafa"/>
<text x="670" y="182" fill="#64748b" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">같음</text>
<rect x="528" y="252" width="32" height="16" rx="2" fill="#fafafa"/>
<text x="544" y="264" fill="#64748b" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">다름</text>
<rect x="306" y="298" width="104" height="16" rx="2" fill="#fafafa"/>
<text x="358" y="310" fill="#64748b" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">켤 때 미리 계산</text>
<rect x="420" y="40" width="200" height="56" rx="20" fill="#fafafa"/>
<rect x="420" y="40" width="200" height="56" rx="20" fill="#e5f6ec" stroke="#0b8a4f" stroke-width="1"/>
<text x="520" y="64" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">브라우저 · 탭 5개</text>
<text x="520" y="80" fill="#097c47" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">React + TypeScript</text>
<polygon points="520,144 620,192 520,240 420,192" fill="#fafafa"/>
<polygon points="520,144 620,192 520,240 420,192" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
<text x="520" y="196" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">ETag가 같은가?</text>
<rect x="720" y="164" width="200" height="56" rx="20" fill="#fafafa"/>
<rect x="720" y="164" width="200" height="56" rx="20" fill="#e5f6ec" stroke="#0b8a4f" stroke-width="1"/>
<text x="820" y="195" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">304 · 보낼 것 없음</text>
<rect x="420" y="280" width="200" height="80" rx="6" fill="#fafafa"/>
<rect x="420" y="280" width="200" height="80" rx="6" fill="#eaf0ff" stroke="#0052ff" stroke-width="1.6"/>
<rect x="428" y="288" width="20" height="12" rx="2" fill="transparent" stroke="rgba(0,82,255,0.45)" stroke-width="0.8"/>
<text x="438" y="297" fill="#0052ff" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">01</text>
<text x="520" y="316" fill="#0052ff" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">FastAPI · 한 번만 계산</text>
<text x="520" y="334" fill="#0052ff" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">결과 저장 + 미리 만든 응답</text>
<text x="520" y="350" fill="#0052ff" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">JSON · gzip · ETag</text>
<rect x="420" y="400" width="200" height="80" rx="6" fill="#fafafa"/>
<rect x="420" y="400" width="200" height="80" rx="6" fill="#ffeceb" stroke="#c92a2a" stroke-width="1"/>
<rect x="428" y="408" width="20" height="12" rx="2" fill="transparent" stroke="rgba(201,42,42,0.45)" stroke-width="0.8"/>
<text x="438" y="417" fill="#c92a2a" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">02</text>
<text x="520" y="436" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">사람(IP)별 호출 몫</text>
<text x="520" y="454" fill="#c92a2a" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">넘으면 429 + 다시 되는 시각</text>
<text x="520" y="470" fill="#c92a2a" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">rate limiting</text>
<rect x="40" y="280" width="256" height="80" rx="6" fill="#fafafa"/>
<rect x="40" y="280" width="256" height="80" rx="6" fill="rgba(30,41,59,0.02)" stroke="rgba(30,41,59,0.3)" stroke-width="1" stroke-dasharray="4,3"/>
<rect x="48" y="288" width="24" height="12" rx="2" fill="transparent" stroke="rgba(30,41,59,0.25)" stroke-width="0.8"/>
<text x="60" y="297" fill="#64748b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">JOB</text>
<text x="168" y="324" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">배경 작업</text>
<text x="168" y="342" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">랭커 하루 1번 · 30일 지난 데이터 정리</text>
<rect x="280" y="544" width="200" height="64" rx="6" fill="#fafafa"/>
<rect x="280" y="544" width="200" height="64" rx="6" fill="#f0ebff" stroke="#6236e8" stroke-width="1"/>
<rect x="288" y="552" width="24" height="12" rx="2" fill="transparent" stroke="rgba(98,54,232,0.45)" stroke-width="0.8"/>
<text x="300" y="561" fill="#6236e8" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">API</text>
<text x="380" y="580" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">넥슨 Open API</text>
<text x="380" y="596" fill="#6236e8" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">official match records</text>
<rect x="560" y="544" width="200" height="64" rx="6" fill="#fafafa"/>
<rect x="560" y="544" width="200" height="64" rx="6" fill="#f0ebff" stroke="#6236e8" stroke-width="1"/>
<rect x="568" y="552" width="24" height="12" rx="2" fill="transparent" stroke="rgba(98,54,232,0.45)" stroke-width="0.8"/>
<text x="580" y="561" fill="#6236e8" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">WEB</text>
<text x="660" y="580" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">데이터센터 · 상점 공개 정보</text>
<text x="660" y="596" fill="#6236e8" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">rankers · prices · shop</text>
<text x="644" y="325" fill="#0052ff" font-size="14" font-style="italic" font-family="'Instrument Serif', 'Noto Serif', 'Noto Serif KR', serif" text-anchor="start">동시에 처음 열어도 계산은 한 번</text>
<text x="644" y="445" fill="#c92a2a" font-size="14" font-style="italic" font-family="'Instrument Serif', 'Noto Serif', 'Noto Serif KR', serif" text-anchor="start">캐시에서 끝난 요청은 세지 않음</text>
<line x1="40" y1="640" x2="920" y2="640" stroke="rgba(30,41,59,0.1)" stroke-width="0.8"/>
<text x="40" y="668" fill="#475569" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">범례</text>
<rect x="88" y="659" width="20" height="10" rx="5" fill="#e5f6ec" stroke="#0b8a4f" stroke-width="1"/>
<text x="114" y="668" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">시작 · 끝</text>
<polygon points="204,658 212,664 204,670 196,664" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
<text x="218" y="668" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">판단</text>
<rect x="268" y="659" width="14" height="10" rx="2" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
<text x="288" y="668" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">처리 단계</text>
<rect x="368" y="659" width="14" height="10" rx="2" fill="#eaf0ff" stroke="#0052ff" stroke-width="1.6"/>
<text x="388" y="668" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">핵심 단계</text>
<rect x="468" y="659" width="14" height="10" rx="2" fill="#ffeceb" stroke="#c92a2a" stroke-width="1"/>
<text x="488" y="668" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">호출 제한</text>
<rect x="568" y="659" width="14" height="10" rx="2" fill="#f0ebff" stroke="#6236e8" stroke-width="1"/>
<text x="588" y="668" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">넥슨 데이터</text>
<line x1="680" y1="664" x2="708" y2="664" stroke="#475569" stroke-width="1.2" marker-end="url(#boostlab-requests-ko-arrow)"/>
<text x="716" y="668" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">요청 흐름</text>
<rect x="796" y="659" width="14" height="10" rx="2" fill="rgba(30,41,59,0.02)" stroke="rgba(30,41,59,0.3)" stroke-width="1" stroke-dasharray="4,3"/>
<line x1="816" y1="664" x2="844" y2="664" stroke="#475569" stroke-width="1" stroke-dasharray="4,3" marker-end="url(#boostlab-requests-ko-arrow)"/>
<text x="852" y="668" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">배경 작업</text>
</svg>
`;export{t as default};
