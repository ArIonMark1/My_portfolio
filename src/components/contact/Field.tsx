import type { ReactNode } from 'react'
import styles from './contact.module.css'

type ControlProps = { id: string; name: string; required: true; 'aria-invalid': boolean; 'aria-describedby': string | undefined }

type Props = { name: string; label: string; error?: string; children: (props: ControlProps) => ReactNode }

export function Field({ name, label, error, children }: Props) {
  const id = `contact-${name}`
  const errorId = `${id}-error`
  return (
    <div className={name === 'service' ? `${styles.field} ${styles.service}` : styles.field}>
      <label className="visually-hidden" htmlFor={id}>{label}</label>
      {children({ id, name, required: true, 'aria-invalid': Boolean(error), 'aria-describedby': error ? errorId : undefined })}
      {error && <span id={errorId} className={styles.error}>{error}</span>}
    </div>
  )
}
