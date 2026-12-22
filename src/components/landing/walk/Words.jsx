import React from 'react';

/** The words of one stop: they stand beside the thing (or under it, in an upright window) while the visitor is there. */
export default function Words({ id, here, onFocus, style, title, label, before, children, surfaces }) {
  return (
    <section className={`ld-stop ld-stop--${id}${here ? ' is-here' : ''}`} style={style} onFocus={onFocus} aria-labelledby={title ? `ld-${id}-title` : undefined} aria-label={title ? undefined : label || id}>
      <div className="ld-words">
        {before}
        {title && (
          <h2 className="ld-words-title" id={`ld-${id}-title`}>
            {title}
          </h2>
        )}
        {children}
      </div>
      {surfaces}
    </section>
  );
}
