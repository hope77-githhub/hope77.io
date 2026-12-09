const e=`<svg viewBox="0 0 1216 464" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="lol-pipeline-en-title lol-pipeline-en-desc">
<title id="lol-pipeline-en-title">RTS (LoL) team communication research pipeline</title>
<desc id="lol-pipeline-en-desc">Riot API game event logs and team voice recorded by a Discord bot and transcribed are aligned to one clock by interpolation, RoBERTa labels each utterance as informing, directing, or committing, and the conversation network’s density and centralization are compared between early and late game and between calm play and decisive fights, tested, and cross-checked with surveys and interviews to reach the findings.</desc>
<defs>
<marker id="lol-pipeline-en-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#475569"/></marker>
<marker id="lol-pipeline-en-arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#0052ff"/></marker>
<marker id="lol-pipeline-en-arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#047857"/></marker>
<marker id="lol-pipeline-en-arrow-green" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#0b8a4f"/></marker>
</defs>
<rect width="100%" height="100%" fill="#fafafa"/>
<rect x="40" y="80" width="208" height="288" rx="8" fill="rgba(30,41,59,0.02)" stroke="rgba(11,138,79,0.35)" stroke-width="1"/>
<rect x="52" y="84" width="48" height="12" rx="2" fill="#fafafa"/>
<text x="76" y="93" fill="#097c47" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.14em">COLLECT</text>
<rect x="280" y="80" width="432" height="288" rx="8" fill="rgba(30,41,59,0.02)" stroke="rgba(30,41,59,0.1)" stroke-width="0.8"/>
<rect x="292" y="84" width="96" height="12" rx="2" fill="#fafafa"/>
<text x="340" y="93" fill="#64748b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.14em">ALIGN · CLASSIFY</text>
<rect x="744" y="80" width="432" height="288" rx="8" fill="rgba(30,41,59,0.02)" stroke="rgba(30,41,59,0.1)" stroke-width="0.8"/>
<rect x="756" y="84" width="104" height="12" rx="2" fill="#fafafa"/>
<text x="808" y="93" fill="#64748b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.14em">ANALYZE · VALIDATE</text>
<line x1="232" y1="160" x2="296" y2="160" stroke="#0b8a4f" stroke-width="1.3" marker-end="url(#lol-pipeline-en-arrow-green)"/>
<path d="M 232,304 H 380 Q 388,304 388,296 V 208" fill="none" stroke="#0b8a4f" stroke-width="1.3" marker-end="url(#lol-pipeline-en-arrow-green)"/>
<line x1="480" y1="160" x2="512" y2="160" stroke="#0052ff" stroke-width="1.3" marker-end="url(#lol-pipeline-en-arrow-accent)"/>
<line x1="696" y1="160" x2="760" y2="160" stroke="#475569" stroke-width="1.2" marker-end="url(#lol-pipeline-en-arrow)"/>
<line x1="944" y1="160" x2="976" y2="160" stroke="#475569" stroke-width="1.2" marker-end="url(#lol-pipeline-en-arrow)"/>
<line x1="852" y1="208" x2="852" y2="256" stroke="#475569" stroke-width="1.2" marker-end="url(#lol-pipeline-en-arrow)"/>
<line x1="1068" y1="208" x2="1068" y2="256" stroke="#475569" stroke-width="1.2" marker-end="url(#lol-pipeline-en-arrow)"/>
<line x1="944" y1="304" x2="976" y2="304" stroke="#475569" stroke-width="1.2" marker-end="url(#lol-pipeline-en-arrow)"/>
<rect x="860" y="226" width="80" height="12" rx="2" fill="#fafafa"/>
<text x="900" y="235" fill="#c92a2a" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">PRO B ANOMALY</text>
<rect x="56" y="112" width="176" height="96" rx="6" fill="#fafafa"/>
<rect x="56" y="112" width="176" height="96" rx="6" fill="#e5f6ec" stroke="#0b8a4f" stroke-width="1"/>
<rect x="64" y="120" width="24" height="12" rx="2" fill="transparent" stroke="rgba(11,138,79,0.45)" stroke-width="0.8"/>
<text x="76" y="129" fill="#097c47" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">LOG</text>
<text x="144" y="148" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">In-game event logs</text>
<text x="144" y="166" fill="#097c47" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">millisecond timestamps</text>
<text x="144" y="183" fill="#097c47" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">0% event loss</text>
<text x="144" y="199" fill="#097c47" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">Riot API</text>
<rect x="56" y="256" width="176" height="96" rx="6" fill="#fafafa"/>
<rect x="56" y="256" width="176" height="96" rx="6" fill="#e5f6ec" stroke="#0b8a4f" stroke-width="1"/>
<rect x="64" y="264" width="36" height="12" rx="2" fill="transparent" stroke="rgba(11,138,79,0.45)" stroke-width="0.8"/>
<text x="82" y="273" fill="#097c47" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">VOICE</text>
<text x="144" y="292" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">Record &amp; transcribe</text>
<text x="144" y="310" fill="#097c47" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">5-player voice chat</text>
<text x="144" y="327" fill="#097c47" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">45,660 utterances</text>
<text x="144" y="343" fill="#097c47" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">Discord bot · Whisper STT</text>
<rect x="296" y="112" width="184" height="96" rx="6" fill="#fafafa"/>
<rect x="296" y="112" width="184" height="96" rx="6" fill="#eaf0ff" stroke="#0052ff" stroke-width="1.6"/>
<rect x="304" y="120" width="20" height="12" rx="2" fill="transparent" stroke="rgba(0,82,255,0.45)" stroke-width="0.8"/>
<text x="314" y="129" fill="#0052ff" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">01</text>
<text x="388" y="148" fill="#0052ff" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">Align timestamps</text>
<text x="388" y="166" fill="#0052ff" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">by interpolation</text>
<text x="388" y="183" fill="#0052ff" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">error under 50 ms</text>
<text x="388" y="199" fill="#0052ff" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">Unix time · spline/linear</text>
<rect x="512" y="112" width="184" height="96" rx="6" fill="#fafafa"/>
<rect x="512" y="112" width="184" height="96" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
<rect x="520" y="120" width="20" height="12" rx="2" fill="transparent" stroke="rgba(30,41,59,0.4)" stroke-width="0.8"/>
<text x="530" y="129" fill="#1e293b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">02</text>
<text x="604" y="156" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">Classify intent</text>
<text x="604" y="174" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">three speech roles</text>
<text x="604" y="190" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">RoBERTa</text>
<rect x="512" y="256" width="184" height="96" rx="6" fill="#fafafa"/>
<rect x="512" y="256" width="184" height="96" rx="6" fill="rgba(30,41,59,0.02)" stroke="rgba(30,41,59,0.3)" stroke-width="1" stroke-dasharray="4,3"/>
<rect x="520" y="264" width="44" height="12" rx="2" fill="transparent" stroke="rgba(30,41,59,0.25)" stroke-width="0.8"/>
<text x="542" y="273" fill="#64748b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">EXAMPLE</text>
<text x="604" y="300" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle"><tspan fill="#1e293b" font-weight="600">Inform</tspan> “Dragon in 30s”</text>
<text x="604" y="317" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle"><tspan fill="#1e293b" font-weight="600">Direct</tspan> “Dive ADC first”</text>
<text x="604" y="334" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle"><tspan fill="#1e293b" font-weight="600">Commit</tspan> “I’ll go in”</text>
<rect x="760" y="112" width="184" height="96" rx="6" fill="#fafafa"/>
<rect x="760" y="112" width="184" height="96" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
<rect x="768" y="120" width="20" height="12" rx="2" fill="transparent" stroke="rgba(30,41,59,0.4)" stroke-width="0.8"/>
<text x="778" y="129" fill="#1e293b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">03</text>
<text x="852" y="148" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">Conversation map</text>
<text x="852" y="166" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">players linked by talk</text>
<text x="852" y="183" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">density/centralization</text>
<text x="852" y="199" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">NetworkX · time windows</text>
<rect x="976" y="112" width="184" height="96" rx="6" fill="#fafafa"/>
<rect x="976" y="112" width="184" height="96" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
<rect x="984" y="120" width="20" height="12" rx="2" fill="transparent" stroke="rgba(30,41,59,0.4)" stroke-width="0.8"/>
<text x="994" y="129" fill="#1e293b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">04</text>
<text x="1068" y="148" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">Compare &amp; test</text>
<text x="1068" y="166" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">early vs late (14 min)</text>
<text x="1068" y="183" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">calm vs decisive fights</text>
<text x="1068" y="199" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">multivariate · p &lt; .001</text>
<rect x="760" y="256" width="184" height="96" rx="6" fill="#fafafa"/>
<rect x="760" y="256" width="184" height="96" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
<rect x="768" y="264" width="20" height="12" rx="2" fill="transparent" stroke="rgba(30,41,59,0.4)" stroke-width="0.8"/>
<text x="778" y="273" fill="#1e293b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">05</text>
<text x="852" y="292" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">Mixed-methods check</text>
<text x="852" y="310" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">surveys &amp; interviews</text>
<text x="852" y="327" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">monopoly, no feedback</text>
<text x="852" y="343" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">survey p &lt; .05</text>
<rect x="976" y="256" width="184" height="96" rx="6" fill="#fafafa"/>
<rect x="976" y="256" width="184" height="96" rx="6" fill="#f0ebff" stroke="#6236e8" stroke-width="1"/>
<rect x="984" y="264" width="36" height="12" rx="2" fill="transparent" stroke="rgba(98,54,232,0.45)" stroke-width="0.8"/>
<text x="1002" y="273" fill="#6236e8" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">PAPER</text>
<text x="1068" y="292" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">At decisive moments</text>
<text x="1068" y="310" fill="#6236e8" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">direct → commit</text>
<text x="1068" y="327" fill="#6236e8" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">more even participation</text>
<text x="1068" y="343" fill="#6236e8" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">arXiv:2512.20116</text>
<text x="296" y="64" fill="#0052ff" font-size="14" font-style="italic" font-family="'Instrument Serif', 'Noto Serif', 'Noto Serif KR', serif" text-anchor="start">different clocks, so even lining up the same moment was hard</text>
<line x1="40" y1="392" x2="1176" y2="392" stroke="rgba(30,41,59,0.1)" stroke-width="0.8"/>
<text x="40" y="419" fill="#475569" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" letter-spacing="0.14em">LEGEND</text>
<rect x="88" y="411" width="14" height="10" rx="2" fill="#e5f6ec" stroke="#0b8a4f" stroke-width="1"/>
<text x="108" y="420" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">Collected data</text>
<rect x="236" y="411" width="14" height="10" rx="2" fill="#eaf0ff" stroke="#0052ff" stroke-width="1.6"/>
<text x="256" y="420" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">Key step</text>
<rect x="340" y="411" width="14" height="10" rx="2" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
<text x="360" y="420" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">Analysis step</text>
<rect x="480" y="411" width="14" height="10" rx="2" fill="rgba(30,41,59,0.02)" stroke="rgba(30,41,59,0.3)" stroke-width="1" stroke-dasharray="4,3"/>
<text x="500" y="420" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">Example</text>
<rect x="576" y="411" width="14" height="10" rx="2" fill="#f0ebff" stroke="#6236e8" stroke-width="1"/>
<text x="596" y="420" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">Findings</text>
<line x1="680" y1="416" x2="708" y2="416" stroke="#475569" stroke-width="1.2" marker-end="url(#lol-pipeline-en-arrow)"/>
<text x="716" y="420" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">Data flow</text>
</svg>
`;export{e as default};
