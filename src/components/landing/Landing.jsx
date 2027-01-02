import React, { useCallback, useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { PROFILE } from '../../data/profileData';
import { BEFORE } from '../../data/versions';
import { keptPlace } from '../../utils/keepPlace';
import { isFirstRender } from '../usePageEnter';
import { DESK, HALL, ROOMS, roomOf } from './walk/tours';
import { show } from './walk/showTexts';
import Walk from './walk/Walk';
import HeroStop from './walk/HeroStop';
import DeskStop from './walk/DeskStop';
import EndStop from './walk/EndStop';
import SeaStop from './walk/SeaStop';
import LivingStop from './walk/LivingStop';
import ShowcaseStop from './walk/ShowcaseStop';
import DoorStop from './walk/DoorStop';
import WindowStop from './walk/WindowStop';
import WholeStop from './walk/WholeStop';
import WallStop from './walk/WallStop';
import TelemetryStop from './walk/TelemetryStop';
import BoardStop from './walk/BoardStop';
import VoiceStop from './walk/VoiceStop';
import LaptopStop from './walk/LaptopStop';
import SkillsStop from './walk/SkillsStop';
import ThenStop from './walk/ThenStop';

/** How far down the home and each room the visitor was last, in screens, so that the way back ends where it began. */
const places = {};

/** What works in each room that has something made for it. In the others hangs a large screen with what the project's own file says. */
const MAIN = {
  'log-entry-com-study': VoiceStop,
  'entry-data-quality-guard': BoardStop,
  'log-entry-f1': TelemetryStop,
  'log-entry-fco-liveboost': BoardStop,
  'log-entry-fco-trait': BoardStop,
  'log-entry-neis': LaptopStop,
  'log-entry-skill-collection': SkillsStop
};

const WHOLE = 1;
/** The things in a room to walk up to: how the project looked before, if it was made over, the one that works, and the board on the wall. */
const spotsOf = (r) =>
  [
    BEFORE[r.project] && { id: 'then', name: ['예전 모습', 'Before'] },
    { id: 'main', name: show(r.project).thing },
    { id: 'wall', name: ['결과', 'The result'] }
  ]
    .filter(Boolean)
    .map((s) => ({ ...s, stop: r.indexOf(s.id) }));

/** What can be seen in the lounge, and what it opens. */
const LOUNGE = [
  { id: 'career', opens: 'living', name: ['경력', 'Career'] },
  { id: 'certs', opens: 'kitchen', name: ['자격증', 'Certificates'] },
  { id: 'about', opens: 'bath', name: ['소개', 'About'] }
];

const WINDOW = HALL.indexOf('window');
const LIVING = HALL.indexOf('living');

/**
 * The home page: a villa with galleries round a park by the sea, one for every project. In its hall is a desk
 * with a board of everything there is, from which one is taken to any place, and scrolling on leads from room to room all the way
 * round (see walk/tours.js). A room is a page of its own, with an address, but the walk goes on into it: `room` is the
 * project whose room the visitor is in. `planAsked` changes whenever the front of the building or the desk is asked for. While another page
 * is read it stays, unseen (`away`), and `visit` counts how often the visitor has come back to it.
 */
export default function Landing({ away, visit, room, canEnterGarage, resume, isHere, planAsked, onDesk, onAtPlan, onEnterGarage, onOpenProject, onOpenList, onOpenCareer, onContact, onEnterRoom, onLeaveRoom }) {
  const { t } = useLanguage();
  const [asked, setAsked] = useState(null); // what was asked for in the lounge
  const tour = room ? roomOf(room) : HALL;

  // Where a tour begins. Loaded again, the page shows the place the reader was at from its first picture on. In
  // from outside he is at the door, and walks in; out of a room he is in front of its door, but the browser's
  // way back from the middle of a room leads to where he went in from, which is mostly the desk.
  const [begun, setBegun] = useState(() => {
    const kept = resume ? places[tour.key] : isFirstRender() ? keptPlace() / window.innerHeight : 0;
    // at a room's door there is nothing to read: straight in it begins with the whole of it
    return { tour, at: Math.max(kept || 0, room ? tour.screensTo(WHOLE) : 0), walkIn: false, planAsked, visit };
  });
  let start = begun;
  if (begun.visit !== visit) {
    // back from another page
    start = { tour, at: Math.max((resume && places[tour.key]) || 0, room ? tour.screensTo(WHOLE) : 0), walkIn: false, planAsked, visit };
    setBegun(start);
  } else if (begun.tour !== tour) {
    const walkedOut = !(places[begun.tour.key] > 0.1);
    const atDoor = room ? 0 : HALL.screensTo(begun.tour.door);
    const at = room ? 0 : planAsked !== begun.planAsked ? (planAsked.at === 'desk' ? HALL.screensTo(DESK) : 0) : walkedOut ? atDoor : (places.hall ?? atDoor);
    start = { tour, at, walkIn: Boolean(room), planAsked, visit };
    setBegun(start);
  }

  // The page goes dark behind the home page.
  useEffect(() => {
    if (away) return undefined;
    const root = document.documentElement;
    root.classList.add('ld-page');
    return () => root.classList.remove('ld-page');
  }, [away]);

  // The 3D garage's code is large: fetch it once the page is idle on a computer, so entering is quick.
  useEffect(() => {
    if (!canEnterGarage) return undefined;
    const slow = navigator.connection && (navigator.connection.saveData || /2g/.test(navigator.connection.effectiveType || ''));
    if (slow || !window.matchMedia('(pointer: fine)').matches) return undefined;
    const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1));
    const timer = setTimeout(() => idle(() => import('../world/garageEngine')), 6000);
    return () => clearTimeout(timer);
  }, [canEnterGarage]);

  const onPlace = useCallback(
    (screens) => {
      places[tour.key] = screens;
    },
    [tour]
  );

  const hall = {
    heading: t(PROFILE.nameKo, PROFILE.nameEn),
    alt: t(
      '바닷가 공원에 선 미술관 같은 건물. 하얀 저택 안에 안내 데스크가 있고, 저택에서 이어지는 유리 복도를 따라 하얀 벽돌 전시실이 프로젝트마다 한 동씩 공원을 둘러싸고 있습니다. 바다 쪽 끝 유리 너머는 #77 차가 선 개러지입니다.',
      'A building like a museum, in a park by the sea. In the white villa is an information desk, and from there passages of glass lead round the park, past a gallery of white brick for every project. Behind the glass at the end by the sea is a garage with car #77.'
    ),
    onDoor: (key, walk) => {
      if (key === 'window') {
        if (walk.at === WINDOW && canEnterGarage) walk.leave('out', onEnterGarage);
        else walk.goTo(WINDOW);
        return;
      }
      const door = ROOMS.find((r) => r.key === key);
      if (walk.at === door.door) onEnterRoom(door.project);
      else walk.goTo(door.door);
    },
    children: (walk) => (
      <>
        <div className="ld-labels">
          {ROOMS.map((r) => {
            const p = show(r.project);
            return (
              <div key={r.key} ref={walk.label(r.key)} className={walk.at === r.door ? 'is-here' : ''} style={{ '--ld-door': p.colour }}>
                <button type="button" tabIndex={-1} onClick={() => hall.onDoor(r.key, walk)}>
                  {t(...p.label)}
                </button>
              </div>
            );
          })}
          <div ref={walk.label('window')} className={walk.at === WINDOW ? 'is-here' : ''} style={{ '--ld-door': '#8b97ab' }}>
            <button type="button" tabIndex={-1} onClick={() => hall.onDoor('window', walk)}>
              {t('#77 개러지', 'Garage #77')}
            </button>
          </div>
          <div ref={walk.label('desk')} className={walk.at === DESK ? 'is-here' : ''}>
            <button type="button" tabIndex={-1} onClick={walk.toDesk}>
              {t('안내 데스크', 'Information desk')}
            </button>
          </div>
          {LOUNGE.map((l) => (
            <div key={l.id} ref={walk.label(l.id)} className="is-thing">
              <button
                type="button"
                tabIndex={-1}
                onClick={() => {
                  setAsked({ id: l.opens });
                  walk.goTo(LIVING);
                }}
              >
                {t(...l.name)}
              </button>
            </div>
          ))}
        </div>
        <HeroStop {...walk.stop('hero')} entering={walk.entering} goesIn={walk.goesIn} onStopped={walk.onStopped} onDesk={walk.through} onGoIn={walk.goIn} />
        <DeskStop
          {...walk.stop('desk')}
          surface={walk.surface}
          onBoard={walk.onBoard}
          onPoint={walk.point}
          warm={walk.warm}
          onEnter={(r) => onEnterRoom(r.project)}
          onGarage={canEnterGarage ? () => walk.leave('out', onEnterGarage) : () => walk.goTo(WINDOW)}
          onKept={(id) => {
            setAsked({ id });
            walk.goTo(LIVING);
          }}
          onContact={onContact}
          onStop={(stop) => walk.goTo(stop, 0, { leap: true })}
        />
        <LivingStop {...walk.stop('living')} asked={asked} onOpenCareer={onOpenCareer} />
        {ROOMS.map((r) => (
          <DoorStop key={r.key} {...walk.stop(r.key)} room={r} warm={walk.warm} onEnter={onEnterRoom} />
        ))}
        <WindowStop
          {...walk.stop('window')}
          canEnterGarage={canEnterGarage}
          onEnter={() => walk.leave('out', onEnterGarage)}
          onOpenList={onOpenList}
        />
        <SeaStop {...walk.stop('sea')} onContact={onContact} onDesk={walk.toDesk} />
        <EndStop {...walk.stop('end')} onContact={onContact} onDesk={walk.toDesk} onOpenList={onOpenList} />
      </>
    )
  };

  const inside = (r) => {
    const { project } = r;
    const p = show(project);
    const next = ROOMS[r.next];
    const spots = spotsOf(r);
    const before = BEFORE[project];
    const Main = MAIN[project] || ShowcaseStop;
    return {
      onBack: onLeaveRoom,
      heading: t(...p.name),
      alt: t(`${p.name[0]} 방`, `The room of ${p.name[1]}`),
      children: (walk) => {
        const open = () => walk.leave('in', () => onOpenProject(project));
        return (
          <>
            <WholeStop {...walk.stop('whole')} project={project} spots={spots} over={walk.over} onGo={walk.goTo} onOpen={open} />
            {before && (
              <ThenStop
                {...walk.telling('then')}
                title={before.name}
                steps={before.steps}
                actions={
                  <button type="button" className="ld-btn ld-btn--light" onClick={() => walk.goTo(r.indexOf('main'))}>
                    {t('지금 모습 보기', 'See it now')}
                  </button>
                }
              />
            )}
            <Main
              {...walk.telling('main')}
              project={project}
              {...(MAIN[project] ? {} : { card: p.card })}
              title={p.thing}
              steps={p.steps}
              actions={
                <button type="button" className="ld-btn ld-btn--light" onClick={() => walk.goTo(r.indexOf('wall'))}>
                  {t('결과 보기', 'See the result')}
                </button>
              }
            />
            <WallStop
              {...walk.telling('wall')}
              project={project}
              actions={
                <>
                  <button type="button" className="ld-btn ld-btn--light" onClick={open}>
                    {t('프로젝트 자세히 보기', 'Open the project')}
                  </button>
                  <button type="button" className="ld-btn ld-btn--quiet" onPointerEnter={() => walk.warm(next)} onFocus={() => walk.warm(next)} onClick={() => onEnterRoom(next.project)}>
                    {t(`옆방: ${show(next.project).label[0]}`, `Next: ${show(next.project).label[1]}`)}
                  </button>
                </>
              }
            />
          </>
        );
      }
    };
  };

  return (
    <div className={`ld${away ? ' is-away' : ''}`} {...(away ? { inert: '', 'aria-hidden': true } : {})}>
      <Walk away={away} visit={visit} tour={tour} startAt={start.at} walkIn={start.walkIn} isHere={isHere} onPlace={onPlace} planAsked={planAsked} onDesk={onDesk} onAtPlan={onAtPlan} {...(room ? inside(tour) : hall)} />
    </div>
  );
}
