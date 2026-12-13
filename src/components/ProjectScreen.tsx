import { useEffect, useRef, useState } from 'react'
import type { Projeto } from '../content'
import { useInView } from './useInView'

/** Capturas em src/assets/projects/<slug>-desktop.(webp|png|jpg) e <slug>-mobile.* */
const capturas = import.meta.glob<string>('../assets/projects/*.{webp,png,jpg,jpeg}', {
  eager: true, query: '?url', import: 'default',
})

const SIZES = { desktop: { w: 1280, h: 800 }, mobile: { w: 390, h: 844 } }

/**
 * Mostra o site real: a captura, se existir; senão o próprio site carregado ao vivo.
 * Por baixo fica uma capa neutra para quando a prévia não puder ser exibida.
 */
export function ProjectScreen({ projeto, device }: { projeto: Projeto; device: keyof typeof SIZES }) {
  const { w, h } = SIZES[device]
  const captura = Object.entries(capturas).find(([p]) => p.includes(`/${projeto.slug}-${device}.`))?.[1]
  const [ref, seen] = useInView<HTMLDivElement>('300px')
  const [scale, setScale] = useState(0)
  const [blocked, setBlocked] = useState(false)
  const frame = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    const el = ref.current!
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / w))
    ro.observe(el)
    const onViolation = (e: SecurityPolicyViolationEvent) =>
      e.violatedDirective.startsWith('frame-src') && setBlocked(true)
    document.addEventListener('securitypolicyviolation', onViolation)
    return () => { ro.disconnect(); document.removeEventListener('securitypolicyviolation', onViolation) }
  }, [ref, w])

  return (
    <div ref={ref} className="relative w-full overflow-hidden bg-zinc-900" style={{ aspectRatio: `${w} / ${h}` }}>
      {captura ? (
        <img src={captura} alt={`Tela do site ${projeto.nome} no ${device === 'desktop' ? 'computador' : 'celular'}`}
          width={w} height={h} loading="lazy" decoding="async" className="size-full object-cover object-top" />
      ) : (
        <>
          <div className="absolute inset-0 grid place-content-center gap-1 p-3 text-center">
            <span className={device === 'desktop' ? 'text-lg font-bold sm:text-2xl' : 'text-[11px] font-bold'}>{projeto.nome}</span>
            <span className={device === 'desktop' ? 'text-xs text-mute sm:text-sm' : 'hidden'}>{projeto.url.replace('https://', '')}</span>
          </div>
          {seen && scale > 0 && !blocked && (
            <iframe ref={frame} src={projeto.url} title={`Prévia do site ${projeto.nome}`} tabIndex={-1} aria-hidden
              loading="lazy" scrolling="no" sandbox="allow-scripts allow-same-origin"
              className="pointer-events-none absolute left-0 top-0 origin-top-left border-0"
              style={{ width: w, height: h, transform: `scale(${scale})` }} />
          )}
        </>
      )}
    </div>
  )
}
