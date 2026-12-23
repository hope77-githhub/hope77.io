// What the review screen in the analysis room can play. Each entry is one clip, and with more than one the
// visitor chooses between them above the words.
//
// A clip needs:
//   id, projectId      projectId is the case study its button opens (data/cases)
//   tabKo, tabEn       its short name, for the choice between clips
//   titleKo, titleEn, textKo, textEn
//   altKo, altEn       the first picture in words, for those who do not see it
//   noteKo, noteEn     what the picture is, always shown on the screen ("3D로 연출한 장면", "FC27 플레이 화면")
//   fps, frames        of the films
//   cams               one film per camera, all of the same length: { id, ko, en, src }. One is enough.
//   poster             the first picture
//   marks              the moments that matter, in order: { frame, ko, en, sayKo, sayEn }
//                        score    { n, of, ko, en }: a large "7 of 10" beside the screen from there on
//                        hold     the film stops there by itself when it plays past
//                        draw     what is drawn over the picture while it rests there: a function that gets the camera's
//                                 id, and whether it is for a phone, and returns { shapes, tags } (see
//                                 replayDrawing.js). Its `cut` has a picture per camera with the people alone on a
//                                 clear ground, so that lines on the grass go under them
//                                 A tag with a `man` is a button: pressing it says what `tell` knows about him
//   checks             the list beside the screen: { ko, en, textKo, textEn, key }, ticked from the first mark on,
//                        or from mark number `mark`; with `bad` it gets a cross instead
//   tell               (man, second moment or not) => { ko, en }
//   times              for slow motion only: the real time of every picture in seconds, 0 at the first mark
//
// The films: H.264, 1280 x 720, no sound, with a key picture every few frames (stepping back is slow without).
// With ffmpeg: -c:v libx264 -crf 22 -g 5 -bf 0 -pix_fmt yuv420p -an -movflags +faststart
import { blindLinker } from './blindLinker';
import { goalLine } from './goalLine';
import { lineUp } from './lineUp';

export const REPLAYS = [blindLinker, goalLine, lineUp];
