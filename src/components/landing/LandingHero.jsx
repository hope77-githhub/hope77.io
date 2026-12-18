import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { useLanguage } from '../../context/LanguageContext';
import { PROFILE } from '../../data/profileData';
import garageWide from '../../assets/images/landing/garage-wide.webp';
import garageTall from '../../assets/images/landing/garage-tall.webp';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Part 1. The garage at night, first as a window beside the name, then, as the reader scrolls, opening
 * out to the whole screen. The picture is the 3D garage itself, taken from where its camera starts, so
 * entering the garage carries on from it.
 */
export default function LandingHero({ canEnterGarage, onEnterGarage, onOpenRecord }) {
  const { t, lang } = useLanguage();
  const stageRef = useRef(null);
  const frameRef = useRef(null);
  const imgRef = useRef(null);
  const shadeRef = useRef(null);
  const copyRef = useRef(null);
  const entered = useRef(false);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const mm = gsap.matchMedia();
    mm.add(
      { motion: '(prefers-reduced-motion: no-preference)', portrait: '(orientation: portrait)' },
      ({ conditions }) => {
        const frame = frameRef.current;
        const copy = copyRef.current;
        if (!conditions.motion) return;

        // Where the window starts: beside the words on a wide screen, under them on a tall one. Worked
        // out from where the words end, so it never covers them on any screen.
        const edge = () => {
          const st = stage.getBoundingClientRect();
          const c = copy.getBoundingClientRect();
          return conditions.portrait
            ? Math.min(68, ((c.bottom - st.top + 20) / st.height) * 100)
            : Math.min(62, ((c.right - st.left + 40) / st.width) * 100);
        };
        const startClip = () =>
          conditions.portrait
            ? `inset(${edge().toFixed(2)}% 5% 4% 5% round 22px)`
            : `inset(14% 4% 10% ${edge().toFixed(2)}% round 28px)`;
        // The picture starts moved so the car sits in the middle of the window, and slides back as the
        // window opens, like the camera panning. The car is about half-way across and half-way down.
        const clamp = (v, hi) => Math.max(0, Math.min(hi, v));
        const startX = () => (conditions.portrait ? 0 : clamp((edge() + 96) / 2 - 49.5, 28));
        const startY = () => (conditions.portrait ? clamp((edge() + 96) / 2 - 48.5, 32) : 0);

        const open = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: 'top top',
            end: '+=90%',
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true
          }
        });
        open
          .fromTo(frame, { clipPath: startClip }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', duration: 1 }, 0)
          .fromTo(
            imgRef.current,
            { scale: 1.14, xPercent: startX, yPercent: startY },
            { scale: 1, xPercent: 0, yPercent: 0, ease: 'none', duration: 1 },
            0
          )
          // dark behind the words before the picture reaches them
          .fromTo(shadeRef.current, { opacity: 0 }, { opacity: 1, ease: 'none', duration: 0.45 }, 0.1);

        // On a tall screen the words sit where the garage opens out to, so they lift away and leave the
        // whole screen to it; the shade then only keeps the top bar and the page's edge readable.
        if (conditions.portrait) {
          stage.classList.add('is-opening');
          open.to(copy, { autoAlpha: 0, yPercent: -6, ease: 'none', duration: 0.4 }, 0.05);
        }

        // The page's one entrance: the name rises into place letter by letter, the rest follows. Played
        // once; a turn of the phone afterwards does not play it again.
        if (!entered.current) {
          gsap.from(copy.querySelectorAll('.ld-char'), { yPercent: 110, duration: 1, ease: 'power4.out', stagger: 0.06, delay: 0.1 });
          gsap.from(copy.querySelectorAll('.ld-hero-after'), { opacity: 0, duration: 0.7, ease: 'power2.out', stagger: 0.07, delay: 0.5 });
          gsap.from(frame, {
            opacity: 0,
            duration: 1.1,
            ease: 'power2.out',
            delay: 0.2,
            onComplete: () => {
              entered.current = true;
            }
          });
        }
        return () => stage.classList.remove('is-opening');
      },
      stage
    );
    return () => mm.revert();
  }, []);

  // the name, split into letters that can rise one by one; the English name takes two lines
  const nameLines = lang === 'en' ? ['Jahoon', 'Jang'] : [PROFILE.nameKo];

  const preload = () => {
    if (canEnterGarage) import('../world/garageEngine');
  };
  const toWork = () => {
    document.getElementById('work')?.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <section className="ld-hero" aria-labelledby="ld-hero-name">
      <div className="ld-hero-stage" ref={stageRef}>
        <div className="ld-hero-frame" ref={frameRef}>
          <picture>
            <source media="(orientation: portrait)" srcSet={garageTall} width="1440" height="2560" />
            <img
              ref={imgRef}
              className="ld-hero-img"
              src={garageWide}
              width="2560"
              height="1440"
              alt={t('밤의 피트 레인에서 본 #77 개러지. 가운데에 차가 서 있고, 뒤 벽에 프로젝트 화면이 켜져 있습니다.', 'The #77 garage at night, seen from the pit lane: the car in the middle, project screens lit on the back wall.')}
              fetchpriority="high"
            />
          </picture>
          <div className="ld-hero-shade" ref={shadeRef} aria-hidden="true" />
        </div>

        <div className="ld-wrap ld-hero-layout">
          <div className="ld-hero-copy" ref={copyRef}>
            <h1 className={`ld-hero-name${lang === 'en' ? ' ld-hero-name--en' : ''}`} id="ld-hero-name">
              <span className="ld-sr">{nameLines.join(' ')}</span>
              {nameLines.map((line) => (
                <span className="ld-line" key={line} aria-hidden="true">
                  {[...line].map((ch, i) => (
                    <span className="ld-char" key={i}>
                      {ch}
                    </span>
                  ))}
                </span>
              ))}
            </h1>
            <p className="ld-hero-lede ld-hero-after">
              {t('반복되는 수작업은 도구로 바꾸고, 결과는 데이터로 확인합니다.', 'I turn repetitive manual work into tools, and check the results with data.')}
            </p>
            <div className="ld-hero-actions ld-hero-after">
              {canEnterGarage ? (
                <>
                  <button type="button" className="ld-btn ld-btn--primary" onClick={onEnterGarage} onPointerEnter={preload} onFocus={preload}>
                    <i className="fas fa-cube" aria-hidden="true"></i>
                    {t('3D 개러지 들어가기', 'Enter the 3D garage')}
                  </button>
                  <button type="button" className="ld-btn ld-btn--quiet" onClick={toWork}>
                    {t('프로젝트 보기', 'See the projects')}
                  </button>
                </>
              ) : (
                <>
                  <button type="button" className="ld-btn ld-btn--primary" onClick={toWork}>
                    {t('프로젝트 보기', 'See the projects')}
                  </button>
                  <button type="button" className="ld-btn ld-btn--quiet" onClick={onOpenRecord}>
                    {t('경력과 자격 보기', 'See career and certifications')}
                  </button>
                </>
              )}
            </div>
            <p className="ld-hero-now ld-hero-after">
              <strong>{t(PROFILE.currentKo, PROFILE.currentEn)}</strong>
              <span>{t('2025.11 – 현재', 'Nov 2025 – present')}</span>
            </p>
            <p className="ld-hero-note ld-hero-after">
              {t('Red Bull Racing 팬으로서 만든 비공식 작업이며, 팀과는 관계가 없습니다.', 'An unofficial fan tribute to Red Bull Racing, not affiliated with the team.')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
