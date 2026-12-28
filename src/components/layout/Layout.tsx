import { useEffect } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router'
import { metaFor } from '../../routes'
import { ContactSection } from '../contact/ContactSection'
import { Footer } from './Footer'
import { Header } from './Header'

export function Layout() {
  const { pathname, hash, key } = useLocation()
  const navigationType = useNavigationType()

  useEffect(() => {
    const meta = metaFor(pathname)
    document.title = meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
  }, [pathname])

  // Прокрутка до якоря (або нагору) після кожного переходу.
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      target?.scrollIntoView()
      target?.focus({ preventScroll: true })
    } else if (navigationType !== 'POP') {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [pathname, hash, key, navigationType])

  return (
    <>
      <a className="skip-link" href="#main">Vai al contenuto</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Outlet />
        {/* Форма є на кожній сторінці. key скидає її при зміні маршруту. */}
        <ContactSection key={pathname} />
      </main>
      <Footer />
    </>
  )
}
