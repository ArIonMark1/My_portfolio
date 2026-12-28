import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { NAV_ITEMS } from '../../data/site'
import styles from './header.module.css'

export function MobileMenu() {
  const dialog = useRef<HTMLDialogElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)

  const show = () => {
    dialog.current?.showModal()
    setOpen(true)
  }
  const dismiss = () => {
    dialog.current?.close()
    toggle.current?.focus()
  }

  return (
    <>
      <button ref={toggle} type="button" className={styles.toggle} aria-haspopup="dialog" aria-expanded={open} onClick={show}>
        Menu
        <span className={styles.burger} aria-hidden="true" />
      </button>
      <dialog
        ref={dialog}
        className={styles.menu}
        aria-label="Menu"
        onClose={() => setOpen(false)}
        onCancel={(event) => {
          event.preventDefault()
          dismiss()
        }}
      >
        <button type="button" className={styles.close} onClick={dismiss}>
          Chiudi <span aria-hidden="true">✕</span>
        </button>
        <nav aria-label="Menu mobile">
          <ul>
            {[...NAV_ITEMS, { label: 'Parliamone', to: { hash: '#contatti' } }].map((item) => (
              <li key={item.label}>
                <Link to={item.to} onClick={() => dialog.current?.close()}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </>
  )
}
