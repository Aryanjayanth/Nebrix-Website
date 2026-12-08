# Nebrix Studio — Website

The website for **Nebrix Studio**, a platform for building and playing 3D games in the browser. Worlds are made of
simple 3D parts and scripted in Lua. The site introduces the engine, hosts its scripting docs and shows the roadmap.

**Live:** https://nebrix-website.vercel.app

Built by [Aryan Jayanth](https://github.com/Aryanjayanth).

## Pages

| Page | What's on it |
|---|---|
| **Home** (`/`) | Interactive 3D hero made of floating parts you can play with, engine showcase, stats, community and open-source links |
| **Docs** (`/docs`) | Getting started, quick start, and the scripting reference for data types like `Vector3`, `Vector2` and `Color3` |
| **Roadmap** (`/roadmap`) | What's completed, in progress and planned: Lua scripting, 3D parts, physics, GUI, script editor, lighting, multiplayer, publishing, asset marketplace, materials, sound |

## Tech stack

- React 18, TypeScript, [Vite](https://vite.dev), React Router
- [Three.js](https://threejs.org) with [React Three Fiber](https://r3f.docs.pmnd.rs) and Drei for the 3D scenes
- Tailwind CSS and [shadcn/ui](https://ui.shadcn.com) (Radix UI)
- Vitest and Testing Library
- Deployed on [Vercel](https://vercel.com)

## Run it locally

You need Node.js 18 or newer.

```sh
npm install
npm run dev
```

Open http://localhost:8080. No environment variables are needed.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Dev server on port 8080 |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | ESLint |
| `npm test` | Unit tests |

## Project layout

| Path | Contents |
|---|---|
| `src/pages/` | `Index` (home), `Docs`, `Roadmap` |
| `src/components/three/` | The 3D hero: canvas, floating and interactive parts, the parts field |
| `src/components/` | Navbar, footer, code blocks, marquee, stat counters |
| `src/assets/` | Logo and images |

## License

© Aryan Jayanth. All rights reserved.
