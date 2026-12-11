const widgetUrl = new URL('./widget.html', location.href);
widgetUrl.searchParams.set('site', 'loic');
const snippet = `<iframe src="${widgetUrl.href}" title="Brock Webring" width="180" height="56" style="border:0;display:block" loading="lazy"></iframe>`;
document.getElementById('embed-code').value = snippet;
const copy = document.getElementById('copy-embed');
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(snippet);
    document.getElementById('copy-status').textContent = 'Embed code copied.';
  } catch {
    const field = document.getElementById('embed-code');
    field.focus();
    field.select();
    document.getElementById('copy-status').textContent = 'Code selected. Copy it with your keyboard.';
  }
});
