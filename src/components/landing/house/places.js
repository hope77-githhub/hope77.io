// The places of the building there are photographs of, in the order in which they lie on the sheets of small ones. The pictures are taken by
// render-src/house/places.py, which is told by tell.mjs, beside it, where the visitor stands at each of them.
import { HALL, ROOMS } from '../walk/tours';

/** The name of a place: a room is come to through its door, and that is a stop of the hall. */
export const nameOf = (tour, i) => (tour !== HALL && i === 0 ? `hall-${tour.key}` : `${tour.key}-${tour.stops[i].id}`);
/** All but the front, which has pictures of its own (walk/EntryFilm.jsx). */
export const PHOTOS = [HALL, ...ROOMS].flatMap((tour) => tour.stops.map((_, i) => ({ tour, i, name: nameOf(tour, i) })).slice(1));
/** How many lie beside one another on a sheet of small ones, and how many rows that makes. */
export const ACROSS = 6;
export const DOWN = Math.ceil(PHOTOS.length / ACROSS);
