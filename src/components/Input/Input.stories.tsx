import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { Input } from './Input'
import styles from './Input.module.css'

const meta = preview.meta({
  component: Input,
  tags: ['ai-generated'],
  decorators: [(Story) => <div style={{ width: 'min(360px, 80vw)' }}><Story /></div>],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: [
          'Однострочное поле ввода по макету Figma: обычное, с декоративными иконками, поисковое и поле пароля. Основано на Radix UI Primitives, CSS Modules и общей палитре и типографике UI Kit.',
          'Высота поля — 36 px, скругление — 2 px. Подпись и сообщение — Inter 14/24, вводимый текст — Inter 16/24. Обычная ширина — 279 px, поискового поля — 315 px; fullWidth растягивает поле до ширины родителя. В историях ширина родителя ограничена 360 px.',
          'Поддерживаются состояния Default, Active (нажатие), Hover, Focus, Error и Disabled. Цвета интерактивного поля следуют системной светлой или тёмной теме; отдельная витрина сохраняет тёмный фон макета. Фокус выделяется обводкой 2 px без изменения размеров.',
          'Для управляемого поля передавайте value и обновляйте его в onChange. Для неуправляемого поля используйте defaultValue. Не переключайте поле между этими режимами и не передавайте value одновременно с defaultValue.',
          'Подпись label автоматически связывается с полем. Без видимой подписи задайте aria-label или aria-labelledby. Ошибка error включает aria-invalid и заменяет helperText; сообщение добавляется к aria-describedby, сохраняя идентификаторы, переданные пользователем.',
          'Для type="password" доступна кнопка «Показать пароль» / «Скрыть пароль». Иконки startIcon и endIcon декоративные, скрыты от скринридеров. endIcon заменяет встроенный переключатель. Отключённое поле и кнопка пароля недоступны для редактирования и навигации Tab.',
          'Все остальные нативные свойства input, обработчики React, aria-* и data-* передаются полю. className, style и ref относятся к нативному input; fullWidth управляет внешним контейнером с подписью и сообщением. Компонент не отправляет сетевых запросов и не выполняет бизнес-валидацию.',
        ].join('\n\n'),
      },
    },
  },
  args: {
    label: 'Email',
    type: 'text',
    placeholder: 'Epam@epam.com',
    disabled: false,
    readOnly: false,
    fullWidth: false,
    showPasswordToggle: true,
    onChange: fn(),
  },
  argTypes: {
    type: {
      description: 'Тип ввода. search добавляет лупу слева, password — переключатель видимости справа.',
      control: 'select',
      options: ['text', 'email', 'password', 'search', 'tel', 'url', 'number'],
      table: { category: 'Поле ввода', defaultValue: { summary: 'text' } },
    },
    label: {
      description: 'Видимая подпись над полем. Без неё обязательно задайте доступное имя через aria-label или aria-labelledby.',
      control: 'text',
      table: { category: 'Поле ввода', defaultValue: { summary: 'undefined' } },
    },
    error: {
      description: 'Текст ошибки. Непустая строка включает красную рамку, aria-invalid и сообщение с ролью alert. Заменяет helperText.',
      control: 'text',
      table: { category: 'Поле ввода', defaultValue: { summary: 'undefined' } },
    },
    helperText: {
      description: 'Подсказка под полем, связанная через aria-describedby. Отображается, если error отсутствует или пуст.',
      control: 'text',
      table: { category: 'Поле ввода', defaultValue: { summary: 'undefined' } },
    },
    startIcon: {
      description: 'Декоративная иконка слева, 20 × 20 px. Заменяет автоматическую лупу у поискового поля. Не добавляйте сюда интерактивные элементы.',
      control: false,
      table: { category: 'Поле ввода', type: { summary: 'ReactNode' }, defaultValue: { summary: 'undefined' } },
    },
    endIcon: {
      description: 'Декоративная иконка справа, 24 × 24 px. Заменяет встроенную кнопку пароля. Не добавляйте сюда интерактивные элементы.',
      control: false,
      table: { category: 'Поле ввода', type: { summary: 'ReactNode' }, defaultValue: { summary: 'undefined' } },
    },
    showPasswordToggle: {
      description: 'Показывает переключатель видимости, только когда type="password" и endIcon не задан.',
      control: 'boolean',
      table: { category: 'Поле ввода', defaultValue: { summary: 'true' } },
    },
    fullWidth: {
      description: 'Растягивает поле, подпись и сообщение на ширину родительского контейнера. В этих историях — до 360 px.',
      control: 'boolean',
      table: { category: 'Поле ввода', defaultValue: { summary: 'false' } },
    },
    placeholder: {
      description: 'Пример ожидаемого значения внутри пустого поля. Не заменяет подпись или доступное имя.',
      table: { category: 'HTML и React' },
    },
    value: {
      description: 'Текущее значение управляемого поля. Обновляйте его в onChange или задайте readOnly.',
      control: false,
      table: { category: 'HTML и React' },
    },
    defaultValue: {
      description: 'Начальное значение неуправляемого поля. Последующие изменения этого пропса не заменяют пользовательский ввод.',
      table: { category: 'HTML и React' },
    },
    onChange: {
      description: 'Вызывается при изменении значения пользователем. Новое значение доступно в event.currentTarget.value.',
      table: { category: 'HTML и React' },
    },
    disabled: {
      description: 'Отключает поле и встроенную кнопку пароля; исключает их из обхода Tab и поле — из отправляемых данных формы.',
      table: { category: 'HTML и React', defaultValue: { summary: 'false' } },
    },
    readOnly: {
      description: 'Запрещает редактирование, сохраняя возможность фокусировки, копирования и отправки значения формы.',
      table: { category: 'HTML и React', defaultValue: { summary: 'false' } },
    },
    required: {
      description: 'Делает поле обязательным для нативной проверки формы браузером.',
      table: { category: 'HTML и React', defaultValue: { summary: 'false' } },
    },
    id: {
      description: 'Идентификатор input. При отсутствии генерируется уникальный id; label связывается с ним автоматически.',
      table: { category: 'HTML и React' },
    },
    name: {
      description: 'Имя поля в данных формы.',
      table: { category: 'HTML и React' },
    },
    autoComplete: {
      description: 'Подсказка браузеру для автозаполнения, например email, username или current-password.',
      table: { category: 'HTML и React' },
    },
    minLength: {
      description: 'Минимальное число символов для нативной проверки текстового значения.',
      table: { category: 'HTML и React' },
    },
    maxLength: {
      description: 'Максимальное число символов, которое разрешено ввести.',
      table: { category: 'HTML и React' },
    },
    className: {
      description: 'Дополнительные CSS-классы нативного input. Не применяются к внешнему контейнеру.',
      table: { category: 'HTML и React' },
    },
    style: {
      description: 'Встроенные стили нативного input. Для ширины всего компонента используйте fullWidth и ширину родителя.',
      control: false,
      table: { category: 'HTML и React' },
    },
    ref: {
      description: 'Ссылка React на HTMLInputElement, например для программной установки фокуса.',
      control: false,
      table: { category: 'HTML и React', type: { summary: 'Ref<HTMLInputElement>' } },
    },
    'aria-label': {
      description: 'Доступное имя поля без видимой подписи, например у поиска.',
      table: { category: 'Доступность' },
    },
    'aria-labelledby': {
      description: 'Идентификаторы элементов, текст которых задаёт доступное имя поля.',
      table: { category: 'Доступность' },
    },
    'aria-describedby': {
      description: 'Идентификаторы дополнительных описаний. Сохраняются при добавлении подсказки или ошибки компонента.',
      table: { category: 'Доступность' },
    },
    'aria-invalid': {
      description: 'Сообщает о некорректном значении и включает оформление ошибки. Непустой error принудительно задаёт true.',
      table: { category: 'Доступность' },
    },
  },
})

export const Default = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const input = canvas.getByRole('textbox', { name: 'Email' })
    await userEvent.click(canvas.getByText('Email', { exact: true }))
    await expect(input).toHaveFocus()
    await userEvent.type(input, 'name@example.com')
    await expect(input).toHaveValue('name@example.com')
    await expect(args.onChange).toHaveBeenCalled()
  },
})

export const Active = meta.story({
  render: (args) => <div inert><Input {...args} data-preview-state="active" defaultValue="Epam@epam.com" /></div>,
  parameters: { docs: { description: { story: 'Статичный образец Active из Figma. Для проверки реального ввода используйте историю Default.' } } },
})

export const Hover = meta.story({
  render: (args) => <div inert><Input {...args} data-preview-state="hover" /></div>,
  parameters: { docs: { description: { story: 'Статичный образец Hover из Figma. Реальное наведение мышью доступно в истории Default.' } } },
})

export const Focused = meta.story({
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Email' })
    await userEvent.tab()
    await expect(input).toHaveFocus()
    await expect(getComputedStyle(input.parentElement!).outlineWidth).toBe('2px')
    await expect(getComputedStyle(input.parentElement!).outlineColor).toBe('rgb(57, 125, 246)')
  },
})

export const ErrorState = meta.story({
  args: { defaultValue: 'incorrect-email', error: 'Введите корректный адрес электронной почты', helperText: 'Этот текст заменяется ошибкой', 'aria-describedby': 'input-error-extra' },
  render: (args) => <><p id="input-error-extra">Используйте рабочий адрес.</p><Input {...args} /></>,
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Email' })
    const error = canvas.getByRole('alert')
    await expect(input).toHaveAttribute('aria-invalid', 'true')
    await expect(input).toHaveAccessibleDescription(`Используйте рабочий адрес. ${error.textContent}`)
    await expect(canvas.queryByText('Этот текст заменяется ошибкой')).not.toBeInTheDocument()
  },
})

export const Disabled = meta.story({
  args: { disabled: true, defaultValue: 'Epam@epam.com' },
  play: async ({ canvas, args }) => {
    await expect(canvas.getByRole('textbox', { name: 'Email' })).toBeDisabled()
    await expect(args.onChange).not.toHaveBeenCalled()
  },
})

export const WithIcon = meta.story({ args: { endIcon: <span className={styles.eyeIcon} /> } })

export const Password = meta.story({
  args: { type: 'password', label: 'Пароль', placeholder: 'Введите пароль', autoComplete: 'new-password' },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText('Пароль')
    await userEvent.type(input, 'secret123')
    await expect(input).toHaveAttribute('type', 'password')
    await userEvent.click(canvas.getByRole('button', { name: 'Показать пароль' }))
    await expect(input).toHaveAttribute('type', 'text')
    await expect(input).toHaveValue('secret123')
    await expect(canvas.getByRole('button', { name: 'Скрыть пароль' })).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(canvas.getByRole('button', { name: 'Скрыть пароль' }))
    await expect(input).toHaveAttribute('type', 'password')
    await expect(input).toHaveValue('secret123')
  },
})

export const PasswordDisabled = meta.story({
  args: { type: 'password', label: 'Пароль', defaultValue: 'secret123', disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Пароль')).toBeDisabled()
    await expect(canvas.getByRole('button', { name: 'Показать пароль' })).toBeDisabled()
  },
})

export const Search = meta.story({
  args: { type: 'search', label: undefined, 'aria-label': 'Поиск пользователей', placeholder: 'Input search' },
  play: async ({ canvas, userEvent, args }) => {
    const input = canvas.getByRole('searchbox', { name: 'Поиск пользователей' })
    await userEvent.type(input, 'Анна')
    await expect(input).toHaveValue('Анна')
    await expect(args.onChange).toHaveBeenCalled()
  },
})

export const SearchError = meta.story({ args: { type: 'search', label: undefined, 'aria-label': 'Поиск', placeholder: 'Input search', defaultValue: 'Неверный запрос', error: 'Проверьте поисковый запрос' } })

export const SearchDisabled = meta.story({ args: { type: 'search', label: undefined, 'aria-label': 'Поиск', placeholder: 'Input search', disabled: true } })

export const ReadOnly = meta.story({
  args: { readOnly: true, defaultValue: 'read-only@example.com' },
  play: async ({ canvas, userEvent, args }) => {
    const input = canvas.getByRole('textbox', { name: 'Email' })
    await userEvent.type(input, 'новый текст')
    await expect(input).toHaveValue('read-only@example.com')
    await expect(args.onChange).not.toHaveBeenCalled()
  },
})

export const Controlled = meta.story({
  render: function ControlledInput(args) {
    const [value, setValue] = useState('')
    return <Input {...args} value={value} onChange={(event) => { setValue(event.currentTarget.value); args.onChange?.(event) }} />
  },
  play: async ({ canvas, userEvent, args }) => {
    const input = canvas.getByRole('textbox', { name: 'Email' })
    await userEvent.type(input, 'controlled@example.com')
    await expect(input).toHaveValue('controlled@example.com')
    await userEvent.clear(input)
    await expect(input).toHaveValue('')
    await expect(args.onChange).toHaveBeenCalled()
  },
})

export const FullWidth = meta.story({ args: { fullWidth: true } })

export const HelperText = meta.story({
  args: { helperText: 'Мы не передаём ваш адрес третьим лицам.' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox', { name: 'Email' })).toHaveAccessibleDescription('Мы не передаём ваш адрес третьим лицам.')
  },
})
