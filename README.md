# Markdown Viewer

A polished, browser-based Markdown file viewer built with React and Tailwind CSS. Upload any .md file and see it rendered with full GitHub-Flavored Markdown support, syntax-highlighted code blocks, and one-click rich clipboard copying.

## Live Demo

**[View live application](https://md-viewer-srk12.vercel.app)**

## Setup

Requires Node.js 20+

    git clone https://github.com/SharookMohamed/md-viewer.git
    cd md-viewer
    npm install
    npm run dev

Open http://localhost:5173 in your browser.

### Build for production

    npm run build
    npm run preview

## Key Design Decisions

### Architecture -- Vite + React (no Next.js)

The assignment is a browser-only, single-page application with no backend or routing requirements. Next.js would bring SSR, API routes, and file-based routing -- none of which are needed here. Vite gives us fast HMR, optimized production builds, and zero unnecessary complexity.

### Tailwind CSS v4

Tailwind v4 uses a Vite plugin instead of PostCSS configuration, which simplified setup. All markdown prose styling is written as plain CSS targeting a .prose class rather than using the @tailwindcss/typography plugin -- this gave full control over heading sizes, table styling, code block appearance, and blockquote design without fighting default typography opinions.

### react-markdown + remark-gfm

react-markdown renders Markdown to React components (not dangerouslySetInnerHTML), which means no XSS risk by default -- no need for DOMPurify or rehype-raw. The remark-gfm plugin adds the GFM extensions the assignment requires: tables, strikethrough, task lists, and autolinks.

### rehype-highlight (not react-syntax-highlighter)

rehype-highlight works directly with react-markdown's rehype pipeline, keeping the rendering in a single pass. react-syntax-highlighter is a heavier alternative that bundles Prism or Highlight.js with all languages. The ignoreMissing: true option ensures unrecognized language tags degrade gracefully rather than throwing.

### State management -- useState only

The application has five pieces of state: markdown content, filename, file size, loading flag, and error message. This does not justify Redux, Zustand, Context, or any external state library. A single custom hook (useMarkdown) encapsulates all file-loading logic and state.

### Clipboard -- three-format ClipboardItem

The copy button writes text/html, text/plain, and text/markdown to the clipboard simultaneously using the Clipboard API's ClipboardItem. The HTML is grabbed from the rendered DOM (innerHTML), plain text from innerText, and raw Markdown from the original file content in state. If a browser rejects text/markdown (Safari), it retries without it. If clipboard.write fails entirely, it falls back to clipboard.writeText.

### No TypeScript

The assignment explicitly requires JavaScript only.

## Supported Markdown Features

- Headings (h1-h6)
- Paragraphs
- Bold, italic, strikethrough
- Ordered and unordered lists (including deeply nested)
- Tables with column alignment
- Blockquotes
- Inline code and fenced code blocks with syntax highlighting
- Hyperlinks (external links open in new tabs)
- Horizontal rules
- Task list checkboxes (GFM)

## Use of AI Coding Assistants

Claude (Anthropic) was used as a pair-programming assistant throughout this project. Specifically:

- Architecture planning: Discussed trade-offs between Vite vs Next.js, which dependencies to include/exclude, and how to structure the clipboard implementation.
- Code generation: Claude generated initial component code, CSS prose styles, and the clipboard utility, which I then reviewed, tested, and adjusted.
- Edge case identification: Claude helped identify realistic hidden-test scenarios (malformed tables, unclosed formatting, deeply nested lists) and created test files.
- Code review: Each phase was reviewed for correctness, accessibility, and React best practices before proceeding.

All code was reviewed, understood, and tested by me. I can explain every architectural decision and implementation detail.

## What I Would Improve With More Time

- Dark mode with a toggle and prefers-color-scheme detection
- Code block enhancements: copy button per code block, language label display
- Print stylesheet optimized for printing rendered documents
- Keyboard shortcut for copy (Ctrl/Cmd+Shift+C)
- Animated transitions between empty state and rendered view
- File drag feedback showing the filename before dropping
- Performance: lazy-load highlight.js language grammars to reduce initial bundle size
- Testing: unit tests with Vitest for the clipboard utility and useMarkdown hook

## Project Structure

    src/
    -- components/
    |  -- CopyButton.jsx      Copy button with feedback state
    |  -- MarkdownViewer.jsx   react-markdown with GFM + syntax highlighting
    |  -- UploadZone.jsx       Drag-and-drop + file picker
    -- hooks/
    |  -- useMarkdown.js       File reading, validation, and state
    -- utils/
    |  -- clipboard.js         Multi-format clipboard write logic
    -- App.jsx                 Main layout and state orchestration
    -- main.jsx                React entry point
    -- index.css               Tailwind imports + prose typography
