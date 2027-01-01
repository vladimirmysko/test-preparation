// The server always renders the first question. This marks the page before the
// first paint when there is saved progress (see `progress.ts`), so the test page
// shows a skeleton instead of the wrong question until it hydrates.
const script = `try {
  const id = location.pathname.match(/^\\/tests\\/([^/]+)\\/?$/)?.[1];
  const progress = id && JSON.parse(localStorage.getItem("progress:" + id));
  if (progress && (progress.currentIndex > 0 || progress.score !== undefined)) {
    document.documentElement.dataset.savedProgress = "";
  }
} catch {}`;

export function SavedProgressScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
