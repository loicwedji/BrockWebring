import { members } from './ring-data.mjs';
const search = document.getElementById('site-search');
const list = document.getElementById('member-list');
const count = document.getElementById('site-count');
const emptyState = document.getElementById('empty-state');
list.replaceChildren();
const rows = members.map(member => {
  const row = document.createElement('tr');
  const name = document.createElement('td');
  name.textContent = member.name;
  const website = document.createElement('td');
  const link = document.createElement('a');
  link.href = member.url;
  link.textContent = new URL(member.url).hostname;
  const arrow = document.createElement('span');
  arrow.setAttribute('aria-hidden', 'true');
  arrow.textContent = ' ↗';
  link.append(arrow);
  website.append(link);
  row.append(name, website);
  list.append(row);
  return { row, search: `${member.name} ${member.url}`.toLowerCase() };
});
function filterMembers() {
  const query = search.value.trim().toLowerCase();
  let visible = 0;
  rows.forEach(({ row, search }) => {
    row.hidden = !search.includes(query);
    if (!row.hidden) visible += 1;
  });
  count.textContent = `${visible} ${visible === 1 ? 'site' : 'sites'}`;
  emptyState.hidden = visible > 0;
}
search.addEventListener('input', filterMembers);
filterMembers();
