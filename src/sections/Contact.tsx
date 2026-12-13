import { ArrowRight, Copy, MessageCircle } from 'lucide-react'
import { useRef, useState, type FormEvent } from 'react'
import mark from '../assets/mark.webp'
import { CONTATO, whatsappUrl } from '../config'
import { SERVICOS } from '../content'

export function Contact() {
  const nome = useRef<HTMLInputElement>(null)
  const form = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [link, setLink] = useState('')

  const irParaFormulario = () => {
    form.current?.scrollIntoView({ block: 'center' })
    nome.current?.focus({ preventScroll: true })
  }

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const texto = `Olá, Future! Meu nome é ${d.get('nome')}.\nNegócio: ${d.get('negocio')}\nPreciso de: ${d.get('servico')}\n${d.get('detalhes') || ''}`.trim()
    if (CONTATO.whatsapp) {
      window.open(whatsappUrl(texto), '_blank', 'noopener')
      setLink(whatsappUrl(texto))
      setStatus('Sua mensagem está pronta.')
      return
    }
    if (CONTATO.email) {
      window.location.href = `mailto:${CONTATO.email}?subject=Orçamento&body=${encodeURIComponent(texto)}`
      setStatus('Abrimos seu e-mail com a mensagem pronta.')
      return
    }
    setMensagem(texto)
    try {
      await navigator.clipboard.writeText(texto)
      setStatus('Mensagem copiada. Envie para a Future no canal em que vocês já conversam.')
    } catch {
      setStatus('Selecione a mensagem abaixo, copie e envie para a Future.')
    }
  }

  const temCanal = CONTATO.whatsapp || CONTATO.email

  return (
    <section id="contato" className="relative isolate overflow-hidden border-t border-white/10 py-24 lg:py-36">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_20%_10%,rgb(128_0_255/.3),transparent_70%),radial-gradient(40%_45%_at_100%_100%,rgb(128_0_255/.22),transparent_70%)]" />
      <div aria-hidden className="arc -right-[18rem] -top-[30rem] size-[46rem]" />
      <img aria-hidden src={mark} alt="" loading="lazy" className="absolute -bottom-10 -left-16 -z-10 w-96 opacity-10" />

      <div className="wrap grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="text-5xl font-extrabold leading-[1.03] sm:text-6xl lg:text-7xl">Seu próximo passo começa na internet.</h2>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-zinc-300">
            Vamos transformar sua ideia em uma presença digital profissional? Conte com a Future para dar vida ao seu próximo projeto.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={irParaFormulario} className="btn-primary">Começar meu projeto <ArrowRight size={16} /></button>
            {CONTATO.whatsapp ? (
              <a href={whatsappUrl('Olá, Future! Quero conversar sobre um projeto.')} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <MessageCircle size={16} /> Falar pelo WhatsApp
              </a>
            ) : (
              <button type="button" className="btn-ghost" onClick={() => { irParaFormulario(); setStatus('O WhatsApp da Future ainda não foi cadastrado. Preencha o formulário para montar sua mensagem.') }}>
                <MessageCircle size={16} /> Falar pelo WhatsApp
              </button>
            )}
          </div>
        </div>

        <form ref={form} onSubmit={enviar} className="space-y-4 rounded-3xl border border-white/12 bg-ink/60 p-6 backdrop-blur-xl sm:p-9">
          <h3 className="text-2xl font-bold">Solicitar orçamento</h3>
          <label className="block text-sm font-medium">Seu nome
            <input ref={nome} name="nome" required autoComplete="name" className="field mt-2" />
          </label>
          <label className="block text-sm font-medium">Seu negócio
            <input name="negocio" required autoComplete="organization" placeholder="Ex.: barbearia, loja, clínica" className="field mt-2" />
          </label>
          <label className="block text-sm font-medium">Do que você precisa?
            <select name="servico" className="field mt-2 [&>option]:bg-ink">
              {SERVICOS.map(s => <option key={s.titulo}>{s.titulo}</option>)}
              <option>Ainda não sei</option>
            </select>
          </label>
          <label className="block text-sm font-medium">Conte um pouco da ideia (opcional)
            <textarea name="detalhes" rows={3} className="field mt-2 resize-y" />
          </label>
          <button type="submit" className="btn-primary w-full">
            {CONTATO.whatsapp ? <>Enviar pelo WhatsApp <ArrowRight size={16} /></> : CONTATO.email ? 'Enviar por e-mail' : <><Copy size={16} /> Copiar mensagem</>}
          </button>
          <p role="status" className="text-sm text-lilac empty:hidden">{status}</p>
          {link && (
            <a href={link} target="_blank" rel="noopener noreferrer" className="btn-ghost w-full">Não abriu? Abrir o WhatsApp</a>
          )}
          {!temCanal && mensagem && <textarea readOnly aria-label="Sua mensagem" value={mensagem} rows={5} className="field text-sm" />}
        </form>
      </div>
    </section>
  )
}
