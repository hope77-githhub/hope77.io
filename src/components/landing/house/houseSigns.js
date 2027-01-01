// What is written in the building: the site's name on the brick of the first gallery, the word on the desk, every project's name on the wall of its
// room, where one sees it coming, and in the lounge the certificates and the portrait. All of it comes from the site's own data, in
// the language of the page.
import * as THREE from 'three/webgpu';
import { texture, uniform, vec4 } from 'three/tsl';
import { CERTIFICATIONS } from '../../../data/profileData';
import { show } from '../walk/showTexts';
import portrait from '../../../assets/images/profile/jahoon-jang-portrait.jpeg';
import { BAYS, EDGE, HALF, LONG, LOUNGE, intoBay } from './plan';

const FONT = '"Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif';
const INK = '#2a2420';
/** So many points a metre of writing has. */
const FINE = 360;

/** A flat piece with something drawn on it: `w` by `h` metres, its middle at `at`, in the building or in a bay. */
function sheet(w, h, at, turn, fine = FINE, bay = null) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(w * fine);
  canvas.height = Math.round(h * fine);
  const picture = new THREE.CanvasTexture(canvas);
  picture.colorSpace = THREE.SRGBColorSpace;
  picture.anisotropy = 8;
  const geometry = new THREE.PlaneGeometry(w, h).rotateY(turn + (bay?.turned ? Math.PI : 0)).translate(...(bay ? intoBay(bay, at) : at));
  return { canvas, picture, geometry, g: canvas.getContext('2d'), fine };
}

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

export function createSigns({ lang: first = 'ko' } = {}) {
  let lang = first;
  const say = (ko, en) => (lang === 'en' ? en : ko) || ko || en || '';
  const ink = uniform(1);
  const paper = uniform(1);
  const all = [];

  const add = (s, draw, lit) => {
    const m = new THREE.MeshBasicNodeMaterial({ transparent: !lit, depthWrite: Boolean(lit), polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    const p = texture(s.picture);
    m.colorNode = vec4(p.rgb.mul(lit || ink), 1);
    if (!lit) m.opacityNode = p.a;
    const write = () => {
      s.g.clearRect(0, 0, s.canvas.width, s.canvas.height);
      draw(s.g, s.canvas.width, s.canvas.height);
      s.picture.needsUpdate = true;
    };
    all.push({ ...s, mesh: new THREE.Mesh(s.geometry, m), write });
  };

  // the name of the house, on the brick one sees from the drive
  add(sheet(5.4, 1.05, [BAYS[0].x + 1.2, 2.35, BAYS[0].z + LONG / 2 + 0.008], 0, 190), (g, w, h) => {
    g.fillStyle = INK;
    g.textBaseline = 'alphabetic';
    g.letterSpacing = `${-0.03 * h}px`;
    g.font = `700 ${h * 0.72}px ${FONT}`;
    g.fillText('hope77.io', 0, h * 0.74);
  });
  // the word on the desk
  add(sheet(1.3, 0.3, [0.22, 0.56, -0.544], 0), (g, w, h) => {
    g.fillStyle = INK;
    g.textBaseline = 'alphabetic';
    g.letterSpacing = `${-0.02 * h}px`;
    g.font = `700 ${h * 0.68}px ${FONT}`;
    g.fillText(say('안내', 'Information'), 0, h * 0.76);
  });
  // the names of the rooms
  for (const bay of BAYS) {
    const far = bay.inward ? 1 : -1; // on the wall one comes towards
    add(sheet(1.16, 0.62, [EDGE + 0.14 + 0.58, 1.86, far * (HALF - 0.006)], bay.inward ? Math.PI : 0, FINE, bay), (g, w, h) => {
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
      sheet(0.52, 0.7, [3.85 + i * 0.72, 1.72, -HALF + 0.034], 0, 620, LOUNGE),
      (g, w, h) => {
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
      },
      paper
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
    sheet(0.84, 1.05, [4.4, 1.7, HALF - 0.034], Math.PI, 620, LOUNGE),
    (g, w, h) => {
      g.fillStyle = '#cfc8bd';
      g.fillRect(0, 0, w, h);
      if (face.naturalWidth) {
        const k = Math.max(w / face.naturalWidth, h / face.naturalHeight);
        g.drawImage(face, (w - face.naturalWidth * k) / 2, (h - face.naturalHeight * k) / 2, face.naturalWidth * k, face.naturalHeight * k);
      }
    },
    paper
  );
  const writeAll = () => all.forEach((s) => s.write());

  return {
    meshes: all.map((s) => s.mesh),
    /** Writes everything, once the letters have come (but it does not wait for them long) and the portrait is there. */
    ready: Promise.race([Promise.all([document.fonts?.load?.(`700 40px ${FONT}`, 'hope77 가').catch(() => {}), loaded]), new Promise((r) => setTimeout(r, 2500))]).then(writeAll),
    write: (next) => {
      lang = next;
      writeAll();
    },
    /** How much light falls on them by day (1) and at night (0). */
    light: (day) => {
      ink.value = 0.5 + 0.1 * day;
      paper.value = 0.34 + 0.04 * day;
    },
    dispose: () =>
      all.forEach((s) => {
        s.picture.dispose();
        s.geometry.dispose();
        s.mesh.material.dispose();
      })
  };
}
