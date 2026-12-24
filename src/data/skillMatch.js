/**
 * The search of the Skill Collection project, in small: the same word comparison, on the same Korean catalogue
 * (skillBook.json, packed from the project's data/catalog.json). No AI and no network. The score is how much of
 * the catalogue's keywords stand in the request, plus how many two-letter pieces overlap with the catalogue's
 * text; the more skills a word appears in, the less it counts.
 *
 * The original is server/match.py in github.com/hope77-githhub/skill-collection.
 */
const MIN_SCORE = 2.6; // below this the words met by chance
const MIN_WITH_KEY = 1.9; // a keyword that stands in the request is trusted a little earlier
const MIN_WEAK = 0.9; // the least for a "close" skill when none is sure
const KEEP_RATIO = 0.42; // a skill below this share of the best score is left out
const PLAIN_NAMES = new Set(['design', 'brand']); // names that are also everyday words

const W = '0-9a-z_가-힣';
// things no skill makes: a logo, a business card. The rest of the request is searched, and never as a sure answer.
const NOT_MADE = new RegExp(
  '(?:앱\\s*)?(?:로고|심볼|명함|간판|아이콘)(?:을|를|도)?\\s*(?:(?:좀|새로|하나|세트|이미지|시안)(?:을|를)?\\s*)*' +
    '(?:만들|만드|그려|그리|제작|시안|디자인(?!\\S*\\s*(?:봐|검토|점검|확인|고쳐|개선)))' +
    `|(?<![${W}])(?:design|create|make|draw|generate)\\s+(?:(?:me|a|an|some|new|app|brand|company)\\s+)*(?:logo|icon|business card)s?(?![${W}])(?!\\s+(?:animation|button))` +
    `|(?<![${W}])(?:logo|icon|business card)s?\\s+(?:design|creation)(?![${W}])(?!\\s+(?:system|review))`,
  'g'
);

const clean = (s) => s.normalize('NFC').toLowerCase().trim();
const squash = (s) => s.replace(/[^0-9a-z가-힣]/g, '');
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\/-]/g, '\\$&');
const notMade = (s) => s.search(NOT_MADE) >= 0;

/** Korean words in two-letter pieces: with or without a particle, the front of the word still matches. */
function grams(text) {
  const out = new Set();
  for (const w of text.match(/[가-힣]+/g) || []) for (let i = 0; i < w.length - 1; i++) out.add(w.slice(i, i + 2));
  return out;
}

const count = (sets) => {
  const n = new Map();
  for (const set of sets) for (const x of set) n.set(x, (n.get(x) || 0) + 1);
  return n;
};

function has(key, query, squashed) {
  if (/^[\x00-\x7f]+$/.test(key)) return new RegExp(`(?<![a-z0-9])${escape(key)}(?![a-z0-9])`).test(query);
  const k = squash(key);
  if (key.startsWith('^')) return new RegExp(`(?<![0-9a-z가-힣])${Array.from(k, escape).join('\\s*')}`).test(query);
  return k.length > 1 ? squashed.includes(k) : k.length === 1 && query.split(/\s+/).includes(k);
}

function called(name, query) {
  if (/[-_ ]/.test(name)) return query.includes(name) || query.includes(name.replaceAll('-', ' '));
  const n = `(?<![a-z0-9-])${escape(name)}(?![a-z0-9-])`;
  if (PLAIN_NAMES.has(name)) return query === name || new RegExp(`[/:]${n}|${n}\\s*(?:스킬|skill(?![${W}]))`).test(query);
  return new RegExp(n).test(query);
}

/** Takes the catalogue and gives back find(request): up to four skills, or up to three marked `weak`. */
export function skillFinder(book) {
  const skills = book.skills.map(([id, ko, one, say, keys, set]) => {
    const all = new Set(keys.map(clean));
    return { id, name: id.split(':').pop(), ko, one, say, set, keys: all, grams: grams(clean([ko, one, ...say, ...keys].join(' '))) };
  });
  const keyIn = count(skills.map((s) => s.keys));
  const gramIn = count(skills.map((s) => s.grams));
  const rare = (n) => Math.log(1 + skills.length / Math.max(n || 0, 1)) / Math.log(1 + skills.length);

  return (request, limit = 4) => {
    const full = clean(request).slice(0, 300);
    const q = full.replace(NOT_MADE, ' ');
    const squashed = squash(q);
    const whole = squash(full);
    if (whole.length < 2) return [];
    const plain = q === full;
    const pieces = [...grams(q)];
    const total = pieces.reduce((sum, p) => sum + rare(gramIn.get(p)), 0) || 1;
    const scored = [];
    for (const s of skills) {
      const makes = plain ? [] : [...s.keys].filter((k) => notMade(k) && has(k, full, whole));
      const all = [...new Set([...makes, ...[...s.keys].filter((k) => has(k, q, squashed))])].sort((a, b) => b.length - a.length);
      const hits = all.filter((k, i) => !all.slice(0, i).some((big) => squash(big).includes(squash(k))));
      let score = hits.reduce((sum, k) => sum + (1.6 + 0.55 * Math.min(squash(k).length, 6)) * rare(keyIn.get(k)), 0);
      score += (2.6 * pieces.reduce((sum, p) => sum + (s.grams.has(p) ? rare(gramIn.get(p)) : 0), 0)) / total;
      const byName = s.name.length > 3 && called(s.name.toLowerCase(), full);
      if (byName) score += 8;
      const fits = plain || byName || makes.length > 0;
      const keyed = hits.length > 0 || byName;
      if (score > 0 && (fits || keyed)) scored.push({ s, score, keyed, fits });
    }
    scored.sort((a, b) => b.score - a.score);
    const sure = scored.filter((x) => x.fits && x.score >= (x.keyed ? MIN_WITH_KEY : MIN_SCORE));
    if (!sure.length) return scored.filter((x) => x.score >= MIN_WEAK).slice(0, 3).map((x) => ({ ...x.s, score: x.score, weak: true }));
    return sure.filter((x) => x.score >= sure[0].score * KEEP_RATIO).slice(0, limit).map((x) => ({ ...x.s, score: x.score }));
  };
}
