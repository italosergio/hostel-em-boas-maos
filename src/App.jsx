import { useCallback, useEffect, useState } from 'react'
import { Quartos, Galeria, Perguntas, Reserva, Lightbox } from './components/Sections.jsx'
import { galeria, waLink } from './data/hostel.js'

const WA_SVG = (
  <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3C9.4 3 4 8.3 4 14.9c0 2.6.8 5 2.3 7L5 29l7.3-1.9c1.2.6 2.4.9 3.7.9 6.6 0 12-5.3 12-11.9S22.6 3 16 3Zm5.9 16.9c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3Z"/></svg>
)

export default function App() {
  const [rolou, setRolou] = useState(false)
  const [menu, setMenu] = useState(false)
  const [foto, setFoto] = useState(null)
  useEffect(() => {
    const onScroll = () => setRolou(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const trocar = useCallback((d) => setFoto((f) => (f === null ? f : (f + d + galeria.length) % galeria.length)), [])
  const fechar = useCallback(() => setFoto(null), [])

  return (
    <>
      <header className={`topo ${rolou ? 'rolou' : ''}`}>
        <a className="marca" href="#inicio">
          <img src="/images/logo-hostel.webp" alt="Logo do Hostel Em Boas Mãos" />
          <span>Hostel<em>Em Boas Mãos</em></span>
        </a>
        <nav className={menu ? 'aberto' : ''}>
          <a href="#hostel" onClick={() => setMenu(false)}>O hostel</a>
          <a href="#quartos" onClick={() => setMenu(false)}>Quartos</a>
          <a href="#galeria" onClick={() => setMenu(false)}>Galeria</a>
          <a href="#localizacao" onClick={() => setMenu(false)}>Localização</a>
          <a className="botao botao-amarelo" href="#reserva" onClick={() => setMenu(false)}>Reservar</a>
        </nav>
        <button className="hamburguer" onClick={() => setMenu(!menu)} aria-label="Abrir menu">☰</button>
      </header>

      <main id="inicio">
        <section className="hero">
          <img className="hero-foto" src="/images/hero-lencois.webp" alt="Lagoas turquesa entre as dunas dos Lençóis Maranhenses" fetchPriority="high" />
          <div className="hero-veu" />
          <div className="hero-conteudo">
            <p className="hero-selo">Desde 2014 · Barreirinhas/MA</p>
            <h1>Nos Lençóis,<br /><span>você está em boas mãos.</span></h1>
            <p className="hero-texto">Hospedagem acolhedora a 10 minutos do centro, com café da manhã, cozinha compartilhada e ajuda para montar teus passeios e transfers nos Lençóis.</p>
            <div className="hero-acoes">
              <a className="botao botao-amarelo" href="#reserva">Reservar minha cama</a>
              <a className="botao botao-contorno" href="#quartos">Ver os quartos</a>
            </div>
          </div>
          <img className="hero-mural" src="/images/mural.webp" alt="Mural do Hostel Em Boas Mãos com banco de madeira" />
        </section>

        <div className="letreiro" aria-hidden="true">
          <span>Hospedagem ✦ Transfer ✦ Passeios ✦ Receptivo ✦ Café da manhã ✦ Cozinha compartilhada ✦ Wi-fi ✦&nbsp;</span>
          <span>Hospedagem ✦ Transfer ✦ Passeios ✦ Receptivo ✦ Café da manhã ✦ Cozinha compartilhada ✦ Wi-fi ✦&nbsp;</span>
        </div>

        <section id="hostel" className="secao hostel">
          <div className="hostel-foto">
            <img src="/images/fachada.webp" alt="Fachada do Hostel Em Boas Mãos com o logo pintado na parede" loading="lazy" />
            <span className="carimbo">12 anos<br />recebendo bem</span>
          </div>
          <div>
            <p className="kicker">O hostel</p>
            <h2>Uma casa que virou <em>ponto de encontro</em> dos Lençóis</h2>
            <p>Desde 2014 recebemos mochileiros, casais, famílias e grupos de trekking na Rua Antônio Rodrigues, a uma caminhada curta do centro de Barreirinhas. Aqui o café tem cheiro de casa, a área comum junta quem acabou de chegar com quem já fez todos os passeios, e a equipe ajuda a organizar transfer, receptivo e roteiro.</p>
            <ul className="vantagens">
              <li><strong>10 min do centro</strong><span>a pé, sem depender de carro</span></li>
              <li><strong>Café da manhã incluso</strong><span>para sair cedo rumo às lagoas</span></li>
              <li><strong>Cozinha compartilhada</strong><span>equipada, do seu jeito</span></li>
              <li><strong>Passeios e transfers</strong><span>receptivo organizado pela casa</span></li>
            </ul>
          </div>
        </section>

        <Quartos />

        <section className="secao comum">
          <div>
            <p className="kicker">Áreas comuns</p>
            <h2>Onde a viagem <em>acontece de verdade</em></h2>
            <p>Refeitório aberto, mesas de madeira, cozinha compartilhada e aquele mural que todo mundo fotografa. É aqui que nascem as caronas para Santo Amaro, os grupos do pôr do sol e as amizades que seguem viagem.</p>
            <a className="botao botao-azul" target="_blank" rel="noreferrer" href={waLink('Olá! Quero saber mais sobre o Hostel Em Boas Mãos e os passeios.')}>Perguntar no WhatsApp</a>
          </div>
          <div className="comum-fotos">
            <img src="/images/refeitorio.webp" alt="Refeitório do hostel com mesas de madeira" loading="lazy" />
            <img src="/images/cafe-da-manha.webp" alt="Mesa de café da manhã do hostel" loading="lazy" />
          </div>
        </section>

        <Galeria abrir={setFoto} />

        <section id="localizacao" className="secao localizacao">
          <div>
            <p className="kicker">Localização</p>
            <h2>Perto de tudo, <em>sem pagar preço de centro</em></h2>
            <p><strong>Rua Antônio Rodrigues, 182 — Barreirinhas/MA</strong></p>
            <p>Cerca de 10 minutos a pé do centro, da Beira Rio e dos pontos de saída dos passeios. Chegou de ônibus ou transfer? Chama no WhatsApp que a gente te orienta até a porta — a fachada com o logo das mãos azuis não tem erro.</p>
            <a className="botao botao-azul" target="_blank" rel="noreferrer"
               href="https://www.google.com/maps/search/?api=1&query=Hostel+em+Boas+M%C3%A3os+Rua+Ant%C3%B4nio+Rodrigues+182+Barreirinhas+MA">
              Abrir no mapa
            </a>
          </div>
          <img src="/images/fachada-noite.webp" alt="Fachada do Hostel Em Boas Mãos iluminada à noite" loading="lazy" />
        </section>

        <Perguntas />
        <Reserva />
      </main>

      <footer>
        <img src="/images/logo-hostel.webp" alt="" />
        <p><strong>Hostel Em Boas Mãos</strong> · desde 2014<br />Rua Antônio Rodrigues, 182 — Barreirinhas/MA · Lençóis Maranhenses</p>
        <p><a href="https://www.instagram.com/hostelemboasmaos" target="_blank" rel="noreferrer">@hostelemboasmaos</a> · WhatsApp (98) 99616-5716</p>
      </footer>

      <a className="wa-flutuante" target="_blank" rel="noreferrer" aria-label="Falar no WhatsApp"
         href={waLink('Olá! Quero consultar hospedagem no Hostel Em Boas Mãos.')}>{WA_SVG}</a>
      <Lightbox indice={foto} fechar={fechar} trocar={trocar} />
    </>
  )
}
