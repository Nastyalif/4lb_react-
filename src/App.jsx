import './App.css'
import { FaqAccordion } from './components/FaqAccordion.jsx'

function App() {
  const items = [
    {
      id: 'what-is',
      question: 'Що таке FAQ акордеон?',
      answer:
        'Це список питань, де відповідь розгортається або згортається при кліку на питання.',
    },
    {
      id: 'use-state',
      question: 'Навіщо тут useState?',
      answer:
        'useState зберігає стан (який елемент відкритий) і дозволяє оновлювати інтерфейс без перезавантаження сторінки.',
    },
    {
      id: 'multiple',
      question: 'Чи можна відкривати кілька відповідей одночасно?',
      answer:
        'У цій реалізації відкритий лише один пункт. Це легко змінити, якщо зберігати масив відкритих id.',
    },
    {
      id: 'keyboard',
      question: 'Чи працює з клавіатурою?',
      answer:
        'Так: питання зроблені кнопками, тому їх можна фокусувати (Tab) і активувати Enter/Space.',
    },
  ]

  return (
    <main className="page">
      <header className="pageHeader">
        <p className="kicker">Лабораторна робота №4</p>
        <h1 className="title">Акордеон (FAQ)</h1>
        <p className="subtitle">
          Список питань. При кліку на питання розгортається/згортається відповідь.
        </p>
      </header>

      <section className="card" aria-label="FAQ">
        <FaqAccordion items={items} />
      </section>
    </main>
  )
}

export default App
