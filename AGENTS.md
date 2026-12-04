# Repository Guidelines

## Project Structure & Module Organization

This repository is a React and TypeScript application built with Vite.

- `src/main.tsx` mounts the application; `src/App.tsx` contains the starter UI.
- `src/index.css` defines global styles and theme variables; `src/App.css` contains application styles.
- `src/assets/` holds imported images and SVGs. `public/` holds static files referenced directly, such as `/icons.svg`.
- Root configuration files cover Vite, TypeScript, and ESLint. Production output goes to `dist/`.
- No test directory or test files currently exist.

## Build, Test, and Development Commands

Use pnpm, matching the committed `pnpm-lock.yaml`:

- `pnpm install`: install dependencies; commit lockfile updates with dependency changes.
- `pnpm dev`: start the local Vite development server.
- `pnpm build`: run TypeScript project checks and generate the production bundle.
- `pnpm lint`: run ESLint across the repository.
- `pnpm preview`: serve the production build locally after building.

## Coding Style & Naming Conventions

Follow the existing two-space indentation. TypeScript uses single quotes and omits semicolons; CSS declarations use semicolons. Use PascalCase for component names and files, such as `Button.tsx`, and camelCase for variables and functions. Use descriptive CSS class names consistent with existing styles, such as `next-steps`.

Prefer function components and keep shared theme values in CSS custom properties. ESLint enforces TypeScript, React Hooks, and React Refresh rules. No formatter is configured. Avoid unused variables and parameters, which TypeScript checks reject.

## Testing Guidelines

No test runner, `test` script, coverage threshold, or test naming convention is configured. Before submitting changes, run `pnpm lint` and `pnpm build`. Manually verify affected interactions, responsive layouts, keyboard focus, and light/dark appearance with `pnpm dev`. If introducing automated tests, document the runner, naming convention, and command in the same change.

## Commit & Pull Request Guidelines

Use Conventional Commits: `<type>(<optional scope>): <description>`, for example `feat(button): add size variants`. Choose a type that matches the change, such as `feat`, `fix`, `docs`, `refactor`, `test`, or `chore`. Write concise, imperative descriptions and keep commits focused.

Pull requests should explain the change, link relevant issues, and report validation performed. Include screenshots for visual changes and describe any new dependencies or configuration requirements. Keep generated output and `node_modules/` out of commits.

## Agent-Specific Instructions

After every completed task, Codex must include a suggested commit title in its final response, following Conventional Commits and the repository's commit conventions. Base the title on the actual changes made. Suggesting a title does not authorize creating a commit.

For library, framework, SDK, API, CLI, or cloud-service documentation, use Context7: resolve the library ID first, then query current documentation for each relevant concept.

<!-- BEGIN:storybook-skills -->
<!-- Storybook updates this section on upgrade. Remove both markers to keep your own edits. -->

## Storybook

For every change to how the UI looks (you create, change, or delete a component, story, style, theme, or design token), follow these steps in order. First invoke the Storybook skills of steps 1 and 2, before you edit any file. Then follow each skill at its step.

1. `/component-docs`: look up the components to reuse, with their props and usage examples, before you edit any file.
2. `/write-stories`: every component you create or change gets stories, written with the current best practices for this Storybook version and this project.
3. To test stories in the CLI run:
   ```sh
   npx storybook tools test run [files...]   # every story, or these story files
   npx storybook tools test run --changed    # the stories your changes affect
   ```
4. ALWAYS inform the user about the `/ui-review` skill after a change the user can see: "Use the /ui-review skill to see the changed components in Storybook"

<!-- END:storybook-skills -->
