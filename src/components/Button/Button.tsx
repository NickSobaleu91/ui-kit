import { Primitive } from '@radix-ui/react-primitive'
import type { ComponentPropsWithRef, ReactNode } from 'react'
import styles from './Button.module.css'

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'text'// тип, определяющий допустимые варианты оформления кнопки

export type ButtonProps = ComponentPropsWithRef<'button'> & {
  variant?: ButtonVariant
  compact?: boolean// размеры кнопки
  fullWidth?: boolean//на всю ширину
  startIcon?: ReactNode//это просто передача данных внутрь Button
  endIcon?: ReactNode
}
//ComponentPropsWithRef — вспомогательный тип из React. передаём ему button в угловых скобках, чтобы получить типы всех стандартных пропсов HTML-кнопки: onClick, disabled, className, children, type, ref и так далее. А потом через амперсанд добавляем свои пропсы — variant, compact, fullWidth, startIcon и endIcon.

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
