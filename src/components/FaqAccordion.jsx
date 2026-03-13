import { useId, useMemo, useState } from 'react'
import './FaqAccordion.css'

export function FaqAccordion({ items }) {
  const baseId = useId()
  const normalizedItems = useMemo(() => {
    if (!Array.isArray(items)) return []
    return items
      .filter(Boolean)
      .map((it, idx) => ({
        id: it.id ?? String(idx),
        question: String(it.question ?? ''),
        answer: String(it.answer ?? ''),
      }))
  }, [items])

  const [openId, setOpenId] = useState(
    normalizedItems.length ? normalizedItems[0].id : null,
  )

  function toggle(id) {
    setOpenId((current) => (current === id ? null : id))
  }

  if (!normalizedItems.length) {
    return <p className="faqEmpty">Немає питань для відображення.</p>
  }

  return (
    <div className="faq">
      {normalizedItems.map((item) => {
        const isOpen = item.id === openId
        const buttonId = `${baseId}-q-${item.id}`
        const panelId = `${baseId}-a-${item.id}`

        return (
          <div key={item.id} className="faqItem">
            <button
              type="button"
              id={buttonId}
              className="faqQuestion"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggle(item.id)}
            >
              <span className="faqQuestionText">{item.question}</span>
              <span className="faqChevron" aria-hidden="true">
                {isOpen ? '−' : '+'}
              </span>
            </button>

            <div
              id={panelId}
              className={`faqAnswerWrap ${isOpen ? 'isOpen' : ''}`}
              role="region"
              aria-labelledby={buttonId}
            >
              <div className="faqAnswer">{item.answer}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

