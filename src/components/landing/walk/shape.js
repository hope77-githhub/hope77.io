/** A window this low has no room for words over the picture: a phone on its side. */
export const LOW = 480;
/** Whether the place is shown upright or wide. */
export const shapeOf = (w, h) => (w / h < 1.3 ? 'tall' : 'wide');
