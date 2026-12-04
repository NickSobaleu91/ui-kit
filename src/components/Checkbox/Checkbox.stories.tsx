import { useState } from 'react'
import { useArgs } from 'storybook/preview-api'
import { expect, fn, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { Button } from '../Button'
import { Checkbox } from './Checkbox'
import type { CheckboxProps } from './Checkbox'

// React state belongs in a child component, outside the Storybook hook context.
function InteractiveCheckbox({ args, updateArgs }: { args: CheckboxProps, updateArgs: (args: Partial<CheckboxProps>) => void }) {
  const [selection, setSelection] = useState({ source: args.checked, value: args.checked })
  const checked = selection.source === args.checked ? selection.value : args.checked
  if (selection.source !== args.checked) {
    setSelection({ source: args.checked, value: args.checked })
  }
  return (
    <Checkbox {...args} checked={checked} onCheckedChange={(nextChecked) => {
      args.onCheckedChange?.(nextChecked)
      if (args.checked !== undefined) {
        setSelection({ source: args.checked, value: nextChecked })
        updateArgs({ checked: nextChecked })
      }
    }} />
  )
}

const meta = preview.meta({
  component: Checkbox,
  tags: ['ai-generated'],
  decorators: [(Story) => <div style={{ width: 'min(360px, 80vw)' }}><Story /></div>],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: [
          'Чекбокс по макету Figma на основе Radix Checkbox: выбранный и невыбранный, с подписью и без неё. Поддерживаются состояния Default, Active, Hover, Focus и Disabled; отдельная витрина показывает все 20 сочетаний.',
          'Область переключателя — 24 × 24 px, видимый квадрат — 18 × 18 px, круг взаимодействия — 36 px. Подпись — Inter 14/24, отступ от переключателя — 8 px. Интерактивные примеры следуют системной теме; витрина сохраняет тёмные цвета Figma.',
          'Передавайте checked вместе с onCheckedChange для управляемого режима или defaultChecked для неуправляемого. В обеих формах допускается indeterminate: частичный выбор с горизонтальной чертой и aria-checked="mixed". Это дополнительное состояние Radix для группового выбора, отсутствующее в исходной таблице Figma.',
          'Переключается кликом на квадрат или подпись и клавишей Space. Tab устанавливает фокус. Для чекбокса без label задайте aria-label или aria-labelledby. Иконки скрыты от скринридеров. Внутренний элемент имеет роль checkbox; ref и className относятся к кнопке HTMLButtonElement, а не к скрытому input.',
          'В форме Radix создаёт скрытый input для нативной отправки name/value, required и сброса. Значение value по умолчанию — on. Невыбранный или отключённый чекбокс не включается в FormData; частичный выбор также не считается отмеченным.',
          'helperText связывается через aria-describedby; непустой error заменяет подсказку и включает aria-invalid. Внешние идентификаторы описаний сохраняются. Ошибка и подсказка — дополнительные возможности компонента; бизнес-валидацию выполняет использующая его форма.',
          'fullWidth расширяет строку подписи и сообщения, сохраняя размер квадрата. В историях задан контейнер шириной до 360 px. Для управляемого checked клики синхронизируются с Controls. Остальные свойства Radix Root, события кнопки, aria-* и data-* передаются переключателю. asChild, children и type скрыты из публичного API: компонент сам создаёт индикатор и использует type="button".',
        ].join('\n\n'),
      },
    },
  },
  args: {
    label: 'Check-box',
    disabled: false,
    required: false,
    fullWidth: false,
    onCheckedChange: fn(),
  },
  render: function RenderCheckbox(args) {
    const [, updateArgs] = useArgs<CheckboxProps>()
    return <InteractiveCheckbox args={args} updateArgs={updateArgs} />
  },
  argTypes: {
    label: {
      description: 'Подпись справа. Нажатие переключает чекбокс. Без подписи задайте доступное имя через aria-label или aria-labelledby.',
      control: 'text',
      table: { category: 'Чекбокс', defaultValue: { summary: 'undefined' } },
    },
    checked: {
      description: 'Текущее состояние управляемого чекбокса: true, false или indeterminate. Обновляйте его в onCheckedChange.',
      control: 'select',
      options: [false, true, 'indeterminate'],
      table: { category: 'Чекбокс', type: { summary: "boolean | 'indeterminate'" }, defaultValue: { summary: 'undefined' } },
    },
    defaultChecked: {
      description: 'Начальное состояние неуправляемого чекбокса. Не используйте одновременно с checked. Без него чекбокс изначально не выбран.',
      control: 'select',
      options: [false, true, 'indeterminate'],
      table: { category: 'Чекбокс', type: { summary: "boolean | 'indeterminate'" }, defaultValue: { summary: 'false' } },
    },
    onCheckedChange: {
      description: 'Получает новое состояние выбора, а не DOM-событие. Для отключённого чекбокса не вызывается.',
      table: { category: 'Чекбокс', type: { summary: "(checked: boolean | 'indeterminate') => void" } },
    },
    helperText: {
      description: 'Подсказка под строкой, связанная с переключателем через aria-describedby. Заменяется непустой ошибкой error.',
      control: 'text',
      table: { category: 'Чекбокс', defaultValue: { summary: 'undefined' } },
    },
    error: {
      description: 'Текст ошибки. Включает aria-invalid, сообщение с ролью alert и красную рамку невыбранного чекбокса. Не выполняет бизнес-валидацию.',
      control: 'text',
      table: { category: 'Чекбокс', defaultValue: { summary: 'undefined' } },
    },
    fullWidth: {
      description: 'Растягивает строку подписи и сообщения на ширину родителя, не увеличивая квадрат чекбокса. В историях — до 360 px.',
      control: 'boolean',
      table: { category: 'Чекбокс', defaultValue: { summary: 'false' } },
    },
    disabled: {
      description: 'Запрещает переключение и фокус с клавиатуры, применяет отключённое оформление и исключает значение из данных формы.',
      table: { category: 'HTML и Radix', defaultValue: { summary: 'false' } },
    },
    required: {
      description: 'Требует выбрать чекбокс для нативной проверки формы браузером.',
      table: { category: 'HTML и Radix', defaultValue: { summary: 'false' } },
    },
    name: {
      description: 'Имя скрытого input в данных формы.',
      table: { category: 'HTML и Radix' },
    },
    value: {
      description: 'Значение отмеченного чекбокса в FormData. Не заменяет текст label.',
      table: { category: 'HTML и Radix', defaultValue: { summary: 'on' } },
    },
    form: {
      description: 'Идентификатор формы, с которой связан переключатель, в том числе находящийся вне формы.',
      table: { category: 'HTML и Radix' },
    },
    id: {
      description: 'Идентификатор переключателя. Без него генерируется уникальный id; label связывается автоматически.',
      table: { category: 'HTML и Radix' },
    },
    className: {
      description: 'Дополнительные CSS-классы кнопки-переключателя. Не применяются к внешнему контейнеру.',
      table: { category: 'HTML и Radix' },
    },
    style: {
      description: 'Встроенные стили кнопки-переключателя. Для ширины строки используйте fullWidth и ширину родителя.',
      control: false,
      table: { category: 'HTML и Radix' },
    },
    ref: {
      description: 'Ссылка на HTMLButtonElement для программного фокуса. Не указывает на скрытый input.',
      control: false,
      table: { category: 'HTML и Radix', type: { summary: 'Ref<HTMLButtonElement>' } },
    },
    tabIndex: {
      description: 'Участие в навигации Tab. Значение -1 исключает переключатель из последовательного обхода.',
      table: { category: 'HTML и Radix' },
    },
    onClick: {
      description: 'Нативный обработчик клика. Для изменения выбора используйте onCheckedChange.',
      table: { category: 'HTML и Radix' },
    },
    'aria-label': {
      description: 'Доступное имя чекбокса без видимой подписи.',
      table: { category: 'Доступность' },
    },
    'aria-labelledby': {
      description: 'Идентификаторы элементов, текст которых задаёт доступное имя.',
      table: { category: 'Доступность' },
    },
    'aria-describedby': {
      description: 'Идентификаторы дополнительных описаний. Сохраняются при добавлении helperText или error.',
      table: { category: 'Доступность' },
    },
    'aria-invalid': {
      description: 'Сообщает о некорректном выборе. Непустой error принудительно задаёт true.',
      table: { category: 'Доступность' },
    },
  },
})

export const Default = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const checkbox = canvas.getByRole('checkbox', { name: 'Check-box' })
    await expect(checkbox).not.toBeChecked()
    await userEvent.click(canvas.getByText('Check-box', { exact: true }))
    await expect(checkbox).toBeChecked()
    await expect(args.onCheckedChange).toHaveBeenLastCalledWith(true)
    await userEvent.click(checkbox)
    await expect(checkbox).not.toBeChecked()
    await expect(args.onCheckedChange).toHaveBeenLastCalledWith(false)
  },
})

export const Selected = meta.story({ args: { defaultChecked: true } })

export const WithoutLabel = meta.story({ args: { label: undefined, 'aria-label': 'Выбрать элемент' } })

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas, userEvent, args }) => {
    const checkbox = canvas.getByRole('checkbox', { name: 'Check-box' })
    await expect(checkbox).toBeDisabled()
    await userEvent.click(canvas.getByText('Check-box', { exact: true }))
    await expect(checkbox).not.toBeChecked()
    await expect(args.onCheckedChange).not.toHaveBeenCalled()
  },
})

export const DisabledSelected = meta.story({ args: { disabled: true, defaultChecked: true } })

export const Hover = meta.story({
  render: (args) => <div inert><Checkbox {...args} data-preview-state="hover" /></div>,
  parameters: { docs: { description: { story: 'Статичный образец Hover. Реальное наведение мышью доступно в истории Default.' } } },
})

export const Active = meta.story({
  render: (args) => <div inert><Checkbox {...args} data-preview-state="active" /></div>,
  parameters: { docs: { description: { story: 'Статичный образец Active из Figma.' } } },
})

export const Focused = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const checkbox = canvas.getByRole('checkbox', { name: 'Check-box' })
    await userEvent.tab()
    await expect(checkbox).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(checkbox).toBeChecked()
    await expect(args.onCheckedChange).toHaveBeenLastCalledWith(true)
    await userEvent.keyboard(' ')
    await expect(checkbox).not.toBeChecked()
  },
})

export const Controlled = meta.story({
  args: { checked: false },
  play: async ({ canvas, userEvent, args }) => {
    const checkbox = canvas.getByRole('checkbox', { name: 'Check-box' })
    await userEvent.click(checkbox)
    await waitFor(() => expect(checkbox).toBeChecked())
    await expect(args.onCheckedChange).toHaveBeenLastCalledWith(true)
    await userEvent.click(checkbox)
    await waitFor(() => expect(checkbox).not.toBeChecked())
    await expect(args.onCheckedChange).toHaveBeenLastCalledWith(false)
  },
})

export const Indeterminate = meta.story({
  args: { defaultChecked: 'indeterminate', label: 'Выбрать все элементы' },
  play: async ({ canvas, userEvent, args }) => {
    const checkbox = canvas.getByRole('checkbox', { name: 'Выбрать все элементы' })
    await expect(checkbox).toHaveAttribute('aria-checked', 'mixed')
    await userEvent.click(checkbox)
    await expect(checkbox).toBeChecked()
    await expect(args.onCheckedChange).toHaveBeenLastCalledWith(true)
  },
})

export const HelperText = meta.story({
  args: { helperText: 'Настройку можно изменить в любой момент.' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('checkbox', { name: 'Check-box' })).toHaveAccessibleDescription('Настройку можно изменить в любой момент.')
  },
})

export const ErrorState = meta.story({
  args: { error: 'Подтвердите согласие с условиями.', helperText: 'Подсказка скрывается при ошибке', 'aria-describedby': 'checkbox-error-extra' },
  render: (args) => <><p id="checkbox-error-extra">Для продолжения нужен выбор.</p><Checkbox {...args} /></>,
  play: async ({ canvas }) => {
    const checkbox = canvas.getByRole('checkbox', { name: 'Check-box' })
    await expect(checkbox).toHaveAttribute('aria-invalid', 'true')
    await expect(checkbox).toHaveAccessibleDescription('Для продолжения нужен выбор. Подтвердите согласие с условиями.')
    await expect(canvas.getByRole('alert')).toHaveTextContent('Подтвердите согласие с условиями.')
    await expect(canvas.queryByText('Подсказка скрывается при ошибке')).not.toBeInTheDocument()
  },
})

export const FullWidth = meta.story({ args: { fullWidth: true, label: 'Чекбокс на всю ширину контейнера' } })

export const LongLabel = meta.story({ args: { fullWidth: true, label: 'Я согласен получать обновления продукта и полезные материалы о дизайне интерфейсов по электронной почте.' } })

export const RequiredForm = meta.story({
  args: { name: 'terms', value: 'accepted', required: true, label: 'Принимаю условия', defaultChecked: false },
  render: function CheckboxForm(args) {
    const [result, setResult] = useState('Форма не отправлена')
    return (
      <form onSubmit={(event) => { event.preventDefault(); setResult(`terms=${new FormData(event.currentTarget).get('terms')}`) }} onReset={() => setResult('Форма не отправлена')}>
        <Checkbox {...args} />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 16 }}>
          <Button type="submit">Отправить</Button>
          <Button type="reset" variant="secondary">Сбросить</Button>
        </div>
        <p role="status">{result}</p>
      </form>
    )
  },
  play: async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole('checkbox', { name: 'Принимаю условия' })
    await userEvent.click(canvas.getByRole('button', { name: 'Отправить' }))
    await expect(canvas.getByRole('status')).toHaveTextContent('Форма не отправлена')
    await userEvent.click(checkbox)
    await userEvent.click(canvas.getByRole('button', { name: 'Отправить' }))
    await expect(canvas.getByRole('status')).toHaveTextContent('terms=accepted')
    await userEvent.click(canvas.getByRole('button', { name: 'Сбросить' }))
    await expect(checkbox).not.toBeChecked()
    await expect(canvas.getByRole('status')).toHaveTextContent('Форма не отправлена')
  },
})

export const DisabledByFieldset = meta.story({
  render: (args) => <fieldset disabled><legend>Отключённая группа</legend><Checkbox {...args} /></fieldset>,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('checkbox', { name: 'Check-box' })).toBeDisabled()
  },
})
