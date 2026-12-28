import { SERVICE_IDS } from '../data/services'

export type ContactData = { name: string; email: string; service: string; message: string; project: string }
export type ContactErrors = Partial<Record<'name' | 'email' | 'service' | 'message', string>>

export const LIMITS = { nameMin: 2, nameMax: 80, emailMax: 254, messageMin: 20, messageMax: 2000 } as const

export function validateContact(data: ContactData): ContactErrors {
  const errors: ContactErrors = {}
  const name = data.name.trim()
  const email = data.email.trim()
  const message = data.message.trim()

  if (name.length < LIMITS.nameMin || name.length > LIMITS.nameMax) errors.name = 'Il nome deve avere da 2 a 80 caratteri.'
  if (email.length > LIMITS.emailMax || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Inserisci un indirizzo email valido.'
  if (!SERVICE_IDS.includes(data.service)) errors.service = 'Scegli un servizio.'
  if (message.length < LIMITS.messageMin || message.length > LIMITS.messageMax) errors.message = 'La descrizione deve avere da 20 a 2000 caratteri.'
  return errors
}

export type SubmitResult = 'sent' | 'demo'

/** Без VITE_CONTACT_ENDPOINT — демо-режим: нічого не надсилається. */
export async function submitContact(data: ContactData, requestId: string, endpoint = import.meta.env.VITE_CONTACT_ENDPOINT): Promise<SubmitResult> {
  if (!endpoint) return 'demo'
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Idempotency-Key': requestId },
    body: JSON.stringify(data),
    signal: AbortSignal.timeout(15000),
  })
  if (!response.ok) throw new Error(`Contact request failed: ${response.status}`)
  return 'sent'
}
