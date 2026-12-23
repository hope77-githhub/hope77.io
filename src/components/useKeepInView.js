import { useEffect } from 'react';

/** When the current item of a scrolling menu changes, moves the menu (never the page) so it can be seen. */
export default function useKeepInView(menuRef, selector, current) {
  useEffect(() => {
    const menu = menuRef.current;
    const item = menu?.querySelector(selector);
    if (!item) return;
    const m = menu.getBoundingClientRect();
    const i = item.getBoundingClientRect();
    if (menu.scrollWidth > menu.clientWidth) {
      menu.scrollBy({ left: i.left + i.width / 2 - (m.left + m.width / 2) });
    }
    const edge = 48;
    if (i.top < m.top + edge) menu.scrollBy({ top: i.top - m.top - edge });
    else if (i.bottom > m.bottom - edge) menu.scrollBy({ top: i.bottom - m.bottom + edge });
  }, [menuRef, selector, current]);
}
