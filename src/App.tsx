import { Contact } from './sections/Contact'
import { Footer } from './sections/Footer'
import { Header } from './sections/Header'
import { Hero } from './sections/Hero'
import { Portfolio } from './sections/Portfolio'
import { Process } from './sections/Process'
import { Services } from './sections/Services'
import { Why } from './sections/Why'

export default function App() {
  return (
    <>
      <a href="#conteudo" className="sr-only z-[60] rounded-full bg-violet px-4 py-2 focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Services />
        <Portfolio />
        <Why />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
