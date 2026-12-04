import { Primitive } from '@radix-ui/react-primitive'
import { useId, useState } from 'react'
import type { ComponentPropsWithRef, ReactNode } from 'react'
import styles from './Input.module.css'

/** Поддерживаемые типы однострочного поля ввода. */
export type InputType = 'text' | 'email' | 'password' | 'search' | 'tel' | 'url' | 'number'

/** Свойства поля UI Kit, включая нативные атрибуты, события и ref на HTMLInputElement. */
export type InputProps = Omit<ComponentPropsWithRef<'input'>, 'children' | 'type'> & {
  /** Тип ввода. По умолчанию text; search добавляет лупу, password — переключатель видимости. */
  type?: InputType
  /** Видимая подпись над полем. Без подписи задайте aria-label или aria-labelledby. */
  label?: string
  /** Текст ошибки: включает оформление ошибки и aria-invalid, связывается с полем. По умолчанию отсутствует. */
  error?: string
  /** Подсказка под полем. При наличии ошибки заменяется текстом error. По умолчанию отсутствует. */
  helperText?: string
  /** Декоративная иконка слева, 20 × 20 px. Заменяет стандартную лупу у type="search". */
  startIcon?: ReactNode
  /** Декоративная иконка справа, 24 × 24 px. Заменяет стандартный переключатель пароля. */
  endIcon?: ReactNode
  /** Показывает переключатель видимости для type="password" без endIcon. По умолчанию true. */
  showPasswordToggle?: boolean
  /** Растягивает всё поле вместе с подписью и сообщением на ширину родителя. По умолчанию false. */
  fullWidth?: boolean
}

/**
 * Однострочное поле UI Kit по макету Figma: обычное, с иконками, поисковое или пароль.
 * Поддерживает управляемый value + onChange и неуправляемый defaultValue режимы.
 * Подпись, подсказка и ошибка связаны с полем; остальные нативные свойства передаются input.
 */
export function Input({
  type = 'text',
  label,
  error,
  helperText,
  startIcon,
  endIcon,
  showPasswordToggle = true,
  fullWidth = false,
  id,
  className,
  disabled,
  'aria-describedby': describedBy,
  'aria-invalid': ariaInvalid,
  ...props
}: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const message = error || helperText
  const messageId = `${inputId}-message`
  const invalid = Boolean(error) || (ariaInvalid !== undefined && ariaInvalid !== false && ariaInvalid !== 'false')
  const [passwordVisible, setPasswordVisible] = useState(false)
  const hasPasswordToggle = type === 'password' && showPasswordToggle && endIcon == null
  const inputType = hasPasswordToggle && passwordVisible ? 'text' : type

  return (
    <div
      className={[styles.field, type === 'search' && styles.search, fullWidth && styles.fullWidth].filter(Boolean).join(' ')}
      data-invalid={invalid || undefined}
    >
      {label && <Primitive.label className={styles.label} htmlFor={inputId}>{label}</Primitive.label>}
      <div className={styles.control}>
        {(startIcon != null || type === 'search') && (
          <span className={styles.startIcon} aria-hidden="true">
            {startIcon ?? <span className={styles.searchIcon} />}
          </span>
        )}
        <Primitive.input
          {...props}
          id={inputId}
          type={inputType}
          disabled={disabled}
          aria-invalid={error ? true : ariaInvalid}
          aria-describedby={[describedBy, message && messageId].filter(Boolean).join(' ') || undefined}
          className={[styles.input, className].filter(Boolean).join(' ')}
        />
        {endIcon != null && <span className={styles.endIcon} aria-hidden="true">{endIcon}</span>}
        {hasPasswordToggle && (
          <Primitive.button
            type="button"
            className={styles.visibilityButton}
            disabled={disabled}
            aria-label={passwordVisible ? 'Скрыть пароль' : 'Показать пароль'}
            aria-pressed={passwordVisible}
            aria-controls={inputId}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => setPasswordVisible((visible) => !visible)}
          >
            <span className={styles.eyeIcon} aria-hidden="true" />
          </Primitive.button>
        )}
      </div>
      {message && (
        <p id={messageId} className={error ? styles.error : styles.helper} role={error ? 'alert' : undefined}>
          {message}
        </p>
      )}
    </div>
  )
}
