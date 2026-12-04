import { useState } from 'react'
import { Button } from '../Button'
import { Input } from './Input'
import inputStyles from './Input.module.css'
import styles from './InputShowcase.module.css'

const states = ['default', 'active', 'error', 'hover', 'focus', 'disabled'] as const
const variants = [
  { id: 'text', label: 'Текстовое поле' },
  { id: 'icon', label: 'С иконкой' },
  { id: 'search', label: 'Поиск' },
] as const

/** Витрина вариантов и состояний Input из Figma с интерактивными примерами. */
export function InputShowcase() {
  const [disabled, setDisabled] = useState(false)
  const [query, setQuery] = useState('')
  const [submitted, setSubmitted] = useState(false)

  return (
    <section className="demo-section" aria-labelledby="inputs">
      <header className="demo-section-header">
        <h2 id="inputs">Input</h2>
        <p className="demo-section-note">3 варианта · 6 состояний · Inter 16/24</p>
      </header>
      <p className={styles.description}>
        Все состояния макета на тёмном фоне. Интерактивные поля ниже следуют системной теме.
      </p>
      <div className={styles.figmaSurface} role="region" aria-label="Все состояния Input" tabIndex={0}>
        <table className={styles.table}>
          <caption>Input — состояния по макету Figma</caption>
          <thead>
            <tr>
              <th scope="col">Вариант</th>
              {states.map((state) => <th key={state} scope="col">{state}</th>)}
            </tr>
          </thead>
          <tbody>
            {variants.map((variant) => (
              <tr key={variant.id}>
                <th scope="row">{variant.label}</th>
                {states.map((state) => (
                  <td key={state}>
                    <div inert>
                      <Input
                        type={variant.id === 'search' ? 'search' : 'text'}
                        label={variant.id === 'search' ? undefined : 'Email'}
                        aria-label={variant.id === 'search' ? 'Поиск' : undefined}
                        placeholder={variant.id === 'search' ? 'Input search' : 'Epam@epam.com'}
                        defaultValue={state === 'active' ? (variant.id === 'text' ? '|' : variant.id === 'search' ? 'Input search' : 'Epam@epam.com') : state === 'error' ? (variant.id === 'search' ? 'Input search' : 'Epam@epam.com') : undefined}
                        endIcon={variant.id === 'icon' ? <span className={inputStyles.eyeIcon} /> : undefined}
                        error={state === 'error' ? 'Error text' : undefined}
                        disabled={state === 'disabled'}
                        data-preview-state={state}
                      />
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
          Отключить поля
        </label>
        <form className={styles.form} onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}>
          <div className={styles.grid}>
            <Input label="Электронная почта" type="email" name="email" autoComplete="email" placeholder="name@example.com" required disabled={disabled} fullWidth />
            <Input label="Пароль" type="password" name="password" autoComplete="new-password" placeholder="Введите пароль" required minLength={6} disabled={disabled} fullWidth />
            <Input
              label="Поиск пользователей"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Введите имя"
              helperText="Управляемое поле: запрос обновляется при вводе."
              disabled={disabled}
              fullWidth
            />
            <Input label="Поле с ошибкой" defaultValue="Некорректное значение" error="Проверьте введённые данные" disabled={disabled} fullWidth />
          </div>
          <p className={styles.status} role="status">Поисковый запрос: {query || 'не задан'}</p>
          <Button type="submit" disabled={disabled}>Проверить форму</Button>
          {submitted && <p className={styles.status} role="status">Форма отправлена локально для проверки.</p>}
        </form>
      </div>
    </section>
  )
}
