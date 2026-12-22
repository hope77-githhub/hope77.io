import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { projectCard } from '../../../data/projects';
import { indexOf } from './stops';
import Words from './Words';

const STUDY = projectCard('log-entry-com-study');
const KINDS = [
  { id: 'inform', ko: '정보 공유', en: 'Information', as: '정보 공유로' },
  { id: 'direct', ko: '지시', en: 'Instruction', as: '지시로' },
  { id: 'accept', ko: '수락', en: 'Acceptance', as: '수락으로' }
];
/** Lines from the study's own examples, and what each of them does. `who` is the talk unit that lights up. */
const LINES = [
  { ko: '미드 플래시 없음', en: 'Mid has no Flash', kind: 'inform', who: 2 },
  { ko: '원딜 먼저 물어', en: 'Go for their ADC first', kind: 'direct', who: 1 },
  { ko: '내가 들어갈게', en: 'I’ll go in', kind: 'accept', who: 0 },
  { ko: '용 30초 전', en: 'Dragon in 30 seconds', kind: 'inform', who: 4 },
  { ko: '뒤로 빼', en: 'Fall back', kind: 'direct', who: 3 },
  { ko: '알겠어', en: 'Got it', kind: 'accept', who: 2 }
];
const COLOURS = ['#f0463a', '#f2a53a', '#4fd07e', '#4a9bf5', '#d8dde8'];
const NEXT_MS = 1150;
/** Each player's voice: how loud it is along the line. Made up once, the same for everyone. */
const VOICES = COLOURS.map((_, k) => Array.from({ length: 48 }, (__, i) => Math.max(0.06, Math.abs(Math.sin(i * 0.61 + k * 2.1) * Math.sin(i * 0.23 + k * 1.3)) * (0.55 + 0.45 * Math.sin(i * 1.7 + k)))));

/**
 * The voice desk: a line of team talk comes up on the monitor, and the visitor sorts it the way the study's
 * language model did, into information, instruction and acceptance. Then what the study found.
 */
export default function VoiceStop({ surface, near, onOpenProject, ...words }) {
  const { t } = useLanguage();
  const [at, setAt] = useState(0);
  const [given, setGiven] = useState([]); // the answers so far
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const done = at >= LINES.length;
  const line = LINES[Math.min(at, LINES.length - 1)];
  const answer = given[at];
  const right = given.filter((g, i) => g === LINES[i].kind).length;
  const kindName = (id) => {
    const k = KINDS.find((x) => x.id === id);
    return t(k.ko, k.en);
  };

  const choose = (id) => {
    if (done || answer) return;
    setGiven([...given, id]);
    timer.current = setTimeout(() => setAt((i) => i + 1), NEXT_MS);
  };
  const again = () => {
    setGiven([]);
    setAt(0);
  };

  const screen = (
    <div className="ld-surf" ref={surface('voice', { stop: indexOf('voice') })}>
      <div className="ld-scr ld-scr--voice">
        <div className={`ld-voices${done ? ' is-quiet' : ''}`} aria-hidden="true">
          {VOICES.map((v, k) => (
            <p key={k} className={!done && k === line.who ? 'is-on' : ''} style={{ '--c': COLOURS[k] }}>
              {v.map((h, i) => (
                <i key={i} style={{ '--h': h.toFixed(2), '--d': `${(i % 9) * 60}ms` }} />
              ))}
            </p>
          ))}
        </div>
        <div className="ld-said" role="status">
          {done ? (
            <p className="ld-said-line">{t(`6개 중 ${right}개를 연구와 같게 나눴습니다`, `You sorted ${right} of 6 as the study did`)}</p>
          ) : (
            <>
              <p className="ld-said-line" key={at} style={{ '--c': COLOURS[line.who] }}>
                “{t(line.ko, line.en)}”
              </p>
              <p className={`ld-said-tag${answer ? (answer === line.kind ? ' is-right' : ' is-wrong') : ''}`}>
                {answer ? (answer === line.kind ? t(`맞습니다. ${kindName(line.kind)}입니다.`, `Right: ${kindName(line.kind).toLowerCase()}.`) : t(`연구에서는 ${KINDS.find((k) => k.id === line.kind).as} 나눴습니다.`, `The study has it as ${kindName(line.kind).toLowerCase()}.`)) : t('어떤 말일까요?', 'What kind of line is it?')}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <Words id="voice" {...words} title={t('LoL Team Communication 연구', 'LoL Team Communication study')} surfaces={screen}>
      {done ? (
        <p className="ld-words-text ld-found">
          {t('교전 같은 결정적 순간에는 대화가 정보 공유에서 지시와 수락 중심으로 바뀌었습니다. 84경기, 45,660개 발화에서 확인한 결과입니다.', 'At decisive moments such as team fights, talk moved from information to instruction and acceptance. That is from 45,660 utterances in 84 matches.')}
        </p>
      ) : (
        <p className="ld-words-text">
          {t('프로팀과 아마추어팀의 팀 음성 45,660개 발화를 게임 기록과 맞춰 분석한 논문입니다.', 'A paper that lined up 45,660 utterances from pro and amateur teams with the game logs.')}
          <span className="ld-more">{t(' 언어 모델이 모든 말을 세 가지로 나눴습니다.', ' A language model sorted every line into three kinds.')}</span>
        </p>
      )}
      <p className="ld-try">{done ? t('arXiv 2512.20116, 2저자', 'arXiv 2512.20116, second author') : t('모니터에 뜬 말은 어느 쪽인지 골라 보세요.', 'Pick the kind of the line on the monitor.')}</p>
      {!done && (
        <div className="ld-actions ld-kinds" role="group" aria-label={t('말의 종류', 'Kinds of line')}>
          {KINDS.map((k) => (
            <button key={k.id} type="button" className={`ld-btn ld-btn--quiet${answer === k.id ? (k.id === line.kind ? ' is-right' : ' is-wrong') : ''}`} aria-disabled={Boolean(answer)} onClick={() => choose(k.id)}>
              {t(k.ko, k.en)}
            </button>
          ))}
        </div>
      )}
      <div className="ld-actions">
        <button type="button" className="ld-btn ld-btn--light" onClick={() => onOpenProject(STUDY.id)}>
          {t('프로젝트 자세히 보기', 'Open the project')}
        </button>
        {done && (
          <button type="button" className="ld-btn ld-btn--quiet" onClick={again}>
            {t('다시 나눠 보기', 'Sort them again')}
          </button>
        )}
      </div>
    </Words>
  );
}
