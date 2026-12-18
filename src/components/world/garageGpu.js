// The garage's own shading, written in three.js's node language (TSL) so the same code runs on WebGPU
// and, where a browser has no WebGPU, on WebGL 2: wear on painted surfaces, the hover glow, the night
// sky, the beams in the haze, the floor's mirror, and the camera's lens (contact shadows, depth of
// field, glow round lamps, then colour, vignette and grain).
//
// Classic materials keep working: the renderer turns each into a node material when it first draws it,
// and copies over any node set on it (colorNode, roughnessNode, emissiveNode, outputNode). So
// the garage's materials stay as they are and only gain these nodes.
//
// Each of these node graphs is built once and shared: the renderer reuses a compiled shader only for
// the very same nodes, so a graph made per material would compile once per material. What differs from
// one material to the next (how worn it is, how much it glows) is a property of the material that the
// shared graph reads.
import * as THREE from 'three/webgpu';
import {
  Fn,
  If,
  Loop,
  abs,
  clamp,
  convertToTexture,
  cos,
  dot,
  exp,
  float,
  floor,
  fract,
  length,
  materialColor,
  materialEmissive,
  materialReference,
  materialRoughness,
  max,
  min,
  mix,
  normalView,
  normalViewGeometry,
  normalize,
  output,
  pass,
  perspectiveDepthToViewZ,
  positionLocal,
  positionViewDirection,
  positionWorld,
  pow,
  renderOutput,
  roughness,
  screenCoordinate,
  screenUV,
  sin,
  smoothstep,
  sqrt,
  uniform,
  vec2,
  vec3,
  vec4
} from 'three/tsl';
import { ao } from 'three/examples/jsm/tsl/display/GTAONode.js';
import { denoise } from 'three/examples/jsm/tsl/display/DenoiseNode.js';
import { bloom } from 'three/examples/jsm/tsl/display/BloomNode.js';

const LUMA = vec3(0.2126, 0.7152, 0.0722);

// ------------------------------------------------------------------ wear
const wearHash = Fn(([q]) => {
  const p = fract(q.mul(0.3183099).add(0.1)).mul(17.0).toVar();
  return fract(p.x.mul(p.y).mul(p.z).mul(p.x.add(p.y).add(p.z)));
});
const wearNoise = Fn(([x]) => {
  const i = floor(x).toVar();
  const f0 = fract(x);
  const f = f0.mul(f0).mul(f0.mul(-2.0).add(3.0)).toVar();
  const n = (dx, dy, dz) => wearHash(i.add(vec3(dx, dy, dz)));
  return mix(
    mix(mix(n(0, 0, 0), n(1, 0, 0), f.x), mix(n(0, 1, 0), n(1, 1, 0), f.x), f.y),
    mix(mix(n(0, 0, 1), n(1, 0, 1), f.x), mix(n(0, 1, 1), n(1, 1, 1), f.x), f.y),
    f.z
  );
});

/**
 * Wear. Nothing in a working garage is one even colour: paint is a shade darker along the foot of every
 * wall and cabinet where boots and trolleys pass, and the sheen changes in broad patches where hands and
 * cloths have been. It is worked out from where each point is in the room, so it needs no texture.
 */
let wearNodes = null;
export function wear(mat, k) {
  if (!wearNodes) {
    const amount = materialReference('wearAmount', 'float');
    const big = wearNoise(positionWorld.mul(0.8)).toVar('wearBig');
    const fine = wearNoise(positionWorld.mul(7.0)).toVar('wearFine');
    const kick = float(1).sub(smoothstep(0.02, 0.5, positionWorld.y));
    const shade = float(1).sub(amount.mul(big.mul(0.07).add(fine.mul(0.03)).add(kick.mul(0.2).mul(big.mul(0.4).add(0.6)))));
    wearNodes = {
      color: materialColor.rgb.mul(shade),
      roughness: clamp(materialRoughness.add(amount.mul(big.sub(0.5).mul(0.22).add(fine.sub(0.5).mul(0.08)))), 0.05, 1.0)
    };
  }
  mat.wearAmount = k;
  mat.colorNode = wearNodes.color;
  mat.roughnessNode = wearNodes.roughness;
  return mat;
}

// ------------------------------------------------------------------ hover glow
/**
 * A rim of the accent colour, strongest where a surface turns away from the camera. How strong it is
 * comes from the material's `rimAmount` (0 = none).
 */
let rimNode = null;
export function rim(mat, colorValue) {
  if (!rimNode) {
    const rimF = pow(float(1).sub(abs(dot(normalView, positionViewDirection))), 2.5);
    rimNode = materialEmissive.add(uniform(colorValue).mul(materialReference('rimAmount', 'float')).mul(rimF.mul(1.4).add(0.06)));
  }
  mat.rimAmount = 0;
  mat.emissiveNode = rimNode;
  return mat;
}

// ------------------------------------------------------------------ sky
const skyHash = Fn(([p]) => fract(sin(dot(p, vec2(127.1, 311.7))).mul(43758.5453)));
const skyNoise = Fn(([p]) => {
  const i = floor(p).toVar();
  const f0 = fract(p);
  const u = f0.mul(f0).mul(f0.mul(-2.0).add(3.0)).toVar();
  return mix(
    mix(skyHash(i), skyHash(i.add(vec2(1, 0))), u.x),
    mix(skyHash(i.add(vec2(0, 1))), skyHash(i.add(vec2(1, 1))), u.x),
    u.y
  );
});

/** Night sky over the circuit: dark overhead, lit low down by the floodlights, clouds lit from below. */
export function skyMaterial() {
  const u = {
    uZenith: uniform(new THREE.Color('#020409')),
    uHorizon: uniform(new THREE.Color('#0d121c')),
    uGlow: uniform(new THREE.Color('#2e2c2b')),
    uTime: uniform(0)
  };
  const mat = new THREE.MeshBasicNodeMaterial({ side: THREE.BackSide, depthWrite: false, fog: false });
  mat.colorNode = Fn(() => {
    const d = normalize(positionLocal);
    const h = d.y;
    const col = mix(u.uHorizon, u.uZenith, pow(clamp(h, 0, 1), 0.4)).toVar();
    // the floodlights and the city around the circuit light the haze low over the horizon
    col.addAssign(u.uGlow.mul(exp(max(h, 0).mul(-9.0))));
    If(h.greaterThan(0), () => {
      const p = d.xz.div(h.add(0.08)).mul(0.85).add(vec2(u.uTime.mul(0.004), u.uTime.mul(0.0016))).toVar();
      const n = float(0).toVar();
      const a = float(0.5).toVar();
      Loop(5, () => {
        n.addAssign(a.mul(skyNoise(p)));
        p.mulAssign(2.03);
        a.mulAssign(0.5);
      });
      const cov = smoothstep(0.5, 0.78, n).mul(smoothstep(0.0, 0.2, h));
      const cloud = u.uHorizon.mul(1.3).add(u.uGlow.mul(exp(h.mul(-4.0)).mul(0.9).add(0.35)).mul(n.mul(0.6).add(0.7)));
      col.assign(mix(col, cloud, cov.mul(0.75)));
    });
    return col;
  })();
  return { mat, uniforms: u };
}

// ------------------------------------------------------------------ beams
/**
 * A beam of light in hazy air: an open cone from the lamp (y = 0) to its far end (y = -1), added on top
 * of what is behind it. It is brightest where the eye looks through the most of it, fades in just below
 * the lamp and fades out before it reaches the ground, so it never shows a hard edge where it meets the floor.
 * `mat.uniforms.uLevel.value` and `uColor.value` work as they did on the old shader material.
 */
let beamNode = null;
export function beamMaterial(hex, level) {
  const mat = new THREE.MeshBasicNodeMaterial({
    color: hex,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    fog: false
  });
  if (!beamNode) {
    const t = positionLocal.y.negate();
    const face = pow(abs(dot(normalView, positionViewDirection)), 1.5);
    const along = smoothstep(0.0, 0.08, t).mul(pow(float(1).sub(clamp(t, 0, 1)), 1.7));
    beamNode = materialColor.rgb.mul(face.mul(along).mul(materialReference('beamLevel', 'float')));
  }
  mat.beamLevel = level;
  mat.colorNode = beamNode;
  mat.uniforms = {
    uColor: { value: mat.color },
    uLevel: {
      get value() {
        return mat.beamLevel;
      },
      set value(v) {
        mat.beamLevel = v;
      }
    }
  };
  return mat;
}

// ------------------------------------------------------------------ the floor's mirror
/**
 * Gives a floor material the mirror image of the room: seen at a glance it shows more, looked down onto
 * it shows less (Fresnel), and where the floor is rougher the image is softer and fainter. The normal map
 * ripples it a little, as the slight unevenness of poured epoxy does.
 */
export function mirrorFloor(mat, reflection, on) {
  mat.outputNode = Fn(() => {
    const lit = output;
    const ndv = clamp(dot(normalViewGeometry, positionViewDirection), 0.0, 1.0);
    const F = pow(float(1).sub(ndv), 5.0).mul(0.96).add(0.04);
    const ruv = reflection.uvNode.add(normalView.xy.sub(normalViewGeometry.xy).mul(0.05)).toVar();
    const rad = roughness.mul(roughness).mul(0.05).add(0.001).toVar();
    const tap = (x, y, k = 1) => reflection.sample(ruv.add(vec2(x, y).mul(rad).mul(k))).rgb.mul(0.1);
    const acc = reflection
      .sample(ruv)
      .rgb.mul(0.2)
      .add(tap(0.71, 0.18))
      .add(tap(-0.42, 0.62))
      .add(tap(-0.66, -0.35))
      .add(tap(0.25, -0.8))
      .add(tap(0.95, -0.3, 1.6))
      .add(tap(-0.2, 1.0, 1.6))
      .add(tap(-0.9, 0.1, 1.6))
      .add(tap(0.1, -1.0, 1.6));
    const k = F.mul(mix(1.0, 0.45, roughness)).mul(on);
    return vec4(mix(lit.rgb, lit.rgb.mul(0.65).add(acc), k), lit.a);
  })();
  return mat;
}

// ------------------------------------------------------------------ the lens
const grainHash = Fn(([p]) => fract(sin(dot(p, vec2(12.9898, 78.233))).mul(43758.5453)));

/**
 * The camera behind the garage: contact shadows where things meet, depth of field, a faint glow round
 * the lamps, then the photographic look (AgX tone mapping, deeper blacks, a firmer S-curve, a little more
 * colour, colour fringing at the edges, vignette and grain).
 * @returns the pipeline, its tunable nodes, and `setSize(w, h, pixelRatio, fov)`
 */
export function createLens(renderer, scene, camera, { fStop, samples = 4 }) {
  const pipeline = new THREE.RenderPipeline(renderer);
  pipeline.outputColorTransform = false;

  const scenePass = pass(scene, camera, { samples });
  const color = scenePass.getTextureNode('output');
  const depth = scenePass.getTextureNode('depth');

  // Contact shadows. Where things meet (a cabinet and the floor, two walls, a tyre and the ground) less of
  // the room's light reaches in, and a real room is darkest there; lights alone leave every corner as
  // bright as open floor, the clearest sign of a computer picture. Worked out at half resolution, with
  // the surfaces' directions read off the depth (so glass and the beams in the haze, which leave the depth
  // alone, leave the shadows alone too).
  const aoNode = ao(depth, null, camera);
  aoNode.resolutionScale = 0.5;
  aoNode.radius.value = 1;
  aoNode.distanceExponent.value = 1.4;
  aoNode.thickness.value = 4;
  aoNode.scale.value = 2;
  aoNode.distanceFallOff.value = 0.3;
  aoNode.samples.value = 16;
  const aoClean = denoise(aoNode.getTextureNode(), depth, null, camera);
  aoClean.lumaPhi.value = 10;
  aoClean.depthPhi.value = 2;
  aoClean.normalPhi.value = 3;
  aoClean.radius.value = 8;
  const lit = convertToTexture(vec4(color.rgb.mul(mix(1.0, aoClean.r, 0.9)), color.a));

  // Depth of field, as a camera lens has it: what the camera is looking at is sharp, and things nearer
  // and further away blur by the thin-lens amount for the camera's field of view. Each pixel gathers a
  // disc of its neighbours; a neighbour counts if its own blur reaches this far, and one behind a sharp
  // pixel is held to that pixel's size, so the background never smears over the subject.
  const uFocus = uniform(10);
  const uK = uniform(0);
  const uMax = uniform(10);
  const uRes = uniform(new THREE.Vector2(1, 1));
  const uNear = uniform(camera.near);
  const uFar = uniform(camera.far);
  const dist = (uv) => perspectiveDepthToViewZ(depth.sample(uv).x, uNear, uFar).negate();
  const coc = (z) => min(uMax, uK.mul(abs(z.sub(uFocus))).div(z.mul(uFocus)));
  const dof = Fn(() => {
    const uv0 = screenUV;
    const base = lit.sample(uv0);
    const zc = dist(uv0).toVar();
    const rc = coc(zc).toVar();
    const col = base.rgb.toVar();
    const tot = float(1).toVar();
    const spin = fract(fract(dot(screenCoordinate.xy, vec2(0.06711056, 0.00583715))).mul(52.9829189)).mul(6.2831853).toVar();
    Loop(28, ({ i }) => {
      const fi = float(i).add(0.5);
      const r = uMax.mul(sqrt(fi.div(28.0))).toVar();
      const a = fi.mul(2.39996323).add(spin);
      const suv = uv0.add(vec2(cos(a), sin(a)).mul(r).div(uRes)).toVar();
      const sz = dist(suv).toVar();
      const sr = coc(sz).toVar();
      If(sz.greaterThan(zc), () => {
        sr.assign(min(sr, rc.mul(2.0)));
      });
      const m = smoothstep(r.sub(0.5), r.add(0.5), sr);
      col.addAssign(mix(col.div(tot), lit.sample(suv).rgb, m));
      tot.addAssign(1.0);
    });
    return vec4(col.div(tot), base.a);
  })();
  const sharpAndSoft = convertToTexture(dof);

  // Only lamps glow: lit walls stay under about 1 and the light panels, lamps and floodlights are 3 and
  // more. The glow is faint and its wide levels are turned down, so it hugs each lamp instead of hazing
  // the picture. (The node's levels weigh 1, 0.8, 0.6, 0.4, 0.2; the tints bring them to 1, 0.55, 0.2,
  // 0.05, 0. Its strength is the WebGL bloom's 0.25 times the 3 that one multiplied by.)
  const glow = bloom(sharpAndSoft, 0.75, 0, 2.5);
  [1, 0.55 / 0.8, 0.2 / 0.6, 0.05 / 0.4, 0].forEach((k, i) => glow.bloomTintColors[i].setScalar(k));
  const display = convertToTexture(renderOutput(sharpAndSoft.add(glow)));

  // A photo's blacks are black and its colours full, where a raw render sits grey and hazy: the darkest
  // tones are pulled down to black, the mid-tones get a firmer S-curve and colour a little more
  // saturation; a touch of colour fringing at the edges, a soft vignette and fine grain.
  const uTime = uniform(0);
  const uScreen = uniform(new THREE.Vector2(1, 1));
  pipeline.outputNode = Fn(() => {
    const uv0 = screenUV;
    const d = uv0.sub(0.5);
    const off = d.mul(dot(d, d)).mul(0.004);
    const col = vec3(display.sample(uv0.sub(off)).r, display.sample(uv0).g, display.sample(uv0.add(off)).b).toVar();
    col.assign(max(col.sub(0.02), 0.0).div(0.98));
    col.assign(mix(col, col.mul(col).mul(col.mul(-2.0).add(3.0)), 0.45));
    col.assign(mix(vec3(dot(col, LUMA)), col, 1.12));
    col.mulAssign(float(1).sub(smoothstep(0.35, 0.9, length(d.mul(vec2(1.0, 0.8)))).mul(0.3)));
    // sensor noise at a night shoot's ISO: plainest in the shadows, nearly gone in the highlights
    const lum = dot(col, LUMA);
    // one grain per CSS pixel, however many pixels the picture is drawn with
    const n = grainHash(floor(uv0.mul(uScreen)).add(fract(uTime.mul(7.31)).mul(113.0))).sub(0.5);
    col.addAssign(n.mul(mix(0.024, 0.007, smoothstep(0.05, 0.7, lum))));
    return vec4(clamp(col, 0.0, 1.0), 1.0);
  })();

  const setSize = (w, h, pr, fov) => {
    // blur in pixels for a lens of this field of view on a full-frame sensor (24 mm tall)
    const tanHalf = Math.tan(THREE.MathUtils.degToRad(fov / 2));
    uRes.value.set(w * pr, h * pr);
    uK.value = 0.5 * (0.024 / (4 * tanHalf * tanHalf * fStop)) * h * pr;
    uMax.value = 10 * pr;
    uScreen.value.set(w, h);
    // the glow is worked out at a quarter of the screen's size in CSS pixels whatever its density, so
    // it spreads as far on every screen
    glow.setResolutionScale(0.25 / pr);
    // contact shadows are soft anyway: half the CSS pixels, however finely the picture is drawn
    aoNode.resolutionScale = Math.min(1, 0.5 / pr);
  };

  return { pipeline, scenePass, aoNode, aoClean, glow, uFocus, uTime, setSize };
}
