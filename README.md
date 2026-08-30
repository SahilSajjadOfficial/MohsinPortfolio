# Muhammad Mohsin — Visual Portfolio

A cinematic single-page portfolio for director of photography, editor, and colorist Muhammad Mohsin. Built with React, Vite, Tailwind CSS, and Framer Motion.

## Development

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run lint
npm run build
npm run preview
```

Portfolio content lives in `src/data`. Page sections are composed in `src/App.jsx`, shared UI primitives live in `src/components/ui`, and global design tokens are defined in `src/index.css`.

The booking form posts directly to Web3Forms. Keep its field names and submission contract intact when changing the form presentation.
