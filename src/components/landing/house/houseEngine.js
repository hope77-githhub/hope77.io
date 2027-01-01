// The house the home page is: a building drawn live, which the visitor walks through by scrolling and looks around in by
// dragging. It stands where the film of pictures was before and is asked in the same words, so the walk, its stops and the
// live things on the rooms' screens and boards go on as they did. What is on those hangs over the picture as part of
// the page: for every frame it is worked out where the corners of a screen are seen, and the element is laid onto them.
//   plan.js            the ground plan: a gallery for every project
//   park.js            the park round it, its sculptures and the shore
//   houseFile.js       the shape of its parts
//   houseLight.js      how much light reaches every point, for the present time of day
//   houseMaterials.js  what it is made of, its water and glass
//   houseSky.js        the sky, out of photographs of a real one
//   houseLens.js       contact shadows, the glow of the lamps, the colours of a photograph
//   grass.js           the blades of grass round the eye
//   houseSigns.js      what is written on its walls
//   houseDesk.js       the small building of bronze on the desk
//   houseEvening.js    the lit windows upstairs at night
//   quality.js         how much of all this the graphics card is asked for
//   route.js           where one stands and looks at every stop, and the ways between
import * as THREE from 'three/webgpu';
import { reflector, texture, uniform, vec2 } from 'three/tsl';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { show as projectOf } from '../walk/showTexts';
import { shareOf } from '../walk/sunPath';
import { DESK, HALL } from '../walk/tours';
import { LOW, shapeOf } from '../walk/shape';
import { createLight, lightAt, softShadow, sunShadow } from './houseLight';
import { createLens } from './houseLens';
import { createMaterials } from './houseMaterials';
import { createSigns } from './houseSigns';
import { createGrass } from './grass';
import { breather, painted } from './breath';
import { BEFORE } from '../../../data/versions';
import { createEvening } from './houseEvening';
import { createLamps, darkSheet } from './houseLamps';
import { createWaves } from './houseWaves';
import { effectsOf, settingsFor, withEffects } from './quality';
import { createModel } from './houseDesk';
import { loadHouse } from './houseFile';
import { createCaustics } from './houseCaustics';
import { GROUND, HAS_LAKE, LAKE_AT, THINGS_IN_PARK, WATERLINE, WOOD, footOf, lawn, paths, sea, shadeOfGround } from './park';
import { BACK, BAYS, END, LAKE, LAWN, PLACES, SHORE, STEP, ZONES, intoBay } from './plan';
import { DOORS, FRONTS, KEPT, SHAPE, SPOTS, THINGS, roofed, thenOf, viewsOf, wayBetween, whereIs } from './route';

/** What is seen of the garage through the glass at the end of the walk: a picture of the real one, by night and by day. */
const GARAGE = import.meta.glob('../../../assets/house/garage-*.webp', { query: '?url', import: 'default', eager: true });

const { clamp, lerp, smoothstep, degToRad } = THREE.MathUtils;
/** An upright picture counts as no wider than this, as a share of the window's height; what lies beside it is seen as well. */
const WIDEST_UPRIGHT = 0.62;
/** Below this shape a window shows less of a wide picture, and looks at a place of its own in it. */
const SLIM = 1.5;
/** In a window this low the picture hangs lower by this much, out from behind the top bar: at the entrance, and further in. */
const DROP = [16, 34];
const HANG = 46;
/** The camera follows the scroll as if on a spring that never swings over: this many seconds behind, with a mouse or trackpad and with a finger. */
const BEHIND = [0.17, 0.1];
/** How far one can look round from the way, in degrees: to the sides, and up or down. Past that it gives way less and less. */
const AROUND = [115, 32];
/** And how far the picture leans after the mouse, in degrees. */
const LEAN = [2.6, 1.3];
/** Looked round, the eyes go back to the way over this much walking, in stops. */
const HEAD_BACK = 0.16;
/** From evening to night and from night to day, in seconds. */
const DUSK = 2.8;
/** Further than this, in metres, the middle of a flight is left out. */
const LONG = 74;
/** One place goes over into another within this time, in milliseconds. */
const OVER = 420;
/** Where nobody moves only the water and the leaves do: drawn so often a second. */
const CALM = 30;
/** Frames longer than this on average, in milliseconds, mean fewer points. */
const TIRED = 27;
const TRIED = 45;

/** How much wider than outside the eyes are open in the middle of a room by day. */
const INDOORS = 2.9;

const ease = (u) => u * u * (3 - 2 * u);
const soft = (u) => lerp(u, ease(u), 0.72); // a walk that neither starts nor stops with a jolt, and still follows the hand
/**
 * How far along a way he is after a share of its scrolling. On foot that goes evenly, so that he follows the hand, and only the
 * first and the last two metres are taken more slowly.
 */
const START = 0.4;
const paced = (f, metres) => {
  const r = Math.min(0.5, 2 / metres);
  const part = (g) => (g < r ? START * g + ((1 - START) * g * g) / (2 * r) : g - ((1 - START) * r) / 2);
  const all = 1 - r * (1 - START);
  return f < 0.5 ? part(f) / all : 1 - part(1 - f) / all;
};
/** From one way of looking to another, the short way round. */
const turnTo = (a, b, t) => a + (((((b - a) % 360) + 540) % 360) - 180) * t;
/** The picture of light a piece has: into a gallery that is turned round the sun falls differently. */
const litAs = (place) => (place.sun ? `${place.piece}@${place.sun}` : place.piece);

/** The eye: its window of sight need not lie evenly round the middle. */
class Eye extends THREE.PerspectiveCamera {
  constructor() {
    super(50, 1, 0.08, 2600);
    this.win = [-1, 1, -0.5, 0.5];
    this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    if (!this.win) return;
    const n = this.near;
    const [l, r, b, t] = this.win;
    this.projectionMatrix.makePerspective(l * n, r * n, t * n, b * n, n, this.far, this.coordinateSystem, this.reversedDepth);
    this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  copy(from, deep) {
    super.copy(from, deep);
    this.win = [...from.win];
    return this;
  }
}

/** The matrix that lays a w by h rectangle onto four corners (top left, top right, bottom right, bottom left). */
function matrixOnto(w, h, [x0, y0, x1, y1, x2, y2, x3, y3]) {
  const dx1 = x1 - x2;
  const dx2 = x3 - x2;
  const dy1 = y1 - y2;
  const dy2 = y3 - y2;
  const sx = x0 - x1 + x2 - x3;
  const sy = y0 - y1 + y2 - y3;
  const det = dx1 * dy2 - dx2 * dy1;
  const g = (sx * dy2 - dx2 * sy) / det;
  const k = (dx1 * sy - sx * dy1) / det;
  const a = x1 - x0 + g * x1;
  const b = x3 - x0 + k * x3;
  const d = y1 - y0 + g * y1;
  const e = y3 - y0 + k * y3;
  const n = (v) => +v.toFixed(8);
  return `matrix3d(${n(a / w)},${n(d / w)},0,${n(g / w)},${n(b / h)},${n(e / h)},0,${n(k / h)},0,0,1,0,${n(x0)},${n(y0)},0,1)`;
}

/**
 * @param {object} opts
 * @param {HTMLElement} opts.stage        the pinned screen the walk is shown on
 * @param {HTMLCanvasElement} opts.canvas
 * @param {object} opts.tour              the hall or a room, see walk/tours.js
 * @param {'dark'|'light'} opts.theme     at night or by day
 * @param {number} opts.sun               which of its places the sun is at by day, see walk/sunPath.js
 * @param {boolean} opts.still            no travelling: one place goes over into the next
 * @param {(place: object) => void} opts.onPlace   where the words may stand at each stop, after every resize
 * @param {(share: number) => void} opts.onLoad  how much of the way to the first picture is done
 * @param {(level: string) => void} opts.onReady   the house is on the canvas, drawn at this level
 * @param {(err: Error) => void} opts.onFail       it cannot be shown
 * @param {string} opts.quality           'auto', or a level of quality.js
 * @param {object} opts.effects           the effects the visitor switched by hand: { shafts: false, ... }
 * @param {'ko'|'en'} opts.lang           the language of what is written on the walls
 */
export async function createHouse({ stage, canvas, tour: start, theme: first = 'dark', sun: place0 = 4, still = false, lang = 'ko', quality = 'auto', effects = {}, onPlace, onLoad, onReady, onFail }) {
  const phone = window.matchMedia('(pointer: coarse)').matches;
  const thrifty = Boolean(navigator.connection?.saveData);
  const gone = new AbortController();
  const surfaces = new Map(); // name -> { el, w, h, stop, alpha }
  const labels = new Map(); // id -> element
  let W = 1; // the stage, in the page's pixels
  let H = 1;
  let shape = 'wide';
  let tour = start;
  let views = [];
  let want = 0; // where the reader is: a stop, or on the way to the next (1.5 is halfway from the second to the third)
  let shown = 0;
  let speed = 0; // of `shown`, in stops a second
  let dirty = true;
  let disposed = false;
  let ready = false;
  const look = { yaw: 0, pitch: 0, from: null, held: false, vy: 0, vp: 0 }; // looked round by hand, in degrees
  const lean = { x: 0, y: 0, tx: 0, ty: 0 };
  let flight = null; // on the way from one tour to another: { from, via, t0, ms, cut }

  // ------------------------------------------------------------------ the drawing
  const renderer = new THREE.WebGPURenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.AgXToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  await renderer.init();
  let q = settingsFor(quality, renderer, effects);
  const lite = q.level === 'low';
  const screenRatio = Math.min(window.devicePixelRatio || 1, q.sharp);
  const sharp = [...new Set([screenRatio, Math.max(1, screenRatio * 0.8), Math.max(0.8, screenRatio * 0.62), 0.66])];
  let sharpStep = 0;
  const scene = new THREE.Scene();
  const eye = new Eye();
  const light = createLight(renderer, { parts: PLACES.map(litAs), scale: q.light });
  const floorMirror = q.floor ? reflector({ resolutionScale: q.floor, generateMipmaps: true, bounces: false }) : null;
  const pondMirror = q.lake ? reflector({ resolutionScale: q.lake, bounces: false }) : null;
  for (const [m, y] of [[floorMirror, 0], [pondMirror, LAKE]]) {
    if (!m) continue;
    m.target.rotation.x = -Math.PI / 2;
    m.target.position.y = y;
    scene.add(m.target);
  }
  // what the floor mirrors is drawn without the floors, which would look into the very picture that is being drawn, and like
  // what the lake mirrors without what is too small or too far off to be missed there
  const floors = [];
  const faint = [];
  for (const [m, without, share] of [[floorMirror, [floors, faint], 'floor'], [pondMirror, [faint], 'lake']]) {
    if (!m) continue;
    const mirror = m.reflector;
    const before = mirror.updateBefore.bind(mirror);
    mirror.updateBefore = (frame) => {
      if (!q[share]) return undefined; // switched off
      const out = without.flat().filter((o) => o.visible);
      out.forEach((o) => (o.visible = false));
      const drawn = before(frame);
      out.forEach((o) => (o.visible = true));
      return drawn;
    };
  }
  const signs = createSigns({ lang });
  const soil = shadeOfGround();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const blank = pmrem.fromScene(new THREE.Scene(), 0, 0.1, 10, { size: 16 });
  const waves = createWaves(renderer, { many: lite ? 20 : 30, aniso: lite ? 4 : 8 });
  const caustics = createCaustics(renderer, waves.texture, lite ? { fine: 128, size: 256 } : { fine: 256, size: 512, aniso: 8 });
  /** The water goes on. The net of light on its floor is only drawn where one stands near enough to see it. */
  const flow = (time, everywhere = false) => {
    stuff.u.time.value = time;
    waves.tick(time);
    const { x, y, z } = eye.position;
    if (everywhere || (y < 9 && (z < WATERLINE + 34 || (HAS_LAKE && Math.hypot(x - LAKE_AT.x, z - LAKE_AT.z) < 34)))) caustics.tick();
  };
  const stuff = createMaterials({ blank: blank.texture, map: light.map, zones: ZONES, aniso: Math.min(lite ? 4 : 12, renderer.getMaxAnisotropy()), floor: floorMirror, pond: pondMirror, soil, lampLight: darkSheet(), waves: waves.texture, caustics: caustics.texture, lake: LAKE_AT, shore: WATERLINE, small: lite, drifts: !lite });

  const sunLight = new THREE.DirectionalLight('#fff', 1);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.setScalar(q.shadow);
  sunLight.shadow.autoUpdate = false;
  sunLight.shadow.bias = -0.0005;
  sunLight.shadow.normalBias = 0.03;
  const edges = q.soft ? sunShadow(q.soft) : null;
  sunLight.shadow.filterNode = edges ? edges.filter : softShadow;
  scene.add(sunLight, sunLight.target);
  /** What there cannot be here: the light that is thrown on takes the new way to the graphics card, and who wants things to keep still wants no smearing. */
  const barred = [...(renderer.backend.isWebGPUBackend ? [] : ['bounce']), ...(still ? ['smear'] : [])];
  let lens = null;
  const focus = (looks = q.lens) => {
    lens?.dispose();
    lens = looks ? createLens(renderer, scene, eye, { ...looks, ...Object.fromEntries(barred.map((k) => [k, 0])), sun: sunLight, stuff }) : null;
    // without a lens the page itself gives the picture a little of the contrast and the colour of a photograph
    canvas.style.filter = lens ? '' : 'contrast(1.14) saturate(1.18)';
    stuff.u.gaps.value = looks?.gaps ? 1 : 0;
  };
  focus();
  const dome = new THREE.Mesh(new THREE.SphereGeometry(2400, 48, 32), stuff.sky);
  dome.frustumCulled = false;
  scene.add(dome);

  // ------------------------------------------------------------------ the house
  const hidden = []; // what a picture for the reflections must not show
  const corners = {}; // room -> name of a surface -> its corners
  const erect = (geometry, material, { x = 0, z = 0, turned = false, shadow = true, seen = true } = {}) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, 0, z);
    if (turned) mesh.rotation.y = Math.PI;
    mesh.castShadow = shadow;
    mesh.receiveShadow = seen;
    if (material.shadowSide == null) material.shadowSide = THREE.DoubleSide;
    scene.add(mesh);
    mesh.updateMatrixWorld();
    mesh.matrixAutoUpdate = false;
    return mesh;
  };
  /** Puts it up. `each` is given what is on its way. */
  const raise = async (each) => {
    const house = await each(loadHouse(gone.signal));
    const breath = breather();
    for (const place of PLACES) {
      await breath();
      if (disposed) return;
      const colour = place.project ? projectOf(place.project).colour : null;
      for (const { kind, geometry } of house.parts.get(place.piece)) {
        const [clear, shines] = [kind === 'glass' || kind === 'pond', kind === 'glow'];
        const mesh = erect(geometry, stuff.of(kind, { zone: place.zone, part: litAs(place), colour }), { ...place, shadow: !clear && !shines, seen: !clear && !shines });
        if (kind === 'glass') mesh.renderOrder = 3;
        if (clear) hidden.push(mesh);
        if (kind === 'oak' || kind === 'paver') floors.push(mesh);
      }
    }
    for (const bay of BAYS) corners[bay.key] = Object.fromEntries(Object.entries(house.surfaces[`room.${bay.part}`]).map(([name, q]) => [name, q.map((p) => intoBay(bay, p))]));
    for (const bay of BAYS) if (BEFORE[bay.project]) hangThen(bay);
    corners.hall = { directory: house.surfaces.villa.directory };
    layPark(house);
    model = createModel({ stuff, at: house.stand });
    scene.add(model.mesh);
    evening = createEvening({ stuff });
    evening.mesh.visible = hour.day < 0.9;
    scene.add(evening.mesh);
    lamps = createLamps({ stuff });
    lamps.set(hour.day);
    lamps.meshes.forEach((mesh) => scene.add(mesh));
    faint.push(lamps.halo);
    hidden.push(lamps.halo, ...lamps.meshes.filter((m) => m.material === stuff.lamp)); // in a mirror as coarse as those of the panes they would be only specks
    for (const mesh of signs.meshes) {
      mesh.renderOrder = 1;
      scene.add(mesh);
    }
  };
  /** A frame on the wall across from a project that was made over, for how it looked before (data/versions.js). */
  const hangThen = (bay) => {
    const q = thenOf(bay);
    corners[bay.key].then = q;
    const [a, b, , d] = q.map((p) => new THREE.Vector3(...p));
    const [mid, across, up] = [b.clone().add(d).multiplyScalar(0.5), b.clone().sub(a), a.clone().sub(d)];
    const [w, h] = [across.length(), up.length()];
    const out = new THREE.Matrix4().makeBasis(across.divideScalar(w), up.divideScalar(h), new THREE.Vector3().crossVectors(across, up));
    const put = (geometry, material, off) => {
      const mesh = erect(geometry.translate(0, 0, off).applyMatrix4(out).translate(mid.x, mid.y, mid.z), material, { shadow: false, seen: false });
      mesh.renderOrder = 1;
    };
    put(new THREE.BoxGeometry(w + 0.07, h + 0.07, 0.046), stuff.frame, -0.0245);
    put(new THREE.PlaneGeometry(w + 0.34, h + 0.34), stuff.behind, -0.046); // it keeps the light off the wall round it
  };
  let model = null; // the small building on the desk
  let evening = null; // the lit windows upstairs
  let lamps = null; // those of the park
  /** The park: each kind of thing is drawn once and stands in many places. */
  const layPark = ({ parts }) => {
    const o = new THREE.Object3D();
    for (const kind of new Set(THINGS_IN_PARK.map(([k]) => k))) {
      const places = THINGS_IN_PARK.filter(([k]) => k === kind);
      for (const part of parts.get(`tree.${kind}`)) {
        const leaves = part.kind.startsWith('leaf.');
        // at the low level a crown has fewer leaves; the first part of them is a whole, thinner crown by itself
        if (leaves && q.leaves < 1) part.geometry.setDrawRange(0, Math.floor((part.geometry.index.count / 6) * q.leaves) * 6);
        const mesh = new THREE.InstancedMesh(part.geometry, stuff.of(part.kind), places.length);
        places.forEach(([, x, z, turn, scale], i) => {
          o.position.set(x, footOf(kind), z);
          o.rotation.y = degToRad(turn);
          o.scale.setScalar(scale);
          o.updateMatrix();
          mesh.setMatrixAt(i, o.matrix);
        });
        mesh.computeBoundingSphere();
        mesh.castShadow = mesh.receiveShadow = true;
        mesh.material.shadowSide = THREE.DoubleSide;
        scene.add(mesh);
      }
    }
    for (const place of GROUND) for (const { kind, geometry } of parts.get(place.piece)) erect(geometry, stuff.of(kind), { ...place, shadow: kind === 'veneer' || kind === 'plain', seen: true });
    erect(mergeGeometries(lawn()), stuff.of('lawn'), { shadow: false });
    erect(mergeGeometries(paths()), stuff.of('gravel'), { shadow: false });
    faint.push(erect(sea(), stuff.sea, { shadow: false, seen: false }));
    // the wood far off: two triangles a tree
    const g = new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0));
    g.instanceCount = WOOD.length;
    g.setAttribute('place', new THREE.InstancedBufferAttribute(new Float32Array(WOOD.flatMap(([, x, z, scale]) => [x, LAWN - 0.1, z, scale * 13.6])), 4));
    g.setAttribute('which', new THREE.InstancedBufferAttribute(new Float32Array(WOOD.map(([which]) => which)), 1));
    const wood = erect(g, stuff.wood, { shadow: false, seen: false });
    wood.frustumCulled = false;
    const under = erect(g, stuff.woodShade, { shadow: false, seen: false });
    under.frustumCulled = false;
    faint.push(wood, under);
    sow();
  };
  let grass = null;
  /** The real grass round the eye, where the settings have it. */
  const sow = () => {
    if (grass || !q.grass) return;
    grass = createGrass({ stuff, many: q.grass });
    scene.add(grass);
    faint.push(grass);
    hidden.push(grass);
  };
  /** Behind the last glass: the garage, as it looks at this time of day. */
  const garage = { bright: uniform(1), day: uniform(0) };
  const showGarage = async () => {
    const urls = ['night', 'day'].map((n) => GARAGE[`../../../assets/house/garage-${n}.webp`]);
    if (!urls.every(Boolean)) return;
    const [night, day] = await Promise.all(urls.map((url) => new THREE.TextureLoader().loadAsync(url)));
    if (disposed) return;
    for (const t of [night, day]) t.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.MeshBasicNodeMaterial();
    m.colorNode = texture(night).rgb.mix(texture(day).rgb, garage.day).mul(garage.bright);
    erect(new THREE.PlaneGeometry(9.4, 4.27).translate(END.x, 1.98, BACK - 1.7), m, { shadow: false, seen: false });
    // its floor, up to the glass: as dark as the picture is at its foot
    const floor = new THREE.MeshBasicNodeMaterial();
    floor.colorNode = texture(night, vec2(0.5, 0.02)).rgb.mix(texture(day, vec2(0.5, 0.02)).rgb, garage.day).mul(garage.bright);
    erect(new THREE.PlaneGeometry(9.4, 1.9).rotateX(-Math.PI / 2).translate(END.x, -0.02, BACK - 0.9), floor, { shadow: false, seen: false });
    dirty = true;
  };

  // ------------------------------------------------------------------ the time of day
  const hour = { share: shareOf(place0), day: first === 'light' ? 1 : 0 };
  let theme = first;
  let sunPlace = place0;
  let turn = null; // the evening or the morning: { from, to, t0, half }
  const fetchLight = (next = theme, each) => light.fetch(lightAt(shareOf(sunPlace), next === 'light' ? 1 : 0), shareOf(sunPlace), each);
  /**
   * What the sun's shadows are worked out for. From above that is the whole site. On the ground it is only what lies round the
   * eye, so that the shadow of a window's bar stays sharp; once the eye has walked on far enough they are worked out again there.
   */
  const SITE = new THREE.Box3(new THREE.Vector3(-46, -0.4, SHORE - 20), new THREE.Vector3(46, 9, 17));
  const reach = () => lerp(44, 20, smoothstep(roofed(eye.position.toArray()), 0.2, 0.9)); // out in the park one sees further
  const lit = { box: SITE.clone(), at: null, to: null };
  const aimSun = (to) => {
    const way = new THREE.Vector3(...to).normalize();
    const low = eye.position.y < 4;
    const { x, z } = eye.position;
    const NEAR = reach();
    // a little more of what lies before the eye than behind it
    const ahead = new THREE.Vector3(0, 0, -1).applyQuaternion(eye.quaternion).setY(0).normalize().multiplyScalar(low ? NEAR * 0.45 : 0);
    const box = low ? new THREE.Box3(new THREE.Vector3(x + ahead.x - NEAR, -0.4, z + ahead.z - NEAR), new THREE.Vector3(x + ahead.x + NEAR, 7, z + ahead.z + NEAR)) : SITE;
    Object.assign(lit, { at: eye.position.clone(), low, to, turn: eye.rotation.y, reach: NEAR });
    const mid = box.getCenter(new THREE.Vector3());
    sunLight.target.position.copy(mid);
    sunLight.position.copy(mid).addScaledVector(way, 110);
    sunLight.updateMatrixWorld();
    sunLight.target.updateMatrixWorld();
    // the shadow's picture is cut to the box as the sun sees it, and reaches far enough towards the sun for the trees in the way
    const cam = sunLight.shadow.camera;
    cam.position.copy(sunLight.position);
    cam.lookAt(mid);
    cam.updateMatrixWorld();
    const inv = cam.matrixWorld.clone().invert();
    const seen = new THREE.Box3();
    for (let i = 0; i < 8; i++) seen.expandByPoint(new THREE.Vector3(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z).applyMatrix4(inv));
    Object.assign(cam, { left: seen.min.x, right: seen.max.x, bottom: seen.min.y, top: seen.max.y, near: Math.max(0.5, -seen.max.z - 45), far: -seen.min.z + 2 });
    cam.updateProjectionMatrix();
    edges?.set(cam);
    sunLight.shadow.needsUpdate = true;
  };
  /** Works the shadows out anew when the eye has left what they were worked out for. */
  const followSun = () => {
    if (!lit.to) return;
    const low = eye.position.y < 4;
    if (low !== lit.low || (low && (Math.hypot(eye.position.x - lit.at.x, eye.position.z - lit.at.z) > lit.reach * 0.3 || Math.abs(reach() - lit.reach) > 9)) || (low && Math.cos(eye.rotation.y - lit.turn) < 0.2)) aimSun(lit.to);
  };
  const setHour = (rest = true) => {
    const l = lightAt(hour.share, hour.day);
    light.set(l, hour.share);
    sunLight.color.setRGB(...l.shine.colour);
    sunLight.intensity = l.shine.light * Math.PI;
    if (l.shine.light > 0.01) aimSun(l.shine.to);
    else lit.to = null;
    lens?.set(l);
    const { u } = stuff;
    stuff.heaven.set(l);
    u.sky.value.setRGB(...l.sky);
    u.lamps.value = 1 - 0.8 * l.day;
    u.posts.value = l.posts;
    u.zenith.value.setRGB(...l.zenith);
    u.horizon.value.setRGB(...l.horizon);
    u.sunTo.value.set(...l.shine.to).normalize();
    u.sunColour.value.setRGB(...l.shine.colour).multiplyScalar(l.shine.light);
    u.night.value = 1 - l.day;
    for (const zone of Object.keys(ZONES)) stuff.lit(zone, zone === 'out' ? lerp(0.2, 1.1, l.day) : lerp(0.4, 0.7, l.day));
    signs.light(l.day);
    evening?.set(l.day);
    lamps?.set(l.day);
    garage.day.value = l.day;
    if (rest) {
      light.rest();
      forget();
    }
    dirty = true;
  };
  /** The evening or the morning goes by. */
  const passHour = (now) => {
    if (!turn) return;
    const u = clamp((now - turn.t0) / (DUSK * 1000), 0, 1);
    const night = turn.to.day === 0;
    if (night) {
      hour.share = lerp(turn.from.share, 1, ease(clamp(u / 0.6, 0, 1)));
      hour.day = 1 - ease(clamp((u - 0.3) / 0.55, 0, 1));
    } else {
      hour.share = lerp(0, turn.to.share, ease(clamp((u - 0.3) / 0.7, 0, 1)));
      hour.day = ease(clamp((u - 0.1) / 0.5, 0, 1));
    }
    if (u > 0.45) turn.half();
    const done = u === 1;
    if (done) {
      Object.assign(hour, turn.to);
      turn = null;
    }
    setHour(done);
  };
  /** Goes over to the other time of day, and answers when the page may change with it. */
  const prepare = async (next) => {
    const to = { share: shareOf(sunPlace), day: next === 'light' ? 1 : 0 };
    if (!ready || (hour.day === to.day && !turn)) return;
    await light.fetch(null); // both ends of it, and all between
    if (disposed) return;
    turn?.half();
    if (still) {
      dissolve();
      Object.assign(hour, to);
      setHour();
      return;
    }
    await new Promise((half) => {
      turn = { from: { ...hour }, to, t0: performance.now(), half };
      dirty = true;
    });
  };

  // ------------------------------------------------------------------ pictures of each place for what mirrors it
  const shots = new Map(); // zone -> { target, stale }
  const forget = () => shots.forEach((s) => (s.stale = true));
  const shoot = (zone) => {
    const shown0 = hidden.map((m) => m.visible);
    hidden.forEach((m) => (m.visible = false));
    const target = pmrem.fromScene(scene, 0, 0.05, 320, { size: q.probe, position: new THREE.Vector3(...ZONES[zone].from) });
    hidden.forEach((m, i) => (m.visible = shown0[i]));
    stuff.see(zone, target.texture);
    shots.get(zone)?.target.dispose();
    shots.set(zone, { target, stale: false });
    dirty = true;
  };
  /** One picture a frame at most, for the places nearest to the eye. Answers whether there was one to take. */
  const reflect = () => {
    if (turn) return false;
    const far = (name) => (name === 'out' ? 0 : Math.hypot(ZONES[name].from[0] - eye.position.x, ZONES[name].from[2] - eye.position.z));
    const next = Object.keys(ZONES)
      .filter((name) => far(name) < 1.5 * STEP && !(shots.has(name) && !shots.get(name).stale))
      .sort((a, b) => far(a) - far(b))[0];
    if (next) shoot(next);
    return Boolean(next);
  };

  // ------------------------------------------------------------------ where the picture lies on the stage, and what is seen
  const aim = (at, k) => {
    const i = clamp(Math.floor(at), 0, views.length - 2);
    return lerp(views[i].aim[k], views[i + 1].aim[k], ease(clamp(at - i, 0, 1)));
  };
  /** The picture's place on the stage: as laid out for the words at each stop (as the film's was). */
  const lie = (at) => {
    const ratio = SHAPE[shape];
    const boxW = shape === 'tall' ? Math.min(W, H * WIDEST_UPRIGHT) : W;
    const low = shape === 'wide' && H <= LOW;
    const near = aim(at, 'snug');
    const h = lerp(Math.max(H, boxW / ratio), low ? H : Math.max(H, boxW / ratio), near);
    const w = h * ratio;
    const half = aim(at, 'half') * h;
    const u = aim(at, W / H < SLIM ? 'slim' : 'u');
    const to = shape === 'tall' ? 0.5 : Math.max(Math.min(aim(at, 'to'), 1 - (half + W * 0.025) / W), aim(at, 'words') + half / W);
    const left = (W - boxW) / 2;
    const x = clamp(left + boxW * to - u * w, left + boxW - w, Math.max(left, left + boxW - w));
    const y = (H - h) * (shape === 'tall' ? 0.2 : 0.5) + (low ? lerp(...DROP, near) : 0) + (shape === 'tall' && tour !== HALL ? clamp((H - 700) / 2, 0, HANG) * clamp(at - 1, 0, 1) : 0);
    return { x, y, w, h, left, boxW };
  };
  /** A way through places, softly bent, of which one can ask where it is after a share of it and which way it leads there. */
  const wayOf = (points) => {
    const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), false, 'centripetal');
    curve.arcLengthDivisions = 40 * points.length;
    const length = Math.max(curve.getLength(), 0.001);
    const [a, b] = [new THREE.Vector3(), new THREE.Vector3()];
    return {
      length,
      at: (t) => curve.getPointAt(clamp(t, 0, 1), a).toArray(),
      // looked at over two metres, so that a corner turns the head gently
      heading: (t) => {
        const d = 1.1 / length;
        curve.getPointAt(clamp(t - d, 0, 1), a);
        curve.getPointAt(clamp(t + d, 0, 1), b).sub(a);
        return (Math.atan2(b.x, -b.z) * 180) / Math.PI;
      }
    };
  };
  const spot = new THREE.Vector3();
  const ways = new Map(); // from the stops of the hall to the next ones
  const wayFrom = (i) => {
    if (!ways.has(i)) ways.set(i, wayOf([views[i].eye, ...wayBetween(views[i].eye, views[i + 1].eye), views[i + 1].eye]));
    return ways.get(i);
  };
  /** Which way he looks after a share of a way: first away from the one place, then where he goes, and at last at the other. */
  const lookAlong = (way, from, to, t) => {
    const [gone, left] = [t * way.length, (1 - t) * way.length];
    const ahead = way.heading(t);
    const much = lerp(0.62, 1, smoothstep(way.length, 8, 15));
    const off = smoothstep(gone, 0, Math.min(3.2, way.length / 2)) * much;
    const on = smoothstep(left, 0, Math.min(5, way.length / 2));
    return turnTo(to, turnTo(from, ahead, off), on);
  };
  /** Where the visitor stands and how he looks at place `at` of the tour. */
  const poseAt = (at) => {
    const i = clamp(Math.floor(at), 0, views.length - 2);
    const [a, b] = [views[i], views[i + 1]];
    const f = clamp(at - i, 0, 1);
    const walks = tour === HALL && f > 0 && f < 1;
    const way = walks ? wayFrom(i) : null;
    const u = walks && i > 0 ? paced(f, way.length) : soft(f);
    const p = walks ? way.at(u) : a.eye.map((v, k) => lerp(v, b.eye[k], u));
    const yaw = walks ? lookAlong(way, a.yaw, b.yaw, u) : turnTo(a.yaw, b.yaw, ease(f));
    const l = lie(at);
    const win = a.win.map((v, k) => lerp(v, b.win[k], u));
    return { p, yaw, pitch: lerp(a.pitch, b.pitch, u), win: windowOf(win, l) };
  };
  /** What is seen through the whole stage when the picture with window `win` lies at `l`. */
  const windowOf = ([x0, x1, y0, y1], l) => [x0 - (l.x / l.w) * (x1 - x0), x0 + ((W - l.x) / l.w) * (x1 - x0), y1 - ((H - l.y) / l.h) * (y1 - y0), y1 + (l.y / l.h) * (y1 - y0)];
  const stand = ({ p, yaw, pitch, win }, cam = eye) => {
    cam.position.set(...p);
    cam.rotation.set(degToRad(pitch), degToRad(-yaw), 0, 'YXZ');
    cam.win = win;
    cam.fov = THREE.MathUtils.radToDeg(2 * Math.atan((win[3] - win[2]) / 2)); // the lens asks for it
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
  };
  /** On the way from where one is to where one is going: out of the one room, along the walks, and in at the other. */
  const fly = (now, goal) => {
    const u = clamp((now - flight.t0) / flight.ms, 0, 1);
    if (u === 1) {
      flight = null;
      return goal;
    }
    const e = lerp(ease(u), 0.5 - Math.cos(Math.PI * u) / 2, 0.5);
    let t = e;
    if (flight.cut) {
      // a long way: its middle is left out, and the one end goes over into the other
      if (u > 0.5 && !flight.over) {
        flight.over = true;
        dissolve();
      }
      t = u <= 0.5 ? e * flight.cut : 1 - (1 - e) * flight.cut;
    }
    const { from, way } = flight;
    const last = way.at(1);
    // the goal may have moved a little since (a window that was resized)
    const p = way.at(t).map((v, k) => v + (goal.p[k] - last[k]) * t);
    return { p, yaw: lookAlong(way, from.yaw, goal.yaw, t), pitch: lerp(from.pitch, goal.pitch, e), win: from.win.map((v, k) => lerp(v, goal.win[k], e)) };
  };
  /** How one stands now. */
  const standing0 = () => {
    const e = new THREE.Euler().setFromQuaternion(eye.quaternion, 'YXZ');
    return { p: eye.position.toArray(), yaw: -THREE.MathUtils.radToDeg(e.y), pitch: THREE.MathUtils.radToDeg(e.x), win: [...eye.win] };
  };
  const takeOff = (from, goal) => {
    const way = wayOf([from.p, ...wayBetween(from.p, goal.p), goal.p]);
    flight = { from, way, t0: performance.now(), ms: clamp(700 + way.length * 52, 900, 2700), cut: way.length > LONG ? LONG / 2 / way.length : 0 };
    dirty = true;
  };

  // ------------------------------------------------------------------ what hangs over the picture
  const point = new THREE.Vector4();
  const project = (cam, [x, y, z]) => {
    point.set(x, y, z, 1).applyMatrix4(cam.matrixWorldInverse).applyMatrix4(cam.projectionMatrix);
    return point.w < 0.05 ? null : [(point.x / point.w / 2 + 0.5) * W, (0.5 - point.y / point.w / 2) * H, point.w];
  };
  /** The corners of a live surface. Upright, the board on the wall is as wide as a phone can show it: its middle part. */
  const cornersOf = (name, key = tour.key) => {
    const q = corners[key]?.[name];
    if (!q || name !== 'wall' || shape === 'wide') return q;
    const k = (1 - 1.227 / 1.7) / 2;
    const between = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
    return [between(q[0], q[1], k), between(q[0], q[1], 1 - k), between(q[3], q[2], 1 - k), between(q[3], q[2], k)];
  };
  const rest = new Eye(); // an eye that stands at a stop, to lay the words out by
  const seenFrom = (stop, points) => {
    rest.coordinateSystem = eye.coordinateSystem;
    stand(poseAt(stop), rest);
    return points.map((p) => p && project(rest, p));
  };
  const fit = (name, s) => {
    const q = cornersOf(name);
    if (!q || !views[s.stop]) return;
    const c = seenFrom(s.stop, q);
    if (c.some((p) => !p)) return;
    s.w = Math.max(1, Math.round(c[1][0] - c[0][0]));
    s.h = Math.max(1, Math.round(c[3][1] - c[0][1]));
    s.el.style.width = `${s.w}px`;
    s.el.style.height = `${s.h}px`;
    // what the window's right edge takes off it: its contents keep clear of that part
    s.el.style.setProperty('--ld-cut', `${Math.round(clamp(Math.max(c[1][0], c[2][0]) - W, 0, s.w / 2))}px`);
  };
  /** For each stop: the edge of the thing looked at, which the words must not cross, and where the labels go. */
  const layOut = () => {
    if (!views.length) return;
    const spots = views.map((v, n) => {
      const l = lie(n);
      const q = v.on && cornersOf(v.on);
      const c = q && seenFrom(n, q);
      const half = v.aim.half / (l.w / l.h);
      const [from, to] = c?.every(Boolean) ? [Math.min(c[0][0], c[3][0]), Math.max(c[1][0], c[2][0])] : [l.x + (v.aim.u - half) * l.w, l.x + (v.aim.u + half) * l.w];
      return { left: from, right: to, floor: l.y + v.floor * l.h, wall: 0 };
    });
    for (const [name, s] of surfaces) fit(name, s);
    const inside = tour === HALL ? null : SPOTS[Number(tour.key.slice(1))];
    const pins = views.map((_, n) => {
      if (!inside || n !== 1) return {};
      const ids = Object.keys(inside);
      const c = seenFrom(n, ids.map((k) => inside[k]));
      return Object.fromEntries(ids.map((k, i) => [k, c[i] && [clamp(c[i][0], 34, W - 34), c[i][1]]]).filter(([, p]) => p));
    });
    onPlace?.({ tour: tour.key, shape, spots, pins, w: W, h: H });
  };
  /** Puts every live surface where it is seen from here. */
  const lay = () => {
    // the board on the desk from near by, and what hangs in a room once one is inside
    const near = flight ? false : tour === HALL ? Math.abs(shown - DESK) < 0.34 : shown > 0.55;
    for (const [name, s] of surfaces) {
      const q = cornersOf(name);
      const c = q && q.map((p) => project(eye, p));
      let alpha = c && c.every(Boolean) && near ? 1 : 0;
      if (alpha) {
        const flat = c.flatMap(([x, y]) => [x, y]);
        const xs = c.map((p) => p[0]);
        const ys = c.map((p) => p[1]);
        // from behind, or out of sight
        const front = (c[1][0] - c[0][0]) * (c[3][1] - c[0][1]) - (c[1][1] - c[0][1]) * (c[3][0] - c[0][0]) > 0;
        if (!front || Math.max(...xs) < 0 || Math.max(...ys) < 0 || Math.min(...xs) > W || Math.min(...ys) > H) alpha = 0;
        else s.el.style.transform = matrixOnto(s.w, s.h, flat);
      }
      if (alpha !== s.alpha) {
        s.el.style.opacity = String(alpha);
        s.el.style.visibility = alpha ? 'visible' : 'hidden';
        s.alpha = alpha;
      }
    }
  };
  /** Where each thing one can go to has its name, and how near one has to be to read it. */
  const placeOfLabel = (id) => {
    const here = whereIs(eye.position.toArray());
    // from outside there is nothing to name yet, and in the depth of a room neither
    if (here === 'front' || here === 'room') return null;
    if (KEPT[id]) return here === 'lounge' || here === 'hall' ? [KEPT[id], 11] : null;
    if (DOORS[id]) return [DOORS[id].label, here === 'hall' || here === 'lounge' ? 0 : here === 'park' ? 30 : 24];
    if (id === 'window') return [THINGS.window.label, here === 'end' || here === 'park' ? 30 : 12];
    return THINGS[id] && (here === 'hall' || here === 'back') ? [THINGS[id].label, 16] : null;
  };
  const name = () => {
    const taken = [];
    // at the desk the board has all the names, and nothing may lie over it
    const named = tour === HALL && !flight && Math.abs(shown - DESK) > 0.34;
    const seen = [...labels].map(([id, el]) => {
      const found = named ? placeOfLabel(id) : null;
      const c = found && project(eye, found[0]);
      return { el, c, far: found?.[1] };
    });
    // the nearest first: one that would lie over it is left out
    seen.sort((a, b) => (a.c?.[2] ?? Infinity) - (b.c?.[2] ?? Infinity));
    for (const { el, c, far } of seen) {
      let on = Boolean(c && c[2] < far && c[2] > 1.6 && c[0] > 30 && c[0] < W - 30 && c[1] > 70 && c[1] < H - 20);
      if (on) {
        const half = (el.ldWidth ??= el.firstElementChild?.offsetWidth || 90) / 2 + 5;
        on = !taken.some(([x, y, h]) => Math.abs(x - c[0]) < h + half && Math.abs(y - c[1]) < 36);
        if (on) taken.push([c[0], c[1], half]);
      }
      if (on) el.style.transform = `translate(${c[0].toFixed(1)}px, ${c[1].toFixed(1)}px)`;
      if (el.dataset.on !== String(on)) el.dataset.on = String(on);
      if (on) el.style.setProperty('--far', String(clamp((c[2] - 6) / 22, 0, 1).toFixed(2)));
    }
  };

  // ------------------------------------------------------------------ one place goes over into another
  const veil = document.createElement('canvas');
  veil.className = 'ld-house-over';
  veil.setAttribute('aria-hidden', 'true');
  canvas.after(veil);
  const dissolve = () => {
    if (!ready) return;
    veil.style.filter = canvas.style.filter;
    veil.width = canvas.width;
    veil.height = canvas.height;
    draw();
    veil.getContext('2d').drawImage(canvas, 0, 0);
    veil.getAnimations().forEach((a) => a.cancel());
    veil.animate([{ opacity: 1 }, { opacity: 0 }], { duration: OVER, easing: 'ease-out', fill: 'forwards' });
  };

  // ------------------------------------------------------------------ the frame
  const draw = () => {
    dome.position.copy(eye.position);
    const under = roofed(eye.position.toArray());
    if (grass) grass.visible = q.grass > 0 && eye.position.y < 4 && under < 0.9;
    lens?.air(under, eye.position.y);
    if (lens) lens.render();
    else renderer.render(scene, eye);
  };
  /** The eyes get used to the light: wide open indoors, and narrow outside. */
  const exposureAt = (indoors) => lerp(lerp(1.9, 0.94, hour.day), lerp(1.85, INDOORS, hour.day), indoors);
  const camera = (now, dt) => {
    let pose = poseAt(still ? Math.round(shown) : shown);
    if (flight) pose = fly(now, pose);
    // looked round by hand, and a little after the mouse
    const k = 1 - Math.exp(-dt * 6);
    lean.x += (lean.tx - lean.x) * k;
    lean.y += (lean.ty - lean.y) * k;
    if (Math.abs(lean.tx - lean.x) + Math.abs(lean.ty - lean.y) > 0.002) dirty = true;
    if (!look.held && (Math.abs(look.vy) > 0.5 || Math.abs(look.vp) > 0.5)) {
      // let go of in the middle of a turn, the head turns on and comes to rest
      const slow = Math.exp(-dt * 4.2);
      look.yaw = clamp(look.yaw + look.vy * dt, -AROUND[0], AROUND[0]);
      look.pitch = clamp(look.pitch + look.vp * dt, -AROUND[1], AROUND[1]);
      look.vy *= slow;
      look.vp *= slow;
      dirty = true;
    }
    renderer.toneMappingExposure = exposureAt(roofed(pose.p));
    const free = flight ? 0 : 1;
    pose.yaw += look.yaw + lean.x * LEAN[0] * free;
    pose.pitch += look.pitch + lean.y * LEAN[1] * free;
    stand(pose);
  };
  const follow = (dt) => {
    const pull = 2 / BEHIND[phone ? 1 : 0];
    const x = pull * dt;
    const fades = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
    const off = shown - want;
    const move = (speed + pull * off) * dt;
    speed = (speed - pull * move) * fades;
    const was = shown;
    shown = want + (off + move) * fades;
    if (still || (Math.abs(want - shown) < 0.0004 && Math.abs(speed) < 0.004)) {
      shown = want;
      speed = 0;
    }
    if (look.yaw || look.pitch) {
      // walking on, he looks where he goes
      const back = Math.exp(-Math.abs(shown - was) / HEAD_BACK);
      look.yaw *= back;
      look.pitch *= back;
      if (Math.abs(look.yaw) + Math.abs(look.pitch) < 0.05) look.yaw = look.pitch = 0;
    }
  };
  /** Whether the water or the leaves are in sight: then the picture goes on by itself. */
  let quiet = false; // for taking pictures of the page: then only what changes is drawn
  const alive = () => !quiet && !still && !thrifty && tour === HALL && (!lite || roofed(eye.position.toArray()) < 0.3);
  const tries = { sum: 0, n: 0 };
  let raf = 0;
  let last = 0;
  let calm = 0;
  let running = false;
  let visible = true;
  let watched = null; // who wants to know how many pictures a second there are
  let resting = false; // whether the dearest effects had to go
  const loop = (now) => {
    raf = requestAnimationFrame(loop);
    const past = now - last;
    const dt = Math.min(0.05, past / 1000);
    last = now;
    passHour(now);
    if (shown !== want) {
      follow(dt);
      dirty = true;
    }
    if (flight || watched) dirty = true;
    const moving = dirty;
    if (!dirty && alive() && now - calm > 1000 / CALM) dirty = true;
    if (!dirty) return;
    calm = now;
    dirty = false;
    lens?.tick(now / 1000);
    camera(now, dt);
    flow((now / 1000) % 3600);
    followSun();
    reflect();
    draw();
    lay();
    name();
    if (watched && (watched.n += 1) && now - watched.since > 500) {
      watched.tell(Math.round((watched.n * 1000) / (now - watched.since)), resting ? 'rest' : sharpStep ? 'coarse' : null);
      Object.assign(watched, { n: 0, since: now });
    }
    // a graphics card that cannot keep up gets fewer points
    if (!moving || past > 400) return;
    tries.sum += past;
    if (++tries.n < TRIED) return;
    if (tries.sum / tries.n > TIRED && sharpStep < sharp.length - 1) {
      sharpStep += 1;
      size();
      if (sharpStep === sharp.length - 1 && lens) {
        lens.plain();
        resting = true;
        stuff.u.gaps.value = 0;
      }
    }
    tries.sum = tries.n = 0;
  };
  const run = () => {
    const should = ready && visible && !document.hidden && !disposed;
    if (should === running) return;
    running = should;
    cancelAnimationFrame(raf);
    if (!running) return;
    last = performance.now();
    raf = requestAnimationFrame(loop);
  };
  const size = () => {
    renderer.setPixelRatio(Math.min(sharp[sharpStep], 2880 / W));
    renderer.setSize(W, H, false);
    lens?.size(W, H, renderer.getPixelRatio());
    dirty = true;
  };
  const resize = () => {
    W = Math.max(1, stage.clientWidth);
    H = Math.max(1, stage.clientHeight);
    shape = shapeOf(W, H);
    views = viewsOf(tour, shape);
    ways.clear();
    size();
    layOut();
  };
  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    run();
  });
  const ro = new ResizeObserver(resize);
  document.addEventListener('visibilitychange', run);
  resize();
  seen.observe(stage);
  ro.observe(stage);

  // ------------------------------------------------------------------ the first picture
  /** How the way to the first picture is shared out, by about how long each part takes. */
  const SHARES = { house: 0.12, light: 0.06, pictures: 0.08, programs: 0.4, walk: 0.34 };
  const parts = {};
  const told = (what, part) => {
    parts[what] = part;
    onLoad?.(Object.entries(SHARES).reduce((sum, [k, share]) => sum + share * (parts[k] || 0), 0));
  };
  /** Counts what is on its way: every piece that has come moves its part on. */
  const counting = (what) => {
    let [all, come] = [0, 0];
    return (piece) => {
      all += 1;
      piece.then(
        () => told(what, (come += 1) / all),
        () => {}
      );
      return piece;
    };
  };
  /** Not longer than so many ms. */
  const within = (ms, p) => Promise.race([p, new Promise((r) => setTimeout(r, ms))]);
  /** Has the graphics card put its programs together for everything there is, also for what cannot be seen from here. It does so side by side, and the page goes on. */
  const compile = async () => {
    const culled = [];
    scene.traverse((o) => {
      if (o.frustumCulled) culled.push(o);
      o.frustumCulled = false;
    });
    if (grass) grass.visible = true;
    const far = ({ loaded, total }) => told('programs', loaded / total);
    const done = lens ? lens.compile(far) : renderer.compileAsync(scene, eye, null, far);
    culled.forEach((o) => (o.frustumCulled = true));
    await done;
    told('programs', 1);
  };
  /**
   * Goes the whole way once before anybody sees it. What is drawn for the first time holds everything up, for the graphics card has
   * to take its pictures in and make ready for it: without this the walk would stand still in the middle of a step.
   */
  const rehearse = async () => {
    const [tour0, views0] = [tour, views];
    [tour, views] = [HALL, viewsOf(HALL, shape)];
    const poses = views.map((_, i) => poseAt(i));
    [tour, views] = [tour0, views0];
    if (tour !== HALL) poses.push(...views.map((_, i) => poseAt(i)));
    const breath = breather();
    flow((performance.now() / 1000) % 3600, true);
    const anew = !parts.walk; // the first picture for what mirrors it, and the first of all, take the longest by far
    for (const [i, pose] of poses.entries()) {
      stand(pose);
      followSun();
      if (anew && !i) await painted();
      while (reflect()) await breath();
      if (anew && !i) {
        told('walk', 0.4);
        await painted();
      }
      draw();
      await breath();
      if (disposed) return;
      told('walk', 0.7 + (0.3 * (i + 1)) / poses.length);
    }
    await within(4000, renderer.backend.device?.queue.onSubmittedWorkDone());
  };
  let begun = null;
  const begin = () => {
    Object.keys(SHARES).forEach((k) => (parts[k] = 0));
    const asked = `${theme} ${sunPlace}`;
    const light1 = fetchLight(theme, counting('light'));
    begun = raise(counting('house'))
      .then(async () => {
        if (disposed) return;
        layOut();
        camera(performance.now(), 0);
        // its programs are put together while its pictures are still on their way
        let late = true;
        const pictures = Promise.all([light1, signs.ready, within(20000, stuff.ready(counting('pictures'))), showGarage().catch(() => {})]).then(([came]) => {
          late = false;
          return came.every(Boolean);
        });
        await compile();
        if (late && !disposed) await rehearse();
        const whole = await pictures;
        if (disposed) return;
        setHour();
        await rehearse();
        if (disposed) return;
        camera(performance.now(), 0);
        followSun();
        draw();
        lay();
        name();
        ready = true;
        run();
        onReady?.(q.level, effectsOf(q, barred));
        // the sun has gone on in the meantime, or some of the light did not come: once more
        if (whole && asked === `${theme} ${sunPlace}`) return;
        await fetchLight();
        if (disposed || turn) return;
        setHour();
      })
      .catch((err) => {
        if (disposed || err.name === 'AbortError') return;
        console.error(err);
        onFail?.(err);
      });
    return begun;
  };
  begin();

  /** Whether the place of the stage lies in four corners seen from here. */
  const inside = (points, x, y) => {
    const c = points.map((p) => project(eye, p));
    if (c.some((p) => !p)) return false;
    const side = c.map(([x0, y0], i) => {
      const [x1, y1] = c[(i + 1) % 4];
      return Math.sign((x1 - x0) * (y - y0) - (y1 - y0) * (x - x0));
    });
    return side.every((n) => n === side[0]);
  };
  const thingAt = (x, y) => {
    if (!ready || flight) return null;
    if (tour === HALL && whereIs(eye.position.toArray()) === 'front') return FRONTS.some((q) => inside(q, x, y)) ? { stop: DESK, id: 'entry' } : null;
    if (tour === HALL && Math.abs(shown - DESK) < 0.3) {
      const found = model?.at(x, y, (p) => project(eye, p));
      if (found) return found;
    }
    if (tour === HALL) {
      const ids = [...Object.keys(DOORS), ...Object.keys(THINGS)].filter((id) => placeOfLabel(id) && inside((DOORS[id] || THINGS[id]).corners, x, y));
      if (!ids.length) return null;
      // one behind the other: the nearest
      const far = (id) => eye.position.distanceTo(spot.set(...(DOORS[id] || THINGS[id]).label));
      const [id] = ids.sort((a, b) => far(a) - far(b));
      return THINGS[id] && id !== 'window' ? { stop: HALL.indexOf(id), id } : { door: id, id };
    }
    const found = Object.keys(corners[tour.key] || {}).find((k) => surfaces.has(k) && inside(cornersOf(k), x, y));
    return found ? { stop: surfaces.get(found).stop, id: found } : null;
  };
  /** Goes over to another tour, at place `at` of it. */
  const enter = (of, at) => {
    if (of === tour) return true;
    const from = standing0();
    tour = of;
    views = viewsOf(tour, shape);
    ways.clear();
    want = shown = at;
    speed = 0;
    look.yaw = look.pitch = look.vy = look.vp = 0;
    layOut();
    if (!ready) return false;
    if (still) {
      dissolve();
      dirty = true;
    } else takeOff(from, poseAt(at));
    return true;
  };

  return {
    prepare,
    /** The page has changed over. */
    show: (next) => {
      theme = next;
      if (turn || !ready) {
        if (!ready) hour.day = next === 'light' ? 1 : 0;
        return;
      }
      const day = next === 'light' ? 1 : 0;
      if (hour.day === day) return;
      light.fetch(null).then(() => {
        if (disposed || turn) return;
        hour.day = day;
        hour.share = shareOf(sunPlace);
        setHour();
      });
    },
    /** The sun has gone on to another of its places. */
    sunTo: (next) => {
      if (next === sunPlace) return;
      sunPlace = next;
      if (turn || hour.day === 0 || !ready) {
        if (!turn) hour.share = shareOf(next);
        return;
      }
      light.fetch(lightAt(shareOf(next), 1), shareOf(next)).then(() => {
        if (disposed || turn) return;
        hour.share = shareOf(next);
        setHour();
      });
    },
    enter,
    thingAt,
    warm: () => Promise.resolve(),
    /** Asks once more for what did not arrive. */
    retry: begin,
    /** Where the reader is: 0 at the first stop, 1 at the second, and between them on the way. He walks there, is there at once (`jump`), or is taken there along the ways ('leap'). */
    walkTo: (at, jump = false) => {
      want = at;
      if (!jump) {
        if (still && Math.round(at) !== Math.round(shown)) {
          dissolve();
          shown = at;
          dirty = true;
        }
        return;
      }
      const from = jump === 'leap' && ready && !still ? standing0() : null;
      if (jump === 'leap' && !from) dissolve();
      shown = at;
      speed = 0;
      look.yaw = look.pitch = look.vy = look.vp = 0;
      if (from) takeOff(from, poseAt(at));
      dirty = true;
    },
    /** Lights up a place in the small building on the desk, or none. */
    point: (id) => {
      if (model?.point(id)) dirty = true;
    },
    /** A hand on the picture turns the head: from `grab` on by so many pixels, until `letGo`. */
    grab: () => {
      look.held = true;
      look.vy = look.vp = 0;
      look.from = { yaw: look.yaw, pitch: look.pitch, t: performance.now() };
    },
    turnBy: (dx, dy) => {
      if (!look.held) return;
      const wide = eye.win[1] - eye.win[0];
      const each = ((Math.atan(wide / 2) * 2 * 180) / Math.PI / W) * 1.15; // what is under the finger stays there
      const give = (v, most) => (Math.abs(v) <= most ? v : Math.sign(v) * (most + (1 - Math.exp(-(Math.abs(v) - most) / 30)) * 14));
      const now = performance.now();
      const [was, wasP] = [look.yaw, look.pitch];
      look.yaw = give(look.from.yaw - dx * each, AROUND[0]);
      look.pitch = give(look.from.pitch + dy * each, AROUND[1]);
      const dt = Math.max(0.008, (now - look.from.t) / 1000);
      look.from.t = now;
      look.vy = lerp(look.vy, (look.yaw - was) / dt, 0.5);
      look.vp = lerp(look.vp, (look.pitch - wasP) / dt, 0.5);
      dirty = true;
    },
    letGo: () => {
      look.held = false;
      if (performance.now() - (look.from?.t || 0) > 60) look.vy = look.vp = 0;
      dirty = true;
    },
    /** A key turns the head by a step: -1 to the left, 1 to the right. */
    nudge: (to) => {
      look.vy = clamp(look.vy + to * 105, -210, 210);
      dirty = true;
    },
    /** Where the mouse is, from -1 to 1 across and down the stage. */
    leanTo: (x, y) => {
      if (still) return;
      lean.tx = x;
      lean.ty = -y;
      dirty = true;
    },
    /** Leaves the picture as it is now behind, for as long as another house takes to be there. Answers with what takes it away. */
    leaveBehind: () => {
      if (!ready) return () => {};
      const kept = document.createElement('canvas');
      kept.className = 'ld-house-over';
      kept.style.opacity = 1;
      [kept.width, kept.height] = [canvas.width, canvas.height];
      draw();
      kept.getContext('2d').drawImage(canvas, 0, 0);
      stage.insertBefore(kept, canvas.nextSibling);
      return () => {
        kept.animate([{ opacity: 1 }, { opacity: 0 }], { duration: OVER, easing: 'ease-out', fill: 'forwards' }).finished.finally(() => kept.remove());
      };
    },
    unhang: (id, el) => {
      if (surfaces.get(id)?.el === el) surfaces.delete(id);
    },
    /** Hangs an element on a surface of the room; `stop` is where it is looked at. */
    hang: (id, el, { stop }) => {
      const s = { el, w: 1, h: 1, stop, alpha: null };
      surfaces.set(id, s);
      fit(id, s);
      dirty = true;
    },
    /** Gives a thing in the hall its label. */
    label: (id, el) => {
      if (el) labels.set(id, el);
      else labels.delete(id);
      dirty = true;
    },
    /** The writing on the walls in another language. */
    write: (next) => {
      signs.write(next);
      labels.forEach((el) => delete el.ldWidth);
      dirty = true;
    },
    /** Switches one of the effects while one looks. Returns which there are now, or null where the building has to be put up anew for it. */
    effect: (name, on) => {
      if (name === 'mirrors' && on && !floorMirror) return null;
      q = withEffects(q, { [name]: on });
      if (name !== 'mirrors' && name !== 'grass') {
        focus();
        size();
        lens?.set(lightAt(hour.share, hour.day));
        resting = false;
      }
      stuff.u.floorMirrors.value = q.floor ? 1 : 0;
      stuff.u.lakeMirrors.value = q.lake ? 1 : 0;
      sow();
      dirty = true;
      return effectsOf(q, barred);
    },
    /** Tells how many pictures a second there are, twice a second, and what the card was spared ('coarse': points, 'rest': also effects); draws as many as it can meanwhile. Returns how to end that. */
    watch: (tell) => {
      watched = { tell, n: 0, since: performance.now() };
      run();
      return () => (watched = null);
    },
    state: () => ({ tour: tour.key, want, shown, ready, flight: Boolean(flight), hour: { ...hour }, at: eye.position.toArray(), sharp: sharp[sharpStep], level: q.level, backend: renderer.backend.isWebGPUBackend ? 'webgpu' : 'webgl2', calls: renderer.info.render.drawCalls, triangles: renderer.info.render.triangles, W, H }),
    debug: {
      /** Every way one is taken along, and where it would lead through something. */
      ways: (pairs) => {
        const ray = new THREE.Raycaster();
        const things = [];
        scene.traverse((o) => o.isMesh && o.visible && !o.isInstancedMesh && o !== dome && o.geometry.index && o.material !== stuff.wood && o.material !== stuff.sea && things.push(o));
        const out = [];
        for (const [name, a, b] of pairs) {
          const way = wayOf([a, ...wayBetween(a, b), b]);
          const n = Math.ceil(way.length / 0.5);
          const hits = [];
          let p = new THREE.Vector3(...way.at(0));
          for (let i = 1; i <= n; i++) {
            const q = new THREE.Vector3(...way.at(i / n));
            ray.set(p, q.clone().sub(p).normalize());
            ray.far = p.distanceTo(q);
            if (p.y < 4) {
              const [hit] = ray.intersectObjects(things, false);
              if (hit) hits.push(hit.point.toArray().map((v) => +v.toFixed(1)).join(' '));
            }
            p = q;
          }
          out.push({ name, metres: +way.length.toFixed(1), hits });
        }
        return out;
      },
      /** Nothing moves by itself any more: for taking pictures. */
      still: (v) => ((disposed ? null : (visible = !v)), run()),
      /** A picture from any place: a stop of the walk (`at`), or { p, yaw, pitch, win } in the building's own measures. */
      shot: async ({ at, exposure, time = 3, ...pose }, frames = 2) => {
        const base = at == null ? { yaw: 0, pitch: 0, win: [-0.8, 0.8, (-0.8 * H) / W, (0.8 * H) / W] } : poseAt(at);
        const pose0 = { ...base, ...pose };
        let info = null;
        const t0 = performance.now();
        for (let i = 0; i < frames; i++) {
          stand(pose0);
          followSun();
          const indoors = roofed(pose0.p);
          renderer.toneMappingExposure = exposure ?? exposureAt(indoors);
          flow(time);
          for (let k = 0; k < (frames > 1 ? 4 : 1); k++) reflect();
          renderer.info.autoReset = false;
          renderer.info.reset();
          draw();
          info = { calls: renderer.info.render.drawCalls, triangles: renderer.info.render.triangles };
          // the last picture is read at once: a canvas is empty again as soon as the page has shown it
          if (i < frames - 1) await new Promise((r) => setTimeout(r, 20));
        }
        const c = document.createElement('canvas');
        [c.width, c.height] = [canvas.width, canvas.height];
        c.getContext('2d').drawImage(canvas, 0, 0);
        return { url: c.toDataURL('image/jpeg', 0.9), ms: Math.round((performance.now() - t0) / frames), ...info };
      },
      renderer, scene, eye, stuff, light, get lens() { return lens; }, setHour, hour, viewsOf, touch: () => (dirty = true), hush: (v) => (quiet = v), get views() { return views; }, set views(v) { views = v; dirty = true; } },
    dispose: () => {
      disposed = true;
      gone.abort();
      cancelAnimationFrame(raf);
      document.removeEventListener('visibilitychange', run);
      seen.disconnect();
      ro.disconnect();
      surfaces.clear();
      labels.clear();
      veil.remove();
      shots.forEach((s) => s.target.dispose());
      blank.dispose();
      pmrem.dispose();
      scene.traverse((o) => o.geometry?.dispose());
      signs.dispose();
      model?.dispose();
      evening?.dispose();
      stuff.dispose();
      waves.dispose();
      caustics.dispose();
      light.dispose();
      lens?.dispose();
      floorMirror?.dispose();
      pondMirror?.dispose();
      renderer.dispose();
    }
  };
}
