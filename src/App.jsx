import { useRef, useCallback } from 'react';
import { useMarkdown } from './hooks/useMarkdown';
import { UploadZone } from './components/UploadZone';
import { MarkdownViewer } from './components/MarkdownViewer';
import { CopyButton } from './components/CopyButton';
import { copyToClipboard } from './utils/clipboard';

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function App() {
  const { markdownContent, fileName, fileSize, isLoading, error, loadFile, reset } =
    useMarkdown();

  const hasContent = markdownContent !== null;
  const viewerRef = useRef(null);

  const handleCopy = useCallback(() => {
    if (!viewerRef.current || !markdownContent) return false;
    return copyToClipboard(viewerRef.current, markdownContent);
  }, [markdownContent]);

  return (
    <div className="min-h-screen bg-gray-50/60 text-gray-900">
      <header className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-gray-200 px-4 sm:px-6 py-3">
        <div className="mx-auto max-w-4xl flex items-center justify-between gap-4">
          <h1 className="text-lg sm:text-xl font-semibold tracking-tight text-gray-900 shrink-0">
            Markdown Viewer
          </h1>
          {hasContent && (
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <span className="hidden sm:inline text-sm text-gray-500 truncate min-w-0">
                {fileName}
              </span>
              <CopyButton onClick={handleCopy} />
              <button
                type="button"
                onClick={reset}
                className="
                  shrink-0 text-sm text-gray-500 hover:text-gray-900
                  focus:outline-none focus:ring-2 focus:ring-gray-900
                  focus:ring-offset-2 rounded px-3 py-1.5
                  transition-colors
                "
              >
                Upload new file
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 sm:px-6">
        {isLoading && (
          <div className="flex items-center justify-center py-24" role="status">
            <div className="text-center">
              <div className="inline-block h-6 w-6 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin mb-3" />
              <p className="text-gray-500 text-sm">Reading file…</p>
            </div>
          </div>
        )}

        {error && !isLoading && (
          <div className="max-w-lg mx-auto py-12 sm:py-16">
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-5 py-4 mb-8"
            >
              <p className="text-red-700 text-sm">{error}</p>
            </div>
            <UploadZone onFile={loadFile} />
          </div>
        )}

        {!hasContent && !isLoading && !error && (
          <div className="max-w-lg mx-auto text-center py-12 sm:py-20">
            <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 tracking-tight mb-3">
              Preview Markdown files
            </h2>
            <p className="text-gray-500 mb-10 text-base">
              Upload a <code className="text-sm bg-gray-100 px-1.5 py-0.5 rounded font-mono">.md</code> file to see it beautifully rendered.
            </p>
            <UploadZone onFile={loadFile} />
          </div>
        )}

        {hasContent && !isLoading && (
          <div className="py-8 sm:py-12">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 px-5 sm:px-10 py-8 sm:py-10">
              <MarkdownViewer ref={viewerRef} content={markdownContent} />
            </div>
            <p className="text-center text-xs text-gray-400 mt-6">
              {fileName} · {formatFileSize(fileSize)}
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
