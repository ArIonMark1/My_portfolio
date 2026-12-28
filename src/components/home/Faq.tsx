import { useState } from 'react'
import { FAQ_ITEMS } from '../../data/content'
import { SectionLabel } from '../ui/SectionLabel'
import styles from './faq.module.css'

export function Faq() {
  const [openIds, setOpenIds] = useState<string[]>([FAQ_ITEMS[0].id])
  const toggle = (id: string) => setOpenIds((ids) => (ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id]))

  return (
    <section id="faq" tabIndex={-1} className={styles.section} aria-labelledby="faq-title">
      <div className={`container ${styles.grid}`}>
        <div>
          <SectionLabel>FAQ</SectionLabel>
          <h2 id="faq-title">Domande frequenti</h2>
        </div>
        <div className={styles.list}>
          {FAQ_ITEMS.map((item) => {
            const open = openIds.includes(item.id)
            return (
              <div key={item.id} className={styles.item}>
                <h3>
                  <button type="button" id={`faq-${item.id}`} aria-expanded={open} aria-controls={`faq-${item.id}-answer`} onClick={() => toggle(item.id)}>
                    {item.question}
                    <span aria-hidden="true">{open ? '−' : '+'}</span>
                  </button>
                </h3>
                <p id={`faq-${item.id}-answer`} hidden={!open}>
                  {item.answer}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
