const t=`<svg viewBox="0 0 1088 672" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="dqg-checks-en-title dqg-checks-en-desc">
<title id="dqg-checks-en-title">Quality Check Layers (Applied to FC Online Match Detail)</title>
<desc id="dqg-checks-en-desc">FC Online match detail data passes four check layers in turn (completeness and validity, summary-to-detail consistency, consistency of relations between values, and cross-participant agreement) and ends in a pass / fail quality report with scene and coordinate checks.</desc>
<defs>
<marker id="dqg-checks-en-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#475569"/></marker>
<marker id="dqg-checks-en-arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#0052ff"/></marker>
<marker id="dqg-checks-en-arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#047857"/></marker>
<marker id="dqg-checks-en-arrow-green" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#0b8a4f"/></marker>
</defs>
<rect width="100%" height="100%" fill="#fafafa"/>
<line x1="544" y1="104" x2="544" y2="144" stroke="#0b8a4f" stroke-width="1.3" marker-end="url(#dqg-checks-en-arrow-green)"/>
<line x1="544" y1="464" x2="544" y2="504" stroke="#475569" stroke-width="1.2" marker-end="url(#dqg-checks-en-arrow)"/>
<rect x="40" y="144" width="1008" height="320" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
<line x1="40" y1="224" x2="1048" y2="224" stroke="rgba(30,41,59,0.12)" stroke-width="1"/>
<line x1="40" y1="304" x2="1048" y2="304" stroke="rgba(30,41,59,0.12)" stroke-width="1"/>
<line x1="40" y1="384" x2="1048" y2="384" stroke="rgba(30,41,59,0.12)" stroke-width="1"/>
<rect x="40" y="224" width="1008" height="80" fill="rgba(0,82,255,0.07)" stroke="#0052ff" stroke-width="1.6"/>
<rect x="56" y="168" width="20" height="12" rx="2" fill="transparent" stroke="rgba(30,41,59,0.4)" stroke-width="0.8"/>
<text x="66.0" y="177" fill="#1e293b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">01</text>
<text x="92" y="178" fill="#1e293b" font-size="14" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">Completeness · Validity</text>
<text x="92" y="198" fill="#475569" font-size="12" font-weight="400" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">Is each value present and well-formed?</text>
<text x="392" y="178" fill="#1e293b" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">No required value missing</text>
<text x="392" y="196" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="start">goalTime · x · y · type · result · spId</text>
<text x="644" y="178" fill="#1e293b" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">Allowed codes · types</text>
<text x="644" y="196" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="start">type 1–12 · result 1–3</text>
<text x="864" y="178" fill="#1e293b" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">Coordinates within 0–1</text>
<text x="864" y="196" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="start">x · y · assistX · assistY</text>
<rect x="56" y="248" width="20" height="12" rx="2" fill="transparent" stroke="rgba(0,82,255,0.5)" stroke-width="0.8"/>
<text x="66.0" y="257" fill="#0052ff" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">02</text>
<text x="92" y="258" fill="#0052ff" font-size="14" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">Consistency · Summary ↔ Detail</text>
<text x="92" y="278" fill="#475569" font-size="12" font-weight="400" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">Do totals match line items?</text>
<text x="392" y="258" fill="#1e293b" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">Shot total = shot line items</text>
<text x="392" y="276" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="start">shootTotal = shootDetail count</text>
<text x="644" y="258" fill="#1e293b" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">Goal total = goal shots</text>
<text x="644" y="276" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="start">goalTotal = shots with result: 3</text>
<rect x="56" y="328" width="20" height="12" rx="2" fill="transparent" stroke="rgba(30,41,59,0.4)" stroke-width="0.8"/>
<text x="66.0" y="337" fill="#1e293b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">03</text>
<text x="92" y="338" fill="#1e293b" font-size="14" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">Consistency · Relations</text>
<text x="92" y="358" fill="#475569" font-size="12" font-weight="400" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">Do the numbers make sense?</text>
<text x="392" y="338" fill="#1e293b" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">Success ≤ attempt</text>
<text x="392" y="356" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="start">passSuccess ≤ passTry</text>
<text x="644" y="338" fill="#1e293b" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">Assist ↔ player ID</text>
<text x="644" y="356" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="start">assist: false → assistSpId = -1</text>
<rect x="56" y="408" width="20" height="12" rx="2" fill="transparent" stroke="rgba(30,41,59,0.4)" stroke-width="0.8"/>
<text x="66.0" y="417" fill="#1e293b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">04</text>
<text x="92" y="418" fill="#1e293b" font-size="14" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">Agreement · Cross-participant</text>
<text x="92" y="438" fill="#475569" font-size="12" font-weight="400" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">Do both participants agree?</text>
<text x="392" y="418" fill="#1e293b" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">Possession sums to 100</text>
<text x="392" y="436" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="start">both participants&#x27; possession</text>
<text x="644" y="418" fill="#1e293b" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="start">Goals ↔ win / loss</text>
<text x="644" y="436" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="start">goals ↔ matchResult</text>
<rect x="304" y="40" width="480" height="64" rx="6" fill="#fafafa"/>
<rect x="304" y="40" width="480" height="64" rx="6" fill="#e5f6ec" stroke="#0b8a4f" stroke-width="1"/>
<rect x="312" y="48" width="24" height="12" rx="2" fill="transparent" stroke="rgba(11,138,79,0.45)" stroke-width="0.8"/>
<text x="324" y="57" fill="#097c47" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">API</text>
<text x="544" y="76" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">FC Online match detail data</text>
<text x="544" y="92" fill="#097c47" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">matchInfo[]: matchDetail · shoot · shootDetail[] · pass · defence · player[]</text>
<rect x="384" y="504" width="320" height="64" rx="6" fill="#fafafa"/>
<rect x="384" y="504" width="320" height="64" rx="6" fill="#f0ebff" stroke="#6236e8" stroke-width="1"/>
<rect x="392" y="512" width="40" height="12" rx="2" fill="transparent" stroke="rgba(98,54,232,0.45)" stroke-width="0.8"/>
<text x="412.0" y="521" fill="#6236e8" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">REPORT</text>
<text x="544" y="534" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle"><tspan fill="#097c47">Pass</tspan> / <tspan fill="#c92a2a">fail</tspan> quality report</text>
<text x="544" y="552" fill="#6236e8" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">+ scene · coordinate check</text>
<line x1="40" y1="600" x2="1048" y2="600" stroke="rgba(30,41,59,0.1)" stroke-width="0.8"/>
<text x="40" y="627" fill="#475569" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" letter-spacing="0.14em">LEGEND</text>
<rect x="88" y="619" width="14" height="10" rx="2" fill="#e5f6ec" stroke="#0b8a4f" stroke-width="1"/>
<text x="108" y="628" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">Input data</text>
<rect x="204" y="619" width="14" height="10" rx="2" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
<text x="224" y="628" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">Check layer</text>
<rect x="328" y="619" width="14" height="10" rx="2" fill="#eaf0ff" stroke="#0052ff" stroke-width="1.6"/>
<text x="348" y="628" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">Core layer</text>
<rect x="444" y="619" width="14" height="10" rx="2" fill="#f0ebff" stroke="#6236e8" stroke-width="1"/>
<text x="464" y="628" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">Result</text>
</svg>
`;export{t as default};
