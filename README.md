# blogT gallery

The root app adds React, TypeScript, Vite, Tailwind CSS v4, and shadcn-compatible configuration. Existing `Website/`, `Update/`, and infrastructure remain separate. The AWS configuration still publishes `Website/`; it does not publish this new app.

## Run locally

Install Node.js 22 LTS or newer, then run from this directory:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. To validate and compile:

```sh
npm run build
npm run preview
```

The production output is `dist/`.

## Component paths

- `components/ui/interactive-bento-gallery.tsx`: reusable gallery.
- `components/demo.tsx`: demo and media data; imported by `src/main.tsx`.
- `src/index.css`: Tailwind import, theme, and global styles.
- `lib/utils.ts`: shadcn `cn` helper.

`@/` resolves to the project root in both Vite and TypeScript. `components/ui` groups reusable UI and matches the shadcn CLI alias in `components.json`. The supplied demo imported `components/blocks`; that import now matches `components/ui`.

The setup is already implemented; no initialization command is needed. Add future shadcn components with `npx shadcn@latest add button`. For a separate project, use `npm create vite@latest my-app -- --template react-ts`, then follow the official Vite setup at https://ui.shadcn.com/docs/installation/vite and run `npx shadcn@latest init`. Tailwind v4 uses `@tailwindcss/vite` and `@import "tailwindcss"`; see https://tailwindcss.com/docs/installation/using-vite.

## Props and behavior

Pass `mediaItems`, `title`, and `description`. Each media item has a unique numeric `id`, `type` (`image` or `video`), `title`, `desc`, `url`, and responsive Tailwind `span` classes. Keep class names literal so Tailwind can discover them.

State is local to the gallery; no provider or external state store is required. Dragging a card moves it one position in the dominant drag direction. Reordering resets on reload. Grid columns increase from one on mobile to three at the small breakpoint and four at medium. Mobile tiles have a visible height.

Click a tile or press Enter/Space to open the viewer. Use the draggable thumbnail dock to switch items, and Escape or the close button to exit. The viewer traps keyboard focus, locks page scrolling, and restores focus on close. Motion respects the user's reduced-motion preference. Muted videos play when visible and pause when offscreen.

Images use remote Unsplash URLs. The supplied video URLs remain hosted by cdn.21st.dev. These require network access and are not bundled with the build. Edit the media list in `components/demo.tsx` to use your own assets.
