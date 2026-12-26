/**
 * Every project is told in the same order, wherever it is told: what was puzzling or in the way, how that was
 * worked out, and what came of it. `story.kind` says which of the two it began with, and names the steps.
 */
const RESULT = ['결과', 'The result'];
const NAMES = {
  trouble: { start: ['불편했던 점', 'The trouble'], fix: ['고쳐 나간 과정', 'Working it out'] },
  puzzle: { start: ['궁금했던 점', 'The question'], fix: ['풀어 간 과정', 'Working it out'] }
};

/** The three steps told in the room and in the list: a name and a sentence each. */
export const briefSteps = ({ story, brief }) => [
  { key: 'start', name: NAMES[story.kind].start, text: [brief.startKo, brief.startEn] },
  { key: 'fix', name: NAMES[story.kind].fix, text: [brief.fixKo, brief.fixEn] },
  { key: 'result', name: RESULT, text: [brief.resultKo, brief.resultEn] }
];

/** The five steps of a project's own page, in reading order. */
export const storySteps = ({ story }) => [
  { key: 'start', name: NAMES[story.kind].start },
  { key: 'fix', name: NAMES[story.kind].fix },
  { key: 'made', name: ['만든 것', 'What I made'] },
  { key: 'result', name: RESULT },
  { key: 'lessons', name: ['배운 점', 'What I learned'] }
];
