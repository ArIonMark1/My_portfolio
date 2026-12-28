import { About } from '../components/home/About'
import { Faq } from '../components/home/Faq'
import { Hero } from '../components/home/Hero'
import { Portfolio } from '../components/home/Portfolio'
import { Services } from '../components/home/Services'
import { TechStrip } from '../components/home/TechStrip'

export function HomePage() {
  return (
    <>
      <Hero />
      <TechStrip />
      <Services />
      <Portfolio />
      <About />
      <Faq />
    </>
  )
}
