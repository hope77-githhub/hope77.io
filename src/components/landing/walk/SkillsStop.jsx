import React from 'react';
import SkillFinder from './SkillFinder';
import Shows from './Shows';

/** The monitor in the skills' room: the galaxies of the real site, and the search that finds a skill by a sentence. */
export default function SkillsStop({ surface, stop, near, still, turn, ...words }) {
  return (
    <Shows turn={turn} {...words}>
      <div className="ld-surf" ref={surface('laptop', { stop })}>
        <div className="ld-scr ld-app ld-app--skills is-on">
          <SkillFinder step={turn} wake={near} />
        </div>
      </div>
    </Shows>
  );
}
