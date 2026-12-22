import React, { memo } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { BOOSTS, BOOST_ORDER, BOOST_ROUND, CHECKS, RECORD_SAYS } from './tactics';

/** What the magnets are called: red and navy with a number, and the ball. */
export const nameOf = (id, t) =>
  id === 'ball' ? t('공', 'Ball') : id[0] === 'r' ? t(`빨강 ${id.slice(1)}번`, `Red ${id.slice(1)}`) : t(`남색 ${id.slice(1)}번`, `Navy ${id.slice(1)}`);

/** Text that will change, in room for the longest it can get, so that nothing around it moves when it does. */
const Room = ({ of, children }) => (
  <span className="ld-longest" data-longest={of}>
    <span>{children}</span>
  </span>
);

/** One project's words beside the board. All three lie in one place, so the tabs above them never move. */
export function Panel({ on, title, text, action, onAct, onOpen, children }) {
  const { t } = useLanguage();
  return (
    <div className={`ld-panel${on ? ' is-on' : ''}`} {...(on ? {} : { inert: '' })}>
      <h2 className="ld-words-title">{title}</h2>
      <p className="ld-words-text">{text}</p>
      <div className="ld-live">{children}</div>
      <div className="ld-actions">
        <button type="button" className="ld-btn ld-btn--primary" onClick={onAct}>
          {action}
        </button>
        <button type="button" className="ld-btn ld-btn--light" onClick={onOpen}>
          {t('프로젝트 자세히 보기', 'Open the project')}
        </button>
      </div>
    </div>
  );
}

/** The trait: whether its two conditions hold on the board as it stands, and how the last pass went. */
export const LinkerWords = memo(function LinkerWords({ turned, back, behind, play }) {
  const { t } = useLanguage();
  return (
    <>
      <ul className="ld-checks">
        <li className={back ? 'is-ok' : 'is-bad'}>
          <b>{t('등진 상태', 'Stance')}</b>
          <span>{t(`골문 반대쪽에서 ${turned}°입니다. 60°까지 됩니다.`, `Turned ${turned}° from straight away; up to 60° counts.`)}</span>
        </li>
        <li className={behind ? 'is-ok' : 'is-bad'}>
          <b>{t('패스 방향', 'Pass')}</b>
          <span>{behind ? t('등 뒤 반원 안으로 나갑니다.', 'It goes into the half circle behind him.') : t('몸 앞쪽으로 나갑니다. 등 뒤여야 합니다.', 'It goes in front of him; it has to go behind.')}</span>
        </li>
      </ul>
      <p className="ld-try" role="status">
        {play === 'yes'
          ? t('특성이 발동해 10번이 한 번에 받아 슈팅했습니다.', 'The trait fired: number 10 had it first time, and shot.')
          : play === 'no'
            ? t('조건이 맞지 않아 특성이 발동하지 않았습니다.', 'The conditions were not met, so the trait did not fire.')
            : t('빨강 8번, 9번, 10번을 옮기면 조건이 바뀝니다.', 'Move red 8, 9 and 10, and the conditions change.')}
      </p>
    </>
  );
});

const PREDICTED = BOOST_ORDER.filter((id) => BOOSTS[id]);
const count = (n, is) => BOOST_ORDER.slice(0, n).filter((id) => BOOSTS[id] && is(BOOSTS[id])).length;
/** A number with the particle its last syllable takes: 113으로, 114로. */
const toward = (n) => `${n}${[0, 3, 6].includes(n % 10) ? '으로' : '로'}`;
const signed = (n) => (n > 0 ? `+${n}` : `${n}`);
export const boostTag = (id) => BOOSTS[id] && { up: BOOSTS[id].up, said: signed(BOOSTS[id].up), odds: BOOSTS[id].odds, got: signed(BOOSTS[id].got), hit: BOOSTS[id].hit };

/** BoostLab: how many were said to go up, then how many of the predictions held, and the player last picked. */
export const BoostWords = memo(function BoostWords({ tagged, told, busy, picked }) {
  const { t } = useLanguage();
  const of = PREDICTED.length;
  const n = told ? count(told, (b) => b.hit) : count(tagged, (b) => b.up > 0);
  const label = told ? t('발표가 예측 범위에 든 선수입니다.', 'fell within the predicted range.') : t('오를 것으로 예측한 선수입니다.', 'were predicted to rise.');
  const b = picked && BOOSTS[picked];
  const who = picked && nameOf(picked, t);
  return (
    <>
      <p className="ld-formation" aria-hidden="true">
        <b>{t(`${of}명 중 ${n}명`, `${n} of ${of}`)}</b>
        <span>
          {label}
          {told > 0 && <span className="ld-more">{t(` 라운드 전체로는 ${BOOST_ROUND.of}명 중 ${BOOST_ROUND.hit}명입니다.`, ` Over the whole round it was ${BOOST_ROUND.hit} of ${BOOST_ROUND.of}.`)}</span>}
        </span>
      </p>
      <p className="ld-sr" role="status">
        {busy ? '' : told ? t(`선발 ${of}명 중 ${n}명의 발표가 예측 범위에 들었습니다.`, `${n} of ${of} ${label}`) : t(`선발 ${of}명 중 ${n}명이 오를 것으로 예측했습니다.`, `${n} of ${of} ${label}`)}
      </p>
      <p className="ld-try ld-try--two">
        {b
          ? told
            ? t(`${who}은 ${b.was + b.low}에서 ${b.was + b.high} 사이로 예측했고, 발표는 ${b.was + b.got}입니다.`, `${who}: predicted ${b.was + b.low} to ${b.was + b.high}, announced ${b.was + b.got}.`)
            : t(`${who}은 ${b.was}에서 ${toward(b.was + b.up)} 예측했습니다. 오를 확률은 ${b.odds}%입니다.`, `${who}: ${b.was}, predicted ${b.was + b.up}, with a ${b.odds}% chance to rise.`)
          : picked
            ? t(`${who}은 예측이 없는 선수입니다.`, `${who} had no prediction.`)
            : t('빨강 자석을 누르면 그 선수의 능력치 예측이 나옵니다.', 'Press a red magnet to read that player’s predicted rating.')}
      </p>
    </>
  );
});

/** The guard: its four criteria, each waiting its turn, passed or failed. */
export const GuardWords = memo(function GuardWords({ step, wrong, wholeOk, missing, validOk, axis, value, matchOk, stands, agreeOk, one, two }) {
  const { t } = useLanguage();
  const rows = {
    whole: {
      ok: wholeOk,
      name: t('완전성', 'Complete'),
      text: wholeOk ? t('22명 모두 경기장 안에 있습니다.', 'All 22 are on the pitch.') : t(`${nameOf(missing, t)}이 경기장 밖에 있어 위치가 비었습니다.`, `${nameOf(missing, t)} is off the pitch, leaving a gap.`)
    },
    valid: {
      ok: validOk,
      name: t('유효성', 'Valid'),
      text: validOk ? t('공 좌표가 0과 1 사이입니다.', 'The ball lies between 0 and 1.') : t(`공 좌표 ${axis}가 ${value}입니다. 0과 1 사이여야 합니다.`, `The ball’s ${axis} is ${value}, outside 0 to 1.`)
    },
    match: {
      ok: matchOk,
      name: t('정합성', 'Matching'),
      text: matchOk ? t(`요약의 ${RECORD_SAYS}과 배치가 같습니다.`, `The board matches the summary, ${RECORD_SAYS}.`) : t(`요약은 ${RECORD_SAYS}인데 배치는 ${stands || '알 수 없음'}입니다.`, `Summary says ${RECORD_SAYS}, board ${stands || 'unclear'}.`)
    },
    agree: {
      ok: agreeOk,
      name: t('일관성', 'Consistent'),
      text: agreeOk ? t('같은 자리에 겹친 선수가 없습니다.', 'Nobody shares a place.') : t(`${nameOf(one, t)}과 ${nameOf(two, t)}이 같은 자리에 있습니다.`, `${nameOf(one, t)} and ${nameOf(two, t)} are in one place.`)
    }
  };
  const longest = {
    whole: t('남색 10번이 경기장 밖에 있어 위치가 비었습니다.', 'Navy 10 is off the pitch, leaving a gap.'),
    valid: t('공 좌표 y가 -0.04입니다. 0과 1 사이여야 합니다.', 'The ball’s y is -0.04, outside 0 to 1.'),
    match: t(`요약은 ${RECORD_SAYS}인데 배치는 4-2-3-1입니다.`, `Summary says ${RECORD_SAYS}, board 4-2-3-1.`),
    agree: t('남색 10번과 남색 11번이 같은 자리에 있습니다.', 'Navy 10 and Navy 11 are in one place.')
  };
  const through = step >= CHECKS.length;
  const fault = CHECKS.slice(0, step).find((k) => !rows[k].ok);
  return (
    <>
      <p className="ld-try" role="status">
        {!through
          ? t('기록을 네 가지 기준으로 검사하고 있습니다.', 'The record is going through four criteria.')
          : wrong
            ? t(`이 보드에 오류가 ${wrong}건 있습니다. 자석을 옮겨 고쳐 보세요.`, wrong === 1 ? '1 error left. Move a magnet to fix it.' : `${wrong} errors here. Move the magnets to fix them.`)
            : t('오류가 없습니다. 분석에 써도 되는 기록입니다.', 'No errors. This record is fit for analysis.')}
      </p>
      <ul className="ld-checks">
        {CHECKS.map((k, i) => (
          <li key={k} className={i >= step ? 'is-waiting' : rows[k].ok ? 'is-ok' : 'is-bad'}>
            <b>{rows[k].name}</b>
            <Room of={longest[k]}>{i >= step ? t('검사 전입니다.', 'Not checked yet.') : rows[k].text}</Room>
          </li>
        ))}
      </ul>
      {/* where only the criteria's names fit, the first fault in words */}
      <p className="ld-fault" aria-hidden="true">
        {fault ? rows[fault].text : ''}
      </p>
    </>
  );
});
