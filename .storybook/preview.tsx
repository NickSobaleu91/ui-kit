import { definePreview } from '@storybook/react-vite'
import '../src/index.css'
import '../src/App.css'
import addonA11y from '@storybook/addon-a11y'
import addonDocs from '@storybook/addon-docs'

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  tags: ['autodocs'],
  initialGlobals: { backgrounds: { value: 'page' } },
  parameters: {
    backgrounds: {
      options: {
        page: { name: '--color-bg-page', value: 'var(--color-bg-page)' },
        surface: { name: '--color-bg-surface', value: 'var(--color-bg-surface)' },
        inverse: { name: '--color-dark-700', value: 'var(--color-dark-700)' },
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
})
