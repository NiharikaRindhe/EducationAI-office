import type { MouseEvent } from 'react';

/** Click handler for a link to a section of the same page.
 *
 *  The app routes on the part of the address after "#", so an ordinary
 *  <a href="#pricing"> is read as "open the page called pricing" and lands on
 *  the 404. Scroll there instead and leave the address alone. */
export function scrollToSection(id: string) {
  return (e: MouseEvent) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };
}
