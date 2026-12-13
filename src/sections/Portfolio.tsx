import { ArrowUpRight, Check, Lock } from 'lucide-react'
import { ProjectScreen } from '../components/ProjectScreen'
import { Reveal } from '../components/Reveal'
import { PROJETOS, type Projeto } from '../content'

/* Molduras em cinza neutro: a identidade de cada projeto é a do próprio site. */
function Mockup({ projeto }: { projeto: Projeto }) {
  return (
    <a href={projeto.url} target="_blank" rel="noopener noreferrer" aria-label={`Visitar ${projeto.nome} (abre em nova aba)`}
      className="group relative block pb-8 pr-3 sm:pb-12 sm:pr-8">
      <div className="overflow-hidden rounded-xl border border-white/15 bg-zinc-950 shadow-2xl shadow-black/70 transition duration-500 group-hover:-translate-y-1.5 sm:rounded-2xl">
        <div className="flex items-center gap-3 border-b border-white/10 bg-zinc-900 px-3 py-2 sm:px-4 sm:py-3">
          <span className="flex gap-1.5">{[0, 1, 2].map(i => <i key={i} className="size-2 rounded-full bg-zinc-600 sm:size-2.5" />)}</span>
          <span className="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-md bg-black/40 px-3 py-1 text-[11px] text-mute sm:text-xs">
            <Lock size={10} /> <span className="truncate">{projeto.url.replace('https://', '')}</span>
          </span>
        </div>
        <ProjectScreen projeto={projeto} device="desktop" />
      </div>
      <div className="absolute bottom-0 right-0 w-[23%] overflow-hidden rounded-[1.1rem] border-[3px] border-zinc-800 bg-zinc-950 shadow-2xl shadow-black transition duration-500 group-hover:-translate-y-3 sm:rounded-[1.8rem] sm:border-[6px]">
        <ProjectScreen projeto={projeto} device="mobile" />
      </div>
    </a>
  )
}

export function Portfolio() {
  return (
    <section id="portfolio" className="relative border-y border-white/10 bg-[#0b0913] py-24 lg:py-36">
      <div className="wrap">
        <Reveal>
          <h2 className="h2 max-w-4xl">Projetos que transformam ideias em realidade.</h2>
          <p className="mt-6 max-w-xl text-lg text-mute">Conheça algumas das soluções digitais que desenvolvemos para negócios reais.</p>
        </Reveal>

        <div className="mt-16 space-y-28 lg:mt-24 lg:space-y-40">
          {PROJETOS.map((p, i) => (
            <article key={p.slug} aria-labelledby={`t-${p.slug}`}>
              <Reveal><Mockup projeto={p} /></Reveal>
              <div className={`mt-10 grid gap-8 lg:grid-cols-2 lg:gap-16 ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                <div>
                  <p className="text-sm font-medium text-lilac">{p.categoria}</p>
                  <h3 id={`t-${p.slug}`} className="mt-2 text-3xl font-bold sm:text-4xl">{p.nome}</h3>
                  <p className="mt-5 leading-relaxed text-mute">{p.descricao}</p>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-8">
                    Visitar projeto <ArrowUpRight size={16} />
                  </a>
                </div>
                <div>
                  <h4 className="font-semibold">Funcionalidades desenvolvidas</h4>
                  <ul className="mt-4 grid gap-x-6 sm:grid-cols-2">
                    {p.funcoes.map(f => (
                      <li key={f} className="flex items-start gap-3 border-t border-white/10 py-3.5 text-sm text-zinc-300">
                        <Check size={16} className="mt-0.5 shrink-0 text-lilac" /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
