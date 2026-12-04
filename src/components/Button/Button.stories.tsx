import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { Button } from './Button'

const meta = preview.meta({
  component: Button,                 //указываем, какой React-компонент хотим демонстрировать в Storybook
  tags: ['ai-generated'],            //метка, обозначающая, что истории сгенерированы искусственным интеллектом
  // Общий контейнер делает переключение fullWidth заметным во всех историях.
  decorators: [(Story) => (
    <div style={{ width: 'min(360px, 80vw)', textAlign: 'center' }}>
      <Story />
    </div>
  )],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: [
          'Универсальная кнопка UI Kit для запуска действий и работы с формами. Основана на Radix UI Primitives и использует общую палитру и типографику проекта.',
          'Варианты оформления: `primary` — основное действие, `secondary` — второстепенное, `outline` — кнопка с рамкой, `text` — текстовая кнопка. Поддерживаются наведение, нажатие, фокус с клавиатуры и отключённое состояние.',
          'По умолчанию `type="button"`, поэтому кнопка не отправляет форму. Для отправки укажите `type="submit"`, для сброса — `type="reset"`.',
          'Собственные пропсы описаны в группе «Оформление». Группа «HTML и React» содержит основные наследуемые свойства. Button принимает все свойства `ComponentPropsWithRef<\'button\'>`: остальные HTML-атрибуты, обработчики событий React, `aria-*` и `data-*` передаются нативной кнопке без изменений. Их поведение и значения по умолчанию соответствуют HTML и React.',
          'Иконки декоративные и скрыты от скринридеров. Передавайте понятный текст через `children`; для кнопки без текста задавайте доступное имя через `aria-label` или `aria-labelledby`.',
        ].join('\n\n'),
      },
    },
  },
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
      description: 'Вариант оформления: primary — основное действие, secondary — второстепенное, outline — с рамкой, text — без фона и рамки.',
      control: 'select',
      table: { category: 'Оформление', defaultValue: { summary: 'primary' } },
      options: ['primary', 'secondary', 'outline', 'text'],//четыре варианта оформления нашей кнопки
    },
    compact: {
      description: 'Уменьшает горизонтальные отступы с 24 до 12 px. Высота кнопки сохраняется.',
      table: { category: 'Оформление', defaultValue: { summary: 'false' } },
    },
    fullWidth: {
      description: 'Занимает всю ширину родительского контейнера. В историях ширина контейнера ограничена 360 px.',
      control: 'boolean',
      table: { category: 'Оформление', defaultValue: { summary: 'false' } },
    },
    startIcon: {
      description: 'Декоративная иконка перед содержимым. Область 24 × 24 px, скрыта от скринридеров.',
      control: false,
      table: { category: 'Оформление', type: { summary: 'ReactNode' }, defaultValue: { summary: 'undefined' } },
    },
    endIcon: {
      description: 'Декоративная иконка после содержимого. Область 24 × 24 px, скрыта от скринридеров.',
      control: false,
      table: { category: 'Оформление', type: { summary: 'ReactNode' }, defaultValue: { summary: 'undefined' } },
    },
    children: {
      description: 'Текст или другое содержимое кнопки. Должно объяснять действие пользователю.',
      table: { category: 'HTML и React', type: { summary: 'ReactNode' }, defaultValue: { summary: 'undefined' } },
    },
    type: {
      description: 'Поведение в форме: button — обычное действие, submit — отправка, reset — сброс полей.',
      table: { category: 'HTML и React', defaultValue: { summary: 'button' } },
    },
    disabled: {
      description: 'Отключает кнопку: запрещает активацию и фокус с клавиатуры, применяет отключённое оформление.',
      table: { category: 'HTML и React', defaultValue: { summary: 'false' } },
    },
    onClick: {
      description: 'Обработчик активации мышью или клавиатурой. Не вызывается у отключённой кнопки.',
      table: { category: 'HTML и React' },
    },
    className: {
      description: 'Дополнительные CSS-классы, добавляемые к классам компонента.',
      table: { category: 'HTML и React' },
    },
    ref: {
      description: 'Ссылка React на нативный HTMLButtonElement, например для программной установки фокуса.',
      control: false,
      table: { category: 'HTML и React', type: { summary: 'Ref<HTMLButtonElement>' } },
    },
    id: {
      description: 'Уникальный идентификатор кнопки в документе.',
      table: { category: 'HTML и React' },
    },
    name: {
      description: 'Имя кнопки в данных формы; используется вместе с value при отправке через эту кнопку.',
      table: { category: 'HTML и React' },
    },
    value: {
      description: 'Значение кнопки для данных формы. Не заменяет видимый текст children.',
      table: { category: 'HTML и React' },
    },
    form: {
      description: 'Идентификатор формы, с которой связана кнопка, в том числе находящаяся вне этой формы.',
      table: { category: 'HTML и React' },
    },
    title: {
      description: 'Дополнительная подсказка браузера. Не заменяет текст и доступное имя кнопки.',
      table: { category: 'HTML и React' },
    },
    tabIndex: {
      description: 'Управляет участием в навигации Tab. Значение -1 исключает кнопку из последовательного обхода.',
      table: { category: 'HTML и React' },
    },
    autoFocus: {
      description: 'Запрашивает фокус при монтировании. Используйте, когда автоматический перенос фокуса оправдан сценарием.',
      table: { category: 'HTML и React', defaultValue: { summary: 'false' } },
    },
    'aria-label': {
      description: 'Доступное имя кнопки, например для кнопки с иконкой без видимого текста.',
      table: { category: 'Доступность' },
    },
    'aria-labelledby': {
      description: 'Идентификаторы элементов, текст которых задаёт доступное имя кнопки.',
      table: { category: 'Доступность' },
    },
    'aria-describedby': {
      description: 'Идентификаторы элементов с дополнительным описанием действия.',
      table: { category: 'Доступность' },
    },
    'aria-pressed': {
      description: 'Сообщает состояние кнопки-переключателя: true, false или mixed. Сам компонент это состояние не переключает.',
      table: { category: 'Доступность' },
    },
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
