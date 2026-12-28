import { describe, expect, it, vi } from 'vitest'
import { submitContact, validateContact, type ContactData } from '../../src/lib/contact'

const valid: ContactData = { name: 'Mario', email: 'mario@example.com', service: 'landing-start', message: 'x'.repeat(20), project: '' }

describe('validateContact', () => {
  it('приймає коректні дані на межах', () => {
    expect(validateContact(valid)).toEqual({})
    expect(validateContact({ ...valid, name: 'ab', message: 'x'.repeat(2000) })).toEqual({})
  })

  it.each([
    ['name', 'a'],
    ['name', 'a'.repeat(81)],
    ['name', '   '],
    ['email', 'mario@'],
    ['email', `${'a'.repeat(250)}@b.it`],
    ['service', ''],
    ['service', 'hack'],
    ['message', 'x'.repeat(19)],
    ['message', 'x'.repeat(2001)],
  ] as const)('відхиляє %s', (field, value) => {
    expect(Object.keys(validateContact({ ...valid, [field]: value }))).toEqual([field])
  })
})

describe('submitContact', () => {
  it('без endpoint нічого не надсилає', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    await expect(submitContact(valid, 'id', '')).resolves.toBe('demo')
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('надсилає POST з Idempotency-Key', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    vi.stubGlobal('fetch', fetchMock)
    await expect(submitContact(valid, 'abc', '/api/contatti')).resolves.toBe('sent')
    expect(fetchMock).toHaveBeenCalledWith('/api/contatti', expect.objectContaining({ method: 'POST', body: JSON.stringify(valid) }))
    expect(fetchMock.mock.calls[0][1].headers['Idempotency-Key']).toBe('abc')
  })

  it('кидає помилку на відповідь не 2xx', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }))
    await expect(submitContact(valid, 'id', '/api/contatti')).rejects.toThrow('500')
  })
})
