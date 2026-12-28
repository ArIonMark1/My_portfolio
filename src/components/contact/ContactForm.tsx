import { useEffect, useRef, useState, type SubmitEvent } from 'react'
import { Link, useLocation, useParams } from 'react-router'
import { PRICE_LIST, SERVICE_IDS, UNSURE_SERVICE } from '../../data/services'
import { SITE } from '../../data/site'
import { LIMITS, submitContact, validateContact, type ContactData, type ContactErrors } from '../../lib/contact'
import { Arrow } from '../ui/Arrow'
import button from '../ui/button.module.css'
import { Field } from './Field'
import styles from './contact.module.css'

type Status = 'idle' | 'sending' | 'sent' | 'demo' | 'error'

const MESSAGES: Partial<Record<Status, string>> = {
  sent: 'Grazie! Ho ricevuto la tua richiesta.',
  demo: 'Modalità demo: nessun dato è stato inviato. Scrivimi via email.',
  error: 'Riprova o scrivimi via email.',
}

export function ContactForm() {
  const location = useLocation()
  const { slug = '' } = useParams()
  const select = useRef<HTMLSelectElement>(null)
  // Один ідентифікатор на заявку: повторна спроба не створить дубль.
  const requestId = useRef('')
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<Status>('idle')

  // Картка чи рядок прайсу передає вибрану послугу через state маршруту.
  useEffect(() => {
    const requested = (location.state as { service?: string } | null)?.service
    if (select.current && requested && SERVICE_IDS.includes(requested)) select.current.value = requested
  }, [location.key, location.state])

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    const values = new FormData(form)
    const read = (name: string) => String(values.get(name) ?? '')
    const data: ContactData = { name: read('name'), email: read('email'), service: read('service'), message: read('message'), project: slug }

    const found = validateContact(data)
    setErrors(found)
    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      setStatus('idle')
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    setStatus('sending')
    requestId.current ||= crypto.randomUUID()
    try {
      const result = await submitContact(data, requestId.current)
      setStatus(result)
      if (result === 'sent') {
        requestId.current = ''
        form.reset()
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <form className={styles.form} noValidate onSubmit={handleSubmit}>
      <Field name="name" label="Nome" error={errors.name}>
        {(props) => <input {...props} type="text" autoComplete="name" placeholder="Nome" maxLength={LIMITS.nameMax} />}
      </Field>
      <Field name="email" label="Email" error={errors.email}>
        {(props) => <input {...props} type="email" autoComplete="email" placeholder="Email" maxLength={LIMITS.emailMax} />}
      </Field>
      <Field name="service" label="Servizio" error={errors.service}>
        {(props) => (
          <select {...props} ref={select} defaultValue="">
            <option value="" disabled>Servizio</option>
            <option value={UNSURE_SERVICE.id}>{UNSURE_SERVICE.name}</option>
            {PRICE_LIST.map((item) => (
              <option key={item.id} value={item.id}>{item.name}</option>
            ))}
          </select>
        )}
      </Field>
      <Field name="message" label="Descrivi il tuo progetto" error={errors.message}>
        {(props) => <textarea {...props} placeholder="Descrivi il tuo progetto" maxLength={LIMITS.messageMax} />}
      </Field>

      <Link className={styles.privacy} to="/privacy">
        Informativa sulla privacy <Arrow />
      </Link>
      <button type="submit" className={`${button.button} ${button.accent} ${styles.submit}`} disabled={status === 'sending'}>
        {status === 'sending' ? 'Invio in corso…' : 'Invia richiesta'} <Arrow />
      </button>
      <p role="status" className={styles.status}>
        {MESSAGES[status]}
        {(status === 'demo' || status === 'error') && (
          <> <a href={`mailto:${SITE.email}`}>{SITE.email}</a></>
        )}
      </p>
    </form>
  )
}
