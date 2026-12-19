import { AppWindow, Megaphone, MousePointerClick, PanelsTopLeft, PenTool } from 'lucide-react'

export const NAV = [
  { id: 'inicio', label: 'Início' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'portfolio', label: 'Portfólio' },
  { id: 'sobre', label: 'Sobre nós' },
  { id: 'contato', label: 'Contato' },
]

export const SERVICOS = [
  { icon: PanelsTopLeft, titulo: 'Criação de Sites', texto: 'Sites institucionais personalizados, modernos e responsivos para apresentar sua empresa profissionalmente.' },
  { icon: MousePointerClick, titulo: 'Landing Pages', texto: 'Páginas estratégicas desenvolvidas para apresentar produtos, serviços e converter visitantes em clientes.' },
  { icon: AppWindow, titulo: 'Sistemas e Aplicações Web', texto: 'Soluções digitais personalizadas para otimizar processos e facilitar a gestão de negócios.' },
  { icon: Megaphone, titulo: 'Impulsionamento Digital', texto: 'Anúncios no Instagram e no Google para mostrar seu negócio a quem está procurando o que você oferece.' },
  { icon: PenTool, titulo: 'Experiência e Design', texto: 'Interfaces intuitivas, identidade visual digital e experiências pensadas para seus clientes.' },
]

export const PROJETOS = [
  {
    slug: 'pitstop',
    nome: 'Pitstop Lava Jato',
    url: 'https://pitstop-gilt.vercel.app',
    categoria: 'Site para serviços automotivos e agendamento online',
    descricao: 'Uma experiência digital para facilitar o agendamento de serviços automotivos. O projeto permite que clientes escolham seus veículos, serviços, datas e horários, encaminhando a solicitação diretamente pelo WhatsApp.',
    funcoes: ['Interface responsiva', 'Agendamento de lavagens', 'Seleção de veículos e serviços', 'Escolha de datas e horários', 'Integração com WhatsApp', 'Apresentação de serviços e preços'],
  },
  {
    slug: 'recitransfer',
    nome: 'Recitransfer',
    url: 'https://recitransfer.vercel.app',
    categoria: 'Site institucional de transporte e turismo',
    descricao: 'Uma plataforma institucional para uma empresa de transporte e turismo em Pernambuco e Alagoas. O site apresenta serviços de transfers privativos e compartilhados, passeios turísticos e destinos paradisíacos da região.',
    funcoes: ['Apresentação institucional', 'Catálogo de serviços', 'Catálogo de passeios turísticos', 'Apresentação de destinos', 'Informações sobre transfers e trajetos', 'Galeria de imagens', 'Integração com WhatsApp'],
  },
]

export type Projeto = (typeof PROJETOS)[number]
