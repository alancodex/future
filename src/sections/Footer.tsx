import logo from '../assets/logo.webp'
import { CONTATO, whatsappUrl } from '../config'
import { NAV, PROJETOS, SERVICOS } from '../content'

const link = 'text-mute transition-colors hover:text-white'

export function Footer() {
  const contatos = [
    CONTATO.whatsapp && ['WhatsApp', whatsappUrl('Olá, Future!')],
    CONTATO.email && ['E-mail', `mailto:${CONTATO.email}`],
    CONTATO.instagram && ['Instagram', CONTATO.instagram],
    CONTATO.linkedin && ['LinkedIn', CONTATO.linkedin],
  ].filter(Boolean) as string[][]

  return (
    <footer className="border-t border-white/10 pb-8 pt-16">
      <div className="wrap grid gap-10 text-sm sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.3fr_1fr_1fr]">
        <div>
          <img src={logo} alt="Future" width={130} height={45} loading="lazy" className="h-10 w-auto" />
          <p className="mt-5 max-w-xs leading-relaxed text-mute">Sites e soluções digitais para pequenos negócios, empresas locais e empreendedores. Seu negócio online, de um jeito fácil.</p>
        </div>
        <nav aria-label="Rodapé">
          <h2 className="mb-4 font-semibold tracking-normal">Navegação</h2>
          <ul className="space-y-2.5">{NAV.map(n => <li key={n.id}><a className={link} href={`#${n.id}`}>{n.label}</a></li>)}</ul>
        </nav>
        <div>
          <h2 className="mb-4 font-semibold tracking-normal">Serviços</h2>
          <ul className="space-y-2.5">{SERVICOS.map(s => <li key={s.titulo}><a className={link} href="#servicos">{s.titulo}</a></li>)}</ul>
        </div>
        <div>
          <h2 className="mb-4 font-semibold tracking-normal">Portfólio</h2>
          <ul className="space-y-2.5">{PROJETOS.map(p => <li key={p.slug}><a className={link} href={p.url} target="_blank" rel="noopener noreferrer">{p.nome}</a></li>)}</ul>
        </div>
        <div>
          <h2 className="mb-4 font-semibold tracking-normal">Contato</h2>
          <ul className="space-y-2.5">
            <li><a className={link} href="#contato">Solicitar orçamento</a></li>
            {contatos.map(([n, u]) => <li key={n}><a className={link} href={u} target="_blank" rel="noopener noreferrer">{n}</a></li>)}
          </ul>
        </div>
      </div>
      <p className="wrap mt-14 text-xs text-mute">© 2026 Future. Todos os direitos reservados.</p>
    </footer>
  )
}
