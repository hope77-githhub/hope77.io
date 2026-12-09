const e=`<svg viewBox="0 0 1216 536" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="f1-architecture-en-title f1-architecture-en-desc">
<title id="f1-architecture-en-title">F1 Tool overall architecture</title>
<desc id="f1-architecture-en-desc">The server on my PC receives, decodes and records the data the F1 25 game sends; the radio director judges 73 situations and sends calls to the engineer radio and the web dashboard, while the TV overlay gets every packet the moment it arrives.</desc>
<defs>
<marker id="f1-architecture-en-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#475569"/></marker>
<marker id="f1-architecture-en-arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#0052ff"/></marker>
<marker id="f1-architecture-en-arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#047857"/></marker>
<marker id="f1-architecture-en-arrow-violet" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#6236e8"/></marker>
<marker id="f1-architecture-en-arrow-green" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#0b8a4f"/></marker>
<marker id="f1-architecture-en-arrow-gold" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#a86a00"/></marker>
</defs>
<rect width="100%" height="100%" fill="#fafafa"/>
<rect x="40" y="104" width="184" height="336" rx="8" fill="rgba(30,41,59,0.02)" stroke="rgba(11,138,79,0.35)" stroke-width="1"/>
<rect x="52" y="108" width="36" height="12" rx="2" fill="#fafafa"/>
<text x="70" y="117" fill="#097c47" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.14em">INPUT</text>
<rect x="272" y="104" width="576" height="336" rx="8" fill="rgba(30,41,59,0.02)" stroke="rgba(30,41,59,0.1)" stroke-width="0.8"/>
<rect x="284" y="108" width="128" height="12" rx="2" fill="#fafafa"/>
<text x="348" y="117" fill="#64748b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.14em">PYTHON SERVER ON MY PC</text>
<rect x="896" y="104" width="280" height="336" rx="8" fill="rgba(30,41,59,0.02)" stroke="rgba(98,54,232,0.35)" stroke-width="1"/>
<rect x="908" y="108" width="88" height="12" rx="2" fill="#fafafa"/>
<text x="952" y="117" fill="#6236e8" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.14em">SCREENS &amp; RADIO</text>
<line x1="204" y1="164" x2="296" y2="164" stroke="#0b8a4f" stroke-width="1.3" marker-end="url(#f1-architecture-en-arrow-green)"/>
<path d="M 204,280 H 240 Q 248,280 248,272 V 196 Q 248,188 256,188 H 296" fill="none" stroke="#475569" stroke-width="1" stroke-dasharray="4,3" marker-end="url(#f1-architecture-en-arrow)"/>
<line x1="368" y1="208" x2="368" y2="248" stroke="#475569" stroke-width="1.2" marker-end="url(#f1-architecture-en-arrow)"/>
<line x1="440" y1="280" x2="488" y2="280" stroke="#475569" stroke-width="1.2" marker-end="url(#f1-architecture-en-arrow)"/>
<line x1="560" y1="208" x2="560" y2="248" stroke="#a86a00" stroke-width="1.3" marker-end="url(#f1-architecture-en-arrow-gold)"/>
<line x1="560" y1="312" x2="560" y2="352" stroke="#475569" stroke-width="1.2" marker-end="url(#f1-architecture-en-arrow)"/>
<line x1="632" y1="384" x2="680" y2="384" stroke="#0052ff" stroke-width="1.3" marker-end="url(#f1-architecture-en-arrow-accent)"/>
<line x1="824" y1="384" x2="920" y2="384" stroke="#a86a00" stroke-width="1.3" marker-end="url(#f1-architecture-en-arrow-gold)"/>
<line x1="632" y1="280" x2="920" y2="280" stroke="#475569" stroke-width="1.2" marker-end="url(#f1-architecture-en-arrow)"/>
<path d="M 416,144 V 88 Q 416,80 424,80 H 1032 Q 1040,80 1040,88 V 144" fill="none" stroke="#0052ff" stroke-width="1.8" marker-end="url(#f1-architecture-en-arrow-accent)"/>
<path d="M 1064,384 H 1080 Q 1088,384 1088,376 V 184 Q 1088,176 1080,176 H 1064" fill="none" stroke="#6236e8" stroke-width="1.3" marker-end="url(#f1-architecture-en-arrow-violet)"/>
<rect x="668" y="62" width="120" height="12" rx="2" fill="#fafafa"/>
<text x="728" y="71" fill="#0052ff" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">FORWARDED ON ARRIVAL</text>
<rect x="742" y="262" width="68" height="12" rx="2" fill="#fafafa"/>
<text x="776" y="271" fill="#64748b" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">LIVE STREAM</text>
<rect x="856" y="366" width="32" height="12" rx="2" fill="#fafafa"/>
<text x="872" y="375" fill="#9a6100" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">PLAY</text>
<rect x="568" y="326" width="52" height="12" rx="2" fill="#fafafa"/>
<text x="594" y="335" fill="#64748b" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">SNAPSHOT</text>
<rect x="1096" y="274" width="64" height="12" rx="2" fill="#fafafa"/>
<text x="1128" y="283" fill="#6236e8" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">RADIO CARD</text>
<rect x="60" y="144" width="144" height="64" rx="6" fill="#fafafa"/>
<rect x="60" y="144" width="144" height="64" rx="6" fill="#e5f6ec" stroke="#0b8a4f" stroke-width="1"/>
<rect x="68" y="152" width="28" height="12" rx="2" fill="transparent" stroke="rgba(11,138,79,0.45)" stroke-width="0.8"/>
<text x="82" y="161" fill="#097c47" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GAME</text>
<text x="132" y="180" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">F1 25 game</text>
<text x="132" y="196" fill="#097c47" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">UDP :20777 · 60 Hz</text>
<rect x="60" y="248" width="144" height="64" rx="6" fill="#fafafa"/>
<rect x="60" y="248" width="144" height="64" rx="6" fill="rgba(30,41,59,0.02)" stroke="rgba(30,41,59,0.3)" stroke-width="1" stroke-dasharray="4,3"/>
<rect x="68" y="256" width="28" height="12" rx="2" fill="transparent" stroke="rgba(30,41,59,0.25)" stroke-width="0.8"/>
<text x="82" y="265" fill="#64748b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">FILE</text>
<text x="132" y="284" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">Replay file</text>
<text x="132" y="300" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">recorded runs</text>
<rect x="296" y="144" width="144" height="64" rx="6" fill="#fafafa"/>
<rect x="296" y="144" width="144" height="64" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
<rect x="304" y="152" width="20" height="12" rx="2" fill="transparent" stroke="rgba(30,41,59,0.4)" stroke-width="0.8"/>
<text x="314" y="161" fill="#1e293b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">01</text>
<text x="368" y="180" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">Receiver</text>
<text x="368" y="196" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">UDP listener</text>
<rect x="296" y="248" width="144" height="64" rx="6" fill="#fafafa"/>
<rect x="296" y="248" width="144" height="64" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
<rect x="304" y="256" width="20" height="12" rx="2" fill="transparent" stroke="rgba(30,41,59,0.4)" stroke-width="0.8"/>
<text x="314" y="265" fill="#1e293b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">02</text>
<text x="368" y="284" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">Decoder</text>
<text x="368" y="300" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">speed · gap · flags</text>
<rect x="488" y="144" width="144" height="64" rx="6" fill="#fafafa"/>
<rect x="488" y="144" width="144" height="64" rx="6" fill="#fff3d9" stroke="#a86a00" stroke-width="1"/>
<rect x="496" y="152" width="24" height="12" rx="2" fill="transparent" stroke="rgba(168,106,0,0.45)" stroke-width="0.8"/>
<text x="508" y="161" fill="#9a6100" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">MAP</text>
<text x="560" y="180" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">Corner maps</text>
<text x="560" y="196" fill="#9a6100" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">24 maps</text>
<rect x="488" y="248" width="144" height="64" rx="6" fill="#fafafa"/>
<rect x="488" y="248" width="144" height="64" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
<rect x="496" y="256" width="20" height="12" rx="2" fill="transparent" stroke="rgba(30,41,59,0.4)" stroke-width="0.8"/>
<text x="506" y="265" fill="#1e293b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">03</text>
<text x="560" y="284" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">Recorder</text>
<text x="560" y="300" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">laps · corners · tyres</text>
<rect x="488" y="352" width="144" height="64" rx="6" fill="#fafafa"/>
<rect x="488" y="352" width="144" height="64" rx="6" fill="#eaf0ff" stroke="#0052ff" stroke-width="1.6"/>
<rect x="496" y="360" width="20" height="12" rx="2" fill="transparent" stroke="rgba(0,82,255,0.45)" stroke-width="0.8"/>
<text x="506" y="369" fill="#0052ff" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">04</text>
<text x="560" y="388" fill="#0052ff" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">Radio director</text>
<text x="560" y="404" fill="#0052ff" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">73 situations</text>
<rect x="680" y="352" width="144" height="64" rx="6" fill="#fafafa"/>
<rect x="680" y="352" width="144" height="64" rx="6" fill="#fff3d9" stroke="#a86a00" stroke-width="1"/>
<rect x="688" y="360" width="20" height="12" rx="2" fill="transparent" stroke="rgba(168,106,0,0.45)" stroke-width="0.8"/>
<text x="698" y="369" fill="#9a6100" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">05</text>
<text x="752" y="388" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">Voice library</text>
<text x="752" y="404" fill="#9a6100" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">1,174 lines</text>
<rect x="920" y="144" width="144" height="64" rx="6" fill="#fafafa"/>
<rect x="920" y="144" width="144" height="64" rx="6" fill="#f0ebff" stroke="#6236e8" stroke-width="1"/>
<rect x="928" y="152" width="20" height="12" rx="2" fill="transparent" stroke="rgba(98,54,232,0.45)" stroke-width="0.8"/>
<text x="938" y="161" fill="#6236e8" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">TV</text>
<text x="992" y="180" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">TV overlay</text>
<text x="992" y="196" fill="#6236e8" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">UDP :20778</text>
<rect x="920" y="248" width="144" height="64" rx="6" fill="#fafafa"/>
<rect x="920" y="248" width="144" height="64" rx="6" fill="#f0ebff" stroke="#6236e8" stroke-width="1"/>
<rect x="928" y="256" width="24" height="12" rx="2" fill="transparent" stroke="rgba(98,54,232,0.45)" stroke-width="0.8"/>
<text x="940" y="265" fill="#6236e8" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">WEB</text>
<text x="992" y="284" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">Web dashboard</text>
<text x="992" y="300" fill="#6236e8" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">React · WebSocket</text>
<rect x="920" y="352" width="144" height="64" rx="6" fill="#fafafa"/>
<rect x="920" y="352" width="144" height="64" rx="6" fill="#f0ebff" stroke="#6236e8" stroke-width="1"/>
<rect x="928" y="360" width="36" height="12" rx="2" fill="transparent" stroke="rgba(98,54,232,0.45)" stroke-width="0.8"/>
<text x="946" y="369" fill="#6236e8" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">RADIO</text>
<text x="992" y="388" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">Engineer radio</text>
<text x="992" y="404" fill="#6236e8" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">chime · voice · text</text>
<line x1="40" y1="464" x2="1176" y2="464" stroke="rgba(30,41,59,0.1)" stroke-width="0.8"/>
<text x="40" y="491" fill="#475569" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" letter-spacing="0.14em">LEGEND</text>
<rect x="88" y="483" width="14" height="10" rx="2" fill="#eaf0ff" stroke="#0052ff" stroke-width="1.6"/>
<text x="108" y="492" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">Key decision</text>
<rect x="220" y="483" width="14" height="10" rx="2" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
<text x="240" y="492" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">Processing step</text>
<rect x="372" y="483" width="14" height="10" rx="2" fill="#fff3d9" stroke="#a86a00" stroke-width="1"/>
<text x="392" y="492" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">Stored data</text>
<rect x="496" y="483" width="14" height="10" rx="2" fill="#e5f6ec" stroke="#0b8a4f" stroke-width="1"/>
<text x="516" y="492" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">Game input</text>
<rect x="612" y="483" width="14" height="10" rx="2" fill="rgba(30,41,59,0.02)" stroke="rgba(30,41,59,0.3)" stroke-width="1" stroke-dasharray="4,3"/>
<text x="632" y="492" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">Optional input</text>
<rect x="760" y="483" width="14" height="10" rx="2" fill="#f0ebff" stroke="#6236e8" stroke-width="1"/>
<text x="780" y="492" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">What you see</text>
<line x1="892" y1="488" x2="920" y2="488" stroke="#0052ff" stroke-width="1.8" marker-end="url(#f1-architecture-en-arrow-accent)"/>
<text x="928" y="492" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">Sent on arrival</text>
</svg>
`;export{e as default};
