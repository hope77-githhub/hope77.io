import React, { useEffect, useState } from 'react';

const EXPAND_MS = 250; // --acc-expand in motion.css

/**
 * The body of a collapsible row (transitions-dev "Accordion expand"). Its parent carries
 * `t-acc` and `data-open`. The content is built the first time the row opens and then kept,
 * so closing can animate too.
 */
export default function AccPanel({ open, id, className = '', children }) {
  const [built, setBuilt] = useState(open);
  // Once fully open the body stops clipping, so a wide diagram may grow past the column
  const [settled, setSettled] = useState(open);
  if (open && !built) setBuilt(true);

  useEffect(() => {
    if (!open) {
      setSettled(false);
      return undefined;
    }
    const timer = setTimeout(() => setSettled(true), EXPAND_MS + 30);
    return () => clearTimeout(timer);
  }, [open]);

  return (
    <div className="t-acc-panel" id={id} inert={open ? undefined : ''}>
      <div className="t-acc-panel-inner" data-settled={open && settled}>
        {(open || built) && <div className={className}>{children}</div>}
      </div>
    </div>
  );
}
