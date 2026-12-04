import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { InputShowcase } from './InputShowcase'

const meta = preview.meta({
  component: InputShowcase,
  tags: ['ai-generated'],
  parameters: {
    layout: 'padded',
    docs: { description: { component: 'Витрина 18 сочетаний варианта и состояния Input из Figma и интерактивная форма. Таблица сохраняет тёмный фон макета, а форма следует системной теме. Компонент не принимает пропсов.' } },
  },
})

export const AllStates = meta.story({})

export const FormInteraction = meta.story({
  play: async ({ canvas, userEvent }) => {
    const email = canvas.getByRole('textbox', { name: 'Электронная почта' })
    const password = canvas.getByLabelText('Пароль')
    const search = canvas.getByRole('searchbox', { name: 'Поиск пользователей' })
    await userEvent.type(email, 'name@example.com')
    await userEvent.type(password, 'secret123')
    await userEvent.type(search, 'Анна')
    await expect(canvas.getByText('Поисковый запрос: Анна')).toBeInTheDocument()
    await userEvent.click(canvas.getByRole('button', { name: 'Показать пароль' }))
    await expect(password).toHaveAttribute('type', 'text')
    await expect(canvas.queryByText('Форма отправлена локально для проверки.')).not.toBeInTheDocument()
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Отключить поля' }))
    await expect(email).toBeDisabled()
    await expect(password).toBeDisabled()
    await expect(search).toBeDisabled()
    await expect(canvas.getByRole('button', { name: 'Скрыть пароль' })).toBeDisabled()
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Отключить поля' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Проверить форму' }))
    await expect(canvas.getByText('Форма отправлена локально для проверки.')).toBeInTheDocument()
  },
})
