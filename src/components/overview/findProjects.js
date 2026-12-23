import { PROJECT_CARDS } from '../../data/projects';
import { WORK } from '../../data/work';

// Words that say nothing about which project is meant
const SKIP = new Set(
  '프로젝트 작업 하는 있는 싶어요 싶은 싶습니다 만드는 만들 만들어 만들기 해줘 해주세요 필요 필요해요 관련 the and for with that can make making want need build project projects'.split(' ')
);

const INDEX = PROJECT_CARDS.map((card) => {
  const { study } = card;
  const work = WORK[card.id] || {};
  const text = (...parts) => parts.flat().filter(Boolean).join(' ').toLowerCase();
  return {
    card,
    work,
    // what a match is worth, by where it is found
    fields: [
      [6, text(card.titleKo, card.titleEn)],
      [5, text(work.ko, work.en)],
      [4, text(study.techStack)],
      [3, text(work.words)],
      [2, text(card.summaryKo, card.summaryEn, study.oneLinerKo, study.oneLinerEn, work.whatKo, work.whatEn, study.dataUsedKo, study.dataUsedEn, study.roleItemsKo, study.roleItemsEn)]
    ]
  };
});

// Korean words carry endings ("엑셀을", "자동화하고"), so a word also counts by its beginning
const beginnings = (word) => {
  const shortest = /[가-힣]/.test(word) ? 2 : 4;
  const list = [word];
  for (let end = word.length - 1; end >= shortest && list.length < 4; end -= 1) list.push(word.slice(0, end));
  return list;
};

/** Projects that fit what was typed, best first. */
export default function findProjects(query) {
  const words = query
    .toLowerCase()
    .split(/[\s,.?!/]+/)
    .filter((w) => w && !SKIP.has(w));
  if (words.length === 0) return [];

  return INDEX.map(({ card, work, fields }) => {
    let score = 0;
    for (const word of words) {
      let best = 0;
      beginnings(word).forEach((part, cut) => {
        for (const [worth, text] of fields) {
          if (text.includes(part)) best = Math.max(best, worth - cut * 0.5);
        }
      });
      score += best;
    }
    return { card, work, score };
  })
    .filter((hit) => hit.score > 0)
    .sort((a, b) => b.score - a.score);
}
