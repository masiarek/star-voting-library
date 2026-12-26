// For about ten minutes after an update, a browser can use its saved copy of a page with the new
// scripts, and the two may not fit. A page that can't start reloads itself once, which gets the new copy.
// It answers false when it won't reload, so the page can say what went wrong.
function startAgain() {
  try {
    const key = 'startedAgain '+location.pathname;
    if (!navigator.onLine || Date.now()-sessionStorage.getItem(key) < 60000) return false;
    sessionStorage.setItem(key,Date.now());
  } catch { return false; }
  location.reload();
  return true;
}
// A script that doesn't fit can also fail before it runs. After the start, an error never reloads the page,
// because that would lose the ballots.
addEventListener('error',() => { if (!window.started) startAgain(); });
