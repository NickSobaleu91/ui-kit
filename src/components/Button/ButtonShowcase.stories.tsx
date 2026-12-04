import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { ButtonShowcase } from './ButtonShowcase'

const meta = preview.meta({
  component: ButtonShowcase,
  tags: ['ai-generated'],
  parameters: { layout: 'padded' },
})

export const AllStates = meta.story({})

export const ClickAndDisable = meta.story({
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Primary' })
    await userEvent.click(button)
    await expect(canvas.getByRole('status')).toHaveTextContent('Нажатий: 1')
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Отключить кнопки' }))
    for (const name of ['Primary', 'Secondary', 'Outline', 'Text Button', 'English', 'Кнопка на всю ширину']) {
      await expect(canvas.getByRole('button', { name, exact: true })).toBeDisabled()
    }
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Отключить кнопки' }))
    await userEvent.click(button)
    await expect(canvas.getByRole('status')).toHaveTextContent('Нажатий: 2')
  },
})
