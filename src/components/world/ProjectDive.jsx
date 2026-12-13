import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { ORDERED_CASE_STUDIES, PROJECT_CARDS } from '../../data/projects';
import ProjectStory from '../ProjectStory';
import { paintScreenBase, paintScreenScene, SCREEN_FONT, toneOf } from './projectScreens';

/** How long the picture takes to grow back to the screen's size before the camera pulls away. */
export const DIVE_EXIT_MS = 420;
/** Then the view fades into the garage over this long. */
export const DIVE_FADE_MS = 220;

const pad2 = (n) => String(n).padStart(2, '0');

/**
 * Inside a project's screen. The camera has flown into the monitor until it fills the window; this takes
 * over from it with the same picture at the same size, which then settles at the top while the project's
 * story comes up underneath. Leaving plays it backwards: the picture grows back, then the garage returns.
 */
export default function ProjectDive({ project, leaving, reducedMotion, onClose, onStep, onOpenFull }) {
  const { t, lang } = useLanguage();
  const cs = ORDERED_CASE_STUDIES.find((c) => c.id === project.id) || {};
  const index = PROJECT_CARDS.findIndex((p) => p.id === project.id);
  const total = PROJECT_CARDS.length;
  const prev = PROJECT_CARDS[(index - 1 + total) % total];
  const next = PROJECT_CARDS[(index + 1) % total];
  const pick = (ko, en) => (lang === 'en' ? en ?? ko : ko);
  const shortTitle = (p) => pick(p.titleKo, p.titleEn);

  const [phase, setPhase] = useState(reducedMotion ? 'open' : 'enter');
  const rootRef = useRef(null);
  const scrollRef = useRef(null);
  const canvasRef = useRef(null);
  const backRef = useRef(null);
  const [size] = useState(() => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(Math.min(2048, Math.max(960, window.innerWidth * dpr)));
    return [w, Math.round((w * 9) / 16)];
  });

  // first the picture fills the window like the screen did, then it settles at the top. Reading the
  // layout makes the browser take in the first look before it changes, so the change is animated.
  useEffect(() => {
    if (reducedMotion) return;
    rootRef.current?.getBoundingClientRect();
    setPhase('open');
  }, [reducedMotion]);

  useEffect(() => {
    if (!leaving) return;
    scrollRef.current?.scrollTo({ top: 0, behavior: 'instant' });
    setPhase('leave');
  }, [leaving]);

  useEffect(() => {
    backRef.current?.focus({ preventScroll: true });
  }, []);

  // another project: back to the top of it
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: 'instant' });
  }, [project.id]);

  // the picture: the same drawing as the screen in the garage, at the same moment of its animation
  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return undefined;
    const g = cv.getContext('2d');
    const opts = { lang, font: SCREEN_FONT, index: index + 1, total };
    let alive = true;
    const paintAll = () => paintScreenBase(g, cv.width, cv.height, project, { ...opts, t: reducedMotion ? 3 : performance.now() / 1000 });
    paintAll();
    document.fonts?.ready.then(() => alive && paintAll());
    if (reducedMotion) {
      return () => {
        alive = false;
      };
    }
    let raf = 0;
    let last = 0;
    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      if (now - last < 33) return;
      // scrolled past it: no need to keep drawing
      if (scrollRef.current && scrollRef.current.scrollTop > cv.clientHeight + 40) return;
      last = now;
      paintScreenScene(g, cv.width, cv.height, project, now / 1000, opts);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
    };
  }, [project, lang, index, total, reducedMotion]);

  const title = pick(cs.titleKo, cs.titleEn) || shortTitle(project);
  const roles = pick(cs.roleItemsKo, cs.roleItemsEn) || [];
  const tech = cs.techStack || [];
  const data = pick(cs.dataUsedKo, cs.dataUsedEn) || [];

  return (
    <div
      ref={rootRef}
      className="cw-dive"
      data-phase={phase}
      style={{ '--tone': toneOf(project.id) }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cw-dive-title"
    >
      <div className="cw-dive-scroll" ref={scrollRef}>
        <div className="cw-dive-hero">
          <canvas ref={canvasRef} width={size[0]} height={size[1]} aria-hidden="true" />
        </div>

        <article className="cw-dive-body" key={project.id}>
          <div className="cw-dive-chips">
            <span className={`cw-status cw-status--${project.statusType}`}>{pick(project.statusKo, project.statusEn)}</span>
            <span className="cw-dive-chip">{pick(project.periodKo, project.periodEn)}</span>
            {cs.category && <span className="cw-dive-chip">{cs.category}</span>}
          </div>
          <h2 className="cw-dive-title" id="cw-dive-title">
            {title}
          </h2>
          <p className="cw-dive-lead">{pick(cs.oneLinerKo, cs.oneLinerEn)}</p>

          <dl className="cw-dive-facts">
            {roles.length > 0 && (
              <div>
                <dt>{t('역할', 'Role')}</dt>
                <dd>
                  {roles.map((r) => (
                    <span className="cw-dive-tag" key={r}>
                      {r}
                    </span>
                  ))}
                </dd>
              </div>
            )}
            {tech.length > 0 && (
              <div>
                <dt>{t('기술', 'Tech')}</dt>
                <dd>
                  {tech.map((r) => (
                    <span className="cw-dive-tag" key={r}>
                      {r}
                    </span>
                  ))}
                </dd>
              </div>
            )}
            {data.length > 0 && (
              <div>
                <dt>{t('데이터', 'Data')}</dt>
                <dd>
                  {data.map((r) => (
                    <span className="cw-dive-tag cw-dive-tag--data" key={r}>
                      {r}
                    </span>
                  ))}
                </dd>
              </div>
            )}
          </dl>

          {cs.story && (
            <div className="cw-dive-story">
              <ProjectStory story={cs.story} projectId={`dive-${cs.id}`} />
            </div>
          )}

          <footer className="cw-dive-foot">
            <button type="button" className="cw-btn cw-btn--primary cw-dive-full" onClick={() => onOpenFull(project.id)}>
              {t('전체 케이스 스터디 보기', 'Read the full case study')}
              <i className="fas fa-arrow-right" aria-hidden="true"></i>
            </button>
            <div className="cw-dive-pager">
              <button type="button" className="cw-dive-page" onClick={() => onStep(-1)}>
                <small>
                  <i className="fas fa-arrow-left" aria-hidden="true"></i> {t('이전 프로젝트', 'Previous')}
                </small>
                <span>{shortTitle(prev)}</span>
              </button>
              <button type="button" className="cw-dive-page cw-dive-page--next" onClick={() => onStep(1)}>
                <small>
                  {t('다음 프로젝트', 'Next')} <i className="fas fa-arrow-right" aria-hidden="true"></i>
                </small>
                <span>{shortTitle(next)}</span>
              </button>
            </div>
          </footer>
        </article>
      </div>

      <header className="cw-dive-bar">
        <button ref={backRef} type="button" className="cw-dive-back" onClick={onClose}>
          <i className="fas fa-arrow-left" aria-hidden="true"></i>
          <span>{t('개러지로 나가기', 'Back to the garage')}</span>
        </button>
        <span className="cw-dive-crumb" aria-hidden="true">
          PROJECT {pad2(index + 1)} / {pad2(total)}
        </span>
        <div className="cw-dive-steps">
          <button type="button" className="cw-icon-btn" onClick={() => onStep(-1)} aria-label={`${t('이전 프로젝트', 'Previous project')}: ${shortTitle(prev)}`}>
            <i className="fas fa-chevron-left" aria-hidden="true"></i>
          </button>
          <button type="button" className="cw-icon-btn" onClick={() => onStep(1)} aria-label={`${t('다음 프로젝트', 'Next project')}: ${shortTitle(next)}`}>
            <i className="fas fa-chevron-right" aria-hidden="true"></i>
          </button>
        </div>
      </header>
    </div>
  );
}
