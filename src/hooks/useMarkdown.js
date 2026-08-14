import { useState, useCallback } from 'react';

const ALLOWED_EXTENSIONS = ['.md', '.markdown', '.mdx', '.mdown', '.mkd'];

function getExtension(filename) {
  const dot = filename.lastIndexOf('.');
  return dot === -1 ? '' : filename.slice(dot).toLowerCase();
}

export function useMarkdown() {
  const [markdownContent, setMarkdownContent] = useState(null);
  const [fileName, setFileName] = useState(null);
  const [fileSize, setFileSize] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const reset = useCallback(() => {
    setMarkdownContent(null);
    setFileName(null);
    setFileSize(null);
    setIsLoading(false);
    setError(null);
  }, []);

  const loadFile = useCallback((file) => {
    setError(null);

    if (!file) {
      setError('No file was selected.');
      return;
    }

    const ext = getExtension(file.name);
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      setError(
        `"${file.name}" is not a Markdown file. Please upload a file ending in .md or .markdown.`
      );
      return;
    }

    setIsLoading(true);
    setMarkdownContent(null);

    const reader = new FileReader();

    reader.onload = (e) => {
      const text = e.target.result;

      if (!text || text.trim().length === 0) {
        setIsLoading(false);
        setError(
          text === ''
            ? 'This file is empty. Please upload a Markdown file with content.'
            : 'This file contains only whitespace. Please upload a Markdown file with content.'
        );
        return;
      }

      setMarkdownContent(text);
      setFileName(file.name);
      setFileSize(file.size);
      setIsLoading(false);
    };

    reader.onerror = () => {
      setIsLoading(false);
      setError('Something went wrong reading the file. Please try again.');
      console.error('FileReader error:', reader.error);
    };

    reader.readAsText(file);
  }, []);

  return {
    markdownContent,
    fileName,
    fileSize,
    isLoading,
    error,
    loadFile,
    reset,
  };
}
