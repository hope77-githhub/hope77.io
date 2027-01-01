import React from 'react';
import SkillFinder from './SkillFinder';
import Shows from './Shows';

/** The console in the skills' room: the real site's own game screen, and the search that finds a skill by a sentence. */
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
