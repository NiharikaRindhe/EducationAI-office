import { createContext, useContext } from 'react';
import { Link as RouterLink } from 'react-router-dom';

/** Where a chapter's back arrow goes. Set by ChapterStage. */
export const SimulationHome = createContext('/');

/**
 * Stands in for the router link inside the chapters. They were written for an
 * app whose list of games is at /games and which carries its own PDF books.
 * Here the back arrow goes to our Simulations page, and the book links are not
 * shown, because a school's books are in the PDF Simulator.
 */
export function Link({ to, ...rest }) {
  const home = useContext(SimulationHome);
  if (!String(to).startsWith('/games')) return null;
  return <RouterLink {...rest} to={home} aria-label="Back to simulations" title="Back to simulations" />;
}
