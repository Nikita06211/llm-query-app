### LLM Query App

Interactive web UI to send prompts to an LLM and render concise responses. Built with Next.js App Router, server actions, and Tailwind CSS (via the new `@import "tailwindcss"` API).

![App preview](./public/ss.png)

### Features

- Clean header and footer layout with dark mode support
- Hero section with status indicator and concise copy
- Query form with loading state, keyboard hints, and styled response area
- Server action that handles the LLM call

### Tech Stack

- Next.js (App Router, TypeScript)
- Tailwind CSS
- Server Actions

### Getting Started

Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Folder Structure

```text
llm-query-app/
├─ public/
│  ├─ file.svg
│  ├─ globe.svg
│  ├─ next.svg
│  ├─ vercel.svg
│  └─ window.svg           # Used in the README preview
├─ src/
│  ├─ actions/
│  │  └─ query.ts          # Server action: receives formData, calls LLM
│  ├─ app/
│  │  ├─ favicon.ico
│  │  ├─ globals.css       # Tailwind setup, CSS variables, dark mode
│  │  ├─ layout.tsx        # App shell: header, footer, metadata
│  │  └─ page.tsx          # Home page with hero and QueryBox
│  ├─ components/
│  │  └─ QueryBox.tsx      # Prompt form, loading state, response display
│  └─ lib/
│     └─ llm.ts            # LLM client/utilities
├─ eslint.config.mjs
├─ next.config.ts
├─ package.json
├─ postcss.config.mjs
├─ tsconfig.json
└─ README.md
```

### Configuration

If your LLM provider requires credentials, set the appropriate environment variables and import them in `src/lib/llm.ts` or `src/actions/query.ts` as needed.

### Scripts

- `npm run dev`: start the development server
- `npm run build`: create a production build
- `npm run start`: start the production server

### Notes

- Global styles in `src/app/globals.css` define color variables and dark mode.
- The layout in `src/app/layout.tsx` uses a minimal header and footer.
- The `QueryBox` component is a client component; it posts to the server action and renders responses.
