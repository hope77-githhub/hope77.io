// What is written in the building: the site's name on the brick of the first gallery, the word on the desk, every project's name on the wall of its
// room, where one sees it coming, and in the lounge the certificates and the portrait. All of it comes from the site's own data, in
// the language of the page. The live building has it on its walls (houseSigns.js), and the photographs have it laid over them (housePhotos.js).
import { CERTIFICATIONS } from '../../../data/profileData';
import { show } from '../walk/showTexts';
import portrait from '../../../assets/images/profile/jahoon-jang-portrait.jpeg';
import { BAYS, EDGE, HALF, LONG, LOUNGE } from './plan';

const FONT = '"Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif';
const INK = '#2a2420';
/** So many points a metre of writing has. */
const FINE = 360;

/** Breaks words into lines no wider than `most`, and answers with the size at which they fit on `lines` lines. */
function fit(g, text, most, size, lines) {
  for (let px = size; ; px *= 0.94) {
    g.font = `700 ${px}px ${FONT}`;
    const rows = [''];
    for (const word of text.split(' ')) {
      const longer = rows.at(-1) ? `${rows.at(-1)} ${word}` : word;
      if (g.measureText(longer).width <= most || !rows.at(-1)) rows[rows.length - 1] = longer;
      else rows.push(word);
    }
    if ((rows.length <= lines && rows.every((r) => g.measureText(r).width <= most)) || px < size * 0.45) return { rows, px };
  }
}

/**
 * All of it: flat pieces of `w` by `h` metres with their middle at `at`, turned by `turn`, in the building or in a bay. `id` is the stop it is read from, `paper`
 * says that it covers what is behind it, and `write(lang)` draws it on its canvas.
 * @returns {{ pieces: object[], ready: Promise }}  ready: when the letters have come (but they are not waited for long) and the portrait is there
 */
export function signTexts() {
  const pieces = [];
  const add = (piece, draw) => {
    const { w, h, fine = FINE } = piece;
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(w * fine);
    canvas.height = Math.round(h * fine);
    const g = canvas.getContext('2d');
    const write = (lang) => {
      g.clearRect(0, 0, canvas.width, canvas.height);
      draw(g, canvas.width, canvas.height, (ko, en) => (lang === 'en' ? en : ko) || ko || en || '');
    };
    pieces.push({ turn: 0, bay: null, paper: false, ...piece, canvas, write });
  };

  // the name of the house, on the brick one sees from the drive
  add({ id: 'house', w: 5.4, h: 1.05, at: [BAYS[0].x + 1.2, 2.35, BAYS[0].z + LONG / 2 + 0.008], fine: 190 }, (g, w, h) => {
    g.fillStyle = INK;
    g.textBaseline = 'alphabetic';
    g.letterSpacing = `${-0.03 * h}px`;
    g.font = `700 ${h * 0.72}px ${FONT}`;
    g.fillText('hope77.io', 0, h * 0.74);
  });
  // the word on the desk
  add({ id: 'desk', w: 1.3, h: 0.3, at: [0.22, 0.56, -0.544] }, (g, w, h, say) => {
    g.fillStyle = INK;
    g.textBaseline = 'alphabetic';
    g.letterSpacing = `${-0.02 * h}px`;
    g.font = `700 ${h * 0.68}px ${FONT}`;
    g.fillText(say('안내', 'Information'), 0, h * 0.76);
  });
  // the names of the rooms
  for (const bay of BAYS) {
    const far = bay.inward ? 1 : -1; // on the wall one comes towards
    add({ id: bay.key, w: 1.16, h: 0.62, at: [EDGE + 0.14 + 0.58, 1.86, far * (HALF - 0.006)], turn: bay.inward ? Math.PI : 0, bay }, (g, w, h, say) => {
      const text = say(...show(bay.project).label);
      const { rows, px } = fit(g, text, w, h * 0.34, 3);
      g.fillStyle = INK;
      g.textBaseline = 'top';
      rows.forEach((r, i) => g.fillText(r, 0, i * px * 1.2));
    });
  }
  // the certificates in their frames
  CERTIFICATIONS.slice(0, 4).forEach((c, i) => {
    add(
      { id: 'living', w: 0.52, h: 0.7, at: [3.85 + i * 0.72, 1.72, -HALF + 0.034], fine: 620, bay: LOUNGE, paper: true },
      (g, w, h, say) => {
        g.fillStyle = '#f4f0e7';
        g.fillRect(0, 0, w, h);
        g.strokeStyle = '#b9a98c';
        g.lineWidth = w * 0.006;
        g.strokeRect(w * 0.07, w * 0.07, w * 0.86, h - w * 0.14);
        g.fillStyle = '#2b2822';
        g.textAlign = 'center';
        const { rows, px } = fit(g, say(c.nameKo, c.nameEn), w * 0.72, w * 0.105, 3);
        g.textBaseline = 'middle';
        rows.forEach((r, k) => g.fillText(r, w / 2, h * 0.4 + (k - (rows.length - 1) / 2) * px * 1.25));
        g.font = `500 ${w * 0.052}px ${FONT}`;
        g.fillStyle = '#6d6556';
        g.fillText(say(c.issuerKo, c.issuerEn), w / 2, h * 0.7, w * 0.76);
        g.fillText(c.date, w / 2, h * 0.77);
      }
    );
  });
  // and the portrait, across from them
  const face = new Image();
  face.crossOrigin = 'anonymous'; // or a canvas that it was drawn on may not go to the graphics card, in a frame of its own
  const loaded = new Promise((done) => {
    face.onload = face.onerror = done;
    face.src = portrait;
  });
  add(
    { id: 'living', w: 0.84, h: 1.05, at: [4.4, 1.7, HALF - 0.034], turn: Math.PI, fine: 620, bay: LOUNGE, paper: true },
    (g, w, h) => {
      g.fillStyle = '#cfc8bd';
      g.fillRect(0, 0, w, h);
      if (face.naturalWidth) {
        const k = Math.max(w / face.naturalWidth, h / face.naturalHeight);
        g.drawImage(face, (w - face.naturalWidth * k) / 2, (h - face.naturalHeight * k) / 2, face.naturalWidth * k, face.naturalHeight * k);
      }
    }
  );

  return {
    pieces,
    ready: Promise.race([Promise.all([document.fonts?.load?.(`700 40px ${FONT}`, 'hope77 가').catch(() => {}), loaded]), new Promise((r) => setTimeout(r, 2500))])
  };
}
