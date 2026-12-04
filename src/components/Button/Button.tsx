import { Primitive } from '@radix-ui/react-primitive'
import type { ComponentPropsWithRef, ReactNode } from 'react'
import styles from './Button.module.css'

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'text'// тип, определяющий допустимые варианты оформления кнопки

/**
 * Свойства кнопки UI Kit. Включают все стандартные свойства HTML-кнопки,
 * обработчики событий React, атрибуты доступности и ссылку ref на HTMLButtonElement.
 */
export type ButtonProps = ComponentPropsWithRef<'button'> & {
  /** Оформление: primary — основное, secondary — второстепенное, outline — с рамкой, text — текстовое. По умолчанию primary. */
  variant?: ButtonVariant
  /** Уменьшает горизонтальные отступы с 24 до 12 px, сохраняя высоту кнопки. По умолчанию false. */
  compact?: boolean// размеры кнопки
  /** Растягивает кнопку на всю ширину родительского контейнера. По умолчанию false. */
  fullWidth?: boolean//на всю ширину
  /** Декоративная иконка перед содержимым в области 24 × 24 px. Скрыта от скринридеров. По умолчанию отсутствует. */
  startIcon?: ReactNode//это просто передача данных внутрь Button
  /** Декоративная иконка после содержимого в области 24 × 24 px. Скрыта от скринридеров. По умолчанию отсутствует. */
  endIcon?: ReactNode
}
//ComponentPropsWithRef — вспомогательный тип из React. передаём ему button в угловых скобках, чтобы получить типы всех стандартных пропсов HTML-кнопки: onClick, disabled, className, children, type, ref и так далее. А потом через амперсанд добавляем свои пропсы — variant, compact, fullWidth, startIcon и endIcon.

/**
 * Универсальная кнопка UI Kit на основе Radix UI Primitives.
 * Поддерживает четыре варианта оформления, отключённое состояние и иконки.
 * По умолчанию type="button": отправка формы происходит только при type="submit".
 * Остальные нативные свойства передаются кнопке без изменений.
 */
export function Button({
  variant = 'primary',
  compact = false,
  fullWidth = false,
  startIcon,
  endIcon,
  children,
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
     <Primitive.button //Базовый компонент кнопки из библиотеки Radix UI
      {...props}//Передаём все оставшиеся пропсы в компонент кнопки
      type={type}//стандартный атрибут HTML-кнопки, и у него есть три значения: button — обычная кнопка, submit — отправляет форму, и reset — сбрасывает поля формы.
      className={[//className — это строка с именами CSS-классов
        styles.button,
        styles[variant],
        compact && styles.compact,
        fullWidth && styles.fullWidth,
        className,
      ].filter(Boolean).join(' ')}//filter(Boolean) просто выкидывает пустые значения из массива — false, undefined
    >
      {startIcon && <span className={styles.icon} aria-hidden="true">{startIcon}</span>}
      {children}
      {endIcon && <span className={styles.icon} aria-hidden="true">{endIcon}</span>}
    </Primitive.button>
  )
}
