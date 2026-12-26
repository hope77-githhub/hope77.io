import React from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { indexOf } from './stops';
import Shows from './Shows';

const KINDS = {
  inform: ['정보 공유', 'Information'],
  direct: ['지시', 'Instruction'],
  accept: ['수락', 'Acceptance']
};
/** Lines from the study's own examples and what each of them does, set in one example minute of a game. */
const LINES = [
  { at: '14:30', ko: '용 30초 전', en: 'Dragon in 30 seconds', kind: 'inform', who: 4 },
  { at: '14:41', ko: '미드 플래시 없음', en: 'Mid has no Flash', kind: 'inform', who: 2 },
  { at: '14:52', ko: '원딜 먼저 물어', en: 'Go for their ADC first', kind: 'direct', who: 1 },
  { at: '14:53', ko: '내가 들어갈게', en: 'I’ll go in', kind: 'accept', who: 0 },
  { at: '15:06', ko: '뒤로 빼', en: 'Fall back', kind: 'direct', who: 3 },
  { at: '15:07', ko: '알겠어', en: 'Got it', kind: 'accept', who: 2 }
];
const PLAYERS = [
  { ko: '탑', en: 'Top', c: '#f0463a' },
  { ko: '정글', en: 'Jungle', c: '#f2a53a' },
  { ko: '미드', en: 'Mid', c: '#4fd07e' },
  { ko: '원딜', en: 'ADC', c: '#4a9bf5' },
  { ko: '서폿', en: 'Support', c: '#d8dde8' }
];
/** The minute on the monitor, and what the game wrote down in it. */
const FROM = 14 * 60 + 20;
const SPAN = 60;
const EVENTS = [{ at: 14 * 60 + 50, ko: '교전 시작', en: 'Team fight' }];
const seconds = (at) => at.split(':').reduce((m, s) => m * 60 + Number(s), 0);
const along = (s) => ((s - FROM) / SPAN) * 100;
const BARS = 60;
/** Each player's voice: loud where he says one of the lines, and a murmur elsewhere. The same for everyone. */
const VOICES = PLAYERS.map((_, k) =>
  Array.from({ length: BARS }, (__, i) => {
    const said = LINES.some((l) => l.who === k && Math.abs(seconds(l.at) - FROM - i) < 3);
    return Math.max(0.05, Math.abs(Math.sin(i * 1.7 + k * 2.1)) * (said ? 1 : 0.16) * (0.7 + 0.3 * Math.sin(i * 0.9 + k)));
  })
);

/** The voice desk's monitor: five voices over the game's log, the lines sorted by kind, and what the study found. */
export default function VoiceStop({ surface, near, still, turn, ...words }) {
  const { t } = useLanguage();
  const face = (i, kind) => `ld-face ld-face--${kind}${turn === i ? ' is-on' : ''}`;
  return (
    <Shows id="voice" turn={turn} {...words}>
      <div className="ld-surf" ref={surface('voice', { stop: indexOf('voice') })}>
        <div className="ld-scr ld-scr--voice">
          <div className={face(0, 'voices')} role="img" aria-label={t('예시 화면. 선수 다섯 명의 음성과 게임 기록이 한 시간축에 놓여 있습니다.', 'Example: five players’ voices and the game log on one time line.')}>
            {PLAYERS.map((p, k) => (
              <p className="ld-voice" key={p.en} style={{ '--c': p.c }}>
                <span>{t(p.ko, p.en)}</span>
                <span className="ld-voice-wave">
                  {VOICES[k].map((h, i) => (
                    <i key={i} style={{ transform: `scaleY(${h.toFixed(2)})` }} />
                  ))}
                </span>
              </p>
            ))}
            <p className="ld-voice ld-voice--log">
              <span>{t('게임', 'Game')}</span>
              <span className="ld-voice-log">
                {EVENTS.map((e) => (
                  <b key={e.at} style={{ left: `${along(e.at)}%` }}>
                    {`${Math.floor(e.at / 60)}:${String(e.at % 60).padStart(2, '0')} ${t(e.ko, e.en)}`}
                  </b>
                ))}
              </span>
            </p>
          </div>

          <ol className={face(1, 'lines')}>
            {LINES.map((l, i) => (
              <li key={l.at} data-kind={l.kind} style={{ '--i': i }}>
                <span className="ld-line-at">{l.at}</span>
                <span>{t(l.ko, l.en)}</span>
                <b>{t(...KINDS[l.kind])}</b>
              </li>
            ))}
          </ol>

          <div className={face(2, 'shift')}>
            <p>
              <span>{t('평소', 'Most of the time')}</span>
              <b data-kind="inform">{t(...KINDS.inform)}</b>
            </p>
            <p>
              <span>{t('결정적 순간', 'At decisive moments')}</span>
              <b>
                <i data-kind="direct">{t(...KINDS.direct)}</i>
                <i data-kind="accept">{t(...KINDS.accept)}</i>
              </b>
            </p>
          </div>
        </div>
      </div>
    </Shows>
  );
}
