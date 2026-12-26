import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useLanguage } from '../../context/LanguageContext';

const CLOSE_AT = 30; // percent of the sheet's height, --sheet-threshold in motion.css
const FLICK = 0.11; // px per ms: a pull this fast puts the sheet away, however short
const SLIP = 10; // px: under this it was a tap, not a flick

/**
 * Bottom sheet for phones (transitions-dev "Drawer / sheet"). It stays in the page while closed, so
 * closing can animate. Pull the bar at its top down to put it away.
 */
export default function Sheet({ open, onClose, title, children }) {
  const { t } = useLanguage();
  const panelRef = useRef(null);
  const drag = useRef(null);
  const cameFrom = useRef(null); // where the focus was: it goes back there
  if (!open) cameFrom.current = null;
  else if (!cameFrom.current) cameFrom.current = document.activeElement;
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  // The page behind neither scrolls nor takes the focus. Both end in the same commit that closes the
  // sheet, so a jump right after it lands
  useLayoutEffect(() => {
    if (!open) return undefined;
    const root = document.documentElement;
    const page = document.getElementById('root');
    const before = root.style.overflow;
    root.style.overflow = 'hidden';
    page.inert = true;
    return () => {
      root.style.overflow = before;
      page.inert = false;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const from = cameFrom.current;
    panelRef.current?.focus({ preventScroll: true });
    const onKey = (e) => {
      if (e.key === 'Escape') closeRef.current();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      if (from && from !== document.body && document.contains(from)) from.focus({ preventScroll: true });
      else document.activeElement?.blur();
    };
  }, [open]);

  const onPointerDown = (e) => {
    if (!open || drag.current || e.target.closest('button')) return;
    drag.current = { finger: e.pointerId, start: e.clientY, at: performance.now(), by: 0 };
    e.currentTarget.setPointerCapture?.(e.pointerId);
    panelRef.current.classList.add('is-dragging');
  };
  const onPointerMove = (e) => {
    if (drag.current?.finger !== e.pointerId) return;
    let by = e.clientY - drag.current.start;
    if (by < 0) by *= 0.2; // pulled the wrong way: it gives a little
    drag.current.by = by;
    panelRef.current.style.translate = `0 ${by}px`;
  };
  const onPointerEnd = (e) => {
    if (drag.current?.finger !== e.pointerId) return;
    const { by, at } = drag.current;
    const panel = panelRef.current;
    const speed = by / Math.max(1, performance.now() - at);
    drag.current = null;
    panel.classList.remove('is-dragging');
    panel.style.translate = '';
    if (by > (panel.offsetHeight * CLOSE_AT) / 100 || (by > SLIP && speed > FLICK)) closeRef.current();
  };

  return createPortal(
    <div className="t-sheet ui-sheet" data-state={open ? 'open' : 'closed'} data-side="bottom" inert={open ? undefined : ''}>
      <div className="t-sheet-overlay" onClick={() => closeRef.current()}></div>
      <div className="t-sheet-panel" role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} ref={panelRef}>
        <div
          className="ui-sheet-bar"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
        >
          <div className="t-sheet-handle"></div>
          <strong>{title}</strong>
          <button type="button" className="ui-icon-btn t-press t-press--icon" onClick={() => closeRef.current()} aria-label={t('닫기', 'Close')}>
            <i className="fas fa-xmark" aria-hidden="true"></i>
          </button>
        </div>
        <div className="ui-sheet-scroll">{children}</div>
      </div>
    </div>,
    document.body
  );
}
