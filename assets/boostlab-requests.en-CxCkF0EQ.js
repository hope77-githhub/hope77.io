const e=`<svg viewBox="0 0 960 712" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="boostlab-requests-en-title boostlab-requests-en-desc">
<title id="boostlab-requests-en-title">BoostLab request flow</title>
<desc id="boostlab-requests-en-desc">A browser request ends with 304 when the ETag is the same; otherwise FastAPI uses results computed once, outside calls pass a per-person (IP) share on the way to the Nexon Open API and the public Data Center and shop pages, and background jobs fetch Nexon data and precompute on start-up.</desc>
<defs>
<marker id="boostlab-requests-en-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#475569"/></marker>
<marker id="boostlab-requests-en-arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#0052ff"/></marker>
<marker id="boostlab-requests-en-arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#047857"/></marker>
<marker id="boostlab-requests-en-arrow-green" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#0b8a4f"/></marker>
</defs>
<rect width="100%" height="100%" fill="#fafafa"/>
<line x1="520" y1="96" x2="520" y2="144" stroke="#0b8a4f" stroke-width="1.3" marker-end="url(#boostlab-requests-en-arrow-green)"/>
<line x1="620" y1="192" x2="720" y2="192" stroke="#475569" stroke-width="1.2" marker-end="url(#boostlab-requests-en-arrow)"/>
<line x1="520" y1="240" x2="520" y2="280" stroke="#475569" stroke-width="1.2" marker-end="url(#boostlab-requests-en-arrow)"/>
<line x1="520" y1="360" x2="520" y2="400" stroke="#0052ff" stroke-width="1.3" marker-end="url(#boostlab-requests-en-arrow-accent)"/>
<path d="M 488,480 V 504 Q 488,512 480,512 H 388 Q 380,512 380,520 V 544" fill="none" stroke="#475569" stroke-width="1.2" marker-end="url(#boostlab-requests-en-arrow)"/>
<path d="M 552,480 V 504 Q 552,512 560,512 H 652 Q 660,512 660,520 V 544" fill="none" stroke="#475569" stroke-width="1.2" marker-end="url(#boostlab-requests-en-arrow)"/>
<line x1="296" y1="320" x2="380" y2="320" stroke="#475569" stroke-width="1" stroke-dasharray="4,3" marker-end="url(#boostlab-requests-en-arrow)"/>
<path d="M 168,360 V 568 Q 168,576 176,576 H 280" fill="none" stroke="#475569" stroke-width="1" stroke-dasharray="4,3" marker-end="url(#boostlab-requests-en-arrow)"/>
<rect x="528" y="114" width="88" height="12" rx="2" fill="#fafafa"/>
<text x="572" y="123" fill="#64748b" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">REPEATS MERGED</text>
<rect x="654" y="174" width="32" height="12" rx="2" fill="#fafafa"/>
<text x="670" y="183" fill="#64748b" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">SAME</text>
<rect x="528" y="254" width="48" height="12" rx="2" fill="#fafafa"/>
<text x="552" y="263" fill="#64748b" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">CHANGED</text>
<rect x="304" y="302" width="68" height="12" rx="2" fill="#fafafa"/>
<text x="338" y="311" fill="#64748b" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">ON START-UP</text>
<rect x="420" y="40" width="200" height="56" rx="20" fill="#fafafa"/>
<rect x="420" y="40" width="200" height="56" rx="20" fill="#e5f6ec" stroke="#0b8a4f" stroke-width="1"/>
<text x="520" y="64" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">Browser · 5 tabs</text>
<text x="520" y="80" fill="#097c47" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">React + TypeScript</text>
<polygon points="520,144 620,192 520,240 420,192" fill="#fafafa"/>
<polygon points="520,144 620,192 520,240 420,192" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
<text x="520" y="196" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">Same ETag?</text>
<rect x="720" y="164" width="200" height="56" rx="20" fill="#fafafa"/>
<rect x="720" y="164" width="200" height="56" rx="20" fill="#e5f6ec" stroke="#0b8a4f" stroke-width="1"/>
<text x="820" y="195" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">304 · nothing to send</text>
<rect x="380" y="280" width="280" height="80" rx="6" fill="#fafafa"/>
<rect x="380" y="280" width="280" height="80" rx="6" fill="#eaf0ff" stroke="#0052ff" stroke-width="1.6"/>
<rect x="388" y="288" width="20" height="12" rx="2" fill="transparent" stroke="rgba(0,82,255,0.45)" stroke-width="0.8"/>
<text x="398" y="297" fill="#0052ff" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">01</text>
<text x="520" y="316" fill="#0052ff" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">FastAPI · compute once</text>
<text x="520" y="334" fill="#0052ff" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">stored results + pre-built responses</text>
<text x="520" y="350" fill="#0052ff" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">JSON · gzip · ETag</text>
<rect x="380" y="400" width="280" height="80" rx="6" fill="#fafafa"/>
<rect x="380" y="400" width="280" height="80" rx="6" fill="#ffeceb" stroke="#c92a2a" stroke-width="1"/>
<rect x="388" y="408" width="20" height="12" rx="2" fill="transparent" stroke="rgba(201,42,42,0.45)" stroke-width="0.8"/>
<text x="398" y="417" fill="#c92a2a" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">02</text>
<text x="520" y="436" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">Per-person (IP) share</text>
<text x="520" y="454" fill="#c92a2a" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">429 + retry time when over</text>
<text x="520" y="470" fill="#c92a2a" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">rate limiting</text>
<rect x="40" y="280" width="256" height="80" rx="6" fill="#fafafa"/>
<rect x="40" y="280" width="256" height="80" rx="6" fill="rgba(30,41,59,0.02)" stroke="rgba(30,41,59,0.3)" stroke-width="1" stroke-dasharray="4,3"/>
<rect x="48" y="288" width="24" height="12" rx="2" fill="transparent" stroke="rgba(30,41,59,0.25)" stroke-width="0.8"/>
<text x="60" y="297" fill="#64748b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">JOB</text>
<text x="168" y="316" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">Background jobs</text>
<text x="168" y="334" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">rankers daily</text>
<text x="168" y="351" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">purge data over 30 days</text>
<rect x="280" y="544" width="200" height="64" rx="6" fill="#fafafa"/>
<rect x="280" y="544" width="200" height="64" rx="6" fill="#f0ebff" stroke="#6236e8" stroke-width="1"/>
<rect x="288" y="552" width="24" height="12" rx="2" fill="transparent" stroke="rgba(98,54,232,0.45)" stroke-width="0.8"/>
<text x="300" y="561" fill="#6236e8" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">API</text>
<text x="380" y="580" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">Nexon Open API</text>
<text x="380" y="596" fill="#6236e8" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">official match records</text>
<rect x="560" y="544" width="200" height="64" rx="6" fill="#fafafa"/>
<rect x="560" y="544" width="200" height="64" rx="6" fill="#f0ebff" stroke="#6236e8" stroke-width="1"/>
<rect x="568" y="552" width="24" height="12" rx="2" fill="transparent" stroke="rgba(98,54,232,0.45)" stroke-width="0.8"/>
<text x="580" y="561" fill="#6236e8" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">WEB</text>
<text x="660" y="580" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">Public Data Center &amp; shop</text>
<text x="660" y="596" fill="#6236e8" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">rankers · prices · shop</text>
<text x="684" y="316" fill="#0052ff" font-size="14" font-style="italic" font-family="'Instrument Serif', 'Noto Serif', 'Noto Serif KR', serif" text-anchor="start">computed once, even if</text>
<text x="684" y="334" fill="#0052ff" font-size="14" font-style="italic" font-family="'Instrument Serif', 'Noto Serif', 'Noto Serif KR', serif" text-anchor="start">many open it at once</text>
<text x="684" y="445" fill="#c92a2a" font-size="14" font-style="italic" font-family="'Instrument Serif', 'Noto Serif', 'Noto Serif KR', serif" text-anchor="start">cache hits are not counted</text>
<line x1="40" y1="640" x2="920" y2="640" stroke="rgba(30,41,59,0.1)" stroke-width="0.8"/>
<text x="40" y="667" fill="#475569" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" letter-spacing="0.14em">LEGEND</text>
<rect x="88" y="659" width="20" height="10" rx="5" fill="#e5f6ec" stroke="#0b8a4f" stroke-width="1"/>
<text x="114" y="668" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">Start/end</text>
<polygon points="212,658 220,664 212,670 204,664" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
<text x="226" y="668" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">Decision</text>
<rect x="308" y="659" width="14" height="10" rx="2" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
<text x="328" y="668" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">Step</text>
<rect x="384" y="659" width="14" height="10" rx="2" fill="#eaf0ff" stroke="#0052ff" stroke-width="1.6"/>
<text x="404" y="668" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">Key step</text>
<rect x="488" y="659" width="14" height="10" rx="2" fill="#ffeceb" stroke="#c92a2a" stroke-width="1"/>
<text x="508" y="668" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">Rate limit</text>
<rect x="604" y="659" width="14" height="10" rx="2" fill="#f0ebff" stroke="#6236e8" stroke-width="1"/>
<text x="624" y="668" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">Nexon data</text>
<line x1="720" y1="664" x2="748" y2="664" stroke="#475569" stroke-width="1.2" marker-end="url(#boostlab-requests-en-arrow)"/>
<text x="756" y="668" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">Request flow</text>
<rect x="88" y="683" width="14" height="10" rx="2" fill="rgba(30,41,59,0.02)" stroke="rgba(30,41,59,0.3)" stroke-width="1" stroke-dasharray="4,3"/>
<line x1="108" y1="688" x2="136" y2="688" stroke="#475569" stroke-width="1" stroke-dasharray="4,3" marker-end="url(#boostlab-requests-en-arrow)"/>
<text x="144" y="692" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">Background job</text>
</svg>
`;export{e as default};
