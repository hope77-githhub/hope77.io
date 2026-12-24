import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

// Diagrams are drawn outside this repo (diagram-design build scripts) and
// exported here as <slug>.<lang>.svg. Each file loads on demand as raw SVG
// text and is inlined, so it uses the page's own fonts.
const SOURCES = import.meta.glob('../assets/diagrams/*.svg', { query: '?raw', import: 'default' });

// The diagrams use their own fonts. They load with the first diagram instead of with every page.
const DIAGRAM_FONTS =
  'https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700&family=Geist+Mono:wght@400;500;600&family=Instrument+Serif:ital@0;1&family=Noto+Serif+KR:wght@400&display=swap';

function loadDiagramFonts() {
  if (typeof document === 'undefined' || document.querySelector('link[data-diagram-fonts]')) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = DIAGRAM_FONTS;
  link.dataset.diagramFonts = '';
  document.head.appendChild(link);
}

// The small grey and green labels stand on tinted cards, where the drawing's own shades are a little weak
const firmer = (svg) => svg.replace(/#64748b\b/gi, '#5a687c').replace(/#097c47\b/gi, '#08713f');

const MIN_FIT = 0.6; // below this the 12px labels get too small: scroll instead
const MIN_ZOOM = 0.4;
const MAX_ZOOM = 2.0;

function loaderFor(slug, lang) {
  return SOURCES[`../assets/diagrams/${slug}.${lang}.svg`] || SOURCES[`../assets/diagrams/${slug}.ko.svg`];
}

export default function DiagramViewer({ diagram, title }) {
  const { t, lang } = useLanguage();
  const [svg, setSvg] = useState('');
  const [failed, setFailed] = useState(false);
  const [zoom, setZoom] = useState(null); // null = fit to the card width
  const [fit, setFit] = useState(1);
  const [isWide, setIsWide] = useState(false);
  const canvasRef = useRef(null);

  useEffect(() => {
    loadDiagramFonts();
    let alive = true;
    const load = loaderFor(diagram, lang);
    setFailed(false);
    if (!load) {
      setFailed(true);
      return undefined;
    }
    load()
      .then((text) => alive && setSvg(firmer(text)))
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, [diagram, lang]);

  useEffect(() => {
    setZoom(null);
  }, [diagram]);

  // natural width of the drawing, from its viewBox
  const naturalWidth = useMemo(() => {
    const m = svg.match(/viewBox="0 0 ([\d.]+) [\d.]+"/);
    return m ? parseFloat(m[1]) : 1000;
  }, [svg]);

  // fit = share of the natural size that fits inside the canvas
  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return undefined;
    const measure = () => {
      const style = getComputedStyle(el);
      const inner = el.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      setFit(Math.max(MIN_FIT, Math.min(1, inner / naturalWidth)));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [naturalWidth]);

  const scale = zoom ?? fit;
  const percent = Math.round(scale * 100);
  const stepZoom = (delta) =>
    setZoom(Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.round((scale + delta) * 10) / 10)));

  return (
    <div className={`cs-mermaid-diagram-card ${isWide ? 'is-wide-mode' : ''}`}>
      <div className="cs-mermaid-diagram-header">
        <div className="cs-mermaid-meta-left">
          {title && (
            <h4 className="mermaid-card-title">
              <span>{title}</span>
            </h4>
          )}
        </div>

        <div className="cs-mermaid-zoom-toolbar">
          <span className="zoom-label">{t('크기 조절:', 'Zoom:')}</span>

          <div className="zoom-btn-group">
            <button
              type="button"
              className="btn-zoom-ctrl"
              onClick={() => stepZoom(-0.1)}
              title={t('축소', 'Zoom out')}
              disabled={scale <= MIN_ZOOM}
            >
              <i className="fas fa-minus"></i>
            </button>
            <span className="zoom-percent-display">{percent}%</span>
            <button
              type="button"
              className="btn-zoom-ctrl"
              onClick={() => stepZoom(0.1)}
              title={t('확대', 'Zoom in')}
              disabled={scale >= MAX_ZOOM}
            >
              <i className="fas fa-plus"></i>
            </button>
          </div>

          <div className="zoom-presets">
            <button
              type="button"
              className={`btn-zoom-preset ${zoom === null ? 'is-active' : ''}`}
              onClick={() => setZoom(null)}
              title={t('카드 너비에 맞추기', 'Fit to the card')}
            >
              {t('맞춤', 'Fit')}
            </button>
            <button
              type="button"
              className={`btn-zoom-preset ${zoom === 1 ? 'is-active' : ''}`}
              onClick={() => setZoom(1)}
              title={t('원래 크기', 'Actual size')}
            >
              100%
            </button>
          </div>

          <button
            type="button"
            className={`btn-zoom-wide ${isWide ? 'is-active' : ''}`}
            onClick={() => setIsWide((prev) => !prev)}
            title={isWide ? t('기본 너비로 복원', 'Back to default width') : t('화면 전체 너비로 확장', 'Expand to full width')}
          >
            <i className={`fas ${isWide ? 'fa-compress' : 'fa-expand'}`}></i>
            <span>{isWide ? t('기본 너비', 'Default width') : t('넓게 보기', 'Wide view')}</span>
          </button>
        </div>
      </div>

      <div className="dg-canvas" ref={canvasRef}>
        {failed ? (
          <p className="dg-error">{t('다이어그램을 불러오지 못했습니다.', 'The diagram could not be loaded.')}</p>
        ) : (
          <div
            className="dg-host"
            style={{ width: `${Math.round(naturalWidth * scale)}px` }}
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        )}
      </div>
    </div>
  );
}
