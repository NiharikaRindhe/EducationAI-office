import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/** Open each page at its top. Without this a link clicked low on one page left
 *  the next one scrolled to the same depth. The Back button is left alone, so
 *  it returns to where the reader was. */
export const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  const type = useNavigationType();
  useEffect(() => {
    if (type !== 'POP') window.scrollTo(0, 0);
  }, [pathname, type]);
  return null;
};
