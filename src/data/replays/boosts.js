/**
 * What BoostLab said about a line-up before Nexon's announcement and what came of it: Liverpool's first
 * eleven in the round of 16, as the project's own screens show it, by the number each player has on the
 * review screen. `was` is the rating before, `up` the predicted change and `low` to `high` its range, `odds`
 * the chance to rise in percent, `got` the announced change. A prediction held when the announcement fell in
 * the range. Number 2 had none.
 */
const said = (was, up, [low, high], odds, got) => ({ was, up, low, high, odds, got, hit: got >= low && got <= high });
export const BOOSTS = {
  1: said(104, 1, [0, 1], 70, 1),
  2: null,
  3: said(111, 1, [1, 2], 76, 1),
  4: said(117, 1, [1, 2], 74, 1),
  5: said(103, 0, [0, 1], 47, 0),
  6: said(112, 2, [1, 2], 90, 1),
  7: said(112, 1, [0, 1], 70, 1),
  8: said(112, 2, [1, 2], 89, 0),
  9: said(112, 2, [2, 3], 98, 3),
  10: said(119, 1, [1, 2], 88, 0),
  11: said(117, 2, [1, 2], 90, 0)
};
/** Of the whole round, substitutes and second leg included. */
export const BOOST_ROUND = { hit: 10, of: 13 };
