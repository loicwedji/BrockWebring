import { members } from './ring-data.mjs';
const svgNS = 'http://www.w3.org/2000/svg';
const group = document.getElementById('graph-members');
const nodes = members.map((member, index) => {
  const angle = -Math.PI / 4 + (index / members.length) * Math.PI * 2;
  const x = 220 + 164 * Math.cos(angle);
  const y = 150 + 100 * Math.sin(angle);
  const link = document.createElementNS(svgNS, 'a');
  link.setAttribute('href', member.url);
  link.setAttribute('aria-label', `Visit ${member.name}'s website`);
  link.classList.add('graph-member');
  const title = document.createElementNS(svgNS, 'title');
  title.textContent = `${member.name} · ${new URL(member.url).hostname}`;
  const target = document.createElementNS(svgNS, 'circle');
  target.setAttribute('cx', x);
  target.setAttribute('cy', y);
  target.setAttribute('r', '20');
  target.classList.add('graph-hit-area');
  const dot = document.createElementNS(svgNS, 'circle');
  dot.setAttribute('cx', x);
  dot.setAttribute('cy', y);
  dot.setAttribute('r', '5');
  dot.classList.add('graph-dot');
  const label = document.createElementNS(svgNS, 'text');
  label.setAttribute('x', x);
  label.setAttribute('y', y + (y < 150 ? -16 : 25));
  label.setAttribute('text-anchor', 'middle');
  label.textContent = member.name;
  link.append(title, target, dot, label);
  group.append(link);
  return { link, search: `${member.name} ${member.url}`.toLowerCase() };
});

document.getElementById('site-search').addEventListener('input', (event) => {
  const query = event.target.value.trim().toLowerCase();
  nodes.forEach(({ link, search }) => {
    const matches = search.includes(query);
    link.classList.toggle('is-muted', !matches);
    link.setAttribute('tabindex', matches ? '0' : '-1');
  });
});
