import { Cpu, MonitorSmartphone, Palette, Target } from 'lucide-react'
import mark from '../assets/mark.webp'
import { Reveal } from '../components/Reveal'

const ITENS = [
  { icon: Palette, titulo: 'Design personalizado', texto: 'Cada projeto é desenvolvido considerando a identidade e as necessidades de cada negócio.' },
  { icon: MonitorSmartphone, titulo: 'Experiência responsiva', texto: 'Sites preparados para funcionar em computadores, tablets e smartphones.' },
  { icon: Cpu, titulo: 'Tecnologia moderna', texto: 'Utilizamos tecnologias atuais para criar experiências digitais rápidas e eficientes.' },
  { icon: Target, titulo: 'Foco em resultados', texto: 'Desenvolvemos soluções para fortalecer a presença digital e facilitar o contato entre empresas e clientes.' },
]

export function Why() {
  return (
    <section id="sobre" className="wrap grid gap-14 py-24 lg:grid-cols-[.85fr_1.15fr] lg:gap-20 lg:py-36">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <h2 className="h2">Por que escolher a Future?</h2>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-mute">
          Somos uma startup que cria sites e soluções digitais para pequenos negócios, empresas locais e empreendedores.
        </p>
        <img src={mark} alt="" loading="lazy" className="mt-12 w-40 opacity-90 drop-shadow-[0_0_40px_rgb(128_0_255/.55)] max-lg:hidden" />
      </div>
      <ul>
        {ITENS.map(({ icon: Icon, titulo, texto }) => (
          <li key={titulo} className="border-t border-white/10 last:border-b">
            <Reveal className="flex gap-6 py-9 sm:gap-9">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-violet/15 text-lilac"><Icon size={26} strokeWidth={1.5} /></span>
              <div>
                <h3 className="text-xl font-bold sm:text-2xl">{titulo}</h3>
                <p className="mt-2 max-w-md leading-relaxed text-mute">{texto}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
