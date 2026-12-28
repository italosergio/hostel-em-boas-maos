import { useEffect, useState } from 'react'
import { quartos, galeria, perguntas, waLink } from '../data/hostel.js'

export function Lightbox({ indice, fechar, trocar }) {
  const [zoom, setZoom] = useState(1)
  useEffect(() => { setZoom(1) }, [indice])
  useEffect(() => {
    if (indice === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') fechar()
      if (e.key === 'ArrowRight') trocar(1)
      if (e.key === 'ArrowLeft') trocar(-1)
    }
    window.addEventListener('keydown', onKey)
    const anterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = anterior }
  }, [indice, fechar, trocar])
  if (indice === null) return null
  const foto = galeria[indice]
  return (
    <div className="lightbox" onClick={fechar} role="dialog" aria-label="Foto ampliada">
      <button className="lb-fechar" onClick={fechar} aria-label="Fechar">×</button>
      <button className="lb-seta lb-ant" onClick={(e) => { e.stopPropagation(); trocar(-1) }} aria-label="Foto anterior">‹</button>
      <figure onClick={(e) => e.stopPropagation()}>
        <img src={foto.img} alt={foto.alt} style={{ transform: `scale(${zoom})` }} />
        <figcaption>{foto.legenda} · {indice + 1}/{galeria.length}</figcaption>
      </figure>
      <button className="lb-seta lb-prox" onClick={(e) => { e.stopPropagation(); trocar(1) }} aria-label="Próxima foto">›</button>
      <div className="lb-zoom" onClick={(e) => e.stopPropagation()}>
        <button onClick={() => setZoom(Math.max(1, +(zoom - 0.5).toFixed(1)))} aria-label="Diminuir zoom">−</button>
        <button onClick={() => setZoom(Math.min(3, +(zoom + 0.5).toFixed(1)))} aria-label="Aumentar zoom">+</button>
      </div>
      <div className="lb-miniaturas" onClick={(e) => e.stopPropagation()}>
        {galeria.map((f, i) => (
          <button key={f.img} className={i === indice ? 'ativa' : ''} onClick={() => trocar(i - indice)} aria-label={`Foto ${i + 1}`}>
            <img src={f.img} alt="" />
          </button>
        ))}
      </div>
    </div>
  )
}

export function Quartos() {
  return (
    <section id="quartos" className="secao">
      <p className="kicker">Onde dormir</p>
      <h2>Cama boa, preço justo, <em>zero complicação</em></h2>
      <div className="quartos">
        {quartos.map((q) => (
          <article className="quarto" key={q.nome}>
            <img src={q.img} alt={q.alt} loading="lazy" />
            <div className="quarto-corpo">
              <h3>{q.nome}</h3>
              <p>{q.texto}</p>
              <ul>{q.itens.map((i) => <li key={i}>{i}</li>)}</ul>
              <a className="botao botao-azul" target="_blank" rel="noreferrer"
                 href={waLink(`Olá! Quero consultar disponibilidade e valor do ${q.nome.toLowerCase()} no Hostel Em Boas Mãos.`)}>
                Consultar no WhatsApp
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Galeria({ abrir }) {
  return (
    <section id="galeria" className="secao secao-azul">
      <p className="kicker kicker-claro">A casa por dentro</p>
      <h2 className="titulo-claro">Fotos reais, <em>sem filtro de propaganda</em></h2>
      <div className="galeria">
        {galeria.map((f, i) => (
          <button key={f.img} className={`foto foto-${i}`} onClick={() => abrir(i)}>
            <img src={f.img} alt={f.alt} loading="lazy" />
            <span>{f.legenda}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

export function Perguntas() {
  const [aberta, setAberta] = useState(0)
  return (
    <section id="perguntas" className="secao">
      <p className="kicker">Antes de chegar</p>
      <h2>Perguntas de quem <em>vem pela primeira vez</em></h2>
      <div className="faq">
        {perguntas.map((p, i) => (
          <div className={`faq-item ${aberta === i ? 'aberta' : ''}`} key={p.q}>
            <button onClick={() => setAberta(aberta === i ? -1 : i)} aria-expanded={aberta === i}>
              {p.q}<span>{aberta === i ? '−' : '+'}</span>
            </button>
            {aberta === i && <p>{p.a}</p>}
          </div>
        ))}
      </div>
    </section>
  )
}

export function Reserva() {
  const [form, setForm] = useState({ nome: '', chegada: '', saida: '', pessoas: '2', tipo: 'Dormitório compartilhado' })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const enviar = (e) => {
    e.preventDefault()
    const msg = `Olá! Sou ${form.nome || 'viajante'} e quero reservar no Hostel Em Boas Mãos.\nChegada: ${form.chegada || 'a definir'}\nSaída: ${form.saida || 'a definir'}\nPessoas: ${form.pessoas}\nPreferência: ${form.tipo}\nPode me passar disponibilidade e valor?`
    window.open(waLink(msg), '_blank')
  }
  return (
    <section id="reserva" className="secao reserva">
      <div className="reserva-texto">
        <p className="kicker">Reserva direta</p>
        <h2>Chama no WhatsApp e <em>garante tua cama</em></h2>
        <p>Sem taxa de plataforma e sem robô: quem responde é a casa. Conta as datas e a gente confirma disponibilidade e valor na hora.</p>
        <p className="reserva-contato">WhatsApp <strong>(98) 99616-5716</strong><br />Rua Antônio Rodrigues, 182 — Barreirinhas/MA</p>
      </div>
      <form className="reserva-form" onSubmit={enviar}>
        <label>Seu nome<input value={form.nome} onChange={set('nome')} placeholder="Como te chamamos?" /></label>
        <div className="form-linha">
          <label>Chegada<input type="date" value={form.chegada} onChange={set('chegada')} /></label>
          <label>Saída<input type="date" value={form.saida} onChange={set('saida')} /></label>
        </div>
        <div className="form-linha">
          <label>Pessoas<input type="number" min="1" max="30" value={form.pessoas} onChange={set('pessoas')} /></label>
          <label>Preferência
            <select value={form.tipo} onChange={set('tipo')}>
              <option>Dormitório compartilhado</option>
              <option>Quarto privativo de casal</option>
              <option>Família / grupo</option>
              <option>Ainda não sei</option>
            </select>
          </label>
        </div>
        <button className="botao botao-verde" type="submit">Enviar pelo WhatsApp</button>
      </form>
    </section>
  )
}
