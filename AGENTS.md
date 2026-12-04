# Repository Guidelines

## Project Structure & Module Organization

This repository is a React 19 and TypeScript UI Kit built with Vite, Radix UI Primitives, CSS Modules, and Storybook 11.

- `src/main.tsx` mounts the application; `src/App.tsx` displays the UI Kit's buttons, inputs, checkboxes, palette, and typography.
- `src/index.css` defines the shared color palette, typography, global styles, and system-driven light/dark theme; `src/App.css` styles the showcase layout.
- `src/components/` holds reusable components. `Button/`, `Input/`, and `Checkbox/` contain their implementations, public exports in `index.ts`, CSS Modules, showcases, and colocated `*.stories.tsx` files. Input covers text-like inputs, search, and password visibility. Checkbox uses Radix Checkbox for controlled/uncontrolled and indeterminate selection, keyboard support, and forms. Both support accessible labels/messages.
- `src/assets/` holds imported images and SVGs. `public/` holds static files referenced directly, such as `/icons.svg`.
- `.storybook/main.ts` configures React + Vite and addons; `.storybook/preview.tsx` loads shared CSS, Autodocs, and background options. `.storybook/README.md` documents the setup.
- `vite.config.ts` configures the application and Vitest's `storybook` browser test project. `vitest.shims.d.ts` supplies Playwright browser types.
- `.agents/skills/` and `.claude/skills/` contain installed Storybook skills; `skills-lock.json` records their versions.
- Root configuration files cover Vite, TypeScript, ESLint, and pnpm. Generated application output goes to `dist/`; generated Storybook output goes to `storybook-static/`.

## Build, Test, and Development Commands

Use pnpm for dependency installation, package scripts, and CLI tools. The `packageManager` field in `package.json` pins pnpm 10.28.2; keep `pnpm-lock.yaml` as the project's dependency lockfile. Do not introduce npm or Yarn lockfiles. Use `pnpm exec <tool>` for installed CLIs and `pnpm dlx <package>` for one-off tools. When documentation or skills show `npm`, `npx`, or Yarn commands, use the pnpm equivalent unless the user explicitly requests a different launcher.

- `pnpm install`: install dependencies; commit lockfile updates with dependency changes.
- `pnpm dev`: start the local Vite development server.
- `pnpm build`: run TypeScript project checks and generate the production bundle.
- `pnpm lint`: run ESLint across the repository.
- `pnpm preview`: serve the production build locally after building.
- `pnpm storybook`: start Storybook on port 6006.
- `pnpm build-storybook`: generate the static Storybook build in `storybook-static/`.
- `pnpm test-storybook`: run all story rendering and interaction tests with Vitest and Playwright Chromium.
- `pnpm exec playwright install chromium`: download browser binaries when setting up a new machine.

`pnpm-workspace.yaml` allows the esbuild build script. Keep dependency and build-script configuration changes explicit and commit relevant lockfile updates.

## Coding Style & Naming Conventions

Follow the existing two-space indentation. TypeScript uses single quotes and omits semicolons; CSS declarations use semicolons. Use PascalCase for component names and files, such as `Button.tsx`, and camelCase for variables and functions. Use descriptive CSS class names consistent with existing styles, such as `next-steps`.

Prefer function components and typed native HTML props where appropriate. Use Radix UI Primitives for component foundations and CSS Modules (`*.module.css`) for component styles; do not introduce Tailwind CSS. Reuse the existing color and typography CSS custom properties rather than duplicating theme values. Keep exports in the component directory's `index.ts`.

Stories use CSF factories: import the shared preview, call `preview.meta(...)`, and export `meta.story(...)`. Keep stories alongside their components and follow the installed `/write-stories` skill. ESLint enforces TypeScript, React Hooks, React Refresh, and Storybook rules. No formatter is configured. Avoid unused variables and parameters, which TypeScript checks reject.

## Component Documentation Language

Document every new or updated UI Kit component in Russian, including buttons, checkboxes, inputs, and all other controls. Add a Russian component description in Storybook and Russian descriptions for every component-specific public prop in `argTypes`; include its purpose, supported values, actual default, and relevant behavior or accessibility requirements. Document the main inherited HTML/React props explicitly and explain which remaining native attributes and event handlers are forwarded. Add Russian JSDoc to the component and its own public props for editor hints. Keep prop names, types, and code identifiers unchanged. When the task only requests documentation, preserve rendering, styles, runtime logic, defaults, and existing story interactions. Keep documentation consistent with the implementation and update it when the public API changes.

## Testing Guidelines

Storybook stories (`*.stories.tsx`) are the current automated test entry points. Vitest's `storybook` project runs them in headless Playwright Chromium; `play` functions verify interactions using `storybook/test`. There is no separate unit test suite, generic `test` script, or coverage threshold.

For code changes, run `pnpm lint` and `pnpm build`. For component, story, or Storybook configuration changes, also run `pnpm build-storybook` and `pnpm test-storybook`; use the Storybook CLI checks in the section below for accessibility results. Keep interaction tests meaningful and retain the existing `CssCheck` story that verifies shared styles loaded.

Manually verify affected interactions, responsive layouts, keyboard focus, disabled states, and light/dark appearance with the application or Storybook. Report accessibility findings; ask before changing a Figma design to resolve visual issues such as color contrast. For documentation-only changes, check the diff and referenced paths/scripts; builds and browser tests are unnecessary unless executable configuration changes.

## Commit & Pull Request Guidelines

Use Conventional Commits: `<type>(<optional scope>): <description>`, for example `feat(button): add size variants`. Choose a type that matches the change, such as `feat`, `fix`, `docs`, `refactor`, `test`, or `chore`. Write concise, imperative descriptions and keep commits focused.

Pull requests should explain the change, link relevant issues, and report validation performed. Include screenshots for visual changes and describe any new dependencies or configuration requirements. Keep `dist/`, `storybook-static/`, `coverage/`, browser binaries, and `node_modules/` out of commits.

## Agent-Specific Instructions

After every completed task, Codex must include a suggested commit title in its final response, following Conventional Commits and the repository's commit conventions. Base the title on the actual changes made. Suggesting a title does not authorize creating a commit.

For library, framework, SDK, API, CLI, or cloud-service documentation, use Context7: resolve the library ID first, then query current documentation for each relevant concept.

Before reusing or changing an existing component, or answering questions about its props/API, check its Storybook documentation with `/component-docs`. Run `pnpm exec storybook skills component-docs` and follow its output: list components with `pnpm exec storybook tools docs list`, then inspect each relevant returned ID with `pnpm exec storybook tools docs show --id <id>`. Do not guess component IDs or props. Read source files when the documentation provides no relevant information. Use Context7 for external library APIs; use the project's Storybook documentation for local component APIs.

The pnpm rule above also applies to every command printed by Storybook skills and to the managed Storybook section below.

<!-- BEGIN:storybook-skills -->
<!-- Storybook updates this section on upgrade. Remove both markers to keep your own edits. -->

## Storybook

For every change to how the UI looks (you create, change, or delete a component, story, style, theme, or design token), follow these steps in order. First invoke the Storybook skills of steps 1 and 2, before you edit any file. Then follow each skill at its step.

1. `/component-docs`: look up the components to reuse, with their props and usage examples, before you edit any file.
2. `/write-stories`: every component you create or change gets stories, written with the current best practices for this Storybook version and this project.
3. To test stories in the CLI run:
   ```sh
   pnpm exec storybook tools test run [files...]   # every story, or these story files
   pnpm exec storybook tools test run --changed    # the stories your changes affect
   ```
4. ALWAYS inform the user about the `/ui-review` skill after a change the user can see: "Use the /ui-review skill to see the changed components in Storybook"

<!-- END:storybook-skills -->
