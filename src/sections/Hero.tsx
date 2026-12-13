import { ArrowDown } from 'lucide-react'
import mark from '../assets/mark.webp'

const bar = 'rounded-full bg-white/12'

export function Hero() {
  return (
    <section id="inicio" className="relative isolate flex min-h-svh items-center overflow-hidden pb-16 pt-28">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_55%_at_82%_40%,rgb(128_0_255/.22),transparent_70%),radial-gradient(35%_40%_at_0%_100%,rgb(128_0_255/.18),transparent_70%)]" />
      <div aria-hidden className="arc -right-[30rem] -top-[34rem] size-[52rem]" />
      <div aria-hidden className="arc -bottom-[40rem] -left-[22rem] size-[48rem]" />

      <div className="wrap grid items-center gap-16 lg:grid-cols-[1.15fr_.85fr]">
        <div className="rise">
          <p className="mb-6 text-xs font-semibold tracking-[0.16em] text-lilac sm:text-[13px]">TECNOLOGIA PARA NEGÓCIOS QUE QUEREM EVOLUIR</p>
          <h1 className="text-[clamp(2.75rem,7.4vw,5.75rem)] font-extrabold leading-[1.01]">
            Seu negócio merece um <span className="grad-text">futuro digital.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-mute">
            Criamos sites modernos, experiências digitais e soluções inteligentes para transformar pequenos negócios em grandes oportunidades.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="#portfolio" className="btn-primary">Conheça nossos projetos <ArrowDown size={16} /></a>
            <a href="#contato" className="btn-ghost">Vamos conversar</a>
          </div>
        </div>

        {/* Composição abstrata: não representa nenhum projeto real */}
        <div aria-hidden className="stage rise relative mx-auto w-full max-w-lg [animation-delay:.2s] max-lg:max-w-md">
          <div className="tilt relative aspect-[1/.92]">
            <div className="absolute inset-x-0 top-[6%] h-[70%] rounded-2xl border border-white/12 bg-white/[0.035] shadow-2xl shadow-black/60 backdrop-blur-sm">
              <div className="flex gap-1.5 border-b border-white/10 p-3.5">{[0, 1, 2].map(i => <i key={i} className="size-2.5 rounded-full bg-white/20" />)}</div>
              <div className="grid grid-cols-[1.2fr_1fr] gap-6 p-6">
                <div className="space-y-3 pt-3">
                  <div className={`${bar} h-4 w-full !bg-white/80`} />
                  <div className="h-4 w-3/4 rounded-full bg-gradient-to-r from-lilac to-violet" />
                  <div className={`${bar} mt-6 h-2 w-full`} />
                  <div className={`${bar} h-2 w-5/6`} />
                  <div className="mt-6 h-8 w-28 rounded-full bg-violet" />
                </div>
                <div className="grid place-items-center rounded-xl bg-gradient-to-br from-violet/35 to-transparent p-6">
                  <img src={mark} alt="" className="w-full drop-shadow-[0_0_30px_rgb(128_0_255/.7)]" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 px-6">{[0, 1, 2].map(i => <div key={i} className="h-16 rounded-xl border border-white/10 bg-white/[0.03]" />)}</div>
            </div>
            <div className="absolute -left-2 bottom-0 h-[52%] w-[29%] rounded-[1.6rem] border border-white/20 bg-ink/85 p-3 shadow-2xl shadow-black backdrop-blur [transform:translateZ(70px)]">
              <div className="mx-auto mb-4 h-1.5 w-1/3 rounded-full bg-white/20" />
              <div className="aspect-[4/3] rounded-xl bg-gradient-to-br from-violet to-lilac/40" />
              <div className={`${bar} mt-3 h-2 w-full`} />
              <div className={`${bar} mt-2 h-2 w-2/3`} />
              <div className="mt-4 h-6 rounded-full bg-violet" />
            </div>
            <i className="spark absolute right-[4%] top-0 size-2 rounded-full bg-lilac shadow-[0_0_18px_5px_rgb(168_85_247/.6)]" />
            <i className="spark absolute bottom-[10%] right-[18%] size-1.5 rounded-full bg-violet shadow-[0_0_16px_5px_rgb(128_0_255/.7)] [animation-delay:1.6s]" />
          </div>
        </div>
      </div>
    </section>
  )
}
