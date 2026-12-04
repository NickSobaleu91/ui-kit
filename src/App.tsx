import { useEffect, useRef, useState } from 'react'
import { ButtonShowcase } from './components/Button/ButtonShowcase'
import { InputShowcase } from './components/Input/InputShowcase'
import { CheckboxShowcase } from './components/Checkbox/CheckboxShowcase'
import './App.css'

const shades = [100, 300, 500, 700, 900] as const
const colorGroups = ['Accent', 'Danger', 'Warning', 'Success', 'Dark', 'Light'] as const
const typographyStyles = [
  { id: 'large', name: 'Large' },
  { id: 'h1', name: 'H1' },
  { id: 'h2', name: 'H2' },
  { id: 'h3', name: 'H3' },
  { id: 'text-16', name: 'Regular text 16' },
  { id: 'text-16-bold', name: 'Bold text 16' },
  { id: 'text-14', name: 'Regular text 14' },
  { id: 'text-14-medium', name: 'Medium text 14' },
  { id: 'text-14-bold', name: 'Bold text 14' },
  { id: 'small', name: 'Small text' },
  { id: 'small-semibold', name: 'Semibold small text' },
  { id: 'link', name: 'Regular link' },
  { id: 'small-link', name: 'Small link' },
] as const
const sampleText = 'Design for everyone.\nДизайн для каждого.'

function App() {
  const pageRef = useRef<HTMLElement>(null)
  const [colorValues, setColorValues] = useState<Record<string, string>>({})
  const [fontValues, setFontValues] = useState<Record<string, string>>({})

  useEffect(() => {
    // Read the stylesheet after the samples have mounted, including in StrictMode.
    const frame = requestAnimationFrame(() => {
      const rootStyle = getComputedStyle(document.documentElement)
      const colors: Record<string, string> = {}

      for (const group of colorGroups) {
        for (const shade of shades) {
          const token = `--color-${group.toLowerCase()}-${shade}`
          colors[token] = rootStyle.getPropertyValue(token).trim()
        }
      }

      const fonts: Record<string, string> = {}
      const samples = pageRef.current?.querySelectorAll<HTMLElement>('[data-typography]')

      samples?.forEach((sample) => {
        const style = getComputedStyle(sample)
        const id = sample.dataset.typography

        if (id) {
          const family = style.fontFamily.split(',')[0].replaceAll(/['"]/g, '').trim()
          fonts[id] = `${family} · ${style.fontSize} / ${style.lineHeight} · ${style.fontWeight}`
        }
      })

      setColorValues(colors)
      setFontValues(fonts)
    })

    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <main className="ui-kit" ref={pageRef}>
      <header className="ui-kit-header">
        <div>
          <p className="ui-kit-kicker">Inctagram</p>
          <h1 className="ui-kit-title typography-large">UI Kit</h1>
          <p className="ui-kit-description">
            Базовая палитра и типографика — основа единого визуального языка.
          </p>
        </div>
        <nav className="ui-kit-navigation" aria-label="Разделы UI Kit">
          <a href="#buttons">Кнопки</a>
          <a href="#inputs">Поля ввода</a>
          <a href="#checkboxes">Чекбоксы</a>
          <a href="#palette">Палитра</a>
          <a href="#typography">Типографика</a>
        </nav>
      </header>

      <ButtonShowcase />
      <InputShowcase />
      <CheckboxShowcase />

      <section className="demo-section" aria-labelledby="palette">
        <header className="demo-section-header">
          <h2 id="palette">Палитра</h2>
          <p className="demo-section-note">
            {colorGroups.length} групп · {colorGroups.length * shades.length} цветов
          </p>
        </header>
        <div className="palette">
          {colorGroups.map((name) => (
            <section className="palette-group" key={name} aria-labelledby={`group-${name.toLowerCase()}`}>
              <h3 id={`group-${name.toLowerCase()}`}>{name}</h3>
              <ul className="palette-swatches">
                {shades.map((shade) => {
                  const token = `--color-${name.toLowerCase()}-${shade}`

                  return (
                    <li className="palette-swatch" key={shade}>
                      <span
                        className="palette-swatch-color"
                        style={{ backgroundColor: `var(${token})` }}
                        aria-hidden="true"
                      />
                      <span className="palette-swatch-label">
                        <span>{shade}</span>
                        <span>{colorValues[token] ?? '…'}</span>
                      </span>
                      <code className="palette-token">{token}</code>
                    </li>
                  )
                })}
              </ul>
            </section>
          ))}
        </div>
      </section>

      <section className="demo-section" aria-labelledby="typography">
        <header className="demo-section-header">
          <h2 id="typography">Типографика</h2>
          <p className="demo-section-note">{typographyStyles.length} текстовых стилей</p>
        </header>
        <ul className="typography-list">
          {typographyStyles.map(({ id, name }) => (
            <li className="typography-row" key={id}>
              <div>
                <h3 className="typography-name">{name}</h3>
                <code className="typography-token">--font-{id}</code>
                <p className="typography-details">{fontValues[id] ?? '…'}</p>
              </div>
              <div className="typography-preview">
                {id === 'link' || id === 'small-link' ? (
                  <a
                    className={`typography-sample typography-${id}`}
                    data-typography={id}
                    href="#typography"
                  >
                    {sampleText}
                  </a>
                ) : (
                  <p className={`typography-sample typography-${id}`} data-typography={id}>
                    {sampleText}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <footer className="ui-kit-footer">
        Тема следует настройкам системы. Базовые образцы цветов одинаковы в обеих темах.
      </footer>
    </main>
  )
}

export default App
