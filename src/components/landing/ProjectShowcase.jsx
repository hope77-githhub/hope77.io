import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { PROJECT_CARDS, PROJECT_WORLDS, projectCard } from '../../data/projects';
import { CASE_STUDIES_DATA } from '../../data/caseStudiesData';
import LapBoard from './LapBoard';
import PassBoard from './PassBoard';
import ByteCounter from './ByteCounter';
import ScreenPreview from './ScreenPreview';

const F1 = projectCard(PROJECT_WORLDS.race[0]);
const F1_DEMO = CASE_STUDIES_DATA.find((c) => c.id === F1.id)?.demoUrl;
const FOOTBALL = PROJECT_WORLDS.football.map(projectCard);
const [RESEARCH, COUNTER] = PROJECT_WORLDS.tools.map(projectCard);
const TOTAL = PROJECT_CARDS.length;

function CardWords({ card, children }) {
  const { t } = useLanguage();
  return (
    <>
      <h4 className="ld-card-title">{t(card.titleKo, card.titleEn)}</h4>
      <p className="ld-card-text">{t(card.summaryKo, card.summaryEn)}</p>
      <p className="ld-card-stat">
        <b>
          {card.statValue}
          {t(card.statUnitKo, ` ${card.statUnitEn}`)}
        </b>
        <span>{t(card.statLabelKo, card.statLabelEn)}</span>
      </p>
      <div className="ld-card-actions">{children}</div>
    </>
  );
}

/**
 * Part 2. The projects by subject, each with something of its own to move: a lap to rub back and forth,
 * a pitch to pass the ball around, a sentence to count.
 */
export default function ProjectShowcase({ onOpenProject, onRace, onShoot }) {
  const { t, lang } = useLanguage();
  return (
    <section className="ld-work" id="work" aria-labelledby="ld-work-title">
      <div className="ld-wrap">
        <header className="ld-work-head">
          <h2 className="ld-h2" id="ld-work-title">
            {t('프로젝트', 'Projects')}
          </h2>
          <p className="ld-work-intro">
            {t('레이스는 레이스끼리, 축구는 축구끼리 묶었습니다. 셋 다 직접 움직여 볼 수 있습니다.', 'Racing with racing, football with football. You can move things in all three.')}
          </p>
        </header>
      </div>

      <section className="ld-world ld-world--race" id="race" aria-labelledby="ld-race-title">
        <div className="ld-wrap">
          <LapBoard>
            <h3 className="ld-h3" id="ld-race-title">
              {t('레이스', 'Racing')}
            </h3>
            <p>
              {t('F1 게임이 1초에 60번 보내는 값을 읽어 무전하는 도구입니다. 그래프를 문지르면 랩을 앞뒤로 넘길 수 있습니다.', 'A tool that reads the values the F1 game sends 60 times a second and talks to you on the radio. Rub along the graph to move through the lap.')}
            </p>
          </LapBoard>
          <div className="ld-race-foot">
            <div className="ld-race-words">
              <CardWords card={F1}>
                <button type="button" className="ld-btn ld-btn--light" onClick={() => onOpenProject(F1.id)}>
                  {t('프로젝트 자세히 보기', 'Open the project')}
                </button>
                {F1_DEMO && (
                  <a className="ld-btn ld-btn--quiet" href={F1_DEMO} target="_blank" rel="noopener noreferrer">
                    {t('데모 보기', 'Watch the demo')}
                  </a>
                )}
              </CardWords>
            </div>
            {onRace && (
              <button type="button" className="ld-grid-call" onClick={onRace}>
                <span className="ld-grid-lamps" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                <span className="ld-grid-call-text">
                  <strong>{t('출발 반응 시간 재기', 'Test your start')}</strong>
                  <span>{t('출발하면 3D 개러지로 들어갑니다.', 'The start takes you into the 3D garage.')}</span>
                </span>
              </button>
            )}
          </div>
          <p className="ld-world-note">
            {t('랩은 상하이 서킷의 모양으로 계산한 예시이고, 무전도 예시 문장입니다.', 'The lap is an example worked out from the shape of the Shanghai circuit, and the radio lines are examples too.')}
          </p>
        </div>
      </section>

      <section className="ld-world ld-world--football" id="football" aria-labelledby="ld-football-title">
        <div className="ld-wrap">
          <div className="ld-world-head">
            <h3 className="ld-h3" id="ld-football-title">
              {t('축구', 'Football')}
            </h3>
            <p>{t('FC 온라인과 경기 데이터를 다룬 프로젝트 셋입니다. 이름을 고르면 공이 그쪽으로 갑니다.', 'Three projects about FC Online and match data. Pick a name and the ball goes there.')}</p>
          </div>
          <PassBoard cards={FOOTBALL} total={TOTAL} onOpenProject={onOpenProject} onShoot={onShoot} />
        </div>
      </section>

      <section className="ld-world ld-world--tools" id="research" aria-labelledby="ld-tools-title">
        <div className="ld-wrap">
          <div className="ld-world-head">
            <h3 className="ld-h3" id="ld-tools-title">
              {t('연구와 도구', 'Research and tools')}
            </h3>
            <p>{t('e스포츠 팀의 대화를 분석한 논문과, 학교에서 쓰는 글자 수 계산기입니다.', 'A paper on how eSports teams talk, and a length counter for schools.')}</p>
          </div>
          <div className="ld-research">
            <div className="ld-research-screen">
              <ScreenPreview project={RESEARCH} lang={lang} total={TOTAL} />
            </div>
            <div className="ld-research-words">
              <CardWords card={RESEARCH}>
                <button type="button" className="ld-btn ld-btn--light" onClick={() => onOpenProject(RESEARCH.id)}>
                  {t('프로젝트 자세히 보기', 'Open the project')}
                </button>
              </CardWords>
            </div>
          </div>
          <div className="ld-counter">
            <div className="ld-counter-words">
              <CardWords card={COUNTER}>
                <button type="button" className="ld-btn ld-btn--light" onClick={() => onOpenProject(COUNTER.id)}>
                  {t('프로젝트 자세히 보기', 'Open the project')}
                </button>
              </CardWords>
            </div>
            <ByteCounter />
          </div>
        </div>
      </section>
    </section>
  );
}
