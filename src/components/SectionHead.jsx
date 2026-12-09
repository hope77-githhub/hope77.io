import React from 'react';

/** Shared section heading: small blue eyebrow, bold title, grey sub line. */
export default function SectionHead({ eyebrow, title, sub, action, titleId, as: Heading = 'h2' }) {
  return (
    <div className="ui-section-head">
      <div className="ui-section-head-text">
        {eyebrow && <span className="ui-eyebrow">{eyebrow}</span>}
        <Heading className="ui-title" id={titleId}>{title}</Heading>
        {sub && <p className="ui-sub">{sub}</p>}
      </div>
      {action}
    </div>
  );
}
