import React, { useLayoutEffect, useRef } from 'react';

/**
 * Segmented control: a white pill slides behind the active button (transitions-dev "Tabs sliding").
 * Children are `.ui-seg-btn` buttons; the active one carries `is-active`. `active` is the key of the
 * active button, so the pill moves when it changes.
 */
export default function Seg({ as: Tag = 'div', active, className = '', children, ...rest }) {
  const boxRef = useRef(null);
  const pillRef = useRef(null);
  const placed = useRef(false);

  const place = (animate) => {
    const pill = pillRef.current;
    const btn = boxRef.current?.querySelector('.ui-seg-btn.is-active');
    if (!pill) return;
    pill.style.opacity = btn && btn.offsetWidth ? '' : '0';
    if (!btn) return;
    if (!animate) pill.style.transition = 'none';
    pill.style.transform = `translate(${btn.offsetLeft}px, ${btn.offsetTop}px)`;
    pill.style.width = `${btn.offsetWidth}px`;
    pill.style.height = `${btn.offsetHeight}px`;
    if (!animate) {
      void pill.offsetWidth;
      pill.style.transition = '';
    }
  };

  useLayoutEffect(() => {
    place(placed.current);
    placed.current = true;
  }, [active]);

  // Labels change width with the language, the fonts and the window: the pill follows without moving
  useLayoutEffect(() => {
    let first = true;
    const observer = new ResizeObserver(() => {
      if (!first) place(false);
      first = false;
    });
    observer.observe(boxRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={boxRef} className={`ui-seg t-tabs ${className}`} {...rest}>
      <span className="t-tabs-pill" ref={pillRef} aria-hidden="true"></span>
      {children}
    </Tag>
  );
}
