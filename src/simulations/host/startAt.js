/** Which simulation a chapter opens on: the one in the address, else the first. */
export function startAt(sims, simId) {
  return Math.max(0, sims.findIndex((sim) => sim.id === simId));
}
