import { Reveal } from '../components/Reveal'
import { SERVICOS } from '../content'

/* Grade assimétrica: 7/5 na primeira linha, 4/4/4 na segunda */
const spans = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-4', 'lg:col-span-4', 'lg:col-span-4']

export function Services() {
  return (
    <section id="servicos" className="wrap py-24 lg:py-36">
      <Reveal><h2 className="h2 max-w-3xl">Tudo que seu negócio precisa para crescer online.</h2></Reveal>
      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
        {SERVICOS.map(({ icon: Icon, titulo, texto }, i) => (
          <li key={titulo} className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] p-7 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-lilac/50 sm:p-9 ${spans[i]}`}>
            <div aria-hidden className="absolute -right-20 -top-20 size-56 rounded-full bg-violet/25 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
            <div className="flex items-start justify-between">
              <Icon size={32} strokeWidth={1.5} className="text-lilac" />
              <span className="text-sm font-semibold text-mute">{String(i + 1).padStart(2, '0')}</span>
            </div>
            <h3 className="mt-14 text-2xl font-bold">{titulo}</h3>
            <p className="mt-3 max-w-md leading-relaxed text-mute">{texto}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
