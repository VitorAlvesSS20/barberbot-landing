import { useState, useEffect } from 'react'
import {Scissors,ArrowUpRight,ArrowRight,MessageCircle,CalendarCheck,Mic,Users,ShieldCheck,Headphones,Clock,Menu,X,Check,UserRound,Instagram,ChevronDown,ChartNoAxesColumn,Play,Smartphone} from 'lucide-react'
import {config} from './config'
import s from './App.module.css'
const premiumOffer = true

interface Plan {
  id: string
  title: string
  description: string
  monthly: number
  setup: number
  contacts: number
  audios: number
  features: readonly string[]
  promotion?: { monthly: number; months: number }
}

const common = ['Atendimento por texto', 'Agenda própria e reservas com confirmação', 'Cancelamento e remarcação', 'Controle humano', 'Hospedagem e manutenção contratadas'] as const
const professional = [...common, 'Transcrição de mensagens de voz'] as const
const plans: readonly Plan[] = [
  { id: 'essencial', title: 'Essencial', description: 'Para começar a automatizar', monthly: 127, setup: 247, contacts: 300, audios: 0, features: common },
  { id: 'profissional', title: 'Profissional', description: 'Para maior volume de atendimento', monthly: 197, setup: 347, contacts: 500, audios: 200, features: professional },
  { id: 'premium', title: 'Premium', description: 'Para operações de maior volume', monthly: 297, setup: 497, contacts: 1000, audios: 500, features: [...professional, 'Relatório mensal sob demanda'], promotion: { monthly: 247, months: 3 } }
]
const money = (value: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(value)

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
          const offer = premiumOffer ? plan.promotion : undefined
          return (
            <article key={plan.id} className={offer ? s.featuredPlan : undefined}>
              <small className={offer ? `${s.planLabel} ${s.offerBadge}` : s.planLabel}>{offer ? 'Oferta de lançamento' : plan.description}</small>
              <h3>{plan.title}</h3>
              <div className={s.priceDetails}>
                {offer && <del>{money(plan.monthly)}/mês</del>}
                <div className={s.price}>{money(offer?.monthly ?? plan.monthly)}<span>/mês</span></div>
                {offer && <small>Por {offer.months} meses. Depois, {money(plan.monthly)}/mês.</small>}
                {offer && <strong>Economize {money((plan.monthly - offer.monthly) * offer.months)}</strong>}
              </div>
              <p className={s.setupNotice}>Implantação: {money(plan.setup)} (pagamento único)</p>
              <ul>
                {[...plan.features, `${plan.contacts.toLocaleString('pt-BR')} contatos únicos/mês`, plan.audios ? `${plan.audios} transcrições de áudio/mês` : 'Sem transcrição de áudio'].map(feature => <li key={feature}><Check size={17} aria-hidden="true"/>{feature}</li>)}
              </ul>
              <button type="button" className={s.primary} onClick={() => onContact(`Plano ${plan.title}`)}>{config.commercialReady ? 'Escolher plano' : 'Consultar plano'}<ArrowUpRight size={18}/></button>
            </article>
          )
        })}
      </div>
      <p className={s.pricingNote}>Cada número de cliente é contabilizado uma vez por mês. Ao atingir o limite, novos contatos deixam de receber atendimento automático; ao atingir o limite de áudio, o cliente deve enviar texto. A automação depende de assinatura válida. Condições de hospedagem, suporte e promoção serão confirmadas na contratação.</p>
    </section>
  )
}
const features = [
  {icon:MessageCircle,title:'Atendimento inteligente',text:'Respostas sobre serviços, preços e horários, inclusive fora do expediente, enquanto o sistema estiver disponível.'},
  {icon:Mic,title:'Mensagens de áudio',text:'Transcrição de mensagens de voz nos planos Profissional e Premium, dentro do limite contratado.'},
  {icon:CalendarCheck,title:'Agenda própria',text:'Consulta vagas, registra reservas após confirmação e permite cancelar ou remarcar.'},
  {icon:Users,title:'Capacidade de atendimento',text:'Uma agenda centralizada com duração por serviço, expediente e capacidade simultânea configurável.'},
  {icon:UserRound,title:'Controle humano',text:'Assuma uma conversa e retome a automação quando desejar.'},
  {icon:Smartphone,title:'Controle pelo WhatsApp',text:'Todo o controle da operação é feito pelo WhatsApp: reservas, preços, horários e atendimento humano.'},
  {icon:ChartNoAxesColumn,title:'Relatório mensal',text:'Consulte reservas ativas e receita prevista pelo WhatsApp no plano Premium.'},
  {icon:ShieldCheck,title:'Controle de reservas',text:'Validação de disponibilidade e confirmação antes de registrar reservas.'},
  {icon:Headphones,title:'Suporte próximo',text:'Configuração e acompanhamento conforme as condições contratadas.'}
]
const faqs = [
  ['Preciso trocar meu número?','Não necessariamente. A compatibilidade e os riscos do número comercial serão avaliados antes da conexão.'],
  ['Posso assumir o atendimento?','Sim. O proprietário pode assumir uma conversa e enviar um comando para retomar a automação. O funcionamento é validado na implantação.'],
  ['O BarberBot entende áudio?','Nos planos Profissional e Premium, o sistema transcreve mensagens de voz e responde por texto, dentro dos limites mensais.'],
  ['Existe risco de bloqueio?','Sim. A versão atual utiliza uma integração não oficial com o WhatsApp. Os controles de envio não eliminam o risco de restrição ou suspensão.'],
  ['Como funciona a instalação?','Coletamos serviços, preços, duração, expediente e capacidade simultânea, conectamos o WhatsApp e realizamos testes antes da ativação.'],
  ['Como são contados os limites?','Cada número de cliente é contabilizado uma vez por mês. As transcrições de áudio possuem limite separado.'],
  ['Posso cancelar?','Sim, de acordo com as condições estabelecidas na proposta e no contrato.']
]
function App(){const [menu,setMenu]=useState(false);const [photo,setPhoto]=useState(true);const [notice,setNotice]=useState(false);useEffect(()=>{if(!notice)return;const handleKeyDown=(event:KeyboardEvent)=>{if(event.key==='Escape')setNotice(false)};window.addEventListener('keydown',handleKeyDown);return()=>window.removeEventListener('keydown',handleKeyDown)},[notice]);function contact(plan='demonstração'){if(!/^\d{10,15}$/.test(config.whatsapp)){setNotice(true);return}window.open(`https://wa.me/${config.whatsapp}?text=${encodeURIComponent(`Olá! Conheci o BarberBot e tenho interesse em ${plan}. Podemos conversar?`)}`,'_blank','noopener,noreferrer')};return <><header className={s.header}><div className={s.nav}><a href="#inicio" className={s.brand}><img src="/favicon.png" alt=""/>Barber<b>Bot</b></a><button className={s.menuButton} aria-label="Menu" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button><nav className={menu?s.open:''}>{[['Demonstração','demo'],['Funcionalidades','recursos'],['Investimento','precos'],['Sobre','sobre']].map(([t,id])=><a key={id} href={`#${id}`} onClick={()=>setMenu(false)}>{t}</a>)}<button className={s.navCta} onClick={()=>contact()}>Fale comigo <ArrowUpRight size={16}/></button></nav></div></header><main id="inicio"><section className={s.hero}><div className={s.heroInner}><div><span className={s.kicker}>AUTOMAÇÃO PARA BARBEARIAS</span><h1>Mais tempo para cortar.<br/><em>Menos tempo no celular.</em></h1><p>Conheça o assistente inteligente que transforma conversas no WhatsApp em atendimentos e agendamentos, enquanto você cuida do seu trabalho.</p><div className={s.actions}><a className={s.primary} href="#demo">Ver demonstração <ArrowRight size={19}/></a><button className={s.secondary} onClick={()=>contact()}>Falar no WhatsApp <ArrowUpRight size={18}/></button></div><div className={s.heroMeta}><span><Check size={15}/> Sem painel complicado</span><span><Check size={15}/> Suporte personalizado</span></div>{!config.commercialReady&&<small className={s.pilot}></small>}</div><div className={s.heroVisual}><div className={s.visualTop}><span>BARBERBOT / ATENDIMENTO</span><img src="/favicon.png" alt="" width={32} height={32}/></div><div className={s.visualChat}><span className={s.visualLabel}><MessageCircle size={17}/> WhatsApp · exemplo</span><p>Opa! Tem horário amanhã pra corte?</p><p>Olá! Temos às 10h, 14h e 16h. Qual horário você prefere?</p><p>Às 14h, por favor! Sou o Alex.</p><p>Alex, corte amanhã às 14h. Responda SIM para confirmar.</p><p>SIM</p></div><div className={s.visualBooking}><CalendarCheck size={32}/><div><strong>Agendamento confirmado</strong><small>Corte · Amanhã, 14h</small></div><Check size={20}/></div><div className={s.visualFoot}>MENOS INTERRUPÇÕES. MAIS FOCO.</div></div></div></section><div className={s.strip}><span><Clock/> Atendimento contínuo*</span><span><Mic/> Áudio conforme o plano</span><span><CalendarCheck/> Agenda própria</span><span><Smartphone/> Controle pelo WhatsApp</span></div><section className={s.section}><div className={s.split}><div><span className={s.kicker}>O PROBLEMA</span><h2>Seu cliente não precisa esperar o próximo corte acabar.</h2></div><p>Mensagens acumuladas, perguntas repetidas e horários anotados em lugares diferentes ocupam seu tempo. O BarberBot foi pensado para simplificar essa rotina, sem tirar de você o controle do atendimento.</p></div></section><section id="demo" className={`${s.section} ${s.demoSection}`}><div className={s.heading}><span className={s.kicker}>EXPERIMENTE</span><h2>Veja como funciona na prática.</h2></div>{config.demoVideo&&<div className={s.video}><h3><Play size={22}/> {config.demoVideoReal ? 'Demonstração real do produto' : 'Vídeo ilustrativo do atendimento'}</h3><video controls playsInline preload="metadata" src={config.demoVideo}/>{!config.demoVideoReal && <p>Simulação audiovisual. Não representa uma conexão real com WhatsApp ou ao banco de reservas.</p>}</div>}</section><section className={s.section}><div className={s.heading}><span className={s.kicker}>SIMPLES ASSIM</span><h2>Três passos. Uma rotina mais leve.</h2></div><div className={s.steps}>{[{icon:MessageCircle,t:'O cliente chama',d:'Envia uma mensagem pelo WhatsApp (ou áudio nos planos compatíveis).'},{icon:Scissors,t:'O BarberBot atende',d:'Responde dúvidas e consulta os horários disponíveis.'},{icon:CalendarCheck,t:'A agenda é atualizada',d:'Após a confirmação, registra o horário escolhido.'}].map((v,i)=><article key={v.t}><span>0{i+1}</span><v.icon size={32}/><h3>{v.t}</h3><p>{v.d}</p></article>)}</div></section><section id="recursos" className={`${s.section} ${s.dark}`}><div className={s.heading}><span className={s.kicker}>RECURSOS DO PRODUTO</span><h2>Feito para a rotina da sua barbearia.</h2><p>Recursos para organizar o atendimento e reduzir interrupções na sua rotina.</p></div><div className={s.features}>{features.map(f=><article key={f.title}><f.icon size={25}/><h3>{f.title}</h3><p>{f.text}</p></article>)}</div></section><Pricing onContact={contact}/><section id="sobre" className={s.section}><div className={s.about}><div className={s.portrait}>{photo?<img src={config.founderPhoto} alt={`Foto de ${config.founder}`} onError={()=>setPhoto(false)}/>:<div><UserRound size={70}/><span>{config.founder}</span></div>}</div><div><span className={s.kicker}>QUEM ESTÁ POR TRÁS</span><h2>Tecnologia com atendimento próximo.</h2><h3>{config.founder}</h3><p>Estudante de Análise e Desenvolvimento de Sistemas no IFCE e profissional de testes e qualidade de software. Essa experiência orienta cada etapa do BarberBot: um produto desenvolvido com foco em qualidade, validação e melhoria contínua.</p><button className={s.textButton} onClick={()=>contact()}>Vamos conversar <ArrowUpRight size={18}/></button></div></div></section><section className={s.section} id="faq"><div className={s.faq}><div><span className={s.kicker}>DÚVIDAS FREQUENTES</span><h2>Antes de começar.</h2><p>Transparência sobre o funcionamento e as condições do serviço.</p></div><div>{faqs.map(([q,a])=><details key={q}><summary>{q}<ChevronDown size={19}/></summary><p>{a}</p></details>)}</div></div></section><section className={s.final}><img src="/favicon.png" alt="" width={52} height={52}/><h2>O próximo horário pode começar com uma mensagem.</h2><p>Conheça o BarberBot e descubra como ele pode se adaptar à sua barbearia.</p><button className={s.primary} onClick={()=>contact()}>Conversar pelo WhatsApp <ArrowUpRight size={20}/></button></section></main><footer className={s.footer}><div><a href="#inicio" className={s.brand}><img src="/favicon.png" alt=""/>Barber<b>Bot</b></a><p>Canindé · Ceará · Brasil</p></div><div><a href="#faq">Perguntas frequentes</a><a href="#precos">Investimento</a><a href="/privacidade.html">Política de privacidade</a><a href="/termos.html">Termos de uso</a>{config.instagram&&<a href={config.instagram} target="_blank" rel="noreferrer"><Instagram size={17}/> Instagram</a>}{config.email&&<a href={`mailto:${config.email}`}>Contato por e-mail</a>}</div><small>© {new Date().getFullYear()} BarberBot. *Disponibilidade sujeita às integrações e à infraestrutura. WhatsApp é uma marca de terceiros; não há afiliação oficial.</small></footer><button className={s.floating} aria-label="Conversar pelo WhatsApp" onClick={()=>contact()}><MessageCircle size={25}/></button>{notice&&<div className={s.overlay} onClick={()=>setNotice(false)}><div role="dialog" aria-modal="true" aria-label="Contato indisponível" className={s.modal} onClick={e=>e.stopPropagation()}><button autoFocus aria-label="Fechar" onClick={()=>setNotice(false)}><X/></button><h3>Contato em configuração</h3><p>O número comercial ainda não foi cadastrado. Enquanto isso, você pode conhecer a demonstração ilustrativa.</p><a className={s.primary} href="#demo" onClick={()=>setNotice(false)}>Ver demonstração</a></div></div>}</>}
export default App
