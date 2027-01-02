import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';

const NAMES = { auto: ['자동', 'Auto'], photo: ['사진', 'Photos'], low: ['낮음', 'Low'], medium: ['중간', 'Medium'], high: ['높음', 'High'] };
/** What each level does to the picture, in the order of what it asks of the device. */
const DOES = {
  auto: ['이 기기에 맞춰 고릅니다', 'Picked to suit this device'],
  photo: ['실사 사진, 가장 빠릅니다', 'Still photographs, the fastest'],
  low: ['3D로 둘러보기, 가볍게', 'In 3D, and light'],
  medium: ['바닥 반사, 빛줄기, 모션 블러', 'Floor reflections, shafts of light, motion blur'],
  high: ['튕기는 빛과 촘촘한 잔디까지 모두', 'Bounced light and dense grass as well']
};

/** How finely the building is drawn. `level` is what is asked for, and `drawn` the level it is drawn at, which 'auto' has picked. */
export default function QualityButton({ level, drawn, onPick, className = '' }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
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
  return (
    <div className={`ld-quality ${className}`} ref={ref}>
      <button type="button" className="ld-plan" aria-expanded={open} onClick={() => setOpen(!open)}>
        {t('화질', 'Quality')} <b>{t(...NAMES[level])}</b>
      </button>
      {open && (
        <fieldset>
          <legend className="ld-sr">{t('화질', 'Quality')}</legend>
          {Object.keys(NAMES).map((k) => (
            <label key={k}>
              <input
                type="radio"
                name="ld-quality"
                checked={k === level}
                onChange={() => onPick(k)}
              />
              <span>
                <b>
                  {t(...NAMES[k])}
                  {k === 'auto' && level === 'auto' && drawn ? ` (${t(...NAMES[drawn])})` : ''}
                </b>
                {t(...DOES[k])}
              </span>
            </label>
          ))}
        </fieldset>
      )}
    </div>
  );
}
