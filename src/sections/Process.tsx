import { useInView } from '../components/useInView'

const ETAPAS = [
  ['Conversa e planejamento', 'Entendemos o negócio, os objetivos e as necessidades do cliente.'],
  ['Design e prototipação', 'Estruturamos a experiência visual e a organização do site.'],
  ['Desenvolvimento', 'Transformamos o projeto em uma experiência digital funcional e responsiva.'],
  ['Publicação', 'Colocamos o site no ar e entregamos o projeto ao cliente.'],
]

export function Process() {
  const [ref, seen] = useInView<HTMLDivElement>('0px 0px -25% 0px')
  return (
    <section id="processo" className="relative overflow-hidden bg-gradient-to-b from-transparent via-violet/[0.07] to-transparent py-24 lg:py-32">
      <div className="wrap text-center">
        <h2 className="h2">Da ideia ao mundo digital.</h2>
      </div>
      <div ref={ref} className="wrap relative mt-16">
        <div aria-hidden className="absolute bottom-8 left-[2.45rem] top-4 w-px bg-white/10 sm:left-[3.2rem] lg:bottom-auto lg:left-[12.5%] lg:right-[12.5%] lg:top-[1.45rem] lg:h-px lg:w-auto">
          <div className={`progress size-full bg-gradient-to-b from-violet to-lilac lg:bg-gradient-to-r ${seen ? 'scale-100' : 'max-lg:scale-y-0 lg:scale-x-0'}`} />
        </div>
        <ol className="grid gap-10 lg:grid-cols-4 lg:gap-6">
          {ETAPAS.map(([titulo, texto], i) => (
            <li key={titulo} className="relative flex gap-6 lg:flex-col lg:items-center lg:text-center">
              <span className="grid size-12 shrink-0 place-items-center rounded-full border border-lilac/60 bg-ink text-sm font-bold shadow-[0_0_24px_-4px_#8000ff]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-lg font-bold lg:mt-2">{titulo}</h3>
                <p className="mt-2 max-w-xs leading-relaxed text-mute">{texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
