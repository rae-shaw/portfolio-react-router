# Rachael Shaw Portfolio

A personal portfolio site built with React Router 8, React 19, TypeScript, and Tailwind CSS. The app uses server-side rendering and includes a responsive landing page, a shared header, placeholder pages for portfolio sections, custom illustrations, component tests, and Storybook stories.

## Pages

- `/` - Portfolio introduction and professional summary
- `/about` - About placeholder
- `/work` - Work placeholder
- `/experiments` - Experiments placeholder
- `/blog` - Blog placeholder

## Tech Stack

- React 19
- React Router 8
- TypeScript
- Tailwind CSS 4
- React Aria Components
- Tailwind Variants
- Jest and Testing Library
- Storybook 10
- Vite

## Getting Started

Use Node.js 24 when matching the project's Docker environment. Install the locked dependencies:

```bash
npm ci
```

Start the local development server:

```bash
npm run dev
```

The app is available at `http://localhost:5173` by default.

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the React Router development server with hot module replacement. |
| `npm run build` | Create a production build in `build/client` and `build/server`. |
| `npm run start` | Serve the production build from `build/server/index.js`. |
| `npm run test` | Run the Jest test suite in a jsdom environment. |
| `npm run typecheck` | Generate React Router types and run the TypeScript compiler. |
| `npm run storybook` | Start Storybook on `http://localhost:6006`. |
| `npm run build-storybook` | Build the static Storybook site. |

Run the production server after creating a build:

```bash
npm run build
npm run start
```

## Testing and Components

Jest tests cover the landing page, placeholder view, header, and illustration components. Component stories are located alongside app components and can be developed and tested in Storybook.

```bash
npm run test
npm run typecheck
npm run storybook
```

## Docker

The included Dockerfile performs a dependency install, production build, and starts the built app.

```bash
docker build -t portfolio-react-router .
docker run --rm -p 3000:3000 portfolio-react-router
```

The container starts the app on port 3000.
