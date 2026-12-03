import { useState } from 'react';

export default function Hero() {
  const [activeButton, setActiveButton] = useState('');

  const buttonStyle = (name) => ({
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '14px 26px',
    borderRadius: '999px',
    border: '1px solid rgba(255,255,255,0.85)',
    backgroundColor: activeButton === name ? '#0879C9' : 'transparent',
    color: '#ffffff',
    textDecoration: 'none',
    fontFamily: 'Inter, sans-serif',
    fontSize: '.95rem',
    fontWeight: 500,
    cursor: 'pointer',
    boxShadow: 'none',
    transition: 'background-color .25s, border-color .25s',
    WebkitTapHighlightColor: 'transparent',
  });

  return (
    <section
      id="inicio"
      className="hero"
      style={{
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 0,
        }}
      >
        <source
          src="/images/videos/avelar-clean-hero.mp4"
          type="video/mp4"
        />
      </video>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0, 15, 35, 0.38)',
          zIndex: 1,
        }}
      />

      <div
        className="hero-in"
        style={{
          position: 'relative',
          zIndex: 2,
        }}
      >
        <h1>
          Seu espaço mais limpo.{' '}
          <em>Sua imagem ainda melhor.</em>
        </h1>

        <p>
          Especialistas em limpeza de vidros, fachadas e placas solares,
          levando qualidade e cuidado para cada detalhe.
        </p>

        <div className="row">
          <a
            href="#servicos"
            style={buttonStyle('services')}
            onMouseEnter={() => setActiveButton('services')}
            onMouseLeave={() => setActiveButton('')}
            onTouchStart={() => setActiveButton('services')}
            onTouchEnd={() => setActiveButton('')}
          >
            Conheça nossos serviços
          </a>

          <a
            href="#agendamento"
            style={buttonStyle('booking')}
            onMouseEnter={() => setActiveButton('booking')}
            onMouseLeave={() => setActiveButton('')}
            onTouchStart={() => setActiveButton('booking')}
            onTouchEnd={() => setActiveButton('')}
          >
            Solicitar orçamento
          </a>
        </div>
      </div>
    </section>
  );
}