import { useEffect, useMemo, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import {
  ArrowDown,
  ArrowRight,
  Bath,
  BedDouble,
  CarFront,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  CookingPot,
  House,
  MapPin,
  Minus,
  Plus,
  Send,
  ShieldCheck,
  Snowflake,
  Sofa,
  Tv,
  UsersRound,
  Waves,
} from 'lucide-react'
import { createReservation, fetchRooms } from './lib/api'
import { initialRooms } from './data'
import type { ReservationPayload, ReservationReceipt, Room } from './types'

function localDateString(date = new Date()) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function prettyDate(value: string) {
  if (!value) return 'Escolha a data'
  return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })
    .format(new Date(`${value}T12:00:00`))
}

function RoomCard({
  room,
  selected,
  onChoose,
}: {
  room: Room
  selected: boolean
  onChoose: (room: Room) => void
}) {
  return (
    <article className={`room-card ${selected ? 'room-card-selected' : ''}`}>
      <div className={`room-illustration ${room.capacity ? 'room-illustration-known' : ''}`} aria-hidden="true">
        {room.capacity ? (
          <div className="bed-sketch">
            <div className="bed-pillows"><span /><span /></div>
            <div className="bed-frame"><span /><span /></div>
            <div className="bunk-mark">+ beliche</div>
          </div>
        ) : (
          <div className="room-number"><BedDouble size={27} strokeWidth={1.45} /><span>{room.floor === 'Térreo' ? 'T' : room.code.slice(-1)}</span></div>
        )}
        <span className="floor-tag">{room.floor}</span>
        {selected && <span className="selected-tag"><Check size={13} /> Preferência</span>}
      </div>
      <div className="room-card-content">
        <div className="room-title-row">
          <div>
            <p className="eyebrow room-eyebrow">{room.capacity ? 'DETALHES INFORMADOS' : 'DETALHES A CONFIRMAR'}</p>
            <h3>{room.name}</h3>
          </div>
          {room.airConditioned && <span className="ac-badge"><Snowflake size={14} /> Ar-condicionado</span>}
        </div>
        {room.capacity ? (
          <>
            <p className="room-beds">{room.bedDescription}</p>
            <p className="room-capacity"><UsersRound size={15} /> Até {room.capacity} pessoas</p>
          </>
        ) : (
          <p className="room-note">{room.detailNotice}</p>
        )}
        <button
          type="button"
          className={`room-select ${selected ? 'room-select-active' : ''}`}
          onClick={() => onChoose(room)}
          aria-pressed={selected}
        >
          {selected ? 'Preferência selecionada' : 'Quero este como preferência'}
          {selected ? <Check size={16} /> : <ArrowRight size={16} />}
        </button>
      </div>
    </article>
  )
}

export default function App() {
  const today = useMemo(() => localDateString(), [])
  const [rooms, setRooms] = useState<Room[]>(initialRooms)
  const [apiAvailable, setApiAvailable] = useState<boolean | null>(null)
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(2)
  const [selectedRoomId, setSelectedRoomId] = useState<number | null>(null)
  const [searchError, setSearchError] = useState('')
  const [formError, setFormError] = useState('')
  const [searchReady, setSearchReady] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [receipt, setReceipt] = useState<ReservationReceipt | null>(null)
  const [contact, setContact] = useState({ fullName: '', phone: '', email: '', arrivalTime: '', departureTime: '', notes: '' })
  const idempotencyRef = useRef<{ fingerprint: string; key: string } | null>(null)

  useEffect(() => {
    let active = true
    fetchRooms()
      .then((items) => {
        if (active && items.length === 6) {
          setRooms(items)
          setApiAvailable(true)
        }
      })
      .catch(() => {
        if (active) setApiAvailable(false)
      })
    return () => { active = false }
  }, [])

  const selectedRoom = rooms.find((room) => room.id === selectedRoomId) ?? null
  const groundFloor = rooms.filter((room) => room.floor === 'Térreo')
  const upperFloor = rooms.filter((room) => room.floor === 'Piso superior')

  function updateContact(field: keyof typeof contact, value: string) {
    setContact((current) => ({ ...current, [field]: value }))
  }

  function continueToRooms() {
    setSearchError('')
    if (!checkIn || !checkOut) {
      setSearchError('Informe as datas de chegada e saída para continuar.')
      return
    }
    if (checkOut <= checkIn) {
      setSearchError('A data de saída precisa ser posterior à data de chegada.')
      return
    }
    if (guests < 1 || guests > 16) {
      setSearchError('A casa recebe de 1 a 16 hóspedes.')
      return
    }
    setSearchReady(true)
    document.getElementById('quartos')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function chooseRoom(room: Room) {
    setSelectedRoomId(room.id)
    setFormError('')
    window.setTimeout(() => document.getElementById('pedido')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120)
  }

  async function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError('')
    if (!searchReady || !checkIn || !checkOut || checkOut <= checkIn) {
      setFormError('Volte à busca e confirme as datas de chegada e saída.')
      return
    }
    if (!selectedRoom) {
      setFormError('Escolha um quarto como sua preferência antes de enviar.')
      return
    }
    setIsSending(true)
    const payload: ReservationPayload = {
      fullName: contact.fullName.trim(),
      phone: contact.phone.trim(),
      ...(contact.email.trim() ? { email: contact.email.trim() } : {}),
      checkIn,
      checkOut,
      guests,
      arrivalTime: contact.arrivalTime,
      departureTime: contact.departureTime,
      preferredRoomId: selectedRoom.id,
      wholeHouse: true,
      ...(contact.notes.trim() ? { notes: contact.notes.trim() } : {}),
    }
    try {
      const fingerprint = JSON.stringify(payload)
      if (!idempotencyRef.current || idempotencyRef.current.fingerprint !== fingerprint) {
        idempotencyRef.current = { fingerprint, key: crypto.randomUUID() }
      }
      const result = await createReservation(payload, idempotencyRef.current.key)
      setReceipt(result)
      window.setTimeout(() => document.getElementById('pedido')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100)
    } catch (error) {
      setFormError(error instanceof Error ? error.message : 'Não foi possível enviar agora. Tente novamente.')
    } finally {
      setIsSending(false)
    }
  }

  return (
    <>
      <div className="announcement"><Waves size={14} /> <span>Um lugar para desacelerar no litoral sul da Bahia</span></div>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Casa Brisa, início">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 44 44" fill="none"><path d="M7 21.2 22 8l15 13.2v15.2H7V21.2Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/><path d="M16.5 36.2V24.5h11v11.7M6.5 29.1c2.4-1.6 4.3-1.6 6.7 0s4.3 1.6 6.7 0 4.3-1.6 6.7 0 4.3 1.6 6.7 0 4.3-1.6 6.7 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
          </span>
          <span className="brand-wordmark">casa <strong>brisa</strong><small>URUÇUCA · BAHIA</small></span>
        </a>
        <nav className="main-nav" aria-label="Navegação principal">
          <a href="#a-casa">A casa</a>
          <a href="#quartos">Quartos</a>
          <a href="#como-funciona">Como reservar</a>
        </nav>
        <a className="header-cta" href="#planejar">Planejar estadia <ArrowRight size={16} /></a>
      </header>

      <main>
        <section className="hero" id="inicio">
          <img className="hero-image" src="/images/costa-baiana.jpg" alt="Paisagem costeira tropical ilustrativa, com mar e vegetação verde" />
          <div className="hero-wash" />
          <div className="hero-inner">
            <div className="hero-copy">
              <span className="hero-kicker"><span className="kicker-dot" /> CASA DE PRAIA · URUÇUCA, BAHIA</span>
              <h1>O tempo fica<br />mais leve por aqui<span>.</span></h1>
              <p>Uma casa de praia para reunir quem você gosta e respirar outros ares no litoral sul da Bahia.</p>
              <a className="hero-link" href="#a-casa">Conheça a casa <ArrowDown size={16} /></a>
            </div>
            <div className="booking-card" id="planejar">
              <div className="booking-heading">
                <span className="booking-icon"><CalendarDays size={18} /></span>
                <div><p className="eyebrow">SUA ESTADIA</p><h2>Vamos escolher as datas?</h2></div>
              </div>
              <div className="date-fields">
                <label className="field">
                  <span>Check-in</span>
                  <input type="date" min={today} value={checkIn} onChange={(event) => setCheckIn(event.target.value)} required aria-label="Data de check-in" />
                </label>
                <label className="field">
                  <span>Check-out</span>
                  <input type="date" min={checkIn || today} value={checkOut} onChange={(event) => setCheckOut(event.target.value)} required aria-label="Data de check-out" />
                </label>
              </div>
              <div className="guest-row">
                <div className="guest-label"><UsersRound size={18} /><span><strong>Hóspedes</strong><small>Até 16 pessoas na casa</small></span></div>
                <div className="stepper" aria-label="Quantidade de hóspedes">
                  <button type="button" aria-label="Diminuir hóspedes" disabled={guests <= 1} onClick={() => setGuests((value) => Math.max(1, value - 1))}><Minus size={15} /></button>
                  <output aria-live="polite">{guests}</output>
                  <button type="button" aria-label="Aumentar hóspedes" disabled={guests >= 16} onClick={() => setGuests((value) => Math.min(16, value + 1))}><Plus size={15} /></button>
                </div>
              </div>
              {searchError && <p className="form-error search-error" role="alert">{searchError}</p>}
              <button className="primary-button booking-submit" type="button" onClick={continueToRooms}>Ver os quartos <ArrowRight size={17} /></button>
              <p className="booking-footnote"><ShieldCheck size={14} /> Sem pagamento neste protótipo. O pedido depende de confirmação.</p>
            </div>
          </div>
          <div className="hero-caption"><MapPin size={14} /> Uruçuca · Ilhéus, Bahia <span /> Paisagem ilustrativa</div>
        </section>

        <section className="intro-section section-wrap" id="a-casa">
          <div className="intro-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> NÃO É HOTEL. É CASA.</p>
            <h2>Praia, casa e gente querida.<br /><em>O resto pode esperar.</em></h2>
            <p className="intro-text">A Casa Brisa é uma hospedagem familiar em Uruçuca, na região de Ilhéus. Um espaço para curtir no seu ritmo, com a simplicidade boa de estar em casa.</p>
            <div className="amenities-block" aria-label="Estrutura informada da casa">
              <p className="eyebrow"><span className="eyebrow-line" /> ESTRUTURA INFORMADA</p>
              <div className="amenities-list">
                <span className="amenity-chip"><CookingPot size={16} /><span><strong>Cozinha</strong><small>No térreo</small></span></span>
                <span className="amenity-chip"><Bath size={16} /><span><strong>2 banheiros</strong><small>Um em cada andar</small></span></span>
                <span className="amenity-chip"><Sofa size={16} /><span><strong>Sala com sofá</strong><small>Com TV</small></span></span>
                <span className="amenity-chip"><Tv size={16} /><span><strong>Área de estar</strong><small>Com mesa</small></span></span>
                <span className="amenity-chip"><CarFront size={16} /><span><strong>Garagem</strong><small>Cerca de 4–5 carros pequenos</small></span></span>
              </div>
            </div>
          </div>
          <div className="fact-list" aria-label="Informações da casa">
            <div className="fact-item"><span className="fact-icon"><House size={20} /></span><div><strong>Uma casa inteira</strong><small>Estadia para o seu grupo, até 16 pessoas</small></div></div>
            <div className="fact-item"><span className="fact-icon"><BedDouble size={20} /></span><div><strong>6 quartos</strong><small>4 no piso superior · 2 no térreo</small></div></div>
            <div className="fact-item"><span className="fact-icon"><Snowflake size={20} /></span><div><strong>Um quarto com ar</strong><small>Detalhes conhecidos apresentados abaixo</small></div></div>
          </div>
        </section>

        <section className="rooms-section" id="quartos">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow"><span className="eyebrow-line" /> A CASA POR DENTRO</p>
                <h2>Escolha sua <em>preferência.</em></h2>
                <p className="section-description">A estadia é para a casa como um todo. Conte qual quarto prefere — o anfitrião confirma a distribuição com você.</p>
              </div>
              <div className="total-capacity"><UsersRound size={18} /><span><strong>Até 16</strong><small>na casa inteira</small></span></div>
            </div>
            {searchReady && (
              <div className="search-summary" role="status">
                <span><CalendarDays size={17} /> {prettyDate(checkIn)} <span className="summary-arrow">→</span> {prettyDate(checkOut)}</span>
                <span><UsersRound size={17} /> {guests} {guests === 1 ? 'hóspede' : 'hóspedes'}</span>
                <a href="#planejar">Editar datas</a>
              </div>
            )}
            <div className="floor-group">
              <div className="floor-heading"><span className="floor-number">01</span><h3>No térreo</h3><span className="floor-count">2 quartos</span><span className="floor-rule" /></div>
              <div className="room-grid room-grid-ground">
                {groundFloor.map((room) => <RoomCard key={room.id} room={room} selected={room.id === selectedRoomId} onChoose={chooseRoom} />)}
              </div>
            </div>
            <div className="floor-group upper-group">
              <div className="floor-heading"><span className="floor-number">02</span><h3>No piso superior</h3><span className="floor-count">4 quartos</span><span className="floor-rule" /></div>
              <div className="room-grid">
                {upperFloor.map((room) => <RoomCard key={room.id} room={room} selected={room.id === selectedRoomId} onChoose={chooseRoom} />)}
              </div>
            </div>
            <div className="room-caveat"><span className="caveat-icon"><ShieldCheck size={17} /></span><p><strong>Transparência primeiro.</strong> Só o quarto térreo com ar-condicionado tem capacidade e camas informadas. Os detalhes dos outros cinco quartos serão confirmados pelo anfitrião antes da reserva.</p></div>
          </div>
        </section>

        <section className="booking-section" id="pedido">
          <div className="section-wrap booking-layout">
            <div className="booking-aside">
              <p className="eyebrow"><span className="eyebrow-line" /> PRÓXIMO PASSO</p>
              <h2>Conte um pouco<br />sobre a sua <em>viagem.</em></h2>
              <p>Deixe seus dados e horários previstos. No uso real, o anfitrião precisará receber o pedido para confirmar disponibilidade e combinar os detalhes.</p>
              <div className="aside-note"><Clock3 size={18} /><span>Os horários informados são estimativas. O horário oficial será combinado diretamente com o anfitrião.</span></div>
              <div className="aside-steps">
                <span className="step-complete"><Check size={13} /> Datas</span><span className={selectedRoom ? 'step-complete' : ''}><span className="step-dot">2</span> Preferência</span><span><span className="step-dot">3</span> Contato</span>
              </div>
            </div>
            <div className="request-panel">
              {receipt ? (
                <div className="success-state" role="status" aria-live="polite">
                  <span className="success-icon"><CheckCircle2 size={32} /></span>
                  <p className="eyebrow">SOLICITAÇÃO ENVIADA · Nº {receipt.id}</p>
                  <h2>Pendente de confirmação</h2>
                  <p>{receipt.message}</p>
                  <div className="success-summary"><span>{prettyDate(checkIn)} → {prettyDate(checkOut)}</span><span>{guests} {guests === 1 ? 'hóspede' : 'hóspedes'}</span><span>{selectedRoom?.name}</span></div>
                  <p className="pending-note"><ShieldCheck size={15} /> O pedido ainda não é uma reserva confirmada.</p>
                </div>
              ) : (
                <form className="request-form" onSubmit={submitRequest}>
                  <div className="request-form-heading"><span className="request-number">03</span><div><p className="eyebrow">SOLICITAR RESERVA</p><h3>Quase lá.</h3></div></div>
                  <div className="selected-room-line">
                    <span className="selected-room-icon"><BedDouble size={18} /></span>
                    <div><small>SUA PREFERÊNCIA DE QUARTO</small><strong>{selectedRoom ? selectedRoom.name : 'Escolha um quarto acima'}</strong></div>
                    {selectedRoom && <CheckCircle2 size={18} className="selected-check" />}
                  </div>
                  {!searchReady && <p className="inline-hint">Primeiro escolha as datas no início da página. A casa recebe até 16 hóspedes no total.</p>}
                  <div className="form-grid">
                    <label className="field"><span>Nome completo *</span><input autoComplete="name" required maxLength={120} value={contact.fullName} onChange={(event) => updateContact('fullName', event.target.value)} placeholder="Como podemos chamar você?" /></label>
                    <label className="field"><span>WhatsApp / telefone *</span><input autoComplete="tel" type="tel" required maxLength={32} value={contact.phone} onChange={(event) => updateContact('phone', event.target.value)} placeholder="(00) 00000-0000" /></label>
                    <label className="field"><span>E-mail <small>(opcional)</small></span><input autoComplete="email" type="email" maxLength={180} value={contact.email} onChange={(event) => updateContact('email', event.target.value)} placeholder="voce@email.com" /></label>
                    <div className="field time-field"><span>Horários previstos *</span><div className="time-inputs"><label><small>Chegada</small><input type="time" required value={contact.arrivalTime} onChange={(event) => updateContact('arrivalTime', event.target.value)} aria-label="Horário previsto de chegada" /></label><label><small>Saída</small><input type="time" required value={contact.departureTime} onChange={(event) => updateContact('departureTime', event.target.value)} aria-label="Horário previsto de saída" /></label></div></div>
                    <label className="field field-full"><span>Alguma observação? <small>(opcional)</small></span><textarea rows={3} maxLength={1000} value={contact.notes} onChange={(event) => updateContact('notes', event.target.value)} placeholder="Conte algo que ajude o anfitrião a organizar a sua chegada." /></label>
                  </div>
                  <div className="request-review" aria-label="Resumo do pedido">
                    <p className="request-review-title">RESUMO DO PEDIDO</p>
                    <div className="request-review-grid">
                      <div><small>Datas</small><strong>{prettyDate(checkIn)} → {prettyDate(checkOut)}</strong></div>
                      <div><small>Hóspedes</small><strong>{guests} {guests === 1 ? 'pessoa' : 'pessoas'}</strong></div>
                      <div><small>Preferência</small><strong>{selectedRoom?.name ?? 'Não selecionada'}</strong></div>
                    </div>
                  </div>
                  {formError && <p className="form-error" role="alert">{formError}</p>}
                  {apiAvailable === false && <p className="api-notice">A API de reservas está iniciando ou indisponível. Aguarde um instante e tente novamente.</p>}
                  <p className="demo-notice"><strong>Protótipo:</strong> os pedidos são gravados em um banco H2 temporário. Nenhum aviso automático é enviado ao anfitrião.</p>
                  <button className="primary-button submit-button" type="submit" disabled={isSending}>
                    {isSending ? 'Enviando solicitação…' : 'Enviar solicitação'} {isSending ? <span className="spinner" /> : <Send size={16} />}
                  </button>
                  <p className="form-privacy"><ShieldCheck size={14} /> Seus dados são usados para responder a esta solicitação. O envio não confirma a reserva.</p>
                </form>
              )}
            </div>
          </div>
        </section>

        <section className="how-section section-wrap" id="como-funciona">
          <div className="how-heading"><div><p className="eyebrow"><span className="eyebrow-line" /> SIMPLES ASSIM</p><h2>Um pedido, uma conversa,<br /><em>uma estadia para lembrar.</em></h2></div><div className="how-location"><MapPin size={18} /><span>Uruçuca<br /><small>Bahia · Brasil</small></span></div></div>
          <div className="how-steps">
            <div className="how-step"><span>01</span><CalendarDays size={22} /><h3>Escolha as datas</h3><p>Informe chegada, saída e quantas pessoas vêm com você.</p></div>
            <div className="how-step"><span>02</span><BedDouble size={22} /><h3>Indique sua preferência</h3><p>Escolha um dos seis quartos como preferência para a casa.</p></div>
            <div className="how-step"><span>03</span><Send size={22} /><h3>Envie seu pedido</h3><p>O anfitrião entra em contato para confirmar disponibilidade.</p></div>
          </div>
          <a className="final-cta" href="#planejar">Começar a planejar <ArrowRight size={17} /></a>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#inicio"><span className="brand-mark"><svg viewBox="0 0 44 44" fill="none"><path d="M7 21.2 22 8l15 13.2v15.2H7V21.2Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/><path d="M16.5 36.2V24.5h11v11.7M6.5 29.1c2.4-1.6 4.3-1.6 6.7 0s4.3 1.6 6.7 0 4.3-1.6 6.7 0 4.3 1.6 6.7 0 4.3-1.6 6.7 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg></span><span className="brand-wordmark">casa <strong>brisa</strong><small>URUÇUCA · BAHIA</small></span></a>
        <p>Uma casa de praia. Seu tempo, no seu ritmo.</p>
        <a href="#inicio" className="back-top">Voltar ao início <ArrowDown size={14} className="up-arrow" /></a>
        <small className="footer-copyright">© {new Date().getFullYear()} Casa Brisa · Conteúdo demonstrativo, sujeito à confirmação do anfitrião.</small>
      </footer>
      <a className="mobile-booking" href="#planejar">Planejar estadia <ArrowRight size={17} /></a>
    </>
  )
}
