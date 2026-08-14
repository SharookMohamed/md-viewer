/**
 * Copy rendered markdown content to clipboard in three formats:
 * - text/html (for rich-text pasting into Word, Docs, etc.)
 * - text/plain (fallback for plain-text editors)
 * - text/markdown (original source, where browser supports it)
 *
 * Returns true on success, false on failure.
 */
export async function copyToClipboard(containerEl, rawMarkdown) {
  const html = containerEl.innerHTML;
  const plainText = containerEl.innerText;

  // Try the modern Clipboard API with all three formats
  if (navigator.clipboard?.write) {
    try {
      const items = {
        'text/html': new Blob([html], { type: 'text/html' }),
        'text/plain': new Blob([plainText], { type: 'text/plain' }),
      };

      // text/markdown is not universally supported — Safari may reject it
      try {
        items['text/markdown'] = new Blob([rawMarkdown], { type: 'text/markdown' });
        await navigator.clipboard.write([new ClipboardItem(items)]);
        return true;
      } catch {
        // Retry without text/markdown if the browser rejected it
        delete items['text/markdown'];
        await navigator.clipboard.write([new ClipboardItem(items)]);
        return true;
      }
    } catch (err) {
      console.warn('Clipboard API write failed:', err);
    }
  }

  // Fallback: use writeText for plain text only
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(plainText);
      return true;
    } catch (err) {
      console.warn('Clipboard writeText failed:', err);
    }
  }

  return false;
}
