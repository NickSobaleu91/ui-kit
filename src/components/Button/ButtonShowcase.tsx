import { useState } from 'react'
import { Button, type ButtonVariant } from './Button'
import styles from './ButtonShowcase.module.css'

const variants: { variant: ButtonVariant, label: string }[] = [//Массив вариантов кнопки для динамического отображения через map
  { variant: 'primary', label: 'Primary' },
  { variant: 'secondary', label: 'Secondary' },
  { variant: 'outline', label: 'Outline' },
  { variant: 'text', label: 'Text Button' },
]
const states = ['default', 'active', 'hover', 'focus', 'disabled'] as const

function FlagIcon() {//компонент SVG-иконки для демонстрации кнопки с иконкой для переключения языка
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M2 5h20v5H2z" fill="var(--color-light-100)" />
      <path d="M2 10h20v5H2z" fill="var(--color-accent-700)" />
      <path d="M2 15h20v5H2z" fill="var(--color-danger-500)" />
    </svg>
  )
}

export function ButtonShowcase() {
  const [clicks, setClicks] = useState(0)
  const [disabled, setDisabled] = useState(false)

  return (
    <section className="demo-section" aria-labelledby="buttons">
      <header className="demo-section-header">
        <h2 id="buttons">Button</h2>
        <p className="demo-section-note">4 варианта · 5 состояний · Inter 16/24, 600</p>
      </header>
      <p className={styles.description}>
        Образцы состояний из Figma. Ниже — интерактивные кнопки для проверки мышью и клавишей Tab.
      </p>
      <div className={styles.scrollArea} role="region" aria-label="Все состояния Button" tabIndex={0}>
        <table className={styles.table}>
          <caption className={styles.caption}>Button Web — состояния по макету Figma</caption>
          <thead>
            <tr>
              <th scope="col">Вариант</th>
              {states.map((state) => <th key={state} scope="col">{state}</th>)}
            </tr>
          </thead>
          <tbody>
            {variants.map(({ variant, label }) => (
              <tr key={variant}>
                <th scope="row">{label}</th>
                {states.map((state) => (
                  <td key={state}>
                    <div inert>
                      <Button
                        variant={variant}
                        disabled={state === 'disabled'}
                        data-preview-state={state}
                        className={variant !== 'text' ? styles.sampleButton : undefined}
                      >
                        Button
                      </Button>
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={styles.interactive}>
        <h3>Интерактивные примеры</h3>
        <label className={styles.toggle}>
          <input type="checkbox" checked={disabled} onChange={(event) => setDisabled(event.target.checked)} />
          Отключить кнопки
        </label>
        <div className={styles.examples}>
          {variants.map(({ variant, label }) => (
            <Button key={variant} variant={variant} disabled={disabled} onClick={() => setClicks((value) => value + 1)}>
              {label}
            </Button>
          ))}
          <Button variant="secondary" compact startIcon={<FlagIcon />} disabled={disabled} onClick={() => setClicks((value) => value + 1)}>
            English
          </Button>
        </div>
        <p className={styles.status} role="status">Нажатий: {clicks}</p>
        <div className={styles.fullWidthExample}>
          <Button fullWidth disabled={disabled} onClick={() => setClicks((value) => value + 1)}>Кнопка на всю ширину</Button>
        </div>
      </div>
    </section>
  )
}
