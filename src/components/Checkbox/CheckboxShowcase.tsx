import { useState } from 'react'
import { Button } from '../Button'
import { Checkbox } from './Checkbox'
import styles from './CheckboxShowcase.module.css'

const states = ['default', 'active', 'hover', 'focus', 'disabled'] as const
const variants = [
  { label: 'Выбранный', checked: true, withLabel: false },
  { label: 'Невыбранный', checked: false, withLabel: false },
  { label: 'Выбранный с подписью', checked: true, withLabel: true },
  { label: 'Невыбранный с подписью', checked: false, withLabel: true },
]
const topics = ['Дизайн', 'Разработка']

/** Витрина 20 сочетаний Checkbox из Figma, частичного выбора и работы с формой. */
export function CheckboxShowcase() {
  const [disabled, setDisabled] = useState(false)
  const [selectedTopics, setSelectedTopics] = useState<string[]>([])
  const [submitted, setSubmitted] = useState(false)
  const allChecked = selectedTopics.length === topics.length ? true : selectedTopics.length === 0 ? false : 'indeterminate'

  return (
    <section className="demo-section" aria-labelledby="checkboxes">
      <header className="demo-section-header">
        <h2 id="checkboxes">Checkbox</h2>
        <p className="demo-section-note">4 варианта · 5 состояний · Inter 14/24</p>
      </header>
      <p className={styles.description}>Все сочетания макета на тёмном фоне. Интерактивные примеры ниже следуют системной теме.</p>
      <div className={styles.figmaSurface} role="region" aria-label="Все состояния Checkbox" tabIndex={0}>
        <table className={styles.table}>
          <caption>Checkbox — состояния по макету Figma</caption>
          <thead>
            <tr>
              <th scope="col">Вариант</th>
              {states.map((state) => <th key={state} scope="col">{state}</th>)}
            </tr>
          </thead>
          <tbody>
            {variants.map((variant) => (
              <tr key={variant.label}>
                <th scope="row">{variant.label}</th>
                {states.map((state) => (
                  <td key={state}>
                    <div inert>
                      <Checkbox
                        defaultChecked={variant.checked}
                        label={variant.withLabel ? 'Check-box' : undefined}
                        aria-label={variant.withLabel ? undefined : variant.label}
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
        <Checkbox label="Отключить примеры" checked={disabled} onCheckedChange={(checked) => setDisabled(checked === true)} />
        <div className={styles.examples}>
          <form className={styles.form} onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }} onReset={() => setSubmitted(false)}>
            <Checkbox label="Принимаю условия использования" name="terms" value="accepted" required disabled={disabled} helperText="Обязательный выбор для отправки формы." fullWidth />
            <Checkbox label="Получать новости" name="newsletter" value="yes" defaultChecked disabled={disabled} fullWidth />
            <div className={styles.actions}>
              <Button type="submit" disabled={disabled}>Проверить выбор</Button>
              <Button type="reset" variant="secondary" disabled={disabled}>Сбросить</Button>
            </div>
            <p className={styles.status} role="status">{submitted ? 'Выбор отправлен локально для проверки.' : 'Форма ещё не отправлена.'}</p>
          </form>
          <fieldset className={styles.group}>
            <legend>Управляемая группа с частичным выбором</legend>
            <Checkbox
              label="Выбрать все темы"
              checked={allChecked}
              onCheckedChange={(checked) => setSelectedTopics(checked === true ? topics : [])}
              disabled={disabled}
              fullWidth
            />
            {topics.map((topic) => (
              <Checkbox
                key={topic}
                label={topic}
                checked={selectedTopics.includes(topic)}
                onCheckedChange={(checked) => setSelectedTopics((current) => checked === true ? [...current, topic] : current.filter((value) => value !== topic))}
                disabled={disabled}
                fullWidth
              />
            ))}
            <p className={styles.status} role="status">Выбрано тем: {selectedTopics.length} из {topics.length}</p>
          </fieldset>
        </div>
      </div>
    </section>
  )
}
