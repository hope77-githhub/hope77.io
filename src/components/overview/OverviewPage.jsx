import React, { useState } from 'react';
import { DEFAULT_PROJECT_ID, projectCard } from '../../data/projects';
import ProfileSection from '../ProfileSection';
import ProjectsOverview from '../ProjectsOverview';
import HistorySection from '../HistorySection';
import { CertificationsSection, PrinciplesSection } from '../CredentialsSection';
import PaddockLounge from '../PaddockLounge';
import usePageEnter from '../usePageEnter';
import useMedia from '../useMedia';
import OverviewMenu from './OverviewMenu';
import FindBox from './FindBox';

// No explicit behavior: the CSS decides (smooth, or instant under reduced motion)
const jumpTo = (id) => document.getElementById(id)?.scrollIntoView({ block: 'start' });

/** The 2D overview: who he is, the projects, career, certifications, how he works, and the mini game. */
export default function OverviewPage({ lastProjectId, note, onOpenProject }) {
  const enter = usePageEnter();
  const wide = useMedia('(min-width: 900px)');
  // Back from a project, the list still has that one chosen
  const [selectedId, setSelectedId] = useState(() => (projectCard(lastProjectId) ? lastProjectId : DEFAULT_PROJECT_ID));
  const [sheetOpen, setSheetOpen] = useState(false);

  const choose = (id) => {
    setSelectedId(id);
    if (!wide) setSheetOpen(true);
  };

  // From the menu or the search the list may be off screen
  const chooseFromAfar = (id) => {
    choose(id);
    if (!wide) return;
    const top = document.getElementById('projects-overview').getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight * 0.4) jumpTo('projects-overview');
  };

  return (
    <div className={`ui-wrap ov${enter}`}>
      <div className="ov-rail">
        <OverviewMenu selectedId={selectedId} onChooseProject={chooseFromAfar} onJump={jumpTo} />
      </div>

      <div className="ov-main">
        <div className="ov-top">
          <div>
            {note}
            <ProfileSection
              onNavigateToProjects={() => jumpTo('projects-overview')}
              onNavigateToHistory={() => jumpTo('history')}
            />
          </div>
          <ProjectsOverview
            selectedId={selectedId}
            wide={wide}
            sheetOpen={sheetOpen}
            onChoose={choose}
            onCloseSheet={() => setSheetOpen(false)}
            onOpenProject={onOpenProject}
          />
          <FindBox onChoose={chooseFromAfar} />
        </div>

        <HistorySection onNavigateToProject={onOpenProject} />
        <CertificationsSection />
        <PrinciplesSection />
        <div className="ui-section ui-lounge">
          <PaddockLounge />
        </div>
      </div>
    </div>
  );
}
