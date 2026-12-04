import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { CheckboxShowcase } from './CheckboxShowcase'

const meta = preview.meta({
  component: CheckboxShowcase,
  tags: ['ai-generated'],
  parameters: {
    layout: 'padded',
    docs: { description: { component: 'Витрина 20 сочетаний Checkbox из Figma, локальной формы и управляемой группы с частичным выбором. Таблица сохраняет тёмные цвета макета, интерактивные примеры следуют системной теме. Компонент не принимает пропсов.' } },
  },
})

export const AllStates = meta.story({})

export const FormAndGroupInteraction = meta.story({
  play: async ({ canvas, userEvent }) => {
    const all = canvas.getByRole('checkbox', { name: 'Выбрать все темы' })
    const design = canvas.getByRole('checkbox', { name: 'Дизайн' })
    const development = canvas.getByRole('checkbox', { name: 'Разработка' })
    await userEvent.click(design)
    await expect(all).toHaveAttribute('aria-checked', 'mixed')
    await userEvent.click(all)
    await expect(design).toBeChecked()
    await expect(development).toBeChecked()
    await expect(canvas.getByText('Выбрано тем: 2 из 2')).toBeInTheDocument()
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Отключить примеры' }))
    await expect(all).toBeDisabled()
    await expect(design).toBeDisabled()
    await expect(development).toBeDisabled()
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Отключить примеры' }))
    const terms = canvas.getByRole('checkbox', { name: 'Принимаю условия использования' })
    await userEvent.click(terms)
    await userEvent.click(canvas.getByRole('button', { name: 'Проверить выбор' }))
    await expect(canvas.getByText('Выбор отправлен локально для проверки.')).toBeInTheDocument()
    await userEvent.click(canvas.getByRole('button', { name: 'Сбросить' }))
    await expect(terms).not.toBeChecked()
    await expect(canvas.getByRole('checkbox', { name: 'Получать новости' })).toBeChecked()
  },
})
