import * as CheckboxPrimitive from '@radix-ui/react-checkbox'
import { Primitive } from '@radix-ui/react-primitive'
import { useId } from 'react'
import type { ComponentPropsWithRef } from 'react'
import styles from './Checkbox.module.css'

/** Состояние чекбокса: выбран, не выбран или частично выбран. */
export type CheckboxCheckedState = NonNullable<ComponentPropsWithRef<typeof CheckboxPrimitive.Root>['checked']>

/** Свойства чекбокса, включая свойства Radix Root, атрибуты доступности и ref на HTMLButtonElement. */
export type CheckboxProps = Omit<ComponentPropsWithRef<typeof CheckboxPrimitive.Root>, 'asChild' | 'children' | 'type'> & {
  /** Видимая подпись справа, нажатие на которую переключает чекбокс. Без подписи задайте aria-label или aria-labelledby. */
  label?: string
  /** Подсказка под строкой чекбокса, связанная через aria-describedby. По умолчанию отсутствует. */
  helperText?: string
  /** Текст ошибки: включает aria-invalid и заменяет helperText. По умолчанию отсутствует. */
  error?: string
  /** Растягивает строку подписи и сообщения на ширину родителя, сохраняя размер чекбокса. По умолчанию false. */
  fullWidth?: boolean
}

/**
 * Чекбокс UI Kit на основе Radix Checkbox по макету Figma.
 * Поддерживает checked + onCheckedChange, defaultChecked и состояние indeterminate.
 * Переключается мышью, нажатием на подпись и клавишей Space; участвует в нативных формах.
 */
export function Checkbox({
  label,
  helperText,
  error,
  fullWidth = false,
  id,
  className,
  'aria-describedby': describedBy,
  'aria-invalid': ariaInvalid,
  ...props
}: CheckboxProps) {
  const generatedId = useId()
  const checkboxId = id ?? generatedId
  const message = error || helperText
  const messageId = `${checkboxId}-message`
  const invalid = Boolean(error) || (ariaInvalid !== undefined && ariaInvalid !== false && ariaInvalid !== 'false')

  return (
    <div className={[styles.field, fullWidth && styles.fullWidth].filter(Boolean).join(' ')} data-invalid={invalid || undefined}>
      <div className={styles.row}>
        <CheckboxPrimitive.Root
          {...props}
          id={checkboxId}
          type="button"
          aria-invalid={error ? true : ariaInvalid}
          aria-describedby={[describedBy, message && messageId].filter(Boolean).join(' ') || undefined}
          className={[styles.root, className].filter(Boolean).join(' ')}
        >
          <svg className={styles.outline} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M19 5V19H5V5H19ZM19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3Z" />
          </svg>
          <CheckboxPrimitive.Indicator className={styles.indicator}>
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path className={styles.box} d="M19 3H5C3.89 3 3 3.9 3 5V19C3 20.1 3.89 21 5 21H19C20.11 21 21 20.1 21 19V5C21 3.9 20.11 3 19 3Z" />
              <path className={styles.check} d="M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" />
              <path className={styles.mixed} d="M6 11H18V13H6Z" />
            </svg>
          </CheckboxPrimitive.Indicator>
        </CheckboxPrimitive.Root>
        {label && <Primitive.label htmlFor={checkboxId} className={styles.label}>{label}</Primitive.label>}
      </div>
      {message && <p id={messageId} className={error ? styles.error : styles.helper} role={error ? 'alert' : undefined}>{message}</p>}
    </div>
  )
}
