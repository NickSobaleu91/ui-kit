import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { Button } from './Button'

const meta = preview.meta({
  component: Button,                 //указываем, какой React-компонент хотим демонстрировать в Storybook
  tags: ['ai-generated'],            //метка, обозначающая, что истории сгенерированы искусственным интеллектом
  parameters: { layout: 'centered' },//располагаем кнопку по центру демонстрационной области Storybook.
  args: {                            //это пропсы, которые по умолчанию будут передаваться в наш компонент Button.
    children: 'Button',
    variant: 'primary',
    disabled: false,
    compact: false,
    fullWidth: false,
    onClick: fn(),
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'text'],//четыре варианта оформления нашей кнопки
    },
    startIcon: { control: false },
    endIcon: { control: false },
    ref: { control: false },
  },
})

export const Primary = meta.story({//Primary название истории, которое увидишь в меню Storybook
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Button' }))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
})

export const Secondary = meta.story({ args: { variant: 'secondary' } })//Это история, названная Secondary мы показываем кнопку с variant равным secondary

export const Outline = meta.story({ args: { variant: 'outline' } })//meta — это объект с настройками нашего компонента, который мы передали в Storybook

export const Text = meta.story({ args: { variant: 'text' } })

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas, args }) => {
    await expect(canvas.getByRole('button', { name: 'Button' })).toBeDisabled()
    await expect(args.onClick).not.toHaveBeenCalled()
  },
})

export const Compact = meta.story({ args: { compact: true } })

export const FullWidth = meta.story({
  args: { fullWidth: true },
  decorators: [(Story) => <div style={{ width: 'min(360px, 80vw)' }}><Story /></div>],
})

export const WithIcon = meta.story({
  args: {
    children: 'Добавить',
    startIcon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 5v14M5 12h14" />
      </svg>
    ),
  },
})

export const CssCheck = meta.story({
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Button' })
    await userEvent.unhover(button)
    // Button.module.css uses --color-accent-500 and --font-h3 from index.css.
    const style = getComputedStyle(button)
    await expect(style.backgroundColor).toBe('rgb(57, 125, 246)')
    await expect(style.fontSize).toBe('16px')
    await expect(style.fontWeight).toBe('600')
  },
})
