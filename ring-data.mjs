export const members = [
  { id: 'loic', name: 'Loic Wedji', url: 'https://loicwedji.com/' },
];

export function neighbour(site, direction, ring = members) {
  const index = ring.findIndex((member) => member.id === site);
  if (index < 0 || !['previous', 'next'].includes(direction)) return null;
  const offset = direction === 'previous' ? -1 : 1;
  return ring[(index + offset + ring.length) % ring.length].url;
}
