import { useLocation } from 'react-router-dom'

/**
 * The portal prefix the reader is currently mounted under.
 *
 * The same reader is mounted in three places — /batch2 and /batch3 for
 * students, /teacher for staff — and every link it renders has to stay
 * inside whichever portal the user actually entered through. Crossing over
 * lands on a route that doesn't exist for that role: a teacher following a
 * /batch1 link gets a 404, because Classes 1-4 have no reader at all.
 *
 * Read from the route rather than from AppContext's batchId, which only
 * describes which *student* dashboard is active and is meaningless for a
 * teacher (it left them on /batch1). The first path segment is the portal
 * by construction, so this needs no allow-list and keeps working if the
 * reader is later mounted somewhere new.
 */
export function useReaderBase(): string {
  const { pathname } = useLocation()
  const segment = pathname.split('/')[1]
  return segment ? `/${segment}` : ''
}
