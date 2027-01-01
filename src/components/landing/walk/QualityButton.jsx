import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';

const NAMES = { auto: ['자동', 'Auto'], low: ['낮음', 'Low'], medium: ['중간', 'Medium'], high: ['높음', 'High'] };
/** What each level does to the picture, in the order of what it asks of the device. */
const DOES = {
  auto: ['이 기기에 맞춰 고릅니다', 'Picked to suit this device'],
  low: ['가장 가볍습니다', 'The lightest'],
  medium: ['바닥 반사, 빛줄기, 모션 블러', 'Floor reflections, shafts of light, motion blur'],
  high: ['튕기는 빛과 촘촘한 잔디까지 모두', 'Bounced light and dense grass as well']
};
/** The effects that can be switched by themselves: what each is called, what one sees of it, and where. */
const EFFECTS = {
  mirrors: [['반사', 'Reflections'], ['마루와 호수에 주변이 비칩니다', 'Floors and the lake mirror what is around']],
  gaps: [['구석 그늘', 'Contact shadows'], ['물건이 맞닿은 틈이 어두워집니다', 'Gaps between things grow darker']],
  bounce: [['튕기는 빛', 'Bounced light'], ['햇빛 조각이 옆의 벽과 바닥을 밝힙니다', 'A patch of sun lights what is beside it']],
  shafts: [['빛줄기', 'Light shafts'], ['창으로 든 햇살이 공기에 보입니다', 'Sunlight shows in the air by the windows']],
  glow: [['빛 번짐', 'Bloom'], ['조명 둘레가 은은하게 번집니다', 'A soft glow around lamps']],
  smear: [['모션 블러', 'Motion blur'], ['걷는 동안 스쳐 가는 것이 번집니다', 'What you walk past is smeared a little']],
  grass: [['잔디', 'Grass'], ['발밑에 풀잎이 한 가닥씩 섭니다', 'Single blades stand at your feet']]
};

/** What the building left out by itself because the device could not keep up. */
const SPARED = {
  coarse: ['기기가 느려져 선명도를 낮췄습니다.', 'The picture is coarser, as the device was falling behind.'],
  rest: ['기기가 느려져 선명도를 낮추고 구석 그늘, 튕기는 빛, 빛줄기를 쉬게 했습니다.', 'The picture is coarser, and contact shadows, bounced light, and light shafts rest, as the device was falling behind.']
};

/**
 * How finely the building is drawn.
 * `level` is what is asked for, and `drawn` the level it is drawn at, which 'auto' has picked. `effects` says which effects there
 * are now, and `own` whether some were switched by hand. `watch` tells how many pictures a second there are, as long as the panel is open.
 */
export default function QualityButton({ level, drawn, ready, effects, own, onPick, onSwitch, watch, className = '' }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [pace, setPace] = useState(null);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const away = (e) => !ref.current?.contains(e.target) && setOpen(false);
    const key = (e) => {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      setOpen(false);
      ref.current?.querySelector('button')?.focus();
    };
    document.addEventListener('pointerdown', away, true);
    window.addEventListener('keydown', key, true);
    return () => {
      document.removeEventListener('pointerdown', away, true);
      window.removeEventListener('keydown', key, true);
    };
  }, [open]);
  useEffect(() => {
    setPace(null);
    return open && ready ? watch((n, spared) => setPace({ n, spared })) : undefined;
  }, [open, ready, watch]);
  return (
    <div className={`ld-quality ${className}`} ref={ref}>
      <button type="button" className="ld-plan" aria-expanded={open} onClick={() => setOpen(!open)}>
        {t('화질', 'Quality')} <b>{own ? t('직접 고름', 'Custom') : t(...NAMES[level])}</b>
      </button>
      {open && (
        <div className="ld-quality-panel">
          <fieldset>
            <legend>{t('화질', 'Quality')}</legend>
            {Object.keys(NAMES).map((k) => (
              <label key={k}>
                <input type="radio" name="ld-quality" checked={k === level} onChange={() => onPick(k)} onClick={() => own && k === level && onPick(k)} />
                <span>
                  <b>
                    {t(...NAMES[k])}
                    {k === 'auto' && level === 'auto' && drawn ? ` (${t(...NAMES[drawn])})` : ''}
                  </b>
                  <small>{t(...DOES[k])}</small>
                </span>
              </label>
            ))}
          </fieldset>
          <fieldset disabled={!ready || !effects}>
            <legend>{t('효과 하나씩 켜고 끄기', 'Effects, one by one')}</legend>
            {Object.entries(EFFECTS).filter(([k]) => !effects || k in effects).map(([k, [name, does]]) => (
              <label key={k}>
                <input type="checkbox" checked={Boolean(effects?.[k])} onChange={(e) => onSwitch(k, e.target.checked)} />
                <span>
                  <b>{t(...name)}</b>
                  <small>{t(...does)}</small>
                </span>
              </label>
            ))}
          </fieldset>
          <p>
            {pace ? t(`지금 1초에 ${pace.n}장을 그립니다.`, `Drawing ${pace.n} pictures a second now.`) : t('빠르기를 재는 중', 'Measuring the speed')}
            {pace?.spared && ` ${t(...SPARED[pace.spared])}`}
          </p>
        </div>
      )}
    </div>
  );
}
