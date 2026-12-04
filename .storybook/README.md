# Storybook

This React + Vite project uses Storybook 11, pnpm, CSS Modules, and the shared palette and typography from `src/index.css`. The theme follows the system color scheme. The Backgrounds toolbar offers the page, surface, and inverse background tokens.

Run commands from the repository root:

- `pnpm storybook`: start the component explorer on http://localhost:6006.
- `pnpm build-storybook`: generate the static site in `storybook-static/`.
- `pnpm test-storybook`: run all story rendering and interaction tests with Vitest and Playwright Chromium.
- `pnpm exec playwright install chromium`: download browser binaries if needed on a new machine.
- `pnpm lint` and `pnpm build`: check ESLint, TypeScript, and the application build.

Stories use colocated `*.stories.tsx` files and the CSF factories from `.storybook/preview.tsx`: `preview.meta(...)` and `meta.story(...)`. Button stories cover variants, disabled state, icons, compact spacing, full width, click callbacks, and a concrete CSS check. ButtonShowcase stories cover the Figma state matrix and the click counter with the disable toggle.

The initializer also installs Storybook agent skills and records their versions in `skills-lock.json`. Keep those files with the configuration. Generated builds, browser binaries, and dependencies are not committed.
