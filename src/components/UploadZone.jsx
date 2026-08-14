import { useState, useRef, useCallback } from 'react';

export function UploadZone({ onFile }) {
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef(null);
  const dragCounter = useRef(0);

  const handleDragEnter = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current += 1;
    setIsDragOver(true);
  }, []);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current -= 1;
    if (dragCounter.current === 0) {
      setIsDragOver(false);
    }
  }, []);

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      dragCounter.current = 0;
      setIsDragOver(false);

      const file = e.dataTransfer.files?.[0];
      if (file) {
        onFile(file);
      }
    },
    [onFile]
  );

  const handleInputChange = useCallback(
    (e) => {
      const file = e.target.files?.[0];
      if (file) {
        onFile(file);
      }
      e.target.value = '';
    },
    [onFile]
  );

  const handleBrowseClick = useCallback(() => {
    inputRef.current?.click();
  }, []);

  return (
    <div
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`
        rounded-xl border-2 border-dashed px-6 py-14 sm:py-16
        transition-colors duration-150 text-center
        ${isDragOver
          ? 'border-blue-400 bg-blue-50/80'
          : 'border-gray-300 bg-white'
        }
      `}
    >
      <div className="mx-auto max-w-sm">
        {/* File icon */}
        <svg
          className="mx-auto mb-4 text-gray-300"
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10 9 9 9 8 9" />
        </svg>

        <p className="text-gray-500 text-sm sm:text-base">
          Drop your <code className="text-xs sm:text-sm bg-gray-100 px-1.5 py-0.5 rounded font-mono">.md</code> file here
        </p>

        <p className="text-gray-400 text-sm my-3">or</p>

        <button
          type="button"
          onClick={handleBrowseClick}
          className="
            inline-flex items-center px-5 py-2.5 rounded-lg
            bg-gray-900 text-white text-sm font-medium
            hover:bg-gray-800 focus:outline-none focus:ring-2
            focus:ring-gray-900 focus:ring-offset-2
            transition-colors cursor-pointer
          "
        >
          Browse files
        </button>

        <input
          ref={inputRef}
          type="file"
          accept=".md,.markdown,.mdx,.mdown,.mkd"
          onChange={handleInputChange}
          className="sr-only"
          aria-label="Upload a Markdown file"
          tabIndex={-1}
        />

        <p className="text-gray-400 text-xs mt-4">Markdown files only</p>
      </div>
    </div>
  );
}
