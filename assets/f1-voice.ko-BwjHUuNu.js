const t=`<svg viewBox="0 0 1216 608" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="f1-voice-ko-title f1-voice-ko-desc">
<title id="f1-voice-ko-title">목소리 파인튜닝 — 3분 36초 녹음이 1,174개 무전 문장이 되기까지</title>
<desc id="f1-voice-ko-desc">엔지니어 목소리 녹음 9개(3분 36초)를 문장 44개로 자르고 Whisper로 받아쓴 뒤, 수천 시간 음성으로 미리 학습된 GPT-SoVITS v2ProPlus의 음색(SoVITS, 12번 반복)과 말투(GPT, 10번째 결과)를 파인튜닝하고, 문장마다 여러 번 생성해 Whisper로 대본과 가장 같은 것을 골라 무전 문장 1,174개(56분)를 미리 만드는 과정.</desc>
<defs>
<marker id="f1-voice-ko-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#475569"/></marker>
<marker id="f1-voice-ko-arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#0052ff"/></marker>
<marker id="f1-voice-ko-arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#047857"/></marker>
</defs>
<rect width="100%" height="100%" fill="#fafafa"/>
<rect x="48" y="380" width="1120" height="116" rx="8" fill="rgba(30,41,59,0.02)" stroke="rgba(30,41,59,0.1)" stroke-width="0.8"/>
<rect x="60" y="384" width="140" height="16" rx="2" fill="#fafafa"/>
<text x="130" y="396" fill="#64748b" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">음성 길이 · 같은 눈금</text>
<rect x="48" y="80" width="224" height="48" fill="#e5f6ec"/>
<text x="160" y="109" fill="#097c47" font-size="14" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">재료 준비</text>
<text x="160" y="52" fill="#097c47" font-size="8" font-weight="600" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.14em">01</text>
<line x1="160" y1="60" x2="160" y2="80" stroke="rgba(11,138,79,0.5)" stroke-width="1"/>
<rect x="272" y="80" width="224" height="48" fill="#f0ebff"/>
<text x="384" y="109" fill="#6236e8" font-size="14" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">이미 말할 줄 아는 모델</text>
<text x="384" y="52" fill="#6236e8" font-size="8" font-weight="600" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.14em">02</text>
<line x1="384" y1="60" x2="384" y2="80" stroke="rgba(98,54,232,0.5)" stroke-width="1"/>
<rect x="496" y="80" width="224" height="48" fill="#eaf0ff"/>
<line x1="496" y1="80" x2="720" y2="80" stroke="#0052ff" stroke-width="1.6"/>
<line x1="496" y1="128" x2="720" y2="128" stroke="#0052ff" stroke-width="1.6"/>
<text x="608" y="109" fill="#0052ff" font-size="14" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">살짝 맞추기 (파인튜닝)</text>
<text x="608" y="52" fill="#0052ff" font-size="8" font-weight="600" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.14em">03</text>
<line x1="608" y1="60" x2="608" y2="80" stroke="#0052ff" stroke-width="1"/>
<rect x="720" y="80" width="224" height="48" fill="rgba(30,41,59,0.09)"/>
<text x="832" y="109" fill="#1e293b" font-size="14" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" text-anchor="middle">무전 문장 미리 만들기</text>
<text x="832" y="52" fill="#475569" font-size="8" font-weight="600" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.14em">04</text>
<line x1="832" y1="60" x2="832" y2="80" stroke="#dee1e6" stroke-width="1"/>
<line x1="928" y1="246" x2="960" y2="246" stroke="#475569" stroke-width="1.2" marker-end="url(#f1-voice-ko-arrow)"/>
<rect x="64" y="152" width="192" height="188" rx="6" fill="#fafafa"/>
<rect x="64" y="152" width="192" height="188" rx="6" fill="#e5f6ec" stroke="#0b8a4f" stroke-width="1"/>
<text x="80" y="180" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">엔지니어 목소리 녹음</text>
<text x="80" y="200" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">9개 · 3분 36초</text>
<line x1="80" y1="216" x2="240" y2="216" stroke="rgba(30,41,59,0.1)" stroke-width="0.8"/>
<text x="80" y="240" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">조용한 부분에서 자르기</text>
<text x="80" y="260" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">문장 44개 · 3~10초</text>
<line x1="80" y1="276" x2="240" y2="276" stroke="rgba(30,41,59,0.1)" stroke-width="0.8"/>
<text x="80" y="300" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">받아쓰기</text>
<text x="80" y="320" fill="#475569" font-size="9" font-family="'Geist Mono', ui-monospace, monospace">Whisper</text>
<rect x="288" y="152" width="192" height="188" rx="6" fill="#fafafa"/>
<rect x="288" y="152" width="192" height="188" rx="6" fill="#f0ebff" stroke="#6236e8" stroke-width="1"/>
<text x="304" y="180" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">GPT-SoVITS v2ProPlus</text>
<text x="304" y="200" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">수천 시간 음성으로</text>
<text x="304" y="220" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">미리 학습된 모델</text>
<rect x="512" y="152" width="192" height="188" rx="6" fill="#fafafa"/>
<rect x="512" y="152" width="192" height="188" rx="6" fill="#eaf0ff" stroke="#0052ff" stroke-width="1.6"/>
<text x="528" y="180" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">목소리 색깔 (음색)</text>
<text x="528" y="200" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">SoVITS · 12번 반복</text>
<line x1="528" y1="216" x2="688" y2="216" stroke="rgba(30,41,59,0.1)" stroke-width="0.8"/>
<text x="528" y="240" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">말투 · 억양</text>
<text x="528" y="260" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">GPT · 10번째 결과 선택</text>
<text x="528" y="280" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">15번째는 과학습</text>
<rect x="736" y="152" width="192" height="188" rx="6" fill="#fafafa"/>
<rect x="736" y="152" width="192" height="188" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
<text x="752" y="180" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">문장마다 여러 번 생성</text>
<line x1="752" y1="196" x2="912" y2="196" stroke="rgba(30,41,59,0.1)" stroke-width="0.8"/>
<text x="752" y="220" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">Whisper로 다시 받아쓰기</text>
<line x1="752" y1="236" x2="912" y2="236" stroke="rgba(30,41,59,0.1)" stroke-width="0.8"/>
<text x="752" y="260" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">대본과 가장 같은 것 채택</text>
<text x="752" y="280" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">평균 일치율 0.93</text>
<rect x="960" y="152" width="208" height="188" rx="6" fill="#fafafa"/>
<rect x="960" y="152" width="208" height="188" rx="6" fill="#fff3d9" stroke="#a86a00" stroke-width="1"/>
<text x="976" y="180" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">무전 문장 1,174개 · 56분</text>
<line x1="976" y1="196" x2="1152" y2="196" stroke="rgba(30,41,59,0.1)" stroke-width="0.8"/>
<text x="976" y="220" fill="#1e293b" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">앱은 골라서 재생만</text>
<line x1="160" y1="408" x2="160" y2="480" stroke="rgba(30,41,59,0.25)" stroke-width="1"/>
<text x="72" y="428" fill="#475569" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">재료 녹음</text>
<rect x="160" y="416" width="50.4" height="16" rx="2" fill="rgba(11,138,79,0.3)" stroke="#0b8a4f" stroke-width="1"/>
<text x="222.4" y="428" fill="#097c47" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">3분 36초 · 44문장</text>
<text x="343.2" y="428" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">(녹음 9개)</text>
<text x="72" y="468" fill="#475569" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">만든 무전</text>
<rect x="160" y="456" width="784" height="16" rx="2" fill="rgba(168,106,0,0.3)" stroke="#a86a00" stroke-width="1"/>
<text x="956" y="468" fill="#9a6100" font-size="12" font-weight="600" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">56분 · 1,174문장</text>
<line x1="48" y1="536" x2="1168" y2="536" stroke="rgba(30,41,59,0.1)" stroke-width="0.8"/>
<text x="48" y="564" fill="#475569" font-size="12" font-weight="500" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">범례</text>
<rect x="96" y="555" width="14" height="10" rx="2" fill="#eaf0ff" stroke="#0052ff" stroke-width="1.6"/>
<text x="116" y="564" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">핵심 단계</text>
<rect x="196" y="555" width="14" height="10" rx="2" fill="#e5f6ec" stroke="#0b8a4f" stroke-width="1"/>
<text x="216" y="564" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">재료 녹음</text>
<rect x="296" y="555" width="14" height="10" rx="2" fill="#f0ebff" stroke="#6236e8" stroke-width="1"/>
<text x="316" y="564" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">이미 있는 모델</text>
<rect x="428" y="555" width="14" height="10" rx="2" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
<text x="448" y="564" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">처리 단계</text>
<rect x="528" y="555" width="14" height="10" rx="2" fill="#fff3d9" stroke="#a86a00" stroke-width="1"/>
<text x="548" y="564" fill="#475569" font-size="12" font-family="'Pretendard Variable', Pretendard, 'Geist', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif">완성된 무전 문장</text>
</svg>
`;export{t as default};
