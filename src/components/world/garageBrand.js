// The team's name for the garage's signs and screens: a fan's homage on an unofficial portfolio, set
// in the site's own typeface. The car's livery artwork is drawn in garageLivery.js.

export const BRAND_RED = '#d22a33';
export const BRAND_YELLOW = '#f2c230';
export const TEAM = 'RED BULL';
export const TEAM_FULL = 'RED BULL RACING';

/**
 * The name centred on (cx, cy), px tall, in the given font family. With sub set, a smaller spaced
 * line goes under it (for example RACING), and the pair together is centred on (cx, cy). With
 * outline set, the name gets a keyline of that colour, so it reads on a dark or busy ground.
 */
export function drawTeamName(g, cx, cy, px, color, font, { text = TEAM, sub = null, subColor = color, italic = true, outline = null } = {}) {
  g.save();
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  const subPx = px * 0.42;
  const gap = px * 0.12;
  const top = sub ? cy - (px + gap + subPx) / 2 + px / 2 : cy;
  g.font = `${italic ? 'italic ' : ''}800 ${px}px ${font}`;
  if (outline) {
    g.lineJoin = 'round';
    g.lineWidth = px * 0.14;
    g.strokeStyle = outline;
    g.strokeText(text, cx, top);
  }
  g.fillStyle = color;
  g.fillText(text, cx, top);
  if (sub) {
    g.fillStyle = subColor;
    g.font = `${italic ? 'italic ' : ''}700 ${subPx}px ${font}`;
    g.letterSpacing = `${subPx * 0.5}px`;
    g.fillText(sub, cx + subPx * 0.25, top + px / 2 + gap + subPx / 2);
    g.letterSpacing = '0px';
  }
  g.restore();
}
