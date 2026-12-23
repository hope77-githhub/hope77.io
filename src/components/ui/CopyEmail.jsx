import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';

const REVERT_MS = 1500; // --copy-revert in motion.css
const SWAP_MS = 180; // --copy-text in motion.css

/** An email address with a copy button (transitions-dev "Copy to clipboard"). */
export default function CopyEmail({ email }) {
  const { t } = useLanguage();
  const [state, setState] = useState('idle'); // idle, copied or failed
  const [hover, setHover] = useState(false);
  const tipRef = useRef(null);
  const textRef = useRef(null);
  const timer = useRef(0);

  const label = {
    idle: t('메일 주소 복사', 'Copy the address'),
    copied: t('복사했습니다', 'Copied'),
    failed: t('복사하지 못했습니다. 주소를 눌러 주세요.', 'Could not copy. Press the address instead.')
  }[state];

  useEffect(() => () => clearTimeout(timer.current), []);

  // The label blurs out, changes, and blurs back in while the tip eases to its new width
  useEffect(() => {
    const text = textRef.current;
    const ctx = document.createElement('canvas').getContext('2d');
    const cs = getComputedStyle(text);
    ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    tipRef.current.style.setProperty('--tip-w', `${Math.ceil(ctx.measureText(label).width) + 26}px`);
    if (!text.textContent) {
      text.textContent = label;
      return undefined;
    }
    text.classList.add('is-swap');
    const swap = setTimeout(() => {
      text.textContent = label;
      text.classList.remove('is-swap');
    }, SWAP_MS);
    return () => clearTimeout(swap);
  }, [label]);

  const copy = async () => {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(email);
      setState('copied');
    } catch {
      setState('failed');
    }
    timer.current = setTimeout(() => setState('idle'), REVERT_MS);
  };

  return (
    <span className="t-copy ui-copy" data-state={state}>
      <a className="ui-text-link" href={`mailto:${email}`}>
        {email}
      </a>
      <button
        type="button"
        className="t-copy-btn"
        aria-label={t('메일 주소 복사', 'Copy the email address')}
        onClick={copy}
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => setHover(false)}
      >
        <svg className="t-copy-icon" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="9" y="9" width="11" height="11" rx="2.5" />
          <path d="M5.5 15H5a1.5 1.5 0 0 1-1.5-1.5V5A1.5 1.5 0 0 1 5 3.5h8.5A1.5 1.5 0 0 1 15 5v.5" />
        </svg>
        <svg className="t-copy-check" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      </button>
      <span className="t-copy-tip" data-state={hover || state !== 'idle' ? 'open' : 'closed'} role="status" ref={tipRef}>
        <span ref={textRef}></span>
      </span>
    </span>
  );
}
