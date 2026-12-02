# Lerspiel

Starter project for a 3D learning game built with Vite, JavaScript, React, React Three Fiber, and Tailwind CSS.

## Run locally

Use Node.js 20.19+ on the 20.x line, or Node.js 22.12 or later.

```sh
npm ci
npm run dev
```

Open the URL Vite prints to see the blank, full-screen canvas. React Three Fiber requires a browser with WebGL 2 support.

Run `npm run build` to generate `dist/` and `npm run preview` to serve the production build locally.

## Project structure

```text
src/
  game/
    GameCanvas.jsx  Full-screen React Three Fiber canvas
    scenes/         Scene composition, cameras, and lighting
    objects/       Reusable 3D objects
    lessons/       Lesson content and activities
    state/         Shared gameplay and progress state
  ui/              HTML controls and overlays
  assets/
    models/        3D models
    textures/      Materials and textures
    audio/         Sound effects and music
  styles/          Tailwind import and global styles
  main.jsx         Browser entry point
```
