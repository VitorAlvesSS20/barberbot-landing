import { useState, useEffect } from 'react'
import {Scissors,ArrowUpRight,ArrowRight,MessageCircle,CalendarCheck,Mic,Clock,Menu,X,Check,UserRound,Instagram,ChevronDown,ChartNoAxesColumn,Play,Smartphone} from 'lucide-react'
import {config} from './config'
import s from './App.module.css'

interface Plan {
  id: string
  title: string
  description: string
  monthly: number
  setup: number
  contacts: number
  audios: number
  simultaneous: number
  features: readonly string[]
}

const common = ['Atendimento por texto e áudio', 'Agenda própria por profissional', 'Agendamento de múltiplos serviços', 'Cancelamento e remarcação', 'Controle humano', 'Assistente administrativo por texto e áudio', 'Avisos de alterações de reservas', 'Estatísticas básicas'] as const
const professional = [...common, 'Lembretes automáticos', 'Estatísticas detalhadas', 'Relatórios em imagem'] as const
const plans: readonly Plan[] = [
  { id: 'essencial', title: 'Essencial', description: 'O essencial para atender e organizar', monthly: 149.9, setup: 299.9, contacts: 300, audios: 100, simultaneous: 2, features: common },
  { id: 'profissional', title: 'Profissional', description: 'Mais recursos para uma rotina movimentada', monthly: 249.9, setup: 499.9, contacts: 800, audios: 400, simultaneous: 5, features: professional },
  { id: 'premium', title: 'Premium', description: 'Recursos completos para sua operação', monthly: 399.9, setup: 599.9, contacts: 2000, audios: 1000, simultaneous: 15, features: [...professional, 'Lembretes personalizados'] }
]
const money = (value: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)

interface PricingProps { onContact: (plan: string) => void }

function Pricing({ onContact }: PricingProps) {
  return (
    <section id="precos" className={`${s.section} ${s.pricing}`}>
      <div className={s.heading}>
        <span className={s.kicker}>INVESTIMENTO</span>
        <h2>O plano certo para sua barbearia.</h2>
        <p>Escolha de acordo com o volume de atendimento da sua barbearia.</p>
      </div>
      <div className={s.plans}>
        {plans.map(plan => {
          return (
            <article key={plan.id}>
              <small className={s.planLabel}>{plan.description}</small>
              <h3>{plan.title}</h3>
              <div className={s.priceDetails}>
                <div className={s.price}>{money(plan.monthly)}<span>/mês</span></div>
              </div>
              <p className={s.setupNotice}>Implantação: {money(plan.setup)} (pagamento único; inclui os primeiros 30 dias)</p>
              <ul>
                {[...plan.features, `${plan.contacts.toLocaleString('pt-BR')} contatos por ciclo de assinatura`, `${plan.audios.toLocaleString('pt-BR')} áudios por ciclo de assinatura`, `Até ${plan.simultaneous} profissionais e atendimentos simultâneos`].map(feature => <li key={feature}><Check size={17} aria-hidden="true"/>{feature}</li>)}
              </ul>
              <button type="button" className={s.primary} onClick={() => onContact(`Plano ${plan.title}`)}>{config.commercialReady ? 'Escolher plano' : 'Consultar plano'}<ArrowUpRight size={18}/></button>
            </article>
          )
        })}
      </div>
      <p className={s.pricingNote}>A primeira mensalidade é cobrada 30 dias após a ativação. Os limites de contatos e áudios são renovados a cada ciclo de assinatura. Os lembretes dependem de autorização e configuração. O BarberBot oferece agendas individuais, sem gestão financeira, folha de pagamento, comissões ou campanhas em massa. Não depende do Google Calendar.</p>
    </section>
  )
}
const features = [
  {icon:MessageCircle,title:'Atender',text:'Responde por texto e áudio sobre serviços, preços, horários, endereço, promoções e formas de pagamento cadastradas, com controle humano.'},
  {icon:CalendarCheck,title:'Agendar',text:'Agenda própria para múltiplos serviços, com cancelamento e remarcação.'},
  {icon:UserRound,title:'Organizar profissionais',text:'Agendas individuais, horários próprios, serviços por profissional e consultas de disponibilidade.'},
  {icon:Smartphone,title:'Administrar',text:'O proprietário autorizado pode consultar agendas, criar, cancelar e remarcar reservas, bloquear horários e alterar preços e expediente por texto ou áudio.'},
  {icon:Clock,title:'Notificar',text:'Avisos de alterações administrativas de reservas. Lembretes automáticos no Profissional e Premium, quando autorizados e configurados, com personalização no Premium.'},
  {icon:ChartNoAxesColumn,title:'Informar',text:'Estatísticas básicas em todos os planos. Profissional e Premium incluem estatísticas detalhadas e relatórios em imagem.'}
]
const faqs = [
  ['Preciso trocar meu número?','Não necessariamente. A compatibilidade e os riscos do número comercial serão avaliados antes da conexão.'],
  ['Posso assumir o atendimento?','Sim. Todos os planos permitem controle humano e administração pelo WhatsApp.'],
  ['O BarberBot atende por áudio?','Sim. Todos os planos incluem atendimento por texto e áudio, conforme os limites por ciclo do plano.'],
  ['O BarberBot substitui uma agenda ou gestão financeira?','Possui agendas individuais por profissional e não depende do Google Calendar. Não oferece gestão financeira, folha de pagamento, comissões ou campanhas em massa.'],
  ['Como administro minha barbearia?','O proprietário autorizado pode consultar agendas, criar, cancelar e remarcar reservas, bloquear horários e alterar preços e expediente pelo WhatsApp, com confirmação das operações que exigem autorização. O acesso administrativo é restrito à própria barbearia.'],
  ['O BarberBot recebe pagamentos?','Não. Informa as formas de pagamento cadastradas. Não cobra, recebe nem confirma pagamentos dos clientes.'],
  ['Existe risco de bloqueio?','Sim. A versão atual utiliza uma integração não oficial com o WhatsApp. Os controles de envio não eliminam o risco de restrição ou suspensão.'],
  ['Como funciona a instalação?','Na implantação, configuramos serviços, profissionais, horários e a conexão com o WhatsApp. Validamos o atendimento antes da ativação. Os primeiros 30 dias estão incluídos na implantação.']
]
function App(){const [menu,setMenu]=useState(false);const [photo,setPhoto]=useState(true);const [notice,setNotice]=useState(false);useEffect(()=>{if(!notice)return;const handleKeyDown=(event:KeyboardEvent)=>{if(event.key==='Escape')setNotice(false)};window.addEventListener('keydown',handleKeyDown);return()=>window.removeEventListener('keydown',handleKeyDown)},[notice]);function contact(plan='demonstração'){if(!/^\d{10,15}$/.test(config.whatsapp)){setNotice(true);return}window.open(`https://wa.me/${config.whatsapp}?text=${encodeURIComponent(`Olá! Conheci o BarberBot e tenho interesse em ${plan}. Podemos conversar?`)}`,'_blank','noopener,noreferrer')};return <><header className={s.header}><div className={s.nav}><a href="#inicio" className={s.brand}><img src="/favicon.png" alt=""/>Barber<b>Bot</b></a><button type="button" className={s.menuButton} aria-label={menu ? "Fechar menu" : "Abrir menu"} aria-controls="main-navigation" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button><nav id="main-navigation" aria-label="Navegação principal" className={menu?s.open:''}>{[['Demonstração','demo'],['Funcionalidades','recursos'],['Investimento','precos'],['Sobre','sobre']].map(([t,id])=><a key={id} href={`#${id}`} onClick={()=>setMenu(false)}>{t}</a>)}<button type="button" className={s.navCta} onClick={()=>contact()}>Fale comigo <ArrowUpRight size={16}/></button></nav></div></header><main id="inicio"><section className={s.hero}><div className={s.heroInner}><div><span className={s.kicker}>AUTOMAÇÃO INTELIGENTE PARA BARBEARIAS</span><h1>Mais tempo para cortar.<br/><em>Menos tempo no celular.</em></h1><p>Seu assistente inteligente de atendimento e agendamentos pelo WhatsApp. Atenda clientes, organize agendas e administre sua barbearia por texto ou áudio.</p><div className={s.actions}><a className={s.primary} href="#demo">Ver demonstração <ArrowRight size={19}/></a><button type="button" className={s.secondary} onClick={()=>contact()}>Falar no WhatsApp <ArrowUpRight size={18}/></button></div><div className={s.heroMeta}><span><Check size={15}/> Sem painel complicado</span><span><Check size={15}/> Suporte personalizado</span></div></div><figure className={s.heroVisual}><img className={s.heroPhoto} src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1400&q=85" alt="Barbeiro atendendo um cliente em uma barbearia moderna, com iluminação quente." fetchPriority="high" decoding="async"/><ul className={s.heroCards} aria-label="Destaques do BarberBot"><li className={s.heroCard}><MessageCircle size={23} aria-hidden="true"/><span><strong>Atendimento inteligente</strong><small>Texto e áudio</small></span></li><li className={s.heroCard}><CalendarCheck size={23} aria-hidden="true"/><span><strong>Agenda automatizada</strong><small>Agendas por profissional</small></span></li><li className={s.heroCard}><UserRound size={23} aria-hidden="true"/><span><strong>Controle humano</strong><small>Você continua no comando.</small></span></li></ul></figure></div></section><div className={s.strip}><span><Clock/> Atendimento automatizado*</span><span><Mic/> Áudio conforme o plano</span><span><CalendarCheck/> Agenda própria</span><span><Smartphone/> Gestão pelo WhatsApp</span></div><section className={s.section}><div className={s.split}><div><span className={s.kicker}>O PROBLEMA</span><h2>Seu cliente não precisa esperar o próximo corte acabar.</h2></div><p>Mensagens acumuladas, perguntas repetidas e horários anotados em lugares diferentes ocupam seu tempo. O BarberBot foi pensado para simplificar essa rotina, sem tirar de você o controle do atendimento.</p></div></section><section id="demo" className={`${s.section} ${s.demoSection}`}><div className={s.heading}><span className={s.kicker}>EXPERIMENTE</span><h2>Veja como funciona na prática.</h2></div>{config.demoVideo?<div className={s.video}><h3><Play size={22}/> {config.demoVideoReal ? 'Demonstração real do produto' : 'Vídeo ilustrativo do atendimento'}</h3><video controls playsInline preload="metadata" src={config.demoVideo}/>{!config.demoVideoReal && <p>Simulação audiovisual.</p>}</div>:<div className={s.heading}><p>Solicite uma demonstração personalizada do BarberBot.</p><button type="button" className={s.primary} onClick={()=>contact()}>Solicitar demonstração <ArrowUpRight size={18}/></button></div>}</section><section className={s.section}><div className={s.heading}><span className={s.kicker}>SIMPLES ASSIM</span><h2>Três passos. Uma rotina mais leve.</h2></div><div className={s.steps}>{[{icon:MessageCircle,t:'O cliente chama',d:'Envia uma mensagem pelo WhatsApp, por texto ou áudio.'},{icon:Scissors,t:'O BarberBot atende',d:'Responde dúvidas e consulta a disponibilidade dos profissionais.'},{icon:CalendarCheck,t:'A agenda é atualizada',d:'Registra a reserva e permite ao proprietário gerenciar os horários pelo WhatsApp.'}].map((v,i)=><article key={v.t}><span>0{i+1}</span><v.icon size={32}/><h3>{v.t}</h3><p>{v.d}</p></article>)}</div></section><section id="recursos" className={`${s.section} ${s.dark}`}><div className={s.heading}><span className={s.kicker}>RECURSOS DO PRODUTO</span><h2>Feito para a rotina da sua barbearia.</h2><p>Atendimento e gestão em um só assistente, sem complicar sua rotina.</p></div><div className={s.features}>{features.map(f=><article key={f.title}><f.icon size={25}/><h3>{f.title}</h3><p>{f.text}</p></article>)}</div></section><Pricing onContact={contact}/><section id="sobre" className={s.section}><div className={s.about}><div className={s.portrait}>{photo?<img src={config.founderPhoto} alt={`Foto de ${config.founder}`} onError={()=>setPhoto(false)}/>:<div><UserRound size={70}/><span>{config.founder}</span></div>}</div><div><span className={s.kicker}>QUEM ESTÁ POR TRÁS</span><h2>Tecnologia com atendimento próximo.</h2><h3>{config.founder}</h3><p>Estudante de Análise e Desenvolvimento de Sistemas no IFCE e profissional de testes e qualidade de software. Essa experiência orienta cada etapa do BarberBot: um produto desenvolvido com foco em qualidade, validação e melhoria contínua.</p><button type="button" className={s.textButton} onClick={()=>contact()}>Vamos conversar <ArrowUpRight size={18}/></button></div></div></section><section className={s.section} id="faq"><div className={s.faq}><div><span className={s.kicker}>DÚVIDAS FREQUENTES</span><h2>Antes de começar.</h2><p>Transparência sobre o funcionamento e as condições do serviço.</p></div><div>{faqs.map(([q,a])=><details key={q}><summary>{q}<ChevronDown size={19}/></summary><p>{a}</p></details>)}</div></div></section><section className={s.final}><img src="/favicon.png" alt="" width={52} height={52}/><h2>O próximo horário pode começar com uma mensagem.</h2><p>Conheça o BarberBot e simplifique o atendimento e a gestão da sua barbearia.</p><button type="button" className={s.primary} onClick={()=>contact()}>Conversar pelo WhatsApp <ArrowUpRight size={20}/></button></section></main><footer className={s.footer}><div><a href="#inicio" className={s.brand}><img src="/favicon.png" alt=""/>Barber<b>Bot</b></a><p>Canindé · Ceará · Brasil</p></div><div><a href="#faq">Perguntas frequentes</a><a href="#precos">Investimento</a><a href="/privacidade.html">Política de privacidade</a><a href="/termos.html">Termos de uso</a>{config.instagram&&<a href={config.instagram} target="_blank" rel="noreferrer"><Instagram size={17}/> Instagram</a>}{config.email&&<a href={`mailto:${config.email}`}>Contato por e-mail</a>}</div><small>© {new Date().getFullYear()} BarberBot. *Disponibilidade sujeita às integrações e à infraestrutura. WhatsApp é uma marca de terceiros; não há afiliação oficial.</small></footer><button type="button" className={s.floating} aria-label="Conversar pelo WhatsApp" onClick={()=>contact()}><MessageCircle size={25}/></button>{notice&&<div className={s.overlay} onClick={()=>setNotice(false)}><div role="dialog" aria-modal="true" aria-label="Contato indisponível" className={s.modal} onClick={e=>e.stopPropagation()}><button autoFocus aria-label="Fechar" onClick={()=>setNotice(false)}><X/></button><h3>Contato em configuração</h3><p>O número comercial ainda não foi cadastrado. Enquanto isso, consulte os recursos e as condições do serviço.</p><a className={s.primary} href="#demo" onClick={()=>setNotice(false)}>Ver demonstração</a></div></div>}</>}
export default App
