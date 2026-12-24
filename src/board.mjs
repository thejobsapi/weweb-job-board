const boardLink = /^https:\/\/thejobsapi\.com\/(?:integrations\/widget\/results|api\/job-boards)\/([a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12})\/?$/;
const views = new Set(['job-carousel', 'job-search-bar', 'latest-jobs']);

export function boardId(source, url) {
  if (source === undefined || source === 'sample') return 'demo';
  if (source !== 'live' || typeof url !== 'string') return null;
  return boardLink.exec(url.trim())?.[1] ?? null;
}

// The editor and live site may mount the element in different documents.
export function mountBoard(parent, id, layout, showError) {
  if (!id) {
    showError('Choose a saved board in The Jobs API and paste its public board URL.');
    return;
  }
  const doc = parent.ownerDocument;
  const slot = doc.createElement('div');
  const script = doc.createElement('script');
  script.async = true;
  script.src = 'https://thejobsapi.com/widget.js';
  script.referrerPolicy = 'no-referrer';
  script.dataset.board = id;
  if (views.has(layout)) script.dataset.layout = layout;
  script.onerror = () => showError('The job board could not load. Check access to thejobsapi.com.');
  parent.append(slot);
  slot.append(script);

  return () => {
    script.onerror = null;
    script.dispatchEvent(new doc.defaultView.Event('dispose'));
    slot.remove();
  };
}
