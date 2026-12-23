import React from 'react';

/** Shared section heading: a title and one line under it. */
export default function SectionHead({ title, sub, titleId, as: Heading = 'h2' }) {
  return (
    <div className="ui-section-head">
      <Heading className="ui-title" id={titleId}>{title}</Heading>
      {sub && <p className="ui-sub">{sub}</p>}
    </div>
  );
}
