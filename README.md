# Simple Blog Front-End

This is a minimal React front-end for a simple blog. It uses Vite, React 18, functional components, and hooks (`useState`, `useEffect`). The app fetches posts from a local `posts.json` and displays them in a card layout. Click a post to view full content.

Getting started

1. Install dependencies

```bash
npm install
```

2. Run dev server

```bash
npm run dev
```

3. Open the dev server URL shown in the terminal (usually `http://localhost:5173`)

Project structure

- `index.html` — App entry
- `package.json` — scripts and deps
- `vite.config.js` — vite config
- `src/` — source code
  - `index.jsx` — React entry
  - `App.jsx` — main app and state
  - `components/` — UI components
    - `PostList.jsx`
    - `PostItem.jsx`
    - `PostDetails.jsx`
  - `posts.json` — sample posts data
  - `styles.css` — app styles

Notes

- The app uses `fetch('/src/posts.json')` to load the sample data. In a real project replace this with your API endpoint.
- No router is used — single-post view is handled via local state for simplicity.
