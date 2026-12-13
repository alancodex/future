import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import logo from '../assets/logo.webp'
import { NAV } from '../content'

export function Header() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const [active, setActive] = useState('inicio')

  useEffect(() => {
    const onScroll = () => {
      setSolid(window.scrollY > 16)
      const current = [...NAV].reverse().find(({ id }) => {
        const el = document.getElementById(id)
        return el && el.getBoundingClientRect().top <= window.innerHeight * 0.35
      })
      setActive(current?.id ?? 'inicio')
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${solid || open ? 'border-white/10 bg-ink/75 backdrop-blur-xl' : 'border-transparent'}`}>
      <div className="wrap flex h-18 items-center justify-between gap-4">
        <a href="#inicio" onClick={() => setOpen(false)} aria-label="Future, ir para o início">
          <img src={logo} alt="Future" width={116} height={40} className="h-8 w-auto sm:h-9" />
        </a>
        <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
          {NAV.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}
              className={`text-sm font-medium transition-colors hover:text-white ${active === id ? 'text-white' : 'text-mute'}`}>{label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#contato" className="btn-primary !min-h-10 !px-5 max-sm:hidden">Solicitar orçamento</a>
          <button type="button" className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/15 lg:hidden"
            aria-expanded={open} aria-controls="menu" aria-label={open ? 'Fechar menu' : 'Abrir menu'} onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="menu" aria-label="Menu" className="wrap flex h-[calc(100dvh-4.5rem)] flex-col gap-1 overflow-y-auto bg-ink pb-8 pt-4 lg:hidden">
          {NAV.map(({ id, label }) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="border-b border-white/10 py-4 text-2xl font-semibold">{label}</a>
          ))}
          <a href="#contato" onClick={() => setOpen(false)} className="btn-primary mt-6">Solicitar orçamento</a>
        </nav>
      )}
    </header>
  )
}
